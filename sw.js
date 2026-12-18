// Replaced at build time. Cache names include the project path because
// several GitHub Pages projects can share an origin.
const version='32bd82ebe0d82b1ce6'
const scope=self.registration.scope
const prefix='grayford:'+scope+':'
const cacheName=prefix+version
const files=["index.html","manifest.webmanifest","icon-180.png","icon-192.png","icon-512.png"]
const home=new URL('index.html',scope).href
const urls=files.map(file=>new URL(file,scope).href)
const request=url=>new Request(url,{cache:'reload',integrity:url===home?'sha256-jpzl+QAkH6DlIZbXTjJWLyvLQGpfBB5WnjsmPJXE6lU=':''})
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
  const key=url.href===scope?home:url.href
  if(!urls.includes(key))return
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
