// تثبيت PWA + تسجيل Service Worker — حزمة محلية (مسودة، لم تُختبر في متصفح)
// الاستخدام: <script src="./install.js" defer></script> + زر #pwa-install-btn في الصفحة
(function () {
  'use strict';
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('./sw.js').catch(function (err) {
        console.warn('SW register failed:', err);
      });
    });
  }
  var deferred = null;
  var btn = document.getElementById('pwa-install-btn');
  var help = document.getElementById('pwa-install-help');
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    deferred = e;
    if (btn) btn.hidden = false;
  });
  window.addEventListener('appinstalled', function () {
    deferred = null;
    if (btn) btn.hidden = true;
    if (help) help.hidden = true;
  });
  if (btn) {
    btn.addEventListener('click', function () {
      if (deferred) {
        deferred.prompt();
        deferred.userChoice.then(function () { deferred = null; btn.hidden = true; });
      } else if (help) {
        help.hidden = false; // تعليمات يدوية عند غياب حدث التثبيت
      }
    });
  }
})();
