'use strict';
const CACHE='cap-pro-web2-v1',ASSETS=['./index.html','./app.js','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('cap-pro-web2-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{const r=event.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==self.location.origin||!u.pathname.startsWith(new URL(self.registration.scope).pathname))return;if(r.mode==='navigate'){event.respondWith(fetch(r).catch(()=>caches.match('./index.html')));return}if(ASSETS.some(a=>new URL(a,self.registration.scope).href===u.href))event.respondWith(caches.match(r).then(c=>c||fetch(r)))});
