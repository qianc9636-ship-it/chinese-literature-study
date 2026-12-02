const CACHE="maomao-yuan-shell-4f07a6c4a5dd";
const PRECACHE=["app-ChzNpJ9T.js","bank-update-B5WV-uWz.js","docx-DuSGNYKG.js","favicon.svg","index-CDgy2Ryq.css","index.html","manifest.json","release.json","runtime-config.js"];
const ROOT=new URL('./',self.registration.scope);
self.addEventListener('install',event=>{
  event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll((PRECACHE.length?PRECACHE:['','favicon.svg','manifest.json']).map(path=>new URL(path,ROOT).href))));
  self.skipWaiting();
});
self.addEventListener('activate',event=>{
  event.waitUntil(Promise.all([caches.keys().then(names=>Promise.all(names.filter(name=>name.startsWith('maomao-yuan-shell-')&&name!==CACHE).map(name=>caches.delete(name)))),self.clients.claim()]));
});
self.addEventListener('fetch',event=>{
  const url=new URL(event.request.url);
  if(event.request.method!=='GET'||url.origin!==ROOT.origin||!url.pathname.startsWith(ROOT.pathname)||url.pathname.includes('/api/')||url.pathname.includes('signin')||url.pathname.includes('callback'))return;
  event.respondWith(fetch(event.request).then(response=>{
    if(response.ok&&response.type==='basic'){const copy=response.clone();event.waitUntil(caches.open(CACHE).then(cache=>cache.put(event.request,copy)))}
    return response;
  }).catch(async()=>{
    const cached=await caches.match(event.request);
    if(cached)return cached;
    if(event.request.mode==='navigate')return await caches.match(new URL('index.html',ROOT).href)||await caches.match(ROOT.href)||Response.error();
    return Response.error();
  }));
});
