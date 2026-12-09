// topo sólido depois da abertura, botão fixo no celular e entrada suave das seções
(function () {
  var topo = document.getElementById('topo');
  var fixo = document.querySelector('.fixo');
  var hero = document.getElementById('inicio');
  var contato = document.getElementById('contato');
  function aoRolar() {
    var y = window.scrollY;
    topo.classList.toggle('solido', y > 40);
    var passouHero = y > hero.offsetHeight * 0.6;
    var noContato = contato.getBoundingClientRect().top < window.innerHeight * 0.8;
    fixo.classList.toggle('on', passouHero && !noContato);
  }
  window.addEventListener('scroll', aoRolar, { passive: true });
  aoRolar();

  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var alvos = document.querySelectorAll('.indice li, .proj, .card, .tambem, .ferr dl div');
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -8% 0px' });
  alvos.forEach(function (el) { el.classList.add('surge'); io.observe(el); });
})();
