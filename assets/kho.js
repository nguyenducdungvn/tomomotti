// Tò Mò Một Tí · Kho câu hỏi trên trang chủ: tổng số câu đã trả lời, số câu theo chủ đề,
// bấm một chủ đề để mở loạt câu hỏi và đọc câu trả lời ngắn ngay tại chỗ.
// Dữ liệu: data/hoi-dap.json (tools/lap-muc-luc.py tạo), đọc qua window.TMMT của assets/tim.js.
(function () {
  var box = document.getElementById('kho'); if (!box || !window.TMMT) return;
  var EM = { 'Ăn uống': '🍜', 'Cơ thể người': '🧠', 'Đời sống': '🏠', 'Đồ vật quanh ta': '🧺', 'Công nghệ': '💻',
    'Sức khoẻ': '🩺', 'Cơ thể khi yêu': '💞', 'Thiên nhiên': '🌿', 'Thể thao': '⚽', 'Vũ trụ': '🪐' };
  var BUOC = 10;
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function so(n) { return n.toLocaleString('vi-VN'); }
  function ngay(s) { var p = (s || '').split('-'); return p.length === 3 ? p[2] + '/' + p[1] + '/' + p[0] : s; }

  TMMT.ready(function (j) {
    var bai = j.bai, dem = {}, moi = 0, han = new Date(j.cap_nhat + 'T00:00:00'); han.setDate(han.getDate() - 6);
    var hanS = han.toISOString().slice(0, 10);
    bai.forEach(function (b) { dem[b.c] = (dem[b.c] || 0) + 1; if (b.n >= hanS) moi++; });
    var cd = j.chu_de.slice().sort(function (a, b) { return dem[b] - dem[a]; }), max = dem[cd[0]] || 1;

    document.getElementById('kho-tong').textContent = so(bai.length);
    document.getElementById('kho-cd').textContent = so(cd.length);
    document.getElementById('kho-moi').textContent = '+' + so(moi);
    document.getElementById('kho-ngay').textContent = 'Cập nhật ' + ngay(j.cap_nhat) + ' · bấm một chủ đề để xem các câu hỏi và đọc câu trả lời ngắn ngay tại đây.';

    var luoi = document.getElementById('kho-luoi'), mo = document.getElementById('kho-mo'), dang = '', hien = BUOC;
    luoi.innerHTML = cd.map(function (c) {
      var a = bai.some(function (b) { return b.c === c && b.a; });
      return '<button type="button" class="cd" data-c="' + esc(c) + '" aria-expanded="false" aria-controls="kho-mo">' +
        '<span class="ce">' + (EM[c] || '❓') + '</span><span class="cn">' + esc(c) + (a ? ' <span class="age">18+</span>' : '') + '</span>' +
        '<b>' + so(dem[c]) + '</b><i style="width:' + Math.max(8, Math.round(dem[c] / max * 100)) + '%"></i></button>';
    }).join('');

    function ve() {
      if (!dang) { mo.hidden = true; mo.innerHTML = ''; return; }
      var L = bai.filter(function (b) { return b.c === dang; });
      mo.hidden = false;
      mo.innerHTML = '<div class="mh"><b>' + (EM[dang] || '❓') + ' ' + esc(dang) + '</b> · ' + so(L.length) + ' câu hỏi' +
        '<button type="button" class="dong" aria-label="Đóng">✕</button></div>' +
        L.slice(0, hien).map(function (b) {
          return '<details class="cau"><summary><span class="em">' + b.e + '</span><span>' + esc(b.t) + (b.a ? ' <span class="age">18+</span>' : '') +
            '</span></summary><p>' + esc(b.d) + '</p><a href="' + b.u + '">Đọc bài đầy đủ, có minh hoạ và nguồn →</a></details>';
        }).join('') +
        '<div class="mf">' + (L.length > hien ? '<button type="button" class="btn o them">Xem thêm ' + so(Math.min(BUOC, L.length - hien)) + ' câu</button>' : '') +
        '<a class="btn o" href="hoi-dap.html?c=' + encodeURIComponent(dang) + '">Mở trang Hỏi đáp · ' + esc(dang) + ' →</a></div>';
    }
    function chon(c) {
      dang = dang === c ? '' : c; hien = BUOC;
      [].forEach.call(luoi.children, function (b) { var on = b.dataset.c === dang; b.classList.toggle('on', on); b.setAttribute('aria-expanded', on); });
      ve();
      if (dang) mo.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
    luoi.addEventListener('click', function (e) { var b = e.target.closest('button.cd'); if (b) chon(b.dataset.c); });
    mo.addEventListener('click', function (e) {
      if (e.target.closest('.dong')) chon(dang);
      else if (e.target.closest('.them')) { hien += BUOC; ve(); }
    });
  });
})();
