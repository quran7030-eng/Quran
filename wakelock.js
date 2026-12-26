/* keep the screen on while the reader is open (قراءة / معًا), and only then */
(function () {
  'use strict';
  var lock = null, want = false;
  function acquire() {
    if (lock || !want || !('wakeLock' in navigator)) return;
    try {
      navigator.wakeLock.request('screen').then(function (l) {
        lock = l;
        l.addEventListener('release', function () { lock = null; });
      }).catch(function () { lock = null; });
    } catch (e) { lock = null; }
  }
  function release() {
    want = false;
    if (lock) { try { lock.release(); } catch (e) {} lock = null; }
  }
  function update() {
    var tg = document.getElementById('tg');
    var open = !!(tg && tg.classList.contains('open'));
    if (open && document.visibilityState === 'visible') { want = true; acquire(); }
    else if (!open) release();
  }
  document.addEventListener('visibilitychange', update);
  var tg = document.getElementById('tg');
  if (tg) new MutationObserver(update).observe(tg, { attributes: true, attributeFilter: ['class'] });
  window.addEventListener('pageshow', update);
  update();
})();
