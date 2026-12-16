// ⚙️ CONFIGURACIÓN DE TU TIENDA — cambia solo esto y se actualiza en todas las páginas
window.VYREX = {
  precio: '9.99',
  // Enlace de compra de Polar (Catalog → Checkout Links). Cambia al de tu cuenta REAL cuando vendas.
  checkout: 'https://sandbox-api.polar.sh/v1/checkout-links/polar_cl_Z4aiHpyR9mQwGRUr3fFVBrStpEWVzugLLG4az07ndeg/redirect',
  // Enlace directo al instalador (por ejemplo en GitHub Releases)
  descarga: 'https://github.com/jfsystem111/jf-vyrex-lyrics/releases/latest/download/JF-Vyrex-Lyrics-Setup.exe',
  // Tu correo de soporte
  correo: 'jfsystem111@gmail.com',
};
// Enlaces. El texto, el precio y el correo los pone i18n.js (según el idioma).
document.addEventListener('DOMContentLoaded', () => {
  const V = window.VYREX, dlOk = V.descarga && !/TU-USUARIO/.test(V.descarga);
  document.querySelectorAll('.js-buy').forEach((a) => { a.href = V.checkout; });
  document.querySelectorAll('.js-mailto').forEach((a) => { a.href = 'mailto:' + V.correo; a.title = V.correo; });
  document.querySelectorAll('.js-dl').forEach((a) => {
    if (dlOk) a.href = V.descarga;
    else a.addEventListener('click', (e) => { e.preventDefault(); a.textContent = (window.__T && window.__T.dl_soon) || 'Soon'; });
  });
  // Ventana de pago de Polar dentro de la misma página
  if (document.querySelector('[data-polar-checkout]')) {
    const s = document.createElement('script');
    s.src = 'https://cdn.jsdelivr.net/npm/@polar-sh/checkout@0.1/dist/embed.global.js';
    s.setAttribute('data-auto-init', '');
    document.body.append(s);
  }
});
