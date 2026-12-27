/* معنى الكلمة بالضغط عليها — a layer on top of the reader.
   A tap on a printed word shows a small gold card: the word itself, cut from the page
   image, between the two ornaments, with its gharib meaning underneath. A second tap
   on the same word closes it. Nothing else on the screen changes. */
(function () {
  'use strict';

  var ORN_L = 'data:image/png;base64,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', ORN_R = 'data:image/png;base64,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';
  var MISSING = 'لا يوجد';
  var NOENTRY_MS = 1000;   /* a word the book does not gloss: the card goes by itself */

  var WB = null, GH = null, wbLoad = null, ghLoad = null;
  var sel = null;            /* {page, ayah, idx, box} */
  var lastTap = 0, lastHitKey = '';
  var lastPage = 0;
  var mark = null, card = null, chipWord = null, mtxt = null, placed = false;

  function norm(t) {
    return String(t)
      .replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u06DF-\u06E8\u06EA-\u06ED\u0640\u0671]/g, '')
      .replace(/[\u0622\u0623\u0625]/g, '\u0627')
      .replace(/\u0649/g, '\u064A')
      .replace(/\u0629/g, '\u0647')
      .replace(/[\u200C-\u200F]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function loadWB() {
    if (WB) return Promise.resolve(WB);
    if (wbLoad) return wbLoad;
    wbLoad = fetch('./wordboxes.json').then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) { WB = j || {}; return WB; })
      .catch(function () { WB = {}; return WB; });
    return wbLoad;
  }

  function loadGH() {
    if (GH) return Promise.resolve(GH);
    if (ghLoad) return ghLoad;
    ghLoad = fetch('./gharib.json').then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) { GH = j || { surahs: {} }; return GH; })
      .catch(function () { GH = { surahs: {} }; return GH; });
    return ghLoad;
  }

  /* the meaning of one word, or null when the book has nothing for it */
  function meaningOf(surah, ayah, gi) {
    if (gi == null || gi < 0) return null;
    var s = GH && GH.surahs && GH.surahs[String(surah)];
    var list = s && s[String(ayah)];
    if (!list || !list[gi]) return null;
    return list[gi].m || null;
  }

  function pageBoxes(page) { return (WB && WB[String(page)]) || null; }

  /* where each of the ayah's entries really sits in the printed words: the book writes an entry
     as a phrase («بغلام عليم»), while the page writes it as two words. The stored index only
     carries the first word of such a phrase, so the phrase is matched to the words here, once
     per ayah, and every word of it points at the same entry */
  var PMAP = {};
  function phraseMap(page, ayah) {
    var key = page + '|' + ayah;
    if (PMAP[key]) return PMAP[key];
    var boxes = pageBoxes(page);
    var list = boxes && boxes[ayah];
    var sp = String(ayah).split(':');
    var su = +sp[0], ay = +sp[1];
    var entries = GH && GH.surahs && GH.surahs[String(su)] && GH.surahs[String(su)][String(ay)];
    var out = null;
    if (list && list.w && list.r && entries) {
      out = new Array(list.w.length);
      var nw = list.w.map(norm);
      for (var gi = 0; gi < entries.length; gi++) {
        var toks = norm(entries[gi].w || '').split(' ').filter(Boolean);
        if (!toks.length) continue;
        var hitAt = -1;
        for (var i = 0; i + toks.length <= nw.length; i++) {
          var ok = true;
          for (var j = 0; j < toks.length; j++) if (nw[i + j] !== toks[j]) { ok = false; break; }
          if (ok) { hitAt = i; break; }
        }
        /* the phrase is written differently from the entry (a joined word, a dropped particle):
           the entry still belongs to its first word rather than to nothing */
        if (hitAt < 0) for (var i2 = 0; i2 < nw.length; i2++) if (nw[i2] === toks[0]) { hitAt = i2; break; }
        if (hitAt < 0) continue;
        var len = toks.length;
        for (var q = 0; q < len && hitAt + q < nw.length; q++) {
          if (!out[hitAt + q]) out[hitAt + q] = { gi: gi, start: hitAt, len: Math.min(len, nw.length - hitAt) };
        }
      }
    }
    PMAP[key] = out;
    return out;
  }

  /* the word under a point, in page-image pixels */
  function wordAt(page, x, y) {
    var boxes = pageBoxes(page);
    if (!boxes) return null;
    var best = null, bd = 1e9;
    for (var k in boxes) {
      if (!Object.prototype.hasOwnProperty.call(boxes, k)) continue;
      var r = boxes[k].r, ws = boxes[k].w;
      for (var i = 0; i < r.length; i++) {
        var b = r[i];
        if (x >= b[0] - 5 && x <= b[2] + 5 && y >= b[1] - 6 && y <= b[3] + 6) {
          var d = Math.abs((b[0] + b[2]) / 2 - x) + Math.abs((b[1] + b[3]) / 2 - y) * 2;
          if (d < bd) { bd = d; best = { ayah: k, idx: i, box: b, gi: (boxes[k].g || [])[i], w: (boxes[k].w || [])[i] }; }
        }
      }
    }
    if (best) {
      /* a phrase entry owns every word of the phrase: the highlight and the card take the whole
         of it, and a tap on any word of it opens the same entry */
      var pm = phraseMap(page, best.ayah);
      var pe = pm && pm[best.idx];
      if (pe) {
        var rs = boxes[best.ayah].r;
        var u = rs[pe.start].slice();
        for (var q = 1; q < pe.len && pe.start + q < rs.length; q++) {
          u[0] = Math.min(u[0], rs[pe.start + q][0]);
          u[1] = Math.min(u[1], rs[pe.start + q][1]);
          u[2] = Math.max(u[2], rs[pe.start + q][2]);
          u[3] = Math.max(u[3], rs[pe.start + q][3]);
        }
        best.idx = pe.start;
        best.span = pe.len;
        best.gi = pe.gi;
        best.box = u;
        best.w = (boxes[best.ayah].w || []).slice(pe.start, pe.start + pe.len).join(' ');
      }
    }
    return best;
  }


  /* the printed lines of a page, and the page's line pitch, taken from the word boxes themselves */
  var lineCache = {};
  function pageLines(page) {
    var key = String(page);
    if (lineCache[key]) return lineCache[key];
    var d = (WB && WB[key]) || {}, cs = [];
    Object.keys(d).forEach(function (ay) {
      ((d[ay] || {}).r || []).forEach(function (q) { cs.push((q[1] + q[3]) / 2); });
    });
    cs.sort(function (a, b) { return a - b; });
    var rows = [];
    cs.forEach(function (c) {
      var last = rows.length ? rows[rows.length - 1] : null;
      if (last && Math.abs(c - last.c) < 12) last.c = last.c * 0.6 + c * 0.4;
      else rows.push({ c: c });
    });
    var diffs = [];
    for (var i = 1; i < rows.length; i++) diffs.push(rows[i].c - rows[i - 1].c);
    diffs.sort(function (a, b) { return a - b; });
    var out = { pitch: diffs.length ? diffs[Math.floor(diffs.length / 2)] : 0 };
    lineCache[key] = out;
    return out;
  }

  /* how much of the page's ink a card would lie on: another ayah's word counts three times
     this ayah's own, and the card's own word is never counted (it is never under the card) */
  function coverScore(page, selfAyah, L, T, cw, ch) {
    var d = (WB && WB[String(page)]) || {}, s = 0;
    var x0 = L, x1 = L + cw, y0 = T, y1 = T + ch;
    Object.keys(d).forEach(function (ay) {
      var rs = (d[ay] || {}).r;
      if (!rs) return;
      var wgt = (String(ay) === String(selfAyah)) ? 1 : 3;
      for (var j = 0; j < rs.length; j++) {
        var q = rs[j];
        var ax0 = TG.imgLeft + q[0] * TG.k, ax1 = TG.imgLeft + q[2] * TG.k;
        var ay0 = TG.imgTop + q[1] * TG.k, ay1 = TG.imgTop + q[3] * TG.k;
        if (ax0 < x1 - 1 && ax1 > x0 + 1 && ay0 < y1 - 1 && ay1 > y0 + 1) s += wgt;
      }
    });
    return s;
  }

  function build() {
    var wrap = document.getElementById('pgWrap');
    if (!wrap || mark) return;
    var st = document.createElement('style');
    st.textContent = [
      /* a quiet pointer: a soft tint exactly on the word's own ink box, nothing else */
      '.gh-mark{position:absolute;border-radius:5px;pointer-events:none;display:none;z-index:4;',
      'padding:0;margin:0;box-shadow:none;background:rgba(201,154,63,.20);mix-blend-mode:multiply}',
      /* the framed option: a thin gold frame on the word's bounds, no fill, so the ink
         stays exactly as printed */
      '.gh-mark.box{background:transparent;border:1.5px solid #c99a3f;mix-blend-mode:normal}',
      '.gh-card{position:absolute;display:none;flex-direction:column;align-items:center;gap:3px;',
      'padding:6px 11px 7px;border-radius:12px;z-index:6;max-width:240px;',
      'background:linear-gradient(#fffdf6,#fbf6e9);border:1.5px solid #c99a3f;',
      'box-shadow:0 10px 24px rgba(60,44,18,.24)}',
      '.gh-chip{display:flex;align-items:center;gap:4px}',
      /* the reader makes every image inside the page wrap absolute; the card's own images
         are laid out in its row and must not inherit that */
      '.gh-card img,.gh-chip img{position:static !important;max-width:none !important;max-height:none !important}',
      '.gh-chip img.orn{height:20px;width:auto;flex:none;display:block}',
      '.gh-chip img.word{height:24px;width:auto;display:block}',
      '.gh-chip span.gh-wt{font-family:AmiriQuran,"Amiri Quran","Noto Naskh Arabic",serif;font-size:20px;line-height:1.35;color:#221e1c;padding:0 2px;direction:rtl;white-space:nowrap}',
      /* a phone's own long-press menu would cancel the pointer stream half a second in and the
         two-second hold would never complete: the page text neither selects nor calls out */
      '#pgWrap{-webkit-touch-callout:none !important;-webkit-user-select:none !important;user-select:none !important}',
      '.gh-card,.gh-card *{-webkit-touch-callout:none;user-select:none}',
      ':root{--gh-word-h:22px}',
      '.gh-m{font-family:"Amiri Quran","Noto Naskh Arabic",serif;font-size:14.5px;line-height:1.6;',
      'color:#1e1a16;text-align:center;max-height:46px;overflow-y:auto;overscroll-behavior:contain;',
      '-webkit-overflow-scrolling:touch;padding:0 1px 1px}',
      '.gh-m::-webkit-scrollbar{width:3px}',
      '.gh-m::-webkit-scrollbar-thumb{background:rgba(168,128,47,.45);border-radius:3px}'
    ].join('');
    document.head.appendChild(st);

    mark = document.createElement('div');
    mark.className = 'gh-mark';
    card = document.createElement('div');
    card.className = 'gh-card';
    var chip = document.createElement('div');
    chip.className = 'gh-chip';
    var oR = document.createElement('img'); oR.className = 'orn'; oR.src = ORN_R; oR.alt = '';
    oR.width = 15; oR.height = 22;
    var oL = document.createElement('img'); oL.className = 'orn'; oL.src = ORN_L; oL.alt = '';
    oL.width = 17; oL.height = 22;
    chipWord = document.createElement('img'); chipWord.className = 'word'; chipWord.alt = '';
    mtxt = document.createElement('div'); mtxt.className = 'gh-m';
    chipWordText = document.createElement('span'); chipWordText.className = 'gh-wt'; chipWordText.style.display = 'none';
    chip.appendChild(oR); chip.appendChild(chipWord); chip.appendChild(chipWordText); chip.appendChild(oL);
    card.appendChild(chip); card.appendChild(mtxt);
    wrap.appendChild(mark); wrap.appendChild(card);
    /* a tap on the card itself puts it away, and the page under it never sees that tap */
    ['pointerdown', 'pointerup', 'click'].forEach(function (ev) {
      card.addEventListener(ev, function (e) {
        e.stopPropagation();
        e.preventDefault();
        if (ev !== 'pointerdown') hide();
      }, true);
    });
    /* the phone's own menu never opens on the page while the reader is showing */
    document.addEventListener('contextmenu', function (e) {
      var w = document.getElementById('pgWrap');
      if (w && w.contains(e.target)) { e.preventDefault(); }
    }, true);
  }

  /* the word itself, cut out of the page image she is looking at. The page images come from
     a CDN, so a plain canvas would be tainted and refuse getImageData: the crop is taken from
     a CORS copy of the same picture instead. */
  var corsImg = null, corsFor = '';
  function corsPage(src) {
    if (corsFor === src && corsImg && corsImg.complete && corsImg.naturalWidth) return Promise.resolve(corsImg);
    corsFor = src;
    corsImg = new Image();
    corsImg.crossOrigin = 'anonymous';
    var p = new Promise(function (done) {
      corsImg.onload = function () { done(corsImg); };
      corsImg.onerror = function () { done(null); };
    });
    corsImg.src = src;
    return p;
  }

  function wordImage(box, isLast) {
    var img = document.getElementById('tgImg');
    if (!img || !img.naturalWidth) return Promise.resolve(null);
    var src = img.currentSrc || img.src;
    return corsPage(src).then(function (pic) {
      if (!pic || !pic.naturalWidth) return null;
      /* the box is the word's ink inside its printed line, so a mark that sits above the line
         (a maddah, a tanween, the dot of a ب) can lie outside it. The window is therefore wider
         than the box in every direction, and the keep test below is what decides what is the
         word's own ink and what belongs to the line above or to the word beside it. */
      /* the window around the box is narrow on purpose: a wide one reaches into the line above
         and its word rides along in the tile (a card for وَحَبَّ ٱلْحَصِيدِ showed «مُّبَٰرَكًا»). */
      var padX = 10, padY = 14;
      var x0 = Math.max(0, Math.floor(box[0] - padX)), y0 = Math.max(0, Math.floor(box[1] - padY));
      var x1 = Math.min(pic.naturalWidth, Math.ceil(box[2] + padX)), y1 = Math.min(pic.naturalHeight, Math.ceil(box[3] + padY));
      var w = x1 - x0, h = y1 - y0;
      if (w <= 0 || h <= 0) return null;
      var c = document.createElement('canvas');
      c.width = w; c.height = h;
      var ctx = c.getContext('2d');
      ctx.drawImage(pic, x0, y0, w, h, 0, 0, w, h);
      var d = ctx.getImageData(0, 0, w, h), p = d.data, i, x, y;
      /* the ayah's number sits in a medallion just past its last word, and the window above
         reaches far enough to catch it: for the last word of an ayah everything to its left
         is wiped before anything is measured, so the card can never show a medallion */
      if (isLast) {
        var cut = Math.max(0, Math.floor(box[0]) - x0 - 8);
        for (y = 0; y < h; y++) for (x = 0; x < cut; x++) p[(y * w + x) * 4 + 3] = 0;
      }

      /* the box is the word's own ink, so any ink outside it belongs to a neighbour:
         drop every blob that does not reach into the box, then trim to what is left.
         That removes the sliver of the next word without touching a mark of this one. */
      /* a mark is often a blob of its own — a dot, a tanween, a shadda — so "does it touch the
         box" would drop exactly the marks that make the word read. A blob belongs to the word
         when it sits in the word's columns and near the word's own height. */
      var coreX0 = Math.max(0, Math.floor(box[0]) - x0), coreX1 = Math.min(w, Math.ceil(box[2]) - x0);
      var coreY0 = Math.max(0, Math.floor(box[1]) - y0), coreY1 = Math.min(h, Math.ceil(box[3]) - y0);
      /* nothing outside the word's own box may survive: the window is only a hair wider than the
         box, and any ink outside that hair is wiped before anything is measured, so neither the
         line above nor an ayah medallion beside the word can ride into the tile */
      var wx0 = Math.max(0, Math.floor(box[0]) - x0 - 6), wx1 = Math.min(w, Math.ceil(box[2]) - x0 + 6);
      var wy0 = Math.max(0, Math.floor(box[1]) - y0 - 10), wy1 = Math.min(h, Math.ceil(box[3]) - y0 + 10);
      for (y = 0; y < h; y++) for (x = 0; x < w; x++) {
        if (x < wx0 || x > wx1 || y < wy0 || y > wy1) p[(y * w + x) * 4 + 3] = 0;
      }
      var kx0 = Math.max(0, Math.floor(box[0]) - x0 - 5), kx1 = Math.min(w, Math.ceil(box[2]) - x0 + 5);
      var cyB = ((box[1] + box[3]) / 2) - y0, hB = Math.max(box[3] - box[1], 24);
      var ky0 = cyB - hB * 0.5 - 14, ky1 = cyB + hB * 0.5 + 14;
      var seen = new Uint8Array(w * h), stack = [], blobs = [];
      var isInk = function (ix, iy) {
        var k = (iy * w + ix) * 4 + 3;
        var lum = (p[k - 3] * 0.299 + p[k - 2] * 0.587 + p[k - 1] * 0.114);
        return (235 - lum) > 30;
      };
      for (y = 0; y < h; y++) for (x = 0; x < w; x++) {
        var idx = y * w + x;
        if (seen[idx] || !isInk(x, y)) continue;
        var members = [], bx0 = w, bx1 = -1, by0 = h, by1 = -1, core = false;
        stack.push(idx); seen[idx] = 1;
        while (stack.length) {
          var cur = stack.pop(), cx = cur % w, cy = (cur - cx) / w;
          members.push(cur);
          if (cx < bx0) bx0 = cx; if (cx > bx1) bx1 = cx;
          if (cy < by0) by0 = cy; if (cy > by1) by1 = cy;
          if (cx >= coreX0 && cx <= coreX1 && cy >= coreY0 && cy <= coreY1) core = true;
          for (var dy = -1; dy <= 1; dy++) for (var dx = -1; dx <= 1; dx++) {
            var nx = cx + dx, ny = cy + dy;
            if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue;
            var ni = ny * w + nx;
            if (seen[ni] || !isInk(nx, ny)) continue;
            seen[ni] = 1; stack.push(ni);
          }
        }
        var overX = Math.min(bx1, kx1) - Math.max(bx0, kx0);
        var midY = (by0 + by1) / 2;
        /* a blob belongs to this word when it reaches into the word's own columns (a dot, a
           tanween or the head of a tall letter often stands clear of the body) and sits at the
           word's height, not the line above or below */
        /* the word's own strokes may run past the box (the بسملة of الفاتحة is set so that one
           word reaches under the next): any blob that touches the box is the word itself */
        var keep = core || ((overX >= 3) && midY >= ky0 && midY <= ky1 && members.length >= 6);
        blobs.push({ members: members, keep: keep });
      }
      var minX = w, minY = h, maxX = -1, maxY = -1;
      for (i = 0; i < blobs.length; i++) {
        var b = blobs[i];
        for (var m = 0; m < b.members.length; m++) {
          var q = b.members[m], qx = q % w, qy = (q - qx) / w;
          if (!b.keep) { p[q * 4 + 3] = 0; continue; }
          if (qx < minX) minX = qx; if (qx > maxX) maxX = qx;
          if (qy < minY) minY = qy; if (qy > maxY) maxY = qy;
        }
      }
      if (maxX < 0) return null;

      /* ink -> ink colour, with a soft alpha so the marks keep their shape */
      for (i = 0; i < p.length; i += 4) {
        if (!p[i + 3]) continue;
        var lum = (p[i] * 0.299 + p[i + 1] * 0.587 + p[i + 2] * 0.114);
        var a = 235 - lum; if (a < 0) a = 0; if (a > 175) a = 175;
        p[i] = 34; p[i + 1] = 30; p[i + 2] = 28;
        p[i + 3] = Math.round(a / 175 * 255);
      }
      ctx.putImageData(d, 0, 0);

      /* a tight tile: the whole word and its marks, the same margin on every side.
         It never reaches past the word's own columns, so a neighbour's tail can never ride
         along — a tile that read «مر مريج» was the neighbouring word bleeding in. */
      var mg = 5;
      var lx = Math.max(0, Math.floor(box[0]) - x0 - 8), rx = Math.min(w, Math.ceil(box[2]) - x0 + 8);
      var tx = Math.max(lx, minX - mg), ty = Math.max(0, minY - mg);
      var tw = Math.min(rx, maxX + 1 + mg) - tx, th = Math.min(h, maxY + 1 + mg) - ty;
      if (tw <= 0 || th <= 0) return null;
      var out = document.createElement('canvas');
      out.width = tw; out.height = th;
      out.getContext('2d').drawImage(c, tx, ty, tw, th, 0, 0, tw, th);
      return { url: out.toDataURL('image/png'), w: tw, h: th };
    }).catch(function () { return null; });
  }


  /* the word as text, in the app's own mushaf font, with its tashkeel: no picture to cut, so no
     neighbour's ink and no medallion can ever appear in the card */
  function drawWordAsText(text) {
    if (!chipWord || !chipWordText) return;
    chipWord.style.display = 'none';
    chipWord.dataset.kind = '';
    if (!text) { chipWordText.style.display = 'none'; return; }
    chipWordText.textContent = text;
    chipWordText.style.display = 'inline-block';
  }

  function hide() {
    if (ahT) { clearTimeout(ahT); ahT = null; }
    sel = null;
    if (mark) mark.style.display = 'none';
    if (card) card.style.display = 'none';
  }

  var ahT = null;
  function autoHide() {
    if (ahT) clearTimeout(ahT);
    ahT = setTimeout(function () { ahT = null; hide(); }, NOENTRY_MS);
  }

  try { window.ghWordTile = wordImage; } catch (e) {}

  function show(hit, page) {
    build();
    placed = false;
    if (!mark || !card) return;
    var k = TG.k, iL = TG.imgLeft, iT = TG.imgTop;
    if (!k) return;
    lastPage = page;
    var b = hit.box.slice();
    var sp = hit.span || 1;
    if (sp > 1) {
      /* a phrase entry: the card carries the whole printed phrase, not one word of it */
      var list = (WB[String(page)] || {})[hit.ayah];
      if (list && list.r) for (var q = 1; q < sp && hit.idx + q < list.r.length; q++) {
        b[0] = Math.min(b[0], list.r[hit.idx + q][0]);
        b[2] = Math.max(b[2], list.r[hit.idx + q][2]);
        b[1] = Math.min(b[1], list.r[hit.idx + q][1]);
        b[3] = Math.max(b[3], list.r[hit.idx + q][3]);
      }
    }
    var mx = iL + b[0] * k, my = iT + b[1] * k;
    var mw = (b[2] - b[0]) * k, mh = (b[3] - b[1]) * k;
    /* the tint sits on the word's own box, so it can never reach a neighbouring letter */
    var framed = TG.ghMark === 'box';
    mark.className = 'gh-mark' + (framed ? ' box' : '');
    mark.style.display = 'block';
    /* the frame is drawn a hair outside the ink so its line never crosses a mark */
    /* the highlight sits exactly on the word's own ink: no growth, no padding, so it can never
       reach past the letters and touch the card */
    var o = 0;
    mark.style.left = (mx - o) + 'px'; mark.style.top = (my - o) + 'px';
    mark.style.width = (mw + o * 2) + 'px'; mark.style.height = (mh + o * 2) + 'px';

    /* the surah of the printed ayah, never TG.surah: a page can belong to another surah
       than the one the reader was opened on */
    var parts = String(hit.ayah).split(':');
    var su = parseInt(parts[0], 10), ay = parseInt(parts[1], 10);
    var hasEntry = (hit.gi != null && hit.gi >= 0);
    if (!GH) {
      /* the meaning file has not arrived (a slow first load or a failed fetch): say nothing yet
         and fill it in when it lands, rather than telling her the word has no meaning */
      mtxt.textContent = '…';   /* still arriving: not the same as «no meaning» */
      loadGH().then(function () {
        if (sel && sel.page === page && sel.ayah === hit.ayah && sel.idx === hit.idx) {
          var m2 = hasEntry ? (meaningOf(su, ay, hit.gi) || '') : '';
          mtxt.textContent = m2 || MISSING;
          if (!m2) autoHide();
        }
      });
    } else {
      var m1 = hasEntry ? (meaningOf(su, ay, hit.gi) || '') : '';
      mtxt.textContent = m1 || MISSING;
      /* a card with a meaning stays until she taps it; one that says «لا يوجد» takes itself away */
      if (!m1) autoHide(); else if (ahT) { clearTimeout(ahT); ahT = null; }
    }
    /* the card is on screen the instant the hold completes: it never waits for a picture or a
       file, and the word's tile and the meaning fill in the moment they arrive */
    card.style.display = 'flex';
    card.style.visibility = 'visible';

    /* the tile of the previous card must never stand in for this one while the new crop is made */
    try { chipWord.removeAttribute('src'); chipWord.style.display = 'none'; chipWord.dataset.kind = ''; } catch (e) {}
    /* the audit could not confirm this box: the word is drawn as text rather than risk a wrong crop */
    var untrusted = false;
    try {
      var lst0 = (WB[String(page)] || {})[hit.ayah];
      untrusted = !!(lst0 && lst0.x);
    } catch (e) {}
    var wordText = hit.w || '';
    if (sp > 1) {
      /* a phrase entry: the card carries the whole printed phrase */
      var lstp = (WB[String(page)] || {})[hit.ayah];
      if (lstp && lstp.w) {
        var parts2 = [];
        for (var q2 = 0; q2 < sp && hit.idx + q2 < lstp.w.length; q2++) parts2.push(lstp.w[hit.idx + q2]);
        if (parts2.length) wordText = parts2.join(' ');
      }
    }
    if (WORD_AS_TEXT || untrusted) { drawWordAsText(wordText); place(); }
    var lastOfAyah = false;
    (function () {
      var lst = (WB[String(page)] || {})[hit.ayah];
      if (lst && lst.r) lastOfAyah = (hit.idx + (hit.span || 1) - 1) >= lst.r.length - 1;
    })();
    /* tonight the card draws the word as text in the mushaf's own font, with its tashkeel: no crop
       can then show a neighbour's ink, a medallion, or a sliver. The picture path stays behind this
       switch for the day the per-page line table is finished. */
    if (WORD_AS_TEXT) { place(); return; }
    wordImage(b, lastOfAyah).then(function (im) {
      /* a crop that came out as a sliver is worse than no crop: the word is then drawn as text
         in the mushaf's own font, with its tashkeel, at the same size between the ornaments */
      /* degenerate: nothing came back, or the tile is far shorter than the printed word's own
         box, which is what a sliver looks like */
      var bh = (b[3] - b[1]);
      if (!im || im.w < 12 || im.h < 16 || im.h < bh * 0.42) { drawWordAsText(hit.w); place(); return; }
      if (im) {
        chipWord.dataset.kind = 'tile';
        chipWord.src = im.url;
        chipWord.width = im.w;
        chipWord.height = im.h;
        chipWord.style.display = 'block';
        /* the word sits small in the card: about 70% of what it used to be, so the meaning
           and the word stay one quiet block */
        chipWord.style.height = WORD_H + 'px';
        chipWord.style.width = (WORD_H * im.w / im.h) + 'px';
      } else {
        chipWord.style.display = 'none';
      }
      place();
    }).catch(function () { place(); });
    place();

    function place() {
      var wrap = document.getElementById('pgWrap');
      if (!wrap) return;
      /* the card is capped before it is measured, so it can never be wider than the page */
      card.style.maxWidth = Math.min(240, wrap.clientWidth - 20) + 'px';
      var cw = card.offsetWidth, ch = card.offsetHeight;
      var W = wrap.clientWidth, H = wrap.clientHeight, pad = 6, gap = 6;
      /* the printed line the word sits in: its height is the page's own line pitch, read from
         the word boxes of this page, not guessed from one word's ink */
      var pg2 = pageLines(page);
      var pitch = pg2.pitch || (mh * 1.6);
      var cyI = (b[1] + b[3]) / 2;
      var lineTop = iT + (cyI - pitch * 0.5) * k;
      var lineBot = iT + (cyI + pitch * 0.5) * k;
      /* the card clears that whole line, then goes wherever it covers the least of the page:
         another ayah's words weigh three times this ayah's own, because a card lying over a
         neighbouring ayah reads as that ayah's meaning */
      /* تحت الكلمة: الكارت بيقعد تحتها على طول، ومتزقّم معاها على اليمين (اتجاه القراءة).
         لو مفيش مكان تحتها (آخر سطور الصفحة) يطلع فوقها، وفي الحالتين جوه الصفحة. */
      var L2 = Math.min(Math.max(pad, mx + mw - cw), Math.max(pad, W - cw - pad));
      var T2 = lineBot + gap;
      if (T2 + ch > H - pad) {
        T2 = lineTop - gap - ch;
        if (T2 < pad) T2 = Math.max(pad, H - ch - pad);
      }
      card.style.left = L2 + 'px';
      card.style.top = T2 + 'px';
      card.style.visibility = 'visible';
      if (!placed) { placed = true; requestAnimationFrame(place); }
    }
  }

  /* ---- the hold ---------------------------------------------------------
     A light tap is the reader's, not ours: it selects the ayah, opens its tafsir or turns the page.
     The card belongs to a two-second hold on a word, the copy to a four-second hold on an ayah.
     One delegated listener set on the document, nothing lying over the page: the word is hit-tested
     against the boxes of the page that is on screen at the moment the hold completes, so a page
     turn during the press cannot produce a card for the wrong word.
     A phone cancels the pointer stream for reasons of its own (callout menu, a scroll starting,
     its own long press). None of that ends a hold: it ends when the finger lifts or really
     travels. */
  var WORD_AS_TEXT = true;
  var WORD_H = 22;   /* the word is drawn as text, not cut out of the page picture */
  /* the card opens at 1.2s; the copy waits 3s so a hold that opens a card never copies the ayah */
  var HOLD = 1200, COPY_AT = 3000, TRAVEL = 12, TAP_MS = 300, SWALLOW_MS = 500;
  var chipWordText = null;
  var hT = null, cT = null, sx = 0, sy = 0, sAt = 0, running = false, swallowUntil = 0;
  var copied = false, cardAtPress = false;

  function stopHold() {
    if (hT) { clearTimeout(hT); hT = null; }
    if (cT) { clearTimeout(cT); cT = null; }
    running = false;
  }

  function swallowNow() { return Date.now() < swallowUntil; }
  function swallow(e) {
    swallowUntil = Date.now() + SWALLOW_MS;
    try { e.stopPropagation(); } catch (x) {}
    try { e.preventDefault(); } catch (x) {}
  }

  function cardOpen() { return !!(sel && card && card.style.display !== 'none'); }

  /* the word under a point, measured now */
  function hitAt(x, y) {
    if (typeof TG === 'undefined' || !TG.open || !TG.k) return null;
    var wrap = document.getElementById('pgWrap');
    if (!wrap) return null;
    var r = wrap.getBoundingClientRect();
    if (x < r.left || x > r.right || y < r.top || y > r.bottom) return null;
    if (!WB) { loadWB(); return null; }
    var page = TG.page;
    var hit = wordAt(page, (x - r.left - TG.imgLeft) / TG.k, (y - r.top - TG.imgTop) / TG.k);
    if (!hit) return null;
    return { hit: hit, page: page };
  }

  function toggleCard(hit, page) {
    if (sel && sel.page === page && sel.ayah === hit.ayah && sel.idx === hit.idx) { hide(); return; }
    sel = { page: page, ayah: hit.ayah, idx: hit.idx };
    show(hit, page);
  }

  function doCopy(a) {
    if (copied) return;
    if (typeof TG !== 'undefined' && TG.playing) return;   /* nothing copies while the voice runs */
    copied = true;
    try { if (typeof window.copyAyah === 'function') window.copyAyah(a.s, a.a); } catch (e) {}
    document.dispatchEvent(new Event('ghcopy'));
  }

  function beginPress(x, y) {
    var now = Date.now();
    /* one press arrives as pointerdown and again as touchstart: that is the same finger */
    if (running && now - sAt < 350 && Math.abs(x - sx) + Math.abs(y - sy) < 16) return;
    stopHold();
    copied = false;
    sx = x; sy = y; sAt = now;
    cardAtPress = cardOpen();
    /* a press while a card is open puts the card away and does nothing else: it never falls
       through to the page, so a tap on the card cannot open the tafsir */
    swallowUntil = cardAtPress ? Date.now() + 60000 : 0;
    running = true;
    if (typeof TG === 'undefined' || !TG.open || !TG.k) { return; }
    if (window.PTS && window.PTS.on) return;      /* تسميع owns the page */
    var wrap = document.getElementById('pgWrap');
    if (!wrap) return;
    var r = wrap.getBoundingClientRect();
    if (x < r.left || x > r.right || y < r.top || y > r.bottom) return;
    if (!WB) { loadWB(); return; }
    hT = setTimeout(fireHold, HOLD);
    cT = setTimeout(fireCopy, COPY_AT);
  }

  function fireHold() {
    hT = null;
    if (!running) return;
    var at = hitAt(sx, sy);
    /* a word the book does not gloss opens nothing: a card that says «لا يوجد معنى» is worse
       than no card at all */
    if (!at) { if (!cardAtPress) swallowUntil = 0; return; }
    swallowUntil = Date.now() + 60000;            /* the lift belongs to the card, not the page */
    cardAtPress = false;                          /* the hold consumed this press: the lift must
                                                     not put away the card the hold just opened */
    toggleCard(at.hit, at.page);
  }

  function fireCopy() {
    cT = null;
    if (!running) return;
    var a = null;
    try { if (typeof window.tgHitAyah === 'function') a = window.tgHitAyah(sx, sy); } catch (e) {}
    if (!a) return;
    swallowUntil = Date.now() + 60000;
    cardAtPress = false;
    doCopy(a);
  }

  function endPress() {
    var held = sAt ? Date.now() - sAt : 0;
    var was = running;
    stopHold();
    if (!was) return;
    if (cardAtPress) hide();                      /* the card goes away, nothing else happens */
    if (swallowNow()) swallowUntil = Date.now() + SWALLOW_MS;   /* keep the click from landing */
    else if (held < TAP_MS) swallowUntil = 0;      /* a quick tap is the app's, exactly as before */
    cardAtPress = false;
  }

  function travel(x, y) {
    if (!running) return;
    var dx = x - sx, dy = y - sy;
    if (Math.sqrt(dx * dx + dy * dy) > TRAVEL) stopHold();   /* a swipe, not a hold */
  }

  document.addEventListener('pointerdown', function (e) {
    if (e.button && e.button !== 0) return;
    beginPress(e.clientX, e.clientY);
  }, { capture: true, passive: true });

  /* touch fallback always on: some phones deliver a touch stream and never a pointer stream */
  document.addEventListener('touchstart', function (e) {
    var t = e.touches && e.touches[0];
    if (t) beginPress(t.clientX, t.clientY);
  }, { capture: true, passive: true });

  document.addEventListener('pointermove', function (e) { travel(e.clientX, e.clientY); }, true);
  document.addEventListener('touchmove', function (e) {
    var t = e.touches && e.touches[0];
    if (t) travel(t.clientX, t.clientY);
  }, { capture: true, passive: true });

  window.addEventListener('pointerup', function (e) {
    if (swallowNow()) swallow(e);
    endPress();
  }, { capture: true, passive: false });
  window.addEventListener('touchend', function (e) {
    if (swallowNow()) swallow(e);
    endPress();
  }, { capture: true, passive: false });
  window.addEventListener('click', function (e) {
    if (swallowNow()) swallow(e);
  }, { capture: true, passive: false });

  /* a cancel is the browser's, not the finger's: the hold goes on regardless */
  ['pointercancel', 'touchcancel', 'contextmenu'].forEach(function (ev) {
    document.addEventListener(ev, function (e) {
      var w = document.getElementById('pgWrap');
      if (w && w.contains(e.target)) { try { e.preventDefault(); } catch (x) {} }
    }, { capture: true, passive: false });
  });

  /* the copy has happened: the card steps aside */
  document.addEventListener('ghcopy', function () { copied = true; hide(); }, true);

  /* a new page or leaving the reader puts the card away */
  setInterval(function () {
    if (typeof TG === 'undefined') return;
    if (!TG.open) { if (sel) hide(); return; }
    if (TG.page !== lastPage) { lastPage = TG.page; if (sel) hide(); }
  }, 400);

  loadGH();
  loadWB();
})();
