// Parser-inserted: AdMax tags use document.write. Do not load async/defer.
(function () {
  var mobile = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  var id = mobile ? 'e0dd7aab685c7f130f89467857429a09' : 'e2774eacef72858315156dc82363772c';
  document.write('<script src="https://adm.shinobi.jp/s/' + id + '"><\/script>');
}());
