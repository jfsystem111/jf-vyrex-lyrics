# Página web de ventas de JF Vyrex Lyrics

Esta carpeta es la página completa: `index.html` (ventas), `gracias.html` (después de pagar), `terminos.html` y `privacidad.html`.

## 1. Configura tus datos
Abre `config.js` y cambia:
- `checkout`: el enlace de compra de Polar. Cuando vendas de verdad, usa el de tu cuenta **real** (no el de sandbox).
- `descarga`: el enlace del instalador (paso 3).
- `correo`: tu correo de soporte.

## 2. Publícala gratis con GitHub Pages
1. Crea una cuenta en github.com y un repositorio público llamado `jf-vyrex-lyrics`.
2. Sube **el contenido** de esta carpeta `web` (botón *Add file → Upload files*).
3. Ve a *Settings → Pages → Branch: main / (root) → Save*.
4. En unos minutos tu web queda en `https://TU-USUARIO.github.io/jf-vyrex-lyrics/`.

## 3. Sube el instalador (GitHub Releases)
1. Crea el instalador con `crear-instalador.bat`. Sale en `dist\JF-Vyrex-Lyrics-Setup.exe`.
2. En tu repositorio: *Releases → Create a new release*, etiqueta `v2.0.0`, y arrastra el `.exe`.
3. El enlace de descarga queda así (ponlo en `config.js`):
   `https://github.com/TU-USUARIO/jf-vyrex-lyrics/releases/latest/download/JF-Vyrex-Lyrics-Setup.exe`

## 4. Conecta la página de "Gracias" en Polar
En Polar → Checkout Links → tu enlace → **Success URL**:
`https://TU-USUARIO.github.io/jf-vyrex-lyrics/gracias.html?checkout_id={CHECKOUT_ID}`

## Notas
- Windows puede mostrar "Windows protegió tu PC" la primera vez, porque el instalador no tiene firma digital. El usuario pulsa *Más información → Ejecutar de todas formas*.
- Los textos de Términos y Privacidad son una base. Revísalos con alguien que sepa de leyes en Bolivia antes de vender en serio.
