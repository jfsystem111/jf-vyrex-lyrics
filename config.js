// ⚙️ CONFIGURACIÓN DE TU TIENDA — cambia solo esto y se actualiza en todas las páginas
window.VYREX = {
  precio: '9.99',
  // Enlace de compra de Polar (Catalog → Checkout Links). Cambia al de tu cuenta REAL cuando vendas.
  checkout: 'https://sandbox-api.polar.sh/v1/checkout-links/polar_cl_Z4aiHpyR9mQwGRUr3fFVBrStpEWVzugLLG4az07ndeg/redirect',
  // Enlace directo al instalador (por ejemplo en GitHub Releases)
  descarga: 'https://github.com/TU-USUARIO/jf-vyrex-lyrics/releases/latest/download/JF-Vyrex-Lyrics-Setup.exe',
  // Tu correo de soporte
  correo: 'jfsystem111@gmail.com',
};
// Rellena precio, correo y enlaces en la página
document.addEventListener('DOMContentLoaded', () => {
  const V = window.VYREX, ok = (u) => u && !/TU-USUARIO|tucorreo/.test(u);
  document.querySelectorAll('.js-price').forEach((e) => (e.textContent = V.precio));
  document.querySelectorAll('.js-mail').forEach((e) => (e.textContent = V.correo));
  document.querySelectorAll('.js-mailto').forEach((a) => { a.href = 'mailto:' + V.correo; a.title = V.correo; });
  document.querySelectorAll('.js-buy').forEach((a) => { a.href = V.checkout; });
  document.querySelectorAll('.js-dl').forEach((a) => {
    if (ok(V.descarga)) a.href = V.descarga;
    else a.addEventListener('click', (e) => { e.preventDefault(); a.textContent = 'Descarga disponible muy pronto'; });
  });
  // Pago dentro de la misma página (ventana de Polar), después de poner los enlaces
  if (document.querySelector('[data-polar-checkout]')) {
    const s = document.createElement('script');
    s.src = 'https://cdn.jsdelivr.net/npm/@polar-sh/checkout@0.1/dist/embed.global.js';
    s.setAttribute('data-auto-init', '');
    document.body.append(s);
  }
});
