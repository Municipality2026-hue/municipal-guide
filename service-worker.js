const CACHE_NAME='municipal-guide-v3';
const LOCAL_FILES=[
  './',
  './index.html',
  './styles.css?v=20261203.2',
  './i18n.js?v=20261203.2',
  './data.js?v=20261203.2',
  './app.js?v=20261203.2',
  './manifest.webmanifest',
  './offline.html',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './assets/images/north-batinah-official.webp',
  './assets/images/north-batinah-identity.webp',
  './assets/images/municipal-guide-character.webp',
  './assets/images/municipality-logo.webp',
  './assets/images/tajawob-logo.webp',
  './assets/forms/rodent-control-request.webp',
  './assets/forms/home-pesticide-request.webp',
  './assets/forms/mobile-cafe-request.webp',
  './assets/forms/mobile-cafe-license.docx',
  './assets/qr/tajawob-qr.png',
  './assets/qr/rodent-control-qr.png',
  './assets/qr/home-pesticide-qr.png',
  './assets/qr/mobile-cafe-qr.png'
];

self.addEventListener('install',event=>{
  event.waitUntil(caches.open(CACHE_NAME).then(cache=>cache.addAll(LOCAL_FILES)).then(()=>self.skipWaiting()));
});

self.addEventListener('activate',event=>{
  event.waitUntil(
    caches.keys()
      .then(keys=>Promise.all(keys.filter(key=>key!==CACHE_NAME).map(key=>caches.delete(key))))
      .then(()=>self.clients.claim())
  );
});

self.addEventListener('fetch',event=>{
  const request=event.request;
  if(request.method!=='GET')return;
  const url=new URL(request.url);
  if(url.origin!==self.location.origin)return;

  if(request.mode==='navigate'){
    event.respondWith(
      fetch(request)
        .then(response=>{
          const copy=response.clone();
          caches.open(CACHE_NAME).then(cache=>cache.put('./index.html',copy));
          return response;
        })
        .catch(()=>caches.match('./index.html').then(response=>response||caches.match('./offline.html')))
    );
    return;
  }

  event.respondWith(
    caches.match(request).then(cached=>cached||fetch(request).then(response=>{
      if(response.ok){
        const copy=response.clone();
        caches.open(CACHE_NAME).then(cache=>cache.put(request,copy));
      }
      return response;
    }))
  );
});

