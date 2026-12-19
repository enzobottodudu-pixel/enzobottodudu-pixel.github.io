/* Pixel da Meta (ID público, não é segredo). A compra é registrada pela Kiwify no checkout. */
!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '2293097981257276');
fbq('track', 'PageView');
var produto = document.body && document.body.getAttribute('data-produto');
if (produto) fbq('track', 'ViewContent', { content_name: produto, value: 47, currency: 'BRL' });
document.addEventListener('click', function (e) {
  var a = e.target.closest && e.target.closest('a[href*="pay.kiwify.com.br"]');
  if (a) fbq('track', 'InitiateCheckout', { content_name: produto || '', value: 47, currency: 'BRL' });
});
