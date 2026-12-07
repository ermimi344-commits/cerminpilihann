// Service worker sederhana: selalu ambil dari jaringan (tidak menyimpan cache),
// supaya data Supabase dan update web selalu terbaru.
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {});
