'use strict';
// Scope-specific caches prevent a different GitHub Pages repository on the same origin from being used or deleted.
const PREFIX='boki-pocket-scoped-cache:'+encodeURIComponent(self.registration.scope)+':';
const CACHE=PREFIX+'0.52.0';
const ASSETS=['./','./index.html','./style.css','./app.js','./questions.json','./manifest.webmanifest','./icon.svg'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
 e.respondWith(caches.open(CACHE).then(c=>c.match(e.request)).then(hit=>hit||fetch(e.request)));
});
