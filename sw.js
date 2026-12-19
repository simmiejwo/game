// Replaced at build time. Cache names include the project path because
// several GitHub Pages projects can share an origin.
const version='7213347df72f85618e'
const scope=self.registration.scope
// Keep the original scope and namespace so a successful upgrade replaces
// the old single-game cache. Never clear unrelated Pages projects or saves.
const prefix='grayford:'+scope+':'
const cacheName=prefix+version
const files={"manifest.webmanifest":"sha256-k6XFsN3vrXQVCHDYE42S14xEayk4wEWvx7hszIhFKVQ=","icon-180.png":"sha256-YNrPq+vo+dBdHGVAtHL7z50ZxCv/S78iv9vCW8lhCGg=","icon-192.png":"sha256-ACZFTzVggQYbh4oaDBGR0/CMZm6wIYIkuqVqu+psss4=","icon-512.png":"sha256-qNixMd8GjsKz4wM+TYloiIawoJzfzxjAtbXRZyR2hF4=","index.html":"sha256-Lx4uaBdXgFTevkrvYQ+/Dp8mRIalgtOMFevr3LnH3CU=","together/index.html":"sha256-OwlBWdqOl4VpvUvYtd1y6LnOQlwOkBUGWbNjfzhvZ3w=","startower/index.html":"sha256-OSEm6xnPlFeh+J8G+gCbiqLfk3lslTfp73OzD7kh7ts=","bubblebay/index.html":"sha256-NkLjL56NP7SOrXISY4pYuo3iQOqRDFWZUaWfaYCR7wA=","pineball/index.html":"sha256-nDu7Kt5/kSF3n4yg600PFkBuD1VjjX+X9Xh4IqaTQtY=","chickhome/index.html":"sha256-ftYftqA3YFG/ZNvQuiNi+ql4/3zY/uYIqWhpNtS2xvE=","dango/index.html":"sha256-j/+t686KYzhOyag8i8SXqjPt1m0/sj/2pcmgUcty8qU=","pudding/index.html":"sha256-g0lhsBNh0LhIyMyTo8fSVpV9WEryUJ8u7UP6yiFd38E=","shroomwood/index.html":"sha256-Yz8P42UF08ucsmMaOw5anPrVRi5d7RLEJcFl9RLkrZg=","catfish/index.html":"sha256-VqncDxb4P7t38x0ayjDUcyFo3XmJvXrWSnl5cQvO5LU=","iceslide/index.html":"sha256-01L0R11j8xNTfSmOzyVNjXYLS6Q2+BmDAGU2wZ3RDIU=","hamster/index.html":"sha256-9BVbiKbUcSINGnVAzhe9O+m0eiT0KDxujjD/TkqkgEg=","woodrail/index.html":"sha256-nj84X5VUCaDDylLNuYuAP+lGGehzneTNVjRXllT9JSo=","frostpuck/index.html":"sha256-ZRhvMfrX1snU4dPM4MZxOrQycksZYMtCUuHZ54VlnEY=","slingwood/index.html":"sha256-UsaUnMxDBIOkaOTN5u4LfZtAJpPl0xl+pYKo/SN9he8=","fourstars/index.html":"sha256-iNmsM86OVWBFombd9WT7ZhjwadlcMReAgP+g8UVzy9w=","pondjump/index.html":"sha256-BatWOep2JkCXODONYAAF8qd+S+ENpYHHzCG7oh9RXa4=","garden/index.html":"sha256-LvCUeuCeC0CN2byDK3Cc/L7h+t4Y50tYmTaKf8B3vsc=","fruitbasket/index.html":"sha256-YpW64xCG4B1/8NmpCa47wGubLOKYKOqPp7fyu7WbWok=","beebox/index.html":"sha256-dhqMpnkQ9WrepnsKcMPhhW69fEOE8ILXCFKnhTkt7EI=","dicecavern/index.html":"sha256-asO/Em0giVKAN0NN30eCzOeMxUKoeNx66LD/tjidFCY=","tilegrove/index.html":"sha256-ym04EBOGKAH5YihwUgpMEDW0os1qUpJRKmJrGDvv/pw=","redconvoy/index.html":"sha256-C2rzPkEFkHcuyYgvfu+rmQ1+qiFmS3+4WZcDFsByX+Q=","mosswatch/index.html":"sha256-Ieh7S8EYMXDXu50A1gJIIMi9soLtbaYVXFf2o8b3Soo=","bellpost/index.html":"sha256-T0LX5GGbgCVqqDqeWmg1kIYBE6lluJ/KBlywuEJNqxI=","tidebound/index.html":"sha256-zQPg9gr2ccZTkajYU41LrHaH0YGX+uoWTbhure1wfM0=","grayford/index.html":"sha256-eT0s9HEWnTQvqyhgE9SCquCiiT1z5ihXSwxmE5OaHlc="}
const gameVersions={"together/index.html":"e0ec799e31c012c873","startower/index.html":"c8d245a4dd911efb32","bubblebay/index.html":"87063450ae3deea903","pineball/index.html":"54c835bb0b50ab2783","chickhome/index.html":"bcea440fb4c5ae6d0c","dango/index.html":"ccfcfd861043498489","pudding/index.html":"ec02f226f539328e9f","shroomwood/index.html":"cfdac4c5eb6334ba4e","catfish/index.html":"a6cc9960b1e65c7973","iceslide/index.html":"ac3089d5cd27250c74","hamster/index.html":"e91d916847221cefb6","woodrail/index.html":"eb6eba4001632760d4","frostpuck/index.html":"c4a7ea57010394c260","slingwood/index.html":"a7af48ae3068c6f82d","fourstars/index.html":"28756f17ceffb8fb0b","pondjump/index.html":"33d6e57397134af9d5","garden/index.html":"248ea6846fcb40bcfe","fruitbasket/index.html":"fad242b6b059ea13c3","beebox/index.html":"9206124c3575b89e81","dicecavern/index.html":"ff27e157fb1cded357","tilegrove/index.html":"4131cde15d067fde7e","redconvoy/index.html":"6e66f8de0e105ccde7","mosswatch/index.html":"6e66f8de0e105ccde7","bellpost/index.html":"6e66f8de0e105ccde7","tidebound/index.html":"6e66f8de0e105ccde7","grayford/index.html":"6e66f8de0e105ccde7"}
const pageStamps=new Map(Object.entries(gameVersions).map(([path,id])=>[new URL(path,scope).href,id]))
const checksums=new Map(Object.entries(files).map(([file,hash])=>[new URL(file,scope).href,hash]))
const urls=[...checksums.keys()]
function fileKey(href){
  const url=new URL(href)
  url.hash='';url.search=''
  return url.pathname.endsWith('/')?url.href+'index.html':url.href
}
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
  // Only map known directory entry points. Never answer another game's
  // missing resources with the lobby or Grayford.
  const key=fileKey(event.request.url)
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
    const stamp=pageStamps.get(fileKey(event.source.url))||version
    event.source.postMessage({type:'grayford-status',version:stamp,complete})
  })())
})
