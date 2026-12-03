// Tò Mò Một Tí · tương tác chung: câu đoán trước và nút chia sẻ
document.querySelectorAll('.gs').forEach(function (g) {
  g.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    var bs = g.querySelectorAll('button'), c = +g.dataset.c, j = [].indexOf.call(bs, b);
    bs.forEach(function (u, k) { u.classList.toggle('ok', k === c); u.classList.toggle('no', k === j && j !== c); });
    var ex = g.querySelector('.ex'); ex.style.display = 'block';
    ex.innerHTML = (j === c ? '🎉 Đúng rồi! ' : '🤔 Chưa đúng, nhưng đoán sai mới thấy thú vị. ') + g.dataset.x;
  });
});
document.querySelectorAll('[data-share]').forEach(function (b) {
  b.addEventListener('click', function () {
    var d = { title: document.title, url: location.href };
    if (navigator.share) { navigator.share(d).catch(function () {}); return; }
    try { navigator.clipboard.writeText(d.url); b.textContent = '✔ Đã chép link'; } catch (e) { prompt('Chép link này:', d.url); }
  });
});
