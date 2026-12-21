var V='h321-1.7.202612181001-pn1220-gn1220bc-bg1221g';
var CORE=['./','img/cover-tc.jpg','index.html','index.json','verses.json','manifest.json','icon-192.png'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(V).then(function(c){return Promise.all(CORE.map(function(u){return fetch(new Request(u,{cache:'reload'})).then(function(r){if(r&&r.ok)return c.put(u,r)}).catch(function(){})}))}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==V&&k.indexOf('h321-')===0}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}).then(function(){return self.clients.matchAll({type:'window'})}).then(function(cs){cs.forEach(function(c){c.postMessage({t:'sw-updated',v:'1.7.202612181001-pn1220-gn1220bc-bg1221g'});if(c.visibilityState==='hidden'){try{c.navigate(c.url)}catch(x){}}})}))});
self.addEventListener('message',function(e){if(e.data==='skip')self.skipWaiting()});
self.addEventListener('fetch',function(e){
 var r=e.request;if(r.method!=='GET')return;
 var u=new URL(r.url);if(u.origin!==location.origin)return;
 if(r.headers.get('range')||/\.(mp3|m4a|mp4|webm|wav)$/i.test(u.pathname))return;
 if(/version\.json$/.test(u.pathname)){e.respondWith(fetch(r,{cache:'no-store'}).catch(function(){return new Response('{}',{headers:{'Content-Type':'application/json'}})}));return}
 var fresh=r.mode==='navigate'||/\.(html|js|json|css)$/i.test(u.pathname)||u.pathname.slice(-1)==='/';
 if(fresh){
  e.respondWith(fetch(r,{cache:'no-cache'}).then(function(res){if(res&&res.ok){var cp=res.clone();caches.open(V).then(function(c){c.put(r.mode==='navigate'?'index.html':r,cp)})}return res}).catch(function(){return caches.open(V).then(function(c){return c.match(r.mode==='navigate'?'index.html':r).then(function(h){return h||c.match('index.html')})})}));
  return;
 }
 e.respondWith(caches.open(V).then(function(c){return c.match(r).then(function(hit){return hit||fetch(r).then(function(res){if(res&&res.ok)c.put(r,res.clone());return res})})}));
});
