const CACHE_NAME = 'basma-shell-v70';
const CORE = ['/basma-education/','/basma-education/index.html?v=baccalaureate-labels1','/basma-education/basma-student.html?v=student-collapsible-navigation1','/basma-education/basma-teacher.html?v=teacher-collapsible-sections1','/basma-education/manifest.webmanifest?v=9','/basma-education/icons/basma-icon.svg?v=10','/basma-education/icons/basma-icon-192.png?v=1'];
self.addEventListener('install', event => { event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', event => { event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key)))).then(() => self.clients.claim())); });
self.addEventListener('push',event=>{
 let payload={title:'بَصمة',body:'عندك تنبيه جديد على المنصة.',url:'/basma-education/basma-student.html'};
 try{if(event.data)payload={...payload,...event.data.json()}}catch(e){}
 event.waitUntil(self.registration.showNotification(payload.title||'بَصمة',{body:payload.body||'',icon:'/basma-education/icons/basma-icon-192.png',badge:'/basma-education/icons/basma-icon-192.png',data:{url:payload.url||'/basma-education/basma-student.html'},dir:'rtl',lang:'ar'}));
});
self.addEventListener('notificationclick',event=>{
 event.notification.close();
 const target=new URL(event.notification.data?.url||'/basma-education/basma-student.html',self.location.origin).href;
 event.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(list=>{
  for(const client of list){if(client.url.startsWith(self.location.origin)){client.navigate(target);return client.focus();}}
  return clients.openWindow(target);
 }));
});
self.addEventListener('fetch', event => {
 const request=event.request;
 if(request.method!=='GET'||new URL(request.url).origin!==self.location.origin)return;
 if(request.mode==='navigate')event.respondWith(fetch(request).then(response=>{if(response.ok){const copy=response.clone();caches.open(CACHE_NAME).then(cache=>cache.put(request,copy));}return response;}).catch(async()=> (await caches.match(request))||caches.match('/basma-education/index.html')));
});