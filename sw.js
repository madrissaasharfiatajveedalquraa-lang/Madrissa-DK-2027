self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
e.respondWith(caches.open('v1').then(c=>fetch(r).then(n=>{c.put(r,n.clone());return n}).catch(()=>c.match(r))))});
