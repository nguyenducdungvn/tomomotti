// Tò Mò Một Tí · vòng đời côn trùng tương tác (hình tự vẽ)
// <div class="vd" data-con="ruoi|muoi|gian|chauchau|chuonchuon|sau|bongua"></div>  hoặc  <div class="vd-nhom"></div>
// Dùng lại hình ở nơi khác: VD.canh(con, giaiDoan, t) trả về nội dung SVG khung 400x260
(function () {
  var D = '#2c2933';
  function p(d, f, s, w, x) { return '<path d="' + d + '" fill="' + (f || 'none') + '"' + (s ? ' stroke="' + s + '" stroke-width="' + (w || 2) + '" stroke-linecap="round" stroke-linejoin="round"' : '') + (x || '') + '/>'; }
  function e(x, y, a, b, f, r, x2) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + a + '" ry="' + b + '" fill="' + f + '"' + (r ? ' transform="rotate(' + r + ' ' + x + ' ' + y + ')"' : '') + (x2 || '') + '/>'; }
  function g(x, y, k, h, r) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')' + (r ? ' rotate(' + r + ')' : '') + '">' + h + '</g>'; }
  function hai(fn) { return fn(-1) + fn(1); }

  var V = {
    // ---- RUỒI
    ruoi: function () {
      return hai(function (s) {
        return p('M' + s * 14 + ' -22L' + s * 42 + ' -44L' + s * 52 + ' -70M' + s * 18 + ' -8L' + s * 56 + ' -12L' + s * 74 + ' 6M' + s * 14 + ' 6L' + s * 46 + ' 34L' + s * 58 + ' 74', null, D, 4);
      }) + e(0, 36, 25, 34, '#6d6a70') + p('M-22 24Q0 34 22 24M-24 40Q0 50 24 40M-18 56Q0 64 18 56', null, '#3d3a42', 4) +
        e(0, -10, 24, 26, '#8b8890') + p('M-12 -30V10M-4 -34V12M4 -34V12M12 -30V10', null, '#3d3a42', 3) +
        hai(function (s) {
          return p('M' + s * 10 + ' -14C' + s * 52 + ' -14 ' + s * 78 + ' 46 ' + s * 50 + ' 76C' + s * 30 + ' 70 ' + s * 12 + ' 24 ' + s * 10 + ' -14Z', 'rgba(214,232,245,.72)', '#6b7c8a', 1.6) +
            p('M' + s * 12 + ' -10C' + s * 34 + ' 8 ' + s * 50 + ' 40 ' + s * 50 + ' 74M' + s * 14 + ' 2C' + s * 26 + ' 20 ' + s * 36 + ' 46 ' + s * 38 + ' 66M' + s * 34 + ' 20L' + s * 52 + ' 26', null, '#6b7c8a', 1.2);
        }) + e(0, -44, 17, 13, '#56535b') + hai(function (s) { return e(s * 13, -45, 10, 13, '#a3262a') + e(s * 15, -50, 3, 4, '#d9686b'); }) + p('M-3 -56L-6 -66M3 -56L6 -66', null, D, 2);
    },
    gioi: function () {
      var h = '', i; for (i = 0; i < 9; i++) h += e(-64 + i * 15, 6 - Math.sin(i * .5) * 12, 13, 6 + i * 1.5, i % 2 ? '#f6ecd0' : '#efe2bf', 0, ' stroke="#cbb98c" stroke-width="1"');
      return h + e(-74, 5, 5, 4, '#3a2c1c') + e(58, -2, 2.5, 3, '#8a744a') + e(58, 6, 2.5, 3, '#8a744a');
    },
    nhongruoi: function () {
      var h = e(0, 0, 46, 22, '#8a4722', 0, ' stroke="#5d2c12" stroke-width="2"'), i;
      for (i = -3; i < 4; i++) h += p('M' + i * 12 + ' -20Q' + (i * 12 + 6) + ' 0 ' + i * 12 + ' 20', null, '#5d2c12', 1.6);
      return h + e(-8, -11, 18, 4, 'rgba(255,255,255,.22)');
    },
    trungruoi: function () {
      var h = '', i, a = [[-34, 8, -20], [-18, 2, 10], [-2, 8, -8], [14, 2, 16], [30, 8, -14], [-26, -10, 6], [-8, -14, -12], [10, -12, 8], [24, -8, -6], [0, 20, 4], [-20, 20, 10], [20, 19, -8]];
      for (i = 0; i < a.length; i++) h += e(a[i][0], a[i][1], 13, 4.6, '#fffdf3', a[i][2], ' stroke="#cfc6a6" stroke-width="1"'); return h;
    },
    // ---- MUỖI
    muoi: function () {
      var h = p('M0 -14L-26 -50L-58 30M6 -12L8 -58L-14 44M12 -12L46 -54L40 50M16 -12L70 -46L96 30', null, '#25222b', 2.6);
      h += p('M-44 -5L-50 12M0 -6L-5 14M43 -6L42 12M84 -7L89 10', null, '#fff', 3);
      h += p('M8 -18C34 -24 72 -4 84 20C78 28 64 24 50 14C34 4 18 -4 8 -8Z', '#3a3542', '#1e1b24', 1.5);
      h += p('M26 -15L22 -3M42 -8L36 5M57 1L50 13M70 11L62 21', null, '#fff', 3.4);
      h += p('M4 -26C40 -46 92 -30 108 -8C84 -2 34 -8 4 -18Z', 'rgba(205,220,235,.7)', '#5f6b78', 1.3) + p('M8 -24C44 -32 80 -22 104 -9M24 -30C50 -30 76 -24 92 -18', null, '#5f6b78', 1);
      h += e(0, -18, 17, 14, '#2f2b36') + p('M-9 -28Q-2 -20 -8 -10M4 -30Q9 -20 4 -8', null, '#fff', 2);
      h += e(-20, -10, 9, 8, '#2f2b36') + e(-22, -11, 4.5, 5, '#8c2f39');
      return h + p('M-27 -5L-52 30', null, '#1e1b24', 3) + p('M-26 -12Q-40 -22 -46 -12M-25 -14Q-34 -30 -44 -26', null, '#1e1b24', 1.5);
    },
    langquang: function () { // treo ngược, ống thở chạm mặt nước ở (0,0)
      var h = p('M0 0L7 15', null, '#4f4435', 6) + p('M10 14L26 10M10 16L26 18', null, '#4f4435', 2), i, x, y;
      for (i = 0; i < 8; i++) { x = 8 - i * 3.2; y = 18 + i * 10; h += e(x, y, 7 + i * .35, 6.5, i % 2 ? '#a08a66' : '#8f7a58') + p('M' + (x - 6) + ' ' + y + 'l-9 2M' + (x + 6) + ' ' + y + 'l9 2', null, '#6a5a40', 1); }
      return h + e(-18, 98, 13, 11, '#8f7a58') + p('M-30 96l-11 0M-30 102l-10 5M-6 96l11 0M-6 102l10 5', null, '#6a5a40', 1.3) + e(-20, 116, 9, 9, '#5d4e36') + e(-25, 117, 2.5, 3, '#15131a') + e(-15, 117, 2.5, 3, '#15131a') + p('M-26 124l-6 9M-14 124l5 9', null, '#5d4e36', 2.4);
    },
    cungquang: function () { // dấu phẩy, hai ống thở chạm mặt nước
      return p('M-10 0L-5 16M8 0L5 16', null, '#4a3d2b', 5) + p('M16 26C44 36 50 70 22 84C14 88 4 86 0 80C22 78 26 58 8 48Z', '#7c6847', '#4a3d2b', 1.6) +
        p('M25 36L16 47M37 50L24 54M37 66L23 64M28 79L18 72', null, '#4a3d2b', 1.4) + e(-2, 36, 27, 23, '#8f7a58', 0, ' stroke="#4a3d2b" stroke-width="1.6"') + e(-16, 36, 5, 6, '#15131a') + p('M4 22Q16 36 6 54', null, '#4a3d2b', 1.4) + e(0, 84, 9, 4, '#a08a66', -20);
    },
    trungmuoi: function () { var h = '', i; for (i = 0; i < 16; i++) h += e(-52 + (i % 8) * 15 + (i > 7 ? 7 : 0), i > 7 ? 9 : -4, 6, 2.6, '#1e1b24', (i * 37) % 50 - 25); return h; },
    // ---- GIÁN (w: cánh 0..1)
    gian: function (w) {
      var c = w ? '#b5793a' : '#5a3a1e', h = hai(function (s) {
        return p('M' + s * 14 + ' -26L' + s * 46 + ' -42L' + s * 56 + ' -66M' + s * 20 + ' -6L' + s * 58 + ' -2L' + s * 74 + ' 16M' + s * 18 + ' 12L' + s * 52 + ' 40L' + s * 62 + ' 84', null, '#6b431c', 4) +
          p('M' + s * 6 + ' -58C' + s * 20 + ' -96 ' + s * 54 + ' -106 ' + s * 84 + ' -92', null, '#6b431c', 1.8) + p('M' + s * 8 + ' 66L' + s * 18 + ' 84', null, '#6b431c', 3);
      });
      h += e(0, 16, 27, 54, c, 0, ' stroke="#4a2c10" stroke-width="1.6"');
      for (var i = 0; i < 6; i++) h += p('M-' + (25 - i * 1.5) + ' ' + (6 + i * 10) + 'Q0 ' + (14 + i * 10) + ' ' + (25 - i * 1.5) + ' ' + (6 + i * 10), null, '#4a2c10', 1.4);
      if (!w) h += p('M0 -30V64', null, '#d8b176', 7);
      if (w) h += p('M-3 -24C-30 -20 -34 30 -20 78C-6 76 4 40 3 -22Z', '#a86c30', '#6b431c', 1.5) + p('M3 -24C30 -20 34 30 20 80C2 80 -6 36 -3 -22Z', '#bd8143', '#6b431c', 1.5) + p('M4 -16C16 16 18 50 14 74M10 -18C24 10 26 40 22 64M1 0C6 24 8 50 6 70', null, '#7d4f22', 1);
      h += e(0, -54, 12, 10, '#8a5626') + hai(function (s) { return e(s * 9, -56, 4, 5, '#17141c'); });
      return h + e(0, -36, 27, 17, w ? '#c98e4c' : '#6a4524', 0, ' stroke="#4a2c10" stroke-width="1.6"') + p('M-9 -46V-24M9 -46V-24', null, '#3b2210', 5);
    },
    boctrunggian: function () {
      var h = p('M-60 -16Q-62 -24 -50 -24H48Q60 -24 60 -12V12Q60 24 48 24H-50Q-62 24 -60 14Z', '#9a5a2a', '#5d2f10', 2.4), i;
      for (i = -4; i < 5; i++) h += p('M' + i * 12 + ' -22V22', null, '#6f3d18', 1.6);
      for (i = -5; i < 5; i++) h += e(i * 12 + 6, -24, 3, 3, '#5d2f10');
      return h + p('M-52 -14H50', null, 'rgba(255,255,255,.3)', 4);
    },
    // ---- CHÂU CHẤU (w: cánh 0..1)
    chauchau: function (w) {
      var L = 22 + 76 * w, h = p('M-30 16L-44 36L-52 56M-12 18L-16 40L-26 58', null, '#4c7a1f', 4.5);
      h += p('M-30 -14C0 -22 60 -10 84 8C76 22 20 24 -24 20Z', '#a8c94b', '#4c7a1f', 2);
      for (var i = 0; i < 6; i++) h += p('M' + (6 + i * 12) + ' ' + (-14 + i * 2.6) + 'Q' + (10 + i * 12) + ' 4 ' + (4 + i * 12) + ' 20', null, '#6f9a2c', 1.4);
      h += p('M-26 -18C' + (-26 + L * .5) + ' -30 ' + (-26 + L) + ' ' + (-24 + 18 * w) + ' ' + (-20 + L) + ' ' + (-10 + 16 * w) + 'C' + (-26 + L * .6) + ' ' + (2 + 4 * w) + ' -10 0 -26 -2Z', w > .8 ? '#8a7434' : '#7da335', '#4f5a1c', 1.8);
      if (w > .5) h += p('M-20 -12C10 -18 46 -10 72 2M-20 -6C10 -8 40 -2 62 4', null, '#5f5222', 1);
      h += p('M-52 -24C-40 -32 -22 -28 -14 -20C-14 -4 -20 14 -28 20C-42 18 -52 10 -54 0Z', '#8fbb36', '#4c7a1f', 2);
      h += p('M-54 -24C-66 -32 -80 -22 -80 -6C-80 10 -72 24 -62 24C-52 20 -50 0 -50 -12Z', '#b4d458', '#4c7a1f', 2) + e(-67, -14, 6, 9, '#4b2b18', 12) + e(-69, -18, 2, 3, '#fff') + p('M-70 -28C-82 -48 -96 -56 -108 -56M-64 -29C-72 -52 -84 -66 -94 -70', null, '#4c7a1f', 2.2) + p('M-74 20l-4 8M-66 23l0 8', null, '#4c7a1f', 2.5);
      return h + p('M4 14C20 -14 50 -46 68 -54C76 -50 72 -40 64 -32C46 -12 28 10 14 20Z', '#8fbb36', '#4c7a1f', 2) + p('M67 -48L88 58L74 62', null, '#4c7a1f', 4.5) + p('M70 -20l7 -2M74 0l7 -2M78 20l7 -2', null, '#4c7a1f', 2);
    },
    trungchauchau: function () {
      var h = e(0, 0, 24, 48, '#c9a36a', 0, ' stroke="#8a6633" stroke-width="2"') + e(0, -50, 15, 14, '#e8d9b5'), i, j;
      for (i = 0; i < 6; i++) for (j = 0; j < 3; j++) h += e(-13 + j * 13, -30 + i * 13 + (j % 2) * 4, 4.6, 8, '#f6dc8c', 18, ' stroke="#b08a3c" stroke-width="1"');
      return h;
    },
    // ---- CHUỒN CHUỒN
    chuonchuon: function () {
      return hai(function (s) {
        return p('M' + s * 8 + ' -34C' + s * 40 + ' -66 ' + s * 104 + ' -62 ' + s * 122 + ' -50C' + s * 120 + ' -38 ' + s * 60 + ' -28 ' + s * 8 + ' -26Z', 'rgba(214,234,246,.8)', '#50626e', 1.5) +
          p('M' + s * 8 + ' -22C' + s * 50 + ' -28 ' + s * 104 + ' -16 ' + s * 114 + ' -2C' + s * 92 + ' 12 ' + s * 32 + ' 0 ' + s * 8 + ' -12Z', 'rgba(214,234,246,.8)', '#50626e', 1.5) +
          p('M' + s * 12 + ' -32C' + s * 50 + ' -50 ' + s * 90 + ' -52 ' + s * 116 + ' -48M' + s * 12 + ' -18C' + s * 50 + ' -18 ' + s * 84 + ' -10 ' + s * 108 + ' -2M' + s * 40 + ' -50V-32M' + s * 64 + ' -56V-36M' + s * 88 + ' -57V-41M' + s * 40 + ' -23V-7M' + s * 66 + ' -20V1M' + s * 88 + ' -14V2', null, '#50626e', .9) +
          p('M' + s * 101 + ' -58L' + s * 112 + ' -54', null, '#7a2a1c', 5) + p('M' + s * 8 + ' -42L' + s * 22 + ' -56L' + s * 18 + ' -70', null, D, 2.6);
      }) + p('M-7 -12C-10 0 -6 20 -5 96C-4 102 4 102 5 96C6 20 10 0 7 -12Z', '#d2452c', '#7a2a1c', 1.6) + p('M-7 8H7M-6 22H6M-6 36H6M-5 50H5M-5 64H5M-5 78H5', null, '#7a2a1c', 1.5) + p('M-3 98l-4 9M3 98l4 9', null, '#7a2a1c', 2.4) +
        e(0, -26, 14, 20, '#b8492f', 0, ' stroke="#7a2a1c" stroke-width="1.5"') + hai(function (s) { return e(s * 8, -54, 11, 11, '#5c2318') + e(s * 10, -58, 3.5, 3.5, '#d98a78'); });
    },
    autrungcc: function () {
      var h = hai(function (s) { return p('M' + s * 14 + ' -24L' + s * 42 + ' -44L' + s * 50 + ' -66M' + s * 16 + ' -12L' + s * 52 + ' -14L' + s * 70 + ' 4M' + s * 16 + ' 0L' + s * 48 + ' 24L' + s * 58 + ' 58', null, '#5d5a2e', 4.5) + p('M' + s * 5 + ' -58L' + s * 9 + ' -72', null, '#5d5a2e', 2); });
      h += p('M-15 4C-32 20 -32 52 -12 76L-7 90L-3 80L0 94L3 80L7 90L12 76C32 52 32 20 15 4Z', '#8c8748', '#4f4c26', 2);
      for (var i = 0; i < 6; i++) h += p('M-' + (25 - Math.abs(i - 2) * 2.5) + ' ' + (18 + i * 11) + 'H' + (25 - Math.abs(i - 2) * 2.5), null, '#4f4c26', 1.4);
      h += e(0, -14, 19, 22, '#9a9552', 0, ' stroke="#4f4c26" stroke-width="2"') + hai(function (s) { return p('M' + s * 3 + ' -6C' + s * 18 + ' -4 ' + s * 20 + ' 22 ' + s * 12 + ' 34C' + s * 4 + ' 28 ' + s * 2 + ' 10 ' + s * 3 + ' -6Z', '#b3ae68', '#4f4c26', 1.5); });
      return h + e(0, -46, 20, 13, '#9a9552', 0, ' stroke="#4f4c26" stroke-width="2"') + hai(function (s) { return e(s * 15, -49, 7, 8, '#2b2a18') + e(s * 16, -52, 2, 2.4, '#d8d4a0'); });
    },
    trungcc: function () { var h = '', i; for (i = 0; i < 14; i++) h += e(-42 + (i % 7) * 14, (i > 6 ? 12 : -4) + (i * 5) % 7, 5.5, 4, '#f3e3a0', (i * 29) % 60 - 30, ' stroke="#a98f3e" stroke-width="1"'); return h; },
    // ---- SÂU, BƯỚM
    sau: function () {
      var h = '', i, x, y, n = 11;
      for (i = 0; i < n; i++) { x = -76 + i * 15; y = -Math.sin(i / (n - 1) * 6.28) * 7; if (i > 1 && i < 10 && i !== 5) h += p('M' + x + ' ' + (y + 12) + 'v10', null, '#2a2630', 5); }
      for (i = n - 1; i >= 0; i--) { x = -76 + i * 15; y = -Math.sin(i / (n - 1) * 6.28) * 7; h += e(x, y, 11, 16, '#f7f3e4', 0, ' stroke="#2a2630" stroke-width="1"') + p('M' + (x - 4) + ' ' + (y - 14) + 'Q' + (x - 8) + ' ' + y + ' ' + (x - 4) + ' ' + (y + 14), null, '#f2c230', 4.5) + p('M' + (x + 2) + ' ' + (y - 15) + 'Q' + (x - 2) + ' ' + y + ' ' + (x + 2) + ' ' + (y + 15), null, '#2a2630', 4); }
      return h + e(-88, 2, 11, 13, '#f2c230', 0, ' stroke="#2a2630" stroke-width="2"') + p('M-94 -8Q-88 2 -94 12M-86 -11Q-80 2 -86 14', null, '#2a2630', 3) + p('M-74 -14C-80 -32 -90 -38 -98 -38M74 -12C80 -26 88 -30 94 -30', null, '#2a2630', 3.4);
    },
    nhongbuom: function (t) { // treo từ (0,0); t: sắp nở thì trong dần
      var a = t > .75 ? '#3b3230' : '#7fc48f';
      return p('M0 0V12', null, '#2a2630', 4) + p('M0 10C22 12 32 30 32 48C32 78 16 104 0 114C-16 104 -32 78 -32 48C-32 30 -22 12 0 10Z', a, '#3d7a4e', 2) + (t > .75 ? p('M-22 46C-8 60 -6 88 -4 104C-18 92 -26 70 -22 46ZM22 46C8 60 6 88 4 104C18 92 26 70 22 46Z', '#e07b1f') : '') +
        p('M-31 38Q0 48 31 38', null, '#2a2630', 2.5) + hai(function (s) { return e(s * 10, 42, 2.4, 2.4, '#ffd84a') + e(s * 22, 39, 2.4, 2.4, '#ffd84a') + e(s * 14, 88, 2.2, 2.2, '#ffd84a'); }) + e(-12, 66, 5, 18, 'rgba(255,255,255,.25)', 8);
    },
    buom: function () {
      return hai(function (s) {
        return p('M' + s * 6 + ' -20C' + s * 26 + ' -74 ' + s * 86 + ' -92 ' + s * 104 + ' -74C' + s * 108 + ' -48 ' + s * 76 + ' -6 ' + s * 6 + ' 0Z', '#e8842a', '#231f28', 6) +
          p('M' + s * 6 + ' 0C' + s * 50 + ' -8 ' + s * 82 + ' 14 ' + s * 76 + ' 44C' + s * 64 + ' 76 ' + s * 26 + ' 66 ' + s * 6 + ' 16Z', '#f09a3c', '#231f28', 6) +
          p('M' + s * 8 + ' -16C' + s * 36 + ' -36 ' + s * 66 + ' -56 ' + s * 98 + ' -72M' + s * 8 + ' -10C' + s * 40 + ' -18 ' + s * 62 + ' -24 ' + s * 84 + ' -34M' + s * 8 + ' 4C' + s * 34 + ' 14 ' + s * 56 + ' 26 ' + s * 70 + ' 46M' + s * 8 + ' 8C' + s * 24 + ' 26 ' + s * 36 + ' 44 ' + s * 42 + ' 62', null, '#231f28', 2.4) +
          e(s * 96, -62, 3, 3, '#fff') + e(s * 90, -48, 3, 3, '#fff') + e(s * 80, -34, 2.6, 2.6, '#fff') + e(s * 74, 34, 2.6, 2.6, '#fff') + e(s * 70, 50, 2.6, 2.6, '#fff') + e(s * 58, 62, 2.6, 2.6, '#fff') + p('M' + s * 2 + ' -34C' + s * 8 + ' -56 ' + s * 18 + ' -66 ' + s * 26 + ' -70', null, '#231f28', 2) + e(s * 27, -71, 3.4, 3.4, '#231f28');
      }) + e(0, 14, 6.5, 32, '#231f28') + e(0, -18, 8.5, 16, '#231f28') + e(0, -36, 7, 7, '#231f28');
    },
    trungbuom: function () { var h = p('M-16 18C-18 -6 -8 -24 0 -24C8 -24 18 -6 16 18Z', '#fbf5da', '#b9ab6a', 1.8), i; for (i = -2; i < 3; i++) h += p('M' + i * 6 + ' 17Q' + i * 6.6 + ' -6 ' + i * 2 + ' -21', null, '#cfc184', 1.2); return h; },
    // ---- BỌ NGỰA (w: cánh 0..1)
    bongua: function (w) {
      var h = p('M6 14L-12 -8L-22 58M14 16L36 -10L46 58M0 12L-28 4L-46 58M22 18L58 0L78 58', null, '#4f8a2b', 3.6);
      h += p('M-4 2C24 0 78 16 104 40C88 50 34 40 0 20Z', '#a9cf6a', '#4f8a2b', 2) + p('M26 7l-4 20M44 13l-5 22M62 20l-6 22M80 29l-6 17', null, '#6ea03e', 1.4);
      if (w > .1) h += p('M-6 0C' + (20 + 20 * w) + ' ' + (-8 - 4 * w) + ' ' + (10 + 78 * w) + ' ' + (2 + 12 * w) + ' ' + (12 + 104 * w) + ' ' + (8 + 32 * w) + 'C' + (10 + 60 * w) + ' ' + (14 + 20 * w) + ' 20 18 -4 10Z', '#6fae3a', '#3f6f20', 1.8);
      if (w > .6) h += p('M4 4C40 6 76 18 104 36M4 8C32 12 62 22 84 34', null, '#3f6f20', 1);
      h += p('M-8 14C-20 -6 -38 -40 -52 -62L-42 -68C-26 -46 -6 -16 6 2Z', '#8cc04e', '#4f8a2b', 2);
      h += p('M-38 -46L-66 -22L-92 -58L-78 -22M-44 -54L-78 -40L-98 -76L-88 -42', null, '#3f6f20', 2) + p('M-38 -46L-66 -20', null, '#8cc04e', 7) + p('M-66 -20L-90 -56', null, '#7ab33f', 8) + p('M-90 -56L-74 -34', null, '#4f8a2b', 4) + p('M-71 -24l-7 2M-76 -32l-7 2M-81 -40l-7 2', null, '#2f5516', 2);
      return h + p('M-66 -78C-58 -86 -42 -86 -36 -78C-40 -68 -48 -58 -52 -56C-58 -60 -64 -68 -66 -78Z', '#a9cf6a', '#4f8a2b', 2) + e(-64, -79, 6, 7, '#3d5f1c', -20) + e(-38, -79, 6, 7, '#3d5f1c', 20) + p('M-54 -84C-62 -100 -74 -106 -84 -106M-48 -84C-48 -102 -56 -114 -64 -118', null, '#4f8a2b', 1.8);
    },
    botrungbongua: function () {
      var h = p('M-34 30C-44 2 -34 -36 -6 -42C26 -46 44 -20 40 10C38 36 20 46 0 46C-16 46 -30 42 -34 30Z', '#cfae78', '#8c6a38', 2.2), i;
      for (i = 0; i < 7; i++) h += p('M-' + [31, 35, 36, 36, 35, 34, 30][i] + ' ' + (-20 + i * 9) + 'Q2 ' + (-30 + i * 10) + ' ' + [33, 38, 40, 39, 38, 35, 29][i] + ' ' + (-20 + i * 9), null, '#a98449', 2); return h + e(-12, -26, 12, 6, 'rgba(255,255,255,.3)', -20);
    }
  };

  // ---- Cảnh nền 400x260
  var N = {
    bep: '<rect width="400" height="260" fill="#fdf1dc"/><path d="M0 190H400V260H0Z" fill="#d9c3a0"/>' + p('M60 190C60 150 110 128 168 134C230 120 320 138 344 190Z', '#8c6b3f') + p('M96 168C120 150 150 158 160 176Z', '#e0a83a') + p('M240 150C262 138 292 150 300 172Z', '#7ba446') + e(200, 168, 26, 10, '#a98450'),
    tuong: '<rect width="400" height="260" fill="#eef3fb"/><path d="M0 0H400V90H0Z" fill="#e2e9f6"/><path d="M0 200H400V260H0Z" fill="#c9b79c"/>',
    nuoc: '<rect width="400" height="260" fill="#eaf6fb"/><path d="M0 84H400V260H0Z" fill="#9fd2e6"/><path d="M0 232Q100 216 200 230T400 226V260H0Z" fill="#8d7d5b"/>' + p('M0 84H400', null, '#5ba9c6', 2.5),
    lu: '<rect width="400" height="260" fill="#f6efe2"/><path d="M0 0H400V260H0Z" fill="#c98d5e"/><path d="M0 150H400V260H0Z" fill="#8cc4da"/>' + p('M0 150H400', null, '#4c98b6', 3) + p('M0 40H400M0 90H400', null, '#b67a4c', 2),
    san: '<rect width="400" height="260" fill="#efe6d6"/>' + p('M0 65H400M0 130H400M0 195H400M80 0V260M200 0V260M320 0V260', null, '#dccdb4', 3),
    co: '<rect width="400" height="260" fill="#e7f5fb"/><path d="M0 196H400V260H0Z" fill="#8a6a42"/><path d="M0 196H400V208H0Z" fill="#6aa23a"/>' + p('M20 198Q24 150 12 116M44 198Q40 160 54 130M350 198Q354 140 372 110M376 198Q372 160 386 140M326 198Q330 168 320 150', null, '#7db646', 5),
    dat: '<rect width="400" height="260" fill="#e7f5fb"/><path d="M0 60H400V260H0Z" fill="#8a6a42"/><path d="M0 56H400V72H0Z" fill="#6aa23a"/>' + p('M30 58Q34 30 22 10M60 58Q56 34 70 16M340 58Q344 30 358 12M310 58Q314 38 304 24', null, '#7db646', 5) + e(70, 130, 12, 8, '#a5845a') + e(330, 170, 16, 10, '#a5845a') + e(90, 220, 9, 6, '#a5845a') + e(300, 100, 8, 5, '#6f5330'),
    la: '<rect width="400" height="260" fill="#eef8e6"/>' + p('M10 176C90 120 300 118 394 168C310 232 100 236 10 176Z', '#7dbb4e', '#55902f', 2.5) + p('M10 176C130 168 280 166 394 168M100 172L140 146M170 169L208 142M240 168L274 146M110 174L150 204M180 170L220 204M250 168L286 196', null, '#55902f', 2),
    canh: '<rect width="400" height="260" fill="#eef8e6"/>' + p('M0 34C120 22 280 42 400 26', null, '#7a5a34', 11) + p('M300 34C330 60 372 62 390 50C376 32 340 22 300 34Z', '#7dbb4e', '#55902f', 2) + p('M30 30C44 62 86 66 100 54C90 32 60 20 30 30Z', '#7dbb4e', '#55902f', 2),
    troi: '<rect width="400" height="260" fill="#dff1fb"/>' + e(330, 46, 24, 24, '#ffd45e') + e(90, 50, 40, 13, '#fff') + e(120, 42, 28, 13, '#fff') + '<path d="M0 226Q100 204 200 222T400 214V260H0Z" fill="#8fc657"/>',
    cayngang: '<rect width="400" height="260" fill="#eef8e6"/>' + p('M0 214C120 202 280 218 400 206', null, '#7a5a34', 12) + p('M330 206C346 170 380 160 396 168C392 194 366 210 330 206Z', '#7dbb4e', '#55902f', 2),
    caydoc: '<rect width="400" height="260" fill="#eef8e6"/>' + p('M200 0C196 90 206 180 200 260', null, '#7a5a34', 14) + p('M200 40C236 10 282 20 296 42C268 64 226 62 200 40Z', '#7dbb4e', '#55902f', 2) + p('M200 226C160 200 120 210 108 232C136 250 176 246 200 226Z', '#7dbb4e', '#55902f', 2)
  };
  function bac(t, n) { return Math.min(n, Math.floor(t * n) + 1); } // lứa thứ mấy
  function lon(t, n, a) { return a + (1 - a) * (bac(t, n) - 1) / (n - 1); }

  // gd: [tên, khoảng thời gian thật, ngày bắt đầu, ngày kết thúc dùng cho thanh tỉ lệ, số lứa, cảnh(t), mô tả]
  var C = {
    ruoi: { ten: 'Ruồi nhà', loai: 'ht', nt: 'Số ngày ở điều kiện ấm theo Đại học Florida. Trời lạnh, giòi có thể mất 14 đến 30 ngày, nhộng 17 đến 27 ngày. Hình phóng to, không đúng tỉ lệ giữa các giai đoạn.', gd: [
      ['Trứng', '8 đến 20 giờ', 0, 1, 0, function () { return N.bep + g(200, 130, 1.35, V.trungruoi()); }, 'Ruồi cái đẻ từng chùm 75 đến 150 trứng lên rác, phân, đồ ăn thiu. Trứng phải ẩm mới nở.'],
      ['Giòi', '4 đến 13 ngày', 1, 7, 3, function (t) { var k = lon(t, 3, .45); return N.bep + g(200, 128, k * 1.25, V.gioi()) + g(108, 164, k * .6, V.gioi(), 14) + g(296, 160, k * .6, V.gioi(), 190); }, 'Chưa có chân, chưa có cánh, chỉ ăn và lớn. Lột xác để qua 3 lứa.'],
      ['Nhộng', '2 đến 6 ngày', 7, 11, 0, function () { return N.bep + g(200, 176, 1.5, V.nhongruoi()); }, 'Da của lứa giòi cuối cứng lại thành vỏ nâu. Bên trong, giòi được xây lại thành ruồi.'],
      ['Ruồi', '15 đến 25 ngày', 11, 31, 0, function () { return N.bep + g(200, 116, 1.2, V.ruoi()); }, 'Có cánh là đã lớn hết cỡ. Con ruồi nhỏ không phải "ruồi con" sắp lớn thêm.']] },
    muoi: { ten: 'Muỗi vằn', loai: 'ht', nt: 'Số liệu muỗi vằn theo CDC Hoa Kỳ và Đại học Florida, lúc trời ấm. Hình phóng to, không đúng tỉ lệ giữa các giai đoạn.', gd: [
      ['Trứng', 'khoảng 2 ngày đến 1 tuần', 0, 2, 0, function () { return N.lu + g(200, 126, 1.7, V.trungmuoi()); }, 'Dính vào thành lu, ngay trên mép nước. Khô hẳn vẫn chờ được tới 8 tháng, ngập nước là nở.'],
      ['Lăng quăng', 'từ 5 ngày', 2, 7, 4, function (t) { var k = lon(t, 4, .4); return N.nuoc + g(200, 84, k * 1.1, V.langquang()) + g(92, 84, k * .7, V.langquang()) + g(310, 84, k * .8, V.langquang()); }, 'Còn gọi là bọ gậy. Treo ngược người, thò ống thở lên mặt nước. Qua 4 lứa.'],
      ['Cung quăng', '2 đến 3 ngày', 7, 9, 0, function () { return N.nuoc + g(190, 84, 1.35, V.cungquang()) + g(320, 84, .8, V.cungquang()); }, 'Đây là con nhộng. Hình dấu phẩy, không ăn nữa nhưng vẫn bơi lộn được khi bị động.'],
      ['Muỗi', '2 tuần đến 1 tháng', 9, 30, 0, function () { return N.tuong + g(180, 136, 1.3, V.muoi()); }, 'Chỉ muỗi cái hút máu, để có chất nuôi trứng. Muỗi đực hút nhựa và mật cây.']] },
    gian: { ten: 'Gián Đức', loai: 'kht', nt: 'Số liệu gián Đức (loại nhỏ, hay ở bếp) theo Đại học Bang North Carolina. Gián Mỹ, loại to, sống chậm hơn nhiều.', gd: [
      ['Bọc trứng', '20 đến 30 ngày', 0, 25, 0, function () { return N.san + g(200, 130, 1.5, V.boctrunggian()); }, 'Một bọc chứa 30 đến 40 trứng. Gián Đức mẹ mang bọc theo mình tới sát lúc nở.'],
      ['Gián non', '40 đến 60 ngày', 25, 75, 6, function (t) { var k = lon(t, 6, .3); return N.san + g(200, 134, k * 1.15, V.gian(0)) + g(78, 180, k * .5, V.gian(0), 60) + g(326, 80, k * .5, V.gian(0), -130); }, 'Giống gián lớn nhưng chưa có cánh. Lột xác 5 đến 6 lần, mới lột thì trắng nhợt.'],
      ['Gián trưởng thành', 'cái 140 đến 280, đực 90 đến 140 ngày', 75, 255, 0, function () { return N.san + g(200, 134, 1.2, V.gian(1)); }, 'Có cánh, sinh sản được. Một con cái đẻ 5 đến 8 bọc, tổng cộng khoảng 200 đến 250 trứng.']] },
    chauchau: { ten: 'Châu chấu tre lưng vàng', loai: 'kht', nt: 'Số liệu châu chấu tre lưng vàng theo tài liệu kỹ thuật đăng trên cổng huyện Văn Quan, Lạng Sơn. Thời gian trứng trên thanh tỉ lệ là ước lượng (đẻ mùa thu, nở cuối xuân).', gd: [
      ['Trứng', 'qua mùa đông, có thể tới 10 tháng', 0, 210, 0, function () { return N.dat + g(200, 160, 1.3, V.trungchauchau()); }, 'Nằm trong đất, gói thành bọc 22 đến 24 trứng, thường dưới bụi tre.'],
      ['Châu chấu non', '30 đến 40 ngày', 210, 245, 5, function (t) { var n = bac(t, 5), k = lon(t, 5, .35); return N.co + g(210, 196 - 60 * k * 1.15, k * 1.15, V.chauchau([0, .04, .1, .2, .32][n - 1])); }, 'Mới nở đã có dáng châu chấu, chỉ thiếu cánh. Qua 5 lứa, mỗi lần lột xác mầm cánh lại dài thêm.'],
      ['Châu chấu', '2 đến 3 tháng', 245, 320, 0, function () { return N.co + g(210, 122, 1.2, V.chauchau(1)); }, 'Đủ cánh, bay được thành đàn. Con cái thường đẻ khoảng 6 bọc trứng rồi chết.']] },
    chuonchuon: { ten: 'Chuồn chuồn', loai: 'kht', nt: 'Khoảng thời gian theo Hội Chuồn chuồn Anh. Nước ấm thì lớn nhanh hơn: có loài chỉ vài tháng, có loài hơn 5 năm.', gd: [
      ['Trứng', '2 đến 5 tuần', 0, 25, 0, function () { return N.nuoc + p('M120 232Q130 160 118 90M280 232Q270 180 286 110', null, '#5d9a46', 7) + g(200, 190, 1.4, V.trungcc()); }, 'Đẻ xuống nước hoặc vào thân cây nước. Cú "chuồn chuồn chấm nước" thường là lúc nó đang đẻ trứng.'],
      ['Ấu trùng dưới nước', 'thường 1 đến 2 năm', 25, 570, 10, function (t) { var k = lon(t, 10, .25); return N.nuoc + p('M60 232Q70 160 58 90M344 232Q334 180 350 100', null, '#5d9a46', 7) + g(200, 164, k * .82, V.autrungcc(), 70); }, 'Không cánh, thở bằng mang giấu ở ruột sau, săn lăng quăng và cá con. Lột xác 5 đến 14 lần.'],
      ['Chuồn chuồn', '1 đến 2 tuần, có khi 6 đến 8 tuần', 570, 584, 0, function () { return N.troi + g(200, 118, 1.15, V.chuonchuon()); }, 'Leo khỏi nước, nứt lưng, chui ra, căng cánh. Phần đời ta nhìn thấy chỉ là đoạn cuối rất ngắn.']] },
    sau: { ten: 'Bướm chúa', loai: 'ht', nt: 'Số ngày của bướm chúa (monarch) theo Đại học Bang North Dakota, loài được theo dõi kỹ. Các loài bướm ở Việt Nam có thể nhanh chậm khác.', gd: [
      ['Trứng', 'khoảng 4 ngày', 0, 4, 0, function () { return N.la + g(200, 140, 1.9, V.trungbuom()); }, 'Nhỏ cỡ đầu kim, dán trên đúng loại lá mà sâu con ăn được.'],
      ['Sâu', '10 đến 14 ngày', 4, 16, 5, function (t) { var k = lon(t, 5, .22); return N.la + g(200, 168 - 22 * k * 1.3, k * 1.3, V.sau()); }, 'Cỗ máy ăn. Lớn qua 5 lứa, nặng lên gần 2.000 lần so với quả trứng.'],
      ['Nhộng', '8 đến 12 ngày', 16, 26, 0, function (t) { return N.canh + g(200, 32, 1.7, V.nhongbuom(t)); }, 'Treo mình dưới cành. Gần nở, vỏ trong dần và lộ màu cánh.'],
      ['Bướm', '2 đến 5 tuần', 26, 50, 0, function () { return N.troi + g(200, 134, 1.2, V.buom()); }, 'Không lớn thêm nữa. Hút mật, tìm bạn đời và đẻ trứng.']] },
    bongua: { ten: 'Bọ ngựa Trung Hoa', loai: 'kht', nt: 'Số liệu bọ ngựa Trung Hoa (Tenodera) ở vùng có mùa đông lạnh. Ở xứ nóng, trứng không phải chờ qua đông nên vòng đời có thể khác.', gd: [
      ['Ổ trứng', 'qua mùa đông', 0, 180, 0, function () { return N.caydoc + g(200, 130, 1.5, V.botrungbongua()); }, 'Bọt tiết ra rồi khô cứng như mút xốp, bên trong có từ 50 đến vài trăm trứng.'],
      ['Bọ ngựa non', 'khoảng từ xuân đến cuối hè', 180, 320, 7, function (t) { var n = bac(t, 7), k = lon(t, 7, .22); return N.cayngang + g(200, 208 - 58 * k * 1.15, k * 1.15, V.bongua(Math.max(0, (n - 4) * .1))); }, 'Mới nở đã giơ càng rình mồi. Lột xác 6 đến 7 lần, khoảng 9 trên 10 con chết trước khi lớn.'],
      ['Bọ ngựa', 'tới khi trời lạnh', 320, 400, 0, function () { return N.cayngang + g(196, 141, 1.15, V.bongua(1)); }, 'Có cánh. Cả đời kể từ lúc nở khoảng 6 đến 9 tháng.']] }
  };
  window.VD = { con: C, ve: V, g: g, canh: function (c, i, t) { return C[c].gd[i][5](t == null ? (C[c].gd[i][4] ? .99 : .4) : t); } };

  var css = '.vd,.vd-nhom{background:var(--cd);border:1px solid var(--bd);border-radius:16px;padding:16px;margin:14px 0}.vd h4,.vd-nhom h4{margin:0 0 8px;font-size:17px}' +
    '.vd .kh{position:relative;border-radius:12px;overflow:hidden}.vd .kh>svg{display:block;width:100%;height:auto}.vd .zo{position:absolute;right:8px;top:8px;display:flex;gap:6px}.vd .zo button{width:38px;height:38px;border-radius:10px;border:1px solid #cbbfe8;background:rgba(255,255,255,.92);color:#2a1a66;font:700 20px system-ui;cursor:pointer}' +
    '.vd .tb{display:grid;gap:6px;margin:10px 0 2px}.vd .tb button{border:2px solid var(--bd);background:var(--bg);color:var(--tx);border-radius:12px;padding:0 0 6px;font:600 13px/1.25 system-ui;cursor:pointer;overflow:hidden;min-width:0}.vd .tb button svg{display:block;width:100%;height:auto;margin-bottom:5px}.vd .tb button.on{border-color:var(--ac)}' +
    '.vd input[type=range]{width:100%;accent-color:var(--ac);height:34px;display:block}.vd .cx{background:var(--hi);border-radius:12px;padding:12px;font-size:15px;line-height:1.55;min-height:96px}' +
    '.vd .tl{display:flex;height:18px;border-radius:9px;overflow:hidden;margin:4px 0}.vd .tl i{height:100%;opacity:.4}.vd .tl i.on{opacity:1}.vd .nt,.vd-nhom .nt{font-size:13px;color:var(--mu);margin:8px 0 0}.vd .pl{margin:6px 0 0}' +
    '.vd-nhom svg{display:block;width:100%;max-width:340px;margin:0 auto;border-radius:12px}.vd-nhom .hb{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:10px 0}.vd-nhom .hb button{padding:11px 6px;border-radius:10px;border:2px solid var(--bd);background:var(--bg);color:var(--tx);font:600 15px/1.3 system-ui;cursor:pointer}.vd-nhom .cx{background:var(--hi);border-radius:12px;padding:12px;font-size:15px}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  var M = ['#ffc83d', '#10b981', '#a594f0', '#f0764a'];
  function el(t, c, h) { var x = document.createElement(t); if (c) x.className = c; if (h != null) x.innerHTML = h; return x; }

  function dung(b) {
    var c = C[b.dataset.con], n = c.gd.length, cur = -1, hen = null, z = 1, px = 200, py = 130, keo = null;
    b.appendChild(el('h4', '', '🔄 Kéo thanh để sống thử một đời ' + c.ten.toLowerCase()));
    var kh = el('div', 'kh', '<svg viewBox="0 0 400 260" role="img"></svg><div class="zo"><button aria-label="Phóng to">+</button><button aria-label="Thu nhỏ">−</button><button aria-label="Về cỡ ban đầu">⟲</button></div>'), s = kh.firstChild, zb = kh.querySelectorAll('button');
    var r = el('input'); r.type = 'range'; r.min = 0; r.max = n * 100 - 1; r.value = 0; r.setAttribute('aria-label', 'Thời gian trong vòng đời');
    var cx = el('div', 'cx'), tb = el('div', 'tb'), tl = el('div', 'tl'), pl = el('button', 'btn pl', '▶ Cho chạy');
    tb.style.gridTemplateColumns = 'repeat(' + n + ',1fr)';
    var tong = c.gd[n - 1][3];
    c.gd.forEach(function (d, i) {
      var x = el('button', '', '<svg viewBox="60 20 280 220" aria-hidden="true">' + d[5](d[4] ? .99 : .4) + '</svg>' + d[0]); x.onclick = function () { dungchay(); r.value = i * 100 + (d[4] ? 60 : 40); ve(); }; tb.appendChild(x);
      var t = el('i'); t.style.width = (d[3] - d[2]) / tong * 100 + '%'; t.style.background = M[i]; t.title = d[0]; tl.appendChild(t);
    });
    [kh, r, cx, tb, el('p', 'nt', 'Nếu cả đời là một thanh dài, mỗi giai đoạn chiếm chừng này:'), tl, pl, el('p', 'nt', c.nt)].forEach(function (x) { b.appendChild(x); });
    function khung() { var w = 400 / z, h = 260 / z; px = Math.max(w / 2, Math.min(400 - w / 2, px)); py = Math.max(h / 2, Math.min(260 - h / 2, py)); s.setAttribute('viewBox', (px - w / 2) + ' ' + (py - h / 2) + ' ' + w + ' ' + h); s.style.touchAction = z > 1 ? 'none' : ''; s.style.cursor = z > 1 ? 'grab' : ''; }
    zb[0].onclick = function () { z = Math.min(4, z * 1.5); khung(); }; zb[1].onclick = function () { z = Math.max(1, z / 1.5); khung(); }; zb[2].onclick = function () { z = 1; khung(); };
    s.onpointerdown = function (v) { if (z > 1) { keo = [v.clientX, v.clientY]; s.setPointerCapture(v.pointerId); } };
    s.onpointermove = function (v) { if (!keo) return; var k = 400 / z / s.clientWidth; px -= (v.clientX - keo[0]) * k; py -= (v.clientY - keo[1]) * k; keo = [v.clientX, v.clientY]; khung(); };
    s.onpointerup = s.onpointercancel = function () { keo = null; };
    function ve() {
      var v = +r.value, i = Math.floor(v / 100), t = (v % 100) / 100, d = c.gd[i];
      s.innerHTML = d[5](t); s.setAttribute('aria-label', d[0] + ': ' + d[6]);
      cx.innerHTML = '<b>' + (i + 1) + '/' + n + ' · ' + d[0] + '</b>' + (d[4] ? ' <span style="opacity:.75">(lứa ' + bac(t, d[4]) + ')</span>' : '') + '<br>⏱ ' + d[1] + '<br>' + d[6];
      if (i !== cur) { cur = i;[tb, tl].forEach(function (q) { [].forEach.call(q.children, function (x, j) { x.classList.toggle('on', j === i); }); }); }
    }
    function dungchay() { clearInterval(hen); hen = null; pl.textContent = '▶ Cho chạy'; }
    pl.onclick = function () { if (hen) return dungchay(); if (+r.value >= +r.max) r.value = 0; pl.textContent = '⏸ Dừng'; hen = setInterval(function () { if (+r.value >= +r.max) return dungchay(); r.value = +r.value + 2; ve(); }, 70); };
    r.oninput = function () { dungchay(); ve(); }; ve();
  }
  [].forEach.call(document.querySelectorAll('.vd'), dung);

  // ---- Trò xếp nhóm
  [].forEach.call(document.querySelectorAll('.vd-nhom'), function (b) {
    var L = [['sau', 'Bướm', 'Sâu hoá nhộng rồi mới thành bướm.'], ['gian', 'Gián', 'Gián non giống gián lớn, chỉ thiếu cánh.'], ['muoi', 'Muỗi', 'Lăng quăng hoá cung quăng (nhộng) rồi mới thành muỗi.'], ['bongua', 'Bọ ngựa', 'Mới nở đã giơ càng như con lớn.'], ['chuonchuon', 'Chuồn chuồn', 'Dễ nhầm nhất! Con non sống dưới nước, trông khác hẳn, nhưng không hề có giai đoạn nhộng.'], ['ruoi', 'Ruồi', 'Giòi hoá nhộng nâu rồi mới thành ruồi.'], ['chauchau', 'Châu chấu', 'Châu chấu non nhảy ra khỏi đất là đã có dáng châu chấu.']], i = 0, diem = 0, xong = false;
    b.appendChild(el('h4', '', '🧩 Con này có hoá nhộng không?')); var s = el('div'), h = el('div', 'hb'), cx = el('div', 'cx'), a = el('button', '', '🛌 Có hoá nhộng'), k = el('button', '', '👕 Không, chỉ lột xác'), nx = el('button', 'btn', 'Con tiếp theo →');
    h.appendChild(a); h.appendChild(k);[s, h, cx].forEach(function (x) { b.appendChild(x); });
    function ve() { xong = false; var q = L[i], c = C[q[0]]; s.innerHTML = '<svg viewBox="0 0 400 260" role="img" aria-label="' + q[1] + '">' + c.gd[c.gd.length - 1][5](0) + '</svg>'; cx.innerHTML = '<b>' + (i + 1) + '/7 · ' + q[1] + '</b><br>Bạn chọn nhóm nào?'; }
    function chon(v) { if (xong) return; xong = true; var q = L[i], d = (C[q[0]].loai === 'ht') === v; if (d) diem++; cx.innerHTML = '<b>' + (d ? '✔ Đúng rồi!' : '✖ Chưa đúng.') + '</b> ' + q[2] + (i === 6 ? '<br><b>Bạn đúng ' + diem + '/7 con.</b>' : '') + '<br>'; nx.textContent = i === 6 ? '↺ Chơi lại' : 'Con tiếp theo →'; nx.style.marginTop = '8px'; cx.appendChild(nx); }
    a.onclick = function () { chon(true); }; k.onclick = function () { chon(false); };
    nx.onclick = function () { i++; if (i > 6) { i = 0; diem = 0; } ve(); }; ve();
  });
})();
