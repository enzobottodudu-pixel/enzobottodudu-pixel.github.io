/* Barra de compra no celular: aparece depois do topo e some na oferta. */
(function () {
  var barra = document.querySelector('.barra'), topo = document.querySelector('.topo'),
      oferta = document.getElementById('oferta');
  if (!barra || !topo || !('IntersectionObserver' in window)) return;
  var passouTopo = false, naOferta = false;
  function atualiza() { barra.classList.toggle('on', passouTopo && !naOferta); }
  new IntersectionObserver(function (e) { passouTopo = !e[0].isIntersecting; atualiza(); }).observe(topo);
  if (oferta) new IntersectionObserver(function (e) { naOferta = e[0].isIntersecting; atualiza(); }).observe(oferta);
})();
