const CACHE="trotamundos-alsacia-github-v10";
const ROOT=new URL(self.registration.scope);
const ASSETS=["./","./?v=7","./?v=8","./?v=9","./?v=10","./index.html","./style.css?v=10","./app.js?v=10","./culture.js?v=10","./monuments.js?v=9","./data.js?v=8","./guide.js?v=8","./guide-extra.js?v=7","../gate.js?v=7",...Array.from({length:7},(_,i)=>"./mapas/"+(25+i)+"-diciembre.csv"),"./manifest.webmanifest","./assets/icon.svg","./assets/icon.png",...["colmar","eguisheim","kaysersberg","riquewihr","strasbourg","freiburg","gengenbach","baden","heidelberg","mummelsee"].map(x=>"./assets/"+x+".jpg")];
self.addEventListener("install",event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS.map(path=>new Request(new URL(path,ROOT),{cache:"reload"})))).then(()=>self.skipWaiting())));
self.addEventListener("activate",event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE&&k.startsWith("trotamundos-alsacia-github-")).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",event=>{
  const request=event.request,url=new URL(request.url);
  if(request.method!=="GET"||url.origin!==ROOT.origin||(!url.pathname.startsWith(ROOT.pathname)&&url.pathname!==new URL("../gate.js",ROOT).pathname))return;
  event.respondWith((async()=>{
    const cache=await caches.open(CACHE);
    try{
      const response=await fetch(request,{cache:"no-cache"});
      if(response.ok)await cache.put(request,response.clone()).catch(()=>{});
      return response;
    }catch{
      const stored=await cache.match(request)||await cache.match(request,{ignoreSearch:true});
      if(stored)return stored;
      if(request.mode==="navigate"&&(url.pathname===ROOT.pathname||url.pathname===ROOT.pathname+"index.html"))return await cache.match(new URL("./index.html",ROOT))||Response.error();
      return Response.error();
    }
  })());
});
