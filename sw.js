// Replaced at build time. Cache names include the project path because
// several GitHub Pages projects can share an origin.
const version='57f448f682dec12056'
const scope=self.registration.scope
// Keep the original scope and namespace so a successful upgrade replaces
// the old single-game cache. Never clear unrelated Pages projects or saves.
const prefix='grayford:'+scope+':'
const cacheName=prefix+version
const files={"manifest.webmanifest":"sha256-AUhi8ro5cW3mGE7TdbRzsgibABRkE7eLaBV1NOtuzOo=","icon-180.png":"sha256-YNrPq+vo+dBdHGVAtHL7z50ZxCv/S78iv9vCW8lhCGg=","icon-192.png":"sha256-ACZFTzVggQYbh4oaDBGR0/CMZm6wIYIkuqVqu+psss4=","icon-512.png":"sha256-qNixMd8GjsKz4wM+TYloiIawoJzfzxjAtbXRZyR2hF4=","index.html":"sha256-kl7zxplul1NdHYeL95jKphgvSBatg5ysou7PUfuuqqA=","bellpost/index.html":"sha256-tPB86f39yKUN14iy0Gs9CHN+sVdsfg8UxBPRsCE7LI0=","tidebound/index.html":"sha256-qr0+ElMEolzrkIfXzAAlyl1DiWMTC1wXs0LkLvrqNtw=","grayford/index.html":"sha256-TcOw8RNspD1zhVB2hs8/wGs4e5dwLQE44I46boJb8mw="}
const checksums=new Map(Object.entries(files).map(([file,hash])=>[new URL(file,scope).href,hash]))
const urls=[...checksums.keys()]
const request=url=>new Request(url,{cache:'reload',integrity:checksums.get(url)})
const intact=async cache=>{
  const found=new Set((await cache.keys()).map(item=>item.url))
  return urls.every(url=>found.has(url))
}
// Some WebKit profiles acknowledge Cache.addAll but cannot read the
// records back. Use an atomic IndexedDB copy only on those profiles.
function archive(mode,operation){
  return new Promise((resolve,reject)=>{
    const open=indexedDB.open(prefix+'offline',1)
    open.onupgradeneeded=()=>open.result.createObjectStore('files')
    open.onerror=()=>reject(open.error)
    open.onsuccess=()=>{
      const db=open.result
      const tx=db.transaction('files',mode)
      const result=operation(tx.objectStore('files'))
      tx.oncomplete=()=>resolve(result?.result)
      tx.onabort=()=>reject(tx.error)
      db.close()
    }
  })
}
async function storeArchive(){
  const records=await Promise.all(urls.map(async url=>{
    const response=await fetch(request(url))
    if(!response.ok)throw new Error('Missing '+url)
    return {body:await response.arrayBuffer(),type:response.headers.get('content-type')}
  }))
  await archive('readwrite',store=>records.forEach((record,i)=>store.put(record,[version,urls[i]])))
}
async function archived(){
  const keys=await archive('readonly',store=>store.getAllKeys())
  return urls.every(url=>keys.some(([v,key])=>v===version&&key===url))
}
self.addEventListener('install',event=>event.waitUntil((async()=>{
  const cache=await caches.open(cacheName)
  // Install atomically. A stale HTML file from a rolling deployment must
  // never replace the last playable copy.
  await cache.addAll(urls.map(request))
  if(!await intact(cache)){
    await caches.delete(cacheName)
    await storeArchive()
    if(!await archived())throw new Error('Offline storage unavailable')
  }
  await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  await self.clients.claim()
  for(const key of await caches.keys()){
    if(key.startsWith(prefix)&&key!==cacheName)await caches.delete(key)
  }
  await archive('readwrite',store=>{
    const keys=store.getAllKeys()
    keys.onsuccess=()=>{for(const key of keys.result)if(key[0]!==version)store.delete(key)}
  }).catch(()=>{})
})()))
self.addEventListener('fetch',event=>{
  if(event.request.method!=='GET')return
  const url=new URL(event.request.url)
  url.hash='';url.search=''
  // Only map known directory entry points. Never answer another game's
  // missing resources with the lobby or Grayford.
  const key=url.pathname.endsWith('/')?url.href+'index.html':url.href
  if(!checksums.has(key)){
    if(event.request.mode==='navigate'&&checksums.has(key+'/index.html')){
      const target=new URL(event.request.url)
      target.pathname+='/'
      event.respondWith(Response.redirect(target.href,302))
    }
    return
  }
  event.respondWith((async()=>{
    const cache=await caches.open(cacheName)
    const saved=await cache.match(key)
    if(saved)return saved
    const record=await archive('readonly',store=>store.get([version,key])).catch(()=>null)
    if(record)return new Response(record.body,{headers:{'Content-Type':record.type}})
    const response=await fetch(request(key))
    if(response.ok)await cache.put(key,response.clone())
    return response
  })())
})
self.addEventListener('message',event=>{
  if(event.data!=='grayford-status')return
  event.waitUntil((async()=>{
    const cache=await caches.open(cacheName)
    const complete=await intact(cache)||await archived().catch(()=>false)
    event.source?.postMessage({type:'grayford-status',version,complete})
  })())
})
