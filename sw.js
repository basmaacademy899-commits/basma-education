const CACHE_NAME = 'basma-shell-v101';
const CORE = ['./','./index.html?v=pwa-path-fix1','./basma-student.html?v=vapid-key-rotation3','./basma-teacher.html?v=teacher-push-key3','./manifest.webmanifest?v=15','./icons/basma-icon-192.png?v=15'];
self.addEventListener('install', event => { event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', event => { event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key)))).then(() => self.clients.claim())); });
self.addEventListener('push',event=>{
 let payload={title:'بَصمة',body:'عندك تنبيه جديد على المنصة.',url:'/basma-student.html'};
 try{
  if(event.data){
   const raw=event.data.text();
   if(raw){
    try{
     const parsed=JSON.parse(raw);
     if(parsed&&typeof parsed==='object')payload={...payload,...parsed};
     else payload.body=String(parsed);
    }catch(e){payload.body=raw;}
   }
  }
 }catch(e){console.error('Basma push payload could not be read',e);}
 const title=String(payload.title||'بَصمة');
 const body=String(payload.body||'عندك تنبيه جديد على المنصة.');
 const target=String(payload.url||'/basma-student.html');
 event.waitUntil(self.registration.showNotification(title,{
  body,
  icon:'./icons/basma-icon-192.png?v=15',
  badge:'./icons/basma-icon-192.png?v=15',
  data:{url:target},
  dir:'rtl',
  lang:'ar',
  silent:false,
  vibrate:[200,100,200],
  tag:payload.id?('basma-'+String(payload.id)):'basma-notification',
  renotify:false
 }));
});
self.addEventListener('notificationclick',event=>{
 event.notification.close();
 const target=new URL(event.notification.data?.url||'/basma-student.html',self.location.origin).href;
 event.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(list=>{
  for(const client of list){if(client.url.startsWith(self.location.origin)){client.navigate(target);return client.focus();}}
  return clients.openWindow(target);
 }));
});
self.addEventListener('fetch', event => {
 const request=event.request;
 if(request.method!=='GET'||new URL(request.url).origin!==self.location.origin)return;
 if(request.mode==='navigate')event.respondWith(fetch(request).then(response=>{if(response.ok){const copy=response.clone();caches.open(CACHE_NAME).then(cache=>cache.put(request,copy));}return response;}).catch(async()=> (await caches.match(request))||caches.match('/index.html')));
});