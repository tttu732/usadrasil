// ホーム画面と同じ、白い空を斜めに流れる星
(function () {
  var box = document.querySelector('.meteors');
  if (!box) return;
  var colors = ['#c9b6ff', '#a5d8ff', '#b8f0c8', '#ffd9a8', '#d6c8ff'];
  var n = window.innerWidth < 700 ? 6 : 11;
  for (var i = 0; i < n; i++) {
    var m = document.createElement('i');
    var c = colors[i % colors.length];
    m.className = 'meteor';
    m.style.left = (35 + Math.random() * 75) + 'vw';
    m.style.top = (-10 + Math.random() * 55) + 'vh';
    m.style.width = (70 + Math.random() * 90) + 'px';
    m.style.color = c;
    m.style.background = 'linear-gradient(90deg, ' + c + ', transparent)';
    m.style.setProperty('--d', (2.2 + Math.random() * 2.2).toFixed(2) + 's');
    m.style.setProperty('--w', (Math.random() * 9).toFixed(2) + 's');
    box.appendChild(m);
  }
})();
