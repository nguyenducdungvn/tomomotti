// Tò Mò Một Tí · minh hoạ tương tác dùng chung cho bài Hỏi đáp
// Mỗi khối: <div class="wg" data-k="bars|slider|pick|steps|sleep|grow"><script type="application/json">{...}</script></div>
(function () {
  var css = '.wg{background:var(--cd);border:1px solid var(--bd);border-radius:16px;padding:16px;margin:14px 0;overflow:hidden}' +
    '.wg h4{margin:0 0 8px;font-size:17px}.wg .nt{font-size:14px;opacity:.8;margin:6px 0 0}' +
    '.wg .tb{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 12px}.wg .tb button{border:2px solid var(--bd);background:var(--bg);color:var(--tx);border-radius:99px;padding:7px 12px;font:inherit;font-size:14px;cursor:pointer}' +
    '.wg .tb button.on{border-color:var(--ac);background:var(--ac);color:#fff}' +
    '.wg .br{display:grid;grid-template-columns:minmax(90px,32%) 1fr;gap:8px;align-items:center;margin:7px 0;font-size:14px}' +
    '.wg .bt{background:var(--bg);border-radius:8px;height:26px;position:relative;overflow:hidden}' +
    '.wg .bf{height:100%;border-radius:8px;transition:width .5s;background:var(--ac2)}.wg .bv{position:absolute;left:8px;top:3px;font-weight:700;font-size:13px}' +
    '.wg input[type=range]{width:100%;accent-color:var(--ac);height:34px}.wg .big{font-size:26px;font-weight:800;margin:4px 0}' +
    '.wg .cardx{background:var(--hi);border-radius:12px;padding:12px;margin-top:8px;font-size:15px;line-height:1.55}' +
    '.wg .mt{display:grid;grid-template-columns:110px 1fr 40px;gap:8px;align-items:center;font-size:13px;margin:5px 0}' +
    '.wg .nav{display:flex;justify-content:space-between;align-items:center;margin-top:10px}.wg .nav button{border:2px solid var(--bd);background:var(--bg);color:var(--tx);border-radius:10px;padding:8px 14px;font:inherit;cursor:pointer}' +
    '.wg .dots{display:flex;gap:4px;flex-wrap:wrap;justify-content:center}.wg .dots i{width:9px;height:9px;border-radius:50%;background:var(--bd)}.wg .dots i.on{background:var(--ac)}' +
    '.wg .zone{height:14px;border-radius:7px;display:flex;overflow:hidden;margin:6px 0 2px}.wg .zone span{height:100%}' +
    '.wg .pin{position:relative;height:16px}.wg .pin b{position:absolute;top:0;transform:translateX(-50%);font-size:13px}' +
    '.wg svg{max-width:100%;height:auto;display:block;margin:6px auto}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  function el(t, c, h) { var e = document.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; }
  function fmt(v) { return (Math.round(v * 10) / 10).toLocaleString('vi-VN'); }

  var K = {};
  // Cột so sánh: groups × metrics, nút chọn chỉ số
  K.bars = function (b, d) {
    var tb = el('div', 'tb'), box = el('div'), nt = el('p', 'nt');
    b.appendChild(tb); b.appendChild(box); b.appendChild(nt);
    function show(i) {
      var m = d.metrics[i], mx = 0;
      [].forEach.call(tb.children, function (x, j) { x.classList.toggle('on', j === i); });
      d.groups.forEach(function (g) { mx = Math.max(mx, g.v[i]); });
      box.innerHTML = '';
      d.groups.forEach(function (g) {
        var r = el('div', 'br'); r.appendChild(el('div', '', g.l));
        var t = el('div', 'bt'), f = el('div', 'bf'); f.style.width = '0'; if (g.c) f.style.background = g.c;
        t.appendChild(f); t.appendChild(el('span', 'bv', fmt(g.v[i]) + ' ' + (m.u || ''))); r.appendChild(t); box.appendChild(r);
        setTimeout(function () { f.style.width = (mx ? Math.max(3, g.v[i] / mx * 100) : 0) + '%'; }, 30);
      });
      nt.innerHTML = m.n || d.n || '';
    }
    d.metrics.forEach(function (m, i) { var x = el('button', '', m.l); x.onclick = function () { show(i); }; tb.appendChild(x); });
    show(0);
  };
  // Thanh trượt: giá trị rơi vào vùng nào
  K.slider = function (b, d) {
    var lab = el('div', '', d.label), big = el('div', 'big'), r = el('input');
    r.type = 'range'; r.min = d.min; r.max = d.max; r.step = d.step || 1; r.value = d.v0 != null ? d.v0 : d.min;
    var zb = el('div', 'zone'), span = d.max - d.min, prev = d.min;
    d.zones.forEach(function (z) { var s = el('span'); s.style.width = ((Math.min(z.to, d.max) - prev) / span * 100) + '%'; s.style.background = z.c; zb.appendChild(s); prev = z.to; });
    var card = el('div', 'cardx');
    b.appendChild(lab); b.appendChild(big); b.appendChild(r); b.appendChild(zb); b.appendChild(card);
    if (d.n) b.appendChild(el('p', 'nt', d.n));
    function upd() {
      var v = +r.value, z = d.zones[d.zones.length - 1];
      for (var i = 0; i < d.zones.length; i++) if (v <= d.zones[i].to) { z = d.zones[i]; break; }
      big.innerHTML = fmt(v) + ' ' + (d.u || '') + ' <span style="font-size:15px;color:' + z.c + '">● ' + z.l + '</span>';
      var extra = '';
      if (d.calc) d.calc.forEach(function (c) { extra += '<br>▸ ' + c.l + ': <b>' + fmt(v * c.k + (c.b || 0)) + ' ' + (c.u || '') + '</b>'; });
      card.innerHTML = z.t + extra;
    }
    r.oninput = upd; upd();
  };
  // Chọn mục: nút → thẻ giải thích + thước đo
  K.pick = function (b, d) {
    var tb = el('div', 'tb'), card = el('div', 'cardx');
    b.appendChild(tb); if (d.svg) b.appendChild(el('div', '', d.svg)); b.appendChild(card);
    if (d.n) b.appendChild(el('p', 'nt', d.n));
    function show(i) {
      var it = d.items[i];
      [].forEach.call(tb.children, function (x, j) { x.classList.toggle('on', j === i); });
      var h = '<b>' + it.l + '</b><br>' + it.t;
      if (it.m) {
        h += '<div style="margin-top:8px">';
        for (var k in it.m) h += '<div class="mt"><span>' + k + '</span><div class="bt" style="height:12px"><div class="bf" style="width:' + it.m[k] * 20 + '%"></div></div><span>' + it.m[k] + '/5</span></div>';
        h += '</div>';
      }
      card.innerHTML = h;
      if (d.svg) b.querySelectorAll('[data-p]').forEach(function (p) { p.style.opacity = (+p.dataset.p === i) ? 1 : .35; });
    }
    d.items.forEach(function (it, i) { var x = el('button', '', it.l); x.onclick = function () { show(i); }; tb.appendChild(x); });
    b.querySelectorAll('[data-p]').forEach(function (p) { p.style.cursor = 'pointer'; p.addEventListener('click', function () { show(+p.dataset.p); }); });
    show(0);
  };
  // Dòng thời gian / các bước, bấm lần lượt
  K.steps = function (b, d) {
    var card = el('div', 'cardx'), nav = el('div', 'nav'), pv = el('button', '', '← Trước'), nx = el('button', '', 'Tiếp →'), dots = el('div', 'dots'), i = 0;
    d.items.forEach(function () { dots.appendChild(el('i')); });
    nav.appendChild(pv); nav.appendChild(dots); nav.appendChild(nx); b.appendChild(card); b.appendChild(nav);
    function show() {
      var it = d.items[i]; card.innerHTML = '<span style="font-size:28px">' + (it.e || '') + '</span> <b>' + it.y + '</b><br>' + it.t;
      [].forEach.call(dots.children, function (x, j) { x.classList.toggle('on', j <= i); });
      pv.disabled = i === 0; nx.disabled = i === d.items.length - 1;
    }
    pv.onclick = function () { if (i > 0) { i--; show(); } }; nx.onclick = function () { if (i < d.items.length - 1) { i++; show(); } };
    show();
  };
  // Máy tính giờ ngủ theo chu kỳ ~90 phút
  K.sleep = function (b, d) {
    var tb = el('div', 'tb'), card = el('div', 'cardx'), r = el('input'), big = el('div', 'big');
    b.appendChild(el('div', '', 'Bạn cần dậy lúc mấy giờ?')); b.appendChild(big);
    r.type = 'range'; r.min = 240; r.max = 600; r.step = 15; r.value = 360; b.appendChild(r); b.appendChild(card);
    b.appendChild(el('p', 'nt', 'Tính cả ~15 phút để chìm vào giấc. Chu kỳ thật dài 70–120 phút, mỗi người mỗi khác; đây là gợi ý, không phải luật.'));
    function hm(m) { m = (m + 1440) % 1440; return Math.floor(m / 60) + ':' + ('0' + m % 60).slice(-2); }
    function upd() {
      var w = +r.value; big.textContent = hm(w);
      var h = 'Nên lên giường vào một trong các giờ:<br>';
      [6, 5, 4].forEach(function (c) { h += '▸ <b>' + hm(w - c * 90 - 15) + '</b> → ' + c + ' chu kỳ, khoảng ' + (c * 1.5).toLocaleString('vi-VN') + ' giờ ngủ' + (c === 5 || c === 6 ? ' ✔' : ' (thiếu nếu kéo dài)') + '<br>'; });
      card.innerHTML = h + '<br>Người lớn cần 7–9 giờ. Ngủ đủ quan trọng hơn canh đúng chu kỳ.';
    }
    r.oninput = upd; upd();
  };
  // Mọc tóc, râu theo thời gian
  K.grow = function (b, d) {
    var r = el('input'), big = el('div', 'big'), box = el('div');
    r.type = 'range'; r.min = 1; r.max = d.max || 120; r.value = 12;
    b.appendChild(el('div', '', d.label)); b.appendChild(big); b.appendChild(r); b.appendChild(box);
    if (d.n) b.appendChild(el('p', 'nt', d.n));
    function upd() {
      var m = +r.value; big.textContent = m + ' tháng';
      var mx = 0, rows = d.items.map(function (it) { var L = Math.min(m * it.r, it.cap); mx = Math.max(mx, L); return [it, L]; });
      box.innerHTML = '';
      rows.forEach(function (x) {
        var rr = el('div', 'br'); rr.appendChild(el('div', '', x[0].l));
        var t = el('div', 'bt'), f = el('div', 'bf'); f.style.width = Math.max(3, x[1] / mx * 100) + '%'; if (x[0].c) f.style.background = x[0].c;
        t.appendChild(f); t.appendChild(el('span', 'bv', fmt(x[1]) + ' cm' + (x[1] >= x[0].cap ? ' (chạm trần)' : ''))); rr.appendChild(t); box.appendChild(rr);
      });
    }
    r.oninput = upd; upd();
  };

  document.querySelectorAll('.wg').forEach(function (b) {
    var s = b.querySelector('script'), d = JSON.parse(s.textContent);
    if (d.title) b.insertBefore(el('h4', '', d.title), s);
    try { K[b.dataset.k](b, d); } catch (e) { b.appendChild(el('p', 'nt', 'Không tải được minh hoạ.')); }
  });
})();
