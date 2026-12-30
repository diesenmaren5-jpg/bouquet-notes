// lets the app open without internet. The version changes with every build, so a new version is picked up by itself
const CACHE='bouquet-notes-1002437414';
const FILES=[
 "./",
 "calla-over.png",
 "calla-ties.png",
 "calla-under.png",
 "calla.png",
 "geist.css",
 "icon-192.png",
 "icon-512.png",
 "icon-maskable-512.png",
 "manifest.webmanifest",
 "poppy-over.png",
 "poppy-ties.png",
 "poppy-under.png",
 "poppy.png",
 "small-clovers.png",
 "small-daisies.png",
 "small-primroses.png",
 "small-violets.png",
 "sunflower-over.png",
 "sunflower-ties.png",
 "sunflower-under.png",
 "sunflower.png",
 "tulip-over.png",
 "tulip-ties.png",
 "tulip-under.png",
 "tulip.png"
];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('bouquet-notes-')&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
  const key=e.request.mode==='navigate'&&!e.request.url.includes('demo.html')?'./':e.request; // the demo is its own page
  e.respondWith(caches.open(CACHE).then(c=>c.match(key)).then(r=>r||fetch(e.request)));
});
