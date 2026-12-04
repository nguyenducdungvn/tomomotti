// Tò Mò Một Tí · tìm kiếm hỏi đáp (không phân biệt dấu). Dữ liệu: data/hoi-dap.json do tools/lap-muc-luc.py tạo.
(function () {
  var ROOT = document.currentScript.dataset.root || '';
  function bd(s) { return (s || '').toLowerCase().normalize('NFD').replace(/đ/g, 'd').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, ' ').trim(); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var data = null, wait = [];
  fetch(ROOT + 'data/hoi-dap.json').then(function (r) { return r.json(); }).then(function (j) {
    j.bai.forEach(function (b) { b._t = bd(b.t); b._g = bd(b.g.join(' ')); });
    data = j; wait.forEach(function (f) { f(j); });
  });
  function ready(f) { data ? f(data) : wait.push(f); }
  function tim(q, cat) {
    var tk = bd(q).split(' ').filter(Boolean), L = data.bai.filter(function (b) { return !cat || b.c === cat; });
    if (!tk.length) return L;
    function sc(b, need) {
      var s = 0, hit = 0;
      tk.forEach(function (t) {
        var re = new RegExp('(^| )' + t), a = 0;
        if (re.test(b._t)) a += 6; else if (b._t.indexOf(t) >= 0) a += 3;
        if (re.test(b._g)) a += 4;
        if (re.test(b.k)) a += 2; else if (t.length > 2 && b.k.indexOf(t) >= 0) a += 1;
        if (a) hit++; s += a;
      });
      if (need && hit < tk.length) return 0;
      if (b._t.indexOf(tk.join(' ')) >= 0) s += 8;
      return s;
    }
    var r = L.map(function (b) { return [sc(b, true), b]; }).filter(function (x) { return x[0]; });
    if (!r.length) r = L.map(function (b) { return [sc(b, false), b]; }).filter(function (x) { return x[0]; });
    return r.sort(function (a, b) { return b[0] - a[0] || (b[1].n > a[1].n ? 1 : -1); }).map(function (x) { return x[1]; });
  }
  function hl(t, q) {
    var tk = bd(q).split(' ').filter(function (x) { return x.length > 1; }); if (!tk.length) return esc(t);
    var out = '';
    // đánh dấu theo vị trí ký tự gốc
    var plain = '';
    for (var k = 0; k < t.length; k++) { var c = t[k].toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd'); plain += c.charAt(0) || ' '; }
    var mark = new Array(t.length).fill(false);
    tk.forEach(function (w) { var p = 0; while ((p = plain.indexOf(w, p)) >= 0) { if (p === 0 || !/[a-z0-9]/.test(plain[p - 1])) for (var j = p; j < p + w.length; j++) mark[j] = true; p += w.length; } });
    for (var k2 = 0; k2 < t.length; k2++) { if (mark[k2] && (k2 === 0 || !mark[k2 - 1])) out += '<mark>'; out += esc(t[k2]); if (mark[k2] && (k2 === t.length - 1 || !mark[k2 + 1])) out += '</mark>'; }
    return out;
  }
  function card(b, q) {
    return '<a class="card" href="' + ROOT + b.u + '"><div class="em">' + b.e + '</div><div><div class="q">' + hl(b.t, q) + (b.a ? ' <span class="age">18+</span>' : '') +
      '</div><div class="s">' + esc(b.c) + ' · ' + esc(b.d.slice(0, 120)) + (b.d.length > 120 ? '…' : '') + '</div></div></a>';
  }
  window.TMMT = { ready: ready, tim: tim, card: card, bd: bd };
  // Ô tìm kiếm nhanh (trang chủ): <form class="tim" data-live="#kq">
  document.querySelectorAll('form.tim[data-live]').forEach(function (f) {
    var inp = f.querySelector('input'), box = document.querySelector(f.dataset.live), max = +(f.dataset.max || 6);
    function go() {
      var q = inp.value.trim(); if (!q) { box.innerHTML = ''; return; }
      ready(function () {
        var r = tim(q);
        box.innerHTML = r.length ? r.slice(0, max).map(function (b) { return card(b, q); }).join('') +
          (r.length > max ? '<a class="btn o" href="' + ROOT + 'hoi-dap.html?q=' + encodeURIComponent(q) + '">Xem cả ' + r.length + ' kết quả →</a>' : '')
          : '<div class="none">Chưa có bài nào về “' + esc(q) + '”. <a href="https://www.facebook.com/groups/tomomottivn" target="_blank" rel="noopener">Gửi câu hỏi này vào Nhóm</a>, biết đâu nó thành bài tiếp theo.</div>';
      });
    }
    inp.addEventListener('input', go); f.addEventListener('submit', function (e) { if (box) { e.preventDefault(); go(); } });
  });
})();
