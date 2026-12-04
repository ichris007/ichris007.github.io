/* ============================================================
   share.js — 社交分享组件（5 个页面共用）
   ------------------------------------------------------------
   用法：页面里先定义 window.LIFEIN_SHARE 再引入本文件
     window.LIFEIN_SHARE = {
       slug: 'lifein-os',        // 对应 assets/share/og-<slug>.jpg
       slot: '.toolbar',         // 按钮注入位置
       style: 'icon',            // pill | icon
       title: '...', desc: '...'
     }
   提供：复制链接 / 系统分享 / 微博 / X / 邮件 / 微信二维码 / 生成海报
   ============================================================ */
(function () {
  'use strict';

  var cfg = window.LIFEIN_SHARE || {};
  var slug = cfg.slug || 'home';
  var pageUrl = cfg.url || (location.origin + location.pathname);
  var pageTitle = cfg.title || document.title;
  var pageDesc = cfg.desc || (document.querySelector('meta[name="description"]') || {}).content || '';
  var coverSrc = cfg.cover || ('/assets/share/cover-' + slug + '.jpg');
  var qrSrc = cfg.qr || ('/assets/share/qr-' + slug + '.png');
  var posterTitle = cfg.posterTitle || pageTitle;
  var slotSel = cfg.slot || '[data-share-slot]';
  var variant = cfg.style === 'icon' ? 'icon' : 'pill';

  function enc(s) { return encodeURIComponent(s || ''); }
  function shortUrl() { return pageUrl.replace(/^https?:\/\//, '').replace(/\/$/, ''); }

  /* ---------- 触发按钮 ---------- */
  var slot = document.querySelector(slotSel);
  if (!slot) return;

  var btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'share-root share-btn share-btn--' + variant;
  btn.setAttribute('aria-haspopup', 'dialog');
  btn.setAttribute('aria-expanded', 'false');
  btn.setAttribute('title', '分享这一页');
  btn.innerHTML =
    '<span class="share-ico" aria-hidden="true">' +
    '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M12 3v13"/><path d="m7 8 5-5 5 5"/><path d="M5 14v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5"/></svg>' +
    '</span>' +
    (variant === 'pill' ? '<span class="share-label">分享</span>' : '');
  btn.setAttribute('aria-label', '分享这一页');
  if (cfg.prepend) slot.insertBefore(btn, slot.firstChild);
  else slot.appendChild(btn);

  /* ---------- 面板 ---------- */
  var dlg = document.createElement('dialog');
  dlg.className = 'share-root share-dialog';
  dlg.setAttribute('aria-label', '分享这一页');
  dlg.innerHTML = [
    '<div class="share-head"><strong>分享这一页</strong>',
    '<button type="button" class="share-close" aria-label="关闭分享面板">&times;</button></div>',
    '<p class="share-url">' + shortUrl() + '</p>',
    '<div class="share-grid">',
    '<button type="button" class="share-item" data-act="copy">',
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/></svg>',
    '<span>复制链接</span></button>',
    '<button type="button" class="share-item" data-act="system" hidden>',
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12"/><path d="m7 8 5-5 5 5"/><path d="M5 15v4a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-4"/></svg>',
    '<span>系统分享</span></button>',
    '<a class="share-item" data-act="weibo" target="_blank" rel="noopener">',
    '<span class="share-glyph" aria-hidden="true">微</span><span>微博</span></a>',
    '<a class="share-item" data-act="x" target="_blank" rel="noopener">',
    '<span class="share-glyph" aria-hidden="true">X</span><span>X</span></a>',
    '<a class="share-item" data-act="mail">',
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
    '<span>邮件</span></a>',
    '</div>',
    '<div class="share-wx"><img alt="在微信中打开这一页" src="' + qrSrc + '">',
    '<p>微信扫码打开，或长按识别二维码</p></div>',
    '<button type="button" class="share-poster-btn">',
    '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="m3 16 5-4 4 3 3-2 6 5"/><circle cx="8.5" cy="9" r="1.4"/></svg>',
    '<span>生成分享海报</span></button>',
    '<p class="share-note" role="status" aria-live="polite"></p>',
    '<div class="share-poster-view" hidden></div>'
  ].join('');
  document.body.appendChild(dlg);

  var note = dlg.querySelector('.share-note');
  var posterView = dlg.querySelector('.share-poster-view');
  var posterBtn = dlg.querySelector('.share-poster-btn');

  function open() {
    btn.setAttribute('aria-expanded', 'true');
    if (typeof dlg.showModal === 'function') dlg.showModal();
    else dlg.setAttribute('open', '');
  }
  function close() {
    btn.setAttribute('aria-expanded', 'false');
    if (dlg.open) dlg.close();
    else dlg.removeAttribute('open');
  }

  btn.addEventListener('click', open);
  dlg.querySelector('.share-close').addEventListener('click', close);
  dlg.addEventListener('close', function () {
    btn.setAttribute('aria-expanded', 'false');
    btn.focus();
  });
  dlg.addEventListener('click', function (e) {
    if (e.target !== dlg) return;
    var r = dlg.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) close();
  });

  /* ---------- 复制 ---------- */
  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).then(function () { return true; }).catch(fallback);
    }
    return Promise.resolve(fallback());
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;top:-1000px;opacity:0';
      document.body.appendChild(ta);
      ta.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
      document.body.removeChild(ta);
      return ok;
    }
  }

  /* ---------- 平台直链 ---------- */
  var weibo = dlg.querySelector('[data-act="weibo"]');
  var xLink = dlg.querySelector('[data-act="x"]');
  var mail = dlg.querySelector('[data-act="mail"]');
  weibo.href = 'https://service.weibo.com/share/share.php?url=' + enc(pageUrl) + '&title=' + enc(pageTitle);
  xLink.href = 'https://x.com/intent/post?text=' + enc(pageTitle) + '&url=' + enc(pageUrl);
  mail.href = 'mailto:?subject=' + enc(pageTitle) + '&body=' + enc(pageDesc + '\n\n' + pageUrl);

  /* ---------- 事件 ---------- */
  dlg.addEventListener('click', function (e) {
    var el = e.target.closest('[data-act]');
    if (!el) return;
    var act = el.getAttribute('data-act');
    if (act === 'copy') {
      copyText(pageUrl).then(function (ok) {
        note.textContent = ok ? '链接已复制' : '复制失败，请手动选择链接';
      });
    } else if (act === 'system') {
      navigator.share({ title: pageTitle, text: pageDesc, url: pageUrl }).catch(function () {});
    }
  });

  var systemBtn = dlg.querySelector('[data-act="system"]');
  var sysOK = false;
  if (navigator.share) {
    if (navigator.canShare) {
      try { sysOK = !!navigator.canShare({ url: pageUrl }); } catch (err) { sysOK = false; }
    } else {
      sysOK = true;
    }
  }
  systemBtn.hidden = !sysOK;
  if (!sysOK) dlg.querySelector('.share-grid').classList.add('share-grid--four');

  /* ---------- 海报：手机端可读的大字排版 ---------- */
  var PW = 1080, PH = 1440;

  function loadImage(src) {
    return new Promise(function (resolve, reject) {
      var im = new Image();
      im.onload = function () { resolve(im); };
      im.onerror = reject;
      im.src = src;
    });
  }

  function readColor(name, fallback) {
    var v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    return v || fallback;
  }

  function wrapText(ctx, text, maxWidth, maxLines) {
    var lines = [], line = '';
    for (var i = 0; i < text.length; i++) {
      var ch = text[i];
      if (ctx.measureText(line + ch).width > maxWidth && line) {
        lines.push(line);
        line = ch;
        if (lines.length === maxLines) return lines;
      } else {
        line += ch;
      }
    }
    if (line && lines.length < maxLines) lines.push(line);
    return lines;
  }

  function roundRect(g, x, y, w, h, r) {
    g.beginPath();
    g.moveTo(x + r, y);
    g.arcTo(x + w, y, x + w, y + h, r);
    g.arcTo(x + w, y + h, x, y + h, r);
    g.arcTo(x, y + h, x, y, r);
    g.arcTo(x, y, x + w, y, r);
    g.closePath();
  }

  function drawPreview(g, img, x, y, w, h) {
    var scale = Math.max(w / img.width, h / img.height);
    var dw = img.width * scale, dh = img.height * scale;
    g.save();
    roundRect(g, x, y, w, h, 18);
    g.clip();
    g.drawImage(img, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
    g.restore();
  }

  function makePoster() {
    note.textContent = '正在生成…';
    return Promise.all([loadImage(coverSrc), loadImage(qrSrc), document.fonts ? document.fonts.ready : Promise.resolve()])
      .then(function (res) {
        var shot = res[0], qr = res[1];
        var bg = readColor('--bg', '#faf9f7');
        var ink = readColor('--ink', '#161719');
        var muted = readColor('--muted', '#6f6f6f');
        var accent = readColor('--accent', readColor('--orange', '#bd623d'));
        var line = readColor('--line', readColor('--border', 'rgba(128,128,128,.25)'));

        var c = document.createElement('canvas');
        c.width = PW; c.height = PH;
        var g = c.getContext('2d');

        var sans = '"PingFang SC","Hiragino Sans GB","Microsoft YaHei",sans-serif';
        var serif = 'Georgia,"Songti SC","STSong",serif';

        g.fillStyle = bg;
        g.fillRect(0, 0, PW, PH);
        g.fillStyle = accent;
        g.fillRect(0, 0, PW, 14);

        // 品牌标识
        g.fillStyle = ink;
        g.font = '600 46px ' + serif;
        g.fillText('Lifein.', 80, 108);
        g.fillStyle = accent;
        g.fillRect(80, 132, 72, 5);

        // 主标题：大字号，缩到手机宽度后仍可读
        g.fillStyle = ink;
        g.font = '600 74px ' + serif;
        var titleLines = wrapText(g, posterTitle, PW - 160, 2);
        var ty = 250;
        titleLines.forEach(function (ln) {
          g.fillText(ln, 80, ty);
          ty += 94;
        });

        // 一句话定位：同样放大，不再依赖截图里的小字
        g.fillStyle = muted;
        g.font = '400 38px ' + sans;
        var descLines = wrapText(g, pageDesc, PW - 160, 4);
        var dy = ty + 28;
        descLines.forEach(function (ln) {
          g.fillText(ln, 80, dy);
          dy += 56;
        });

        // 网页截图降级为预览卡片，只作视觉佐证
        var cardY = Math.max(650, dy + 28);
        var cardH = 360;
        drawPreview(g, shot, 80, cardY, PW - 160, cardH);
        g.strokeStyle = line;
        g.lineWidth = 2;
        roundRect(g, 80, cardY, PW - 160, cardH, 18);
        g.stroke();

        // 底部：二维码与域名
        g.strokeStyle = line;
        g.lineWidth = 1;
        g.beginPath();
        g.moveTo(80, 1100);
        g.lineTo(PW - 80, 1100);
        g.stroke();

        g.fillStyle = '#ffffff';
        roundRect(g, 80, 1140, 244, 244, 16);
        g.fill();
        g.drawImage(qr, 92, 1152, 220, 220);

        g.fillStyle = ink;
        g.font = '500 44px ' + serif;
        g.fillText('lifein.vip', 366, 1224);
        g.fillStyle = muted;
        g.font = '400 32px ' + sans;
        g.fillText('扫码打开 · 长按识别', 366, 1286);
        g.fillStyle = accent;
        g.fillRect(366, 1320, 60, 4);

        return c.toDataURL('image/jpeg', 0.9);
      });
  }

  posterBtn.addEventListener('click', function () {
    if (posterBtn.disabled) return;
    posterBtn.disabled = true;
    makePoster().then(function (dataUrl) {
      note.textContent = '长按图片保存，或点下方下载';
      posterView.innerHTML =
        '<img alt="' + pageTitle + ' 的分享海报" src="' + dataUrl + '">' +
        '<p>长按图片保存到相册，或点击下载</p>' +
        '<a class="share-dl" download="lifein-' + slug + '.jpg" href="' + dataUrl + '">下载海报</a>';
      posterView.hidden = false;
      posterBtn.querySelector('span').textContent = '重新生成海报';
      posterBtn.disabled = false;
    }).catch(function () {
      note.textContent = '海报生成失败，请刷新后重试';
      posterBtn.disabled = false;
    });
  });
})();
