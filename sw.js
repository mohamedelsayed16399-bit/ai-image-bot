// مسودة service worker محلية — دورة تطوير ثانية في حلقة 2026-11-30_1429 (مشتقة من قائمة ملفات المصدر الحقيقي، لم تُختبر بالتشغيل)
// المشروع: ai-image-bot | الكاش: ai-image-bot-v4 | CORE من لقطة المصدر الحقيقي (sources/ai-image-bot/) فقط
// ملفات الخادم (server.js/bot.js) اتشالت من الـprecache: تخزينها في المتصفح مالوش معنى تحت أي اتجاه.
const CACHE = 'ai-image-bot-v7';
const PREFIX = 'ai-image-bot-';
function isOwnCache(k) { return k.startsWith(PREFIX) && k !== CACHE; }
const CORE = ['./', './index.html', './README.md', './engine.js', './package.json', './telegram.js'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter(isOwnCache).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => { e.respondWith(caches.match(e.request).then((r) => r || fetch(e.request).catch(() => caches.match('./index.html')))); });
// offline fallback: عند فشل الشبكة يُقدَّم index.html من الكاش إن وُجد (offline)
