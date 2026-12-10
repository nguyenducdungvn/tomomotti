// Tò Mò Một Tí · bộ đếm truy cập: tổng lượt truy cập, số người đang online, số người đang xem trang này.
// Máy chủ: Supabase (bảng + hàm trong supabase/thiet-lap.sql, "đang online" dùng Realtime Presence, không lưu gì).
// Chưa điền SB_URL và SB_KEY thì tệp này không làm gì, trang vẫn chạy bình thường.
(function () {
  var SB_URL = 'https://xfjvdtutrlephoomfjhk.supabase.co';   // vd https://abcdxyz.supabase.co
  var SB_KEY = 'sb_publishable_i8mGVXf5TtDdsKdHHlnIdw_1sMCh6s9';   // khoá công khai (publishable / anon key), không phải khoá service_role
  if (!SB_URL || !SB_KEY || window.__tmmtDem) return;
  window.__tmmtDem = 1;

  var duong = location.pathname.toLowerCase().replace(/\/index\.html$/, '/') || '/';
  function so(n) { return (+n || 0).toLocaleString('vi-VN'); }

  // Thanh nhỏ phía trên chân trang, có ở mọi trang
  var bar = document.createElement('div');
  bar.className = 'dembar'; bar.hidden = true;
  bar.innerHTML = '<span title="Số người đang mở tomomotti.com"><i class="dot"></i><b data-d="online">…</b> đang online</span>' +
    '<span title="Số người đang mở đúng trang này">👀 <b data-d="xem">…</b> đang xem trang này</span>' +
    '<span title="Tổng lượt truy cập từ khi bắt đầu đếm">📈 <b data-d="tong">…</b> lượt truy cập</span>';
  var ft = document.querySelector('footer');
  ft ? ft.parentNode.insertBefore(bar, ft) : document.body.appendChild(bar);

  function dat(k, v) {
    document.querySelectorAll('[data-d="' + k + '"]').forEach(function (e) { e.textContent = so(v); });
    var o = document.getElementById('dem-' + k); if (o) o.textContent = so(v);
  }
  function hien() { bar.hidden = false; var s = document.getElementById('kho-song'); if (s) s.hidden = false; }

  var js = document.createElement('script');
  js.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js';
  js.async = true;
  js.onload = function () {
    var sb = window.supabase.createClient(SB_URL, SB_KEY, { auth: { persistSession: false } });

    // 1) Lượt truy cập: tổng chỉ tăng ở trang đầu tiên của mỗi phiên; mỗi trang tăng một lần mỗi phiên
    var daDem = {}; try { daDem = JSON.parse(sessionStorage.getItem('tmmt_dem') || '{}'); } catch (e) {}
    var lanDau = !daDem.__phien, trangMoi = !daDem[duong];
    var goi = trangMoi ? sb.rpc('tang_luot_xem', { p_duong_dan: duong, p_phien_moi: lanDau })
                       : sb.rpc('xem_luot_xem', { p_duong_dan: duong });
    goi.then(function (r) {
      if (r.error || !r.data || !r.data[0]) return;
      dat('tong', r.data[0].tong); hien();
      daDem.__phien = 1; daDem[duong] = 1;
      try { sessionStorage.setItem('tmmt_dem', JSON.stringify(daDem)); } catch (e) {}
    });

    // 2) Đang online và đang xem trang này: Realtime Presence, mỗi thẻ trình duyệt là một người
    var id = Math.random().toString(36).slice(2) + Date.now().toString(36);
    var kenh = sb.channel('tmmt-online', { config: { presence: { key: id } } });
    kenh.on('presence', { event: 'sync' }, function () {
      var st = kenh.presenceState(), online = 0, xem = 0;
      Object.keys(st).forEach(function (k) {
        online++;
        if (st[k].some(function (m) { return m.p === duong; })) xem++;
      });
      dat('online', online); dat('xem', xem); hien();
    }).subscribe(function (s) {
      if (s === 'SUBSCRIBED') kenh.track({ p: duong });
    });
  };
  document.head.appendChild(js);
})();
