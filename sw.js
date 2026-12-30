const CACHE_NAME = 'basma-shell-v41';
const CORE = ['/basma-education/','/basma-education/index.html?v=entry-panel16','/basma-education/basma-student.html?v=training-notifications1','/basma-education/basma-teacher.html?v=notification-center1','/basma-education/manifest.webmanifest?v=9','/basma-education/icons/basma-icon.svg?v=10','/basma-education/icons/basma-icon-192.png?v=1'];
self.addEventListener('install', event => { event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', event => { event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', event => {
 const request=event.request;
 if(request.method!=='GET'||new URL(request.url).origin!==self.location.origin)return;
 if(request.mode==='navigate')event.respondWith(fetch(request).then(response=>{if(response.ok){const copy=response.clone();caches.open(CACHE_NAME).then(cache=>cache.put(request,copy));}return response;}).catch(async()=> (await caches.match(request))||caches.match('/basma-education/index.html')));
});