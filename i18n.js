// Idiomas de la web de JF Vyrex Lyrics. Predeterminado: inglés.
// El selector de banderitas está arriba a la derecha. La elección se recuerda en el navegador.
{
  // Banderas dibujadas (SVG), porque Windows no muestra los emojis de bandera
  const FLAG = {
    en: `<svg viewBox="0 0 30 20" preserveAspectRatio="none"><rect width="30" height="20" fill="#012169"/><path d="M0 0 30 20M30 0 0 20" stroke="#fff" stroke-width="4"/><path d="M0 0 30 20M30 0 0 20" stroke="#C8102E" stroke-width="2"/><path d="M15 0V20M0 10H30" stroke="#fff" stroke-width="6"/><path d="M15 0V20M0 10H30" stroke="#C8102E" stroke-width="3.5"/></svg>`,
    es: `<svg viewBox="0 0 30 20"><rect width="30" height="20" fill="#c60b1e"/><rect y="5" width="30" height="10" fill="#ffc400"/></svg>`,
    pt: `<svg viewBox="0 0 30 20"><rect width="30" height="20" fill="#009b3a"/><path d="M15 2 28 10 15 18 2 10z" fill="#ffdf00"/><circle cx="15" cy="10" r="4.2" fill="#002776"/></svg>`,
    de: `<svg viewBox="0 0 30 20"><rect width="30" height="20"/><rect y="6.67" width="30" height="6.67" fill="#dd0000"/><rect y="13.33" width="30" height="6.67" fill="#ffce00"/></svg>`,
    it: `<svg viewBox="0 0 30 20"><rect width="30" height="20" fill="#fff"/><rect width="10" height="20" fill="#009246"/><rect x="20" width="10" height="20" fill="#ce2b37"/></svg>`,
  };
  const LANGS = [['en', 'English'], ['es', 'Español'], ['pt', 'Português'], ['de', 'Deutsch'], ['it', 'Italiano']];

  const T = {
    en: {
      _name: 'EN',
      nav_feat: 'Features', nav_styles: 'Styles', nav_price: 'Price', nav_faq: 'FAQ', nav_dl: 'Download free',
      hero_h1: 'Your music,<br><em>word by word.</em>',
      hero_lead: 'JF Vyrex Lyrics detects the song playing on your PC and shows the lyrics animated in perfect time, with backgrounds that take the colors of the cover art.',
      hero_dl: '⬇ Download free trial', hero_buy: 'Buy · $<span class="js-price"></span>',
      hero_small: '48 hours free, no card · Windows 10 and 11 · One-time payment, no subscription',
      apps_label: 'Works with what you already play', apps_more: '+ Windows apps with media controls',
      f1_h2: 'It connects itself.<br>You just press play.',
      f1_p: "No searching, no pasting. The app reads what's playing on Windows and in your browser, finds the synced lyrics and follows them second by second, even if you skip or pause the song.",
      f1_l1: 'Detects the app that is playing and switches between them on its own',
      f1_l2: 'With the Chrome or Edge extension it knows the exact second of Spotify Web, YouTube and more',
      f1_l3: 'Control play, pause, previous and next from the same screen',
      f2_h2: 'Every word lands<br>on the beat.',
      f2_p: "The words appear in time with the song: the app works out the tempo, aligns each word to the beat and, if you want, listens to your PC's audio so the effects pulse with the bass.",
      f2_l1: 'Word-by-word sync when the lyrics allow it', f2_l2: 'Fine-tune the lead and delay',
      f2_l3: "Smart DJ: switches style and background on the chorus based on the song's energy",
      f3_h2: 'Your cover art<br>is the stage.',
      f3_p: "The background takes the colors of each song's cover and moves with it. Or pick a landscape, space, a galaxy, mist or a retro background.",
      f3_l1: '8 animated backgrounds, in HD', f3_l2: 'Saveable themes: your favorite combo in one click',
      f3_l3: '3D Studio to pick styles and backgrounds seeing the result live',
      ex1_h: 'Glass clock', ex1_p: 'Big and transparent, it blends into the background like on the iPhone. With 5 designs.',
      ex2_h: 'LED border', ex2_p: "A line of light runs around the edge of the screen to the beat, in the cover's colors.",
      ex3_h: 'Floating mini window', ex3_p: 'A little always-on-top window to follow the lyrics while you work or play.',
      ex4_h: 'Full screen', ex4_p: 'For the TV, the party or a second monitor. The controls hide on their own.',
      ex5_h: 'Your own files', ex5_p: 'It also works with your local MP3s and music files.',
      ex6_h: 'Shortcuts', ex6_p: 'Ctrl + Shift + L to show it and Ctrl + Shift + M for the mini window, from any app.',
      st_h2: '14 ways to see<br>your song.',
      st_p: 'From a constellation that joins the words with lines, to letters that explode on the beat. Here are some:',
      st_note: 'Real screenshots of the app with a sample song and cover.',
      how_h2: 'Ready in 2 minutes.',
      s1_h: 'Download and install', s1_p: 'A normal Windows installer. You get 48 hours free with every feature, no card needed.',
      s2_h: 'Play your music', s2_p: 'Open Spotify, YouTube Music or whatever you use. The lyrics appear on their own.',
      s3_h: 'Like it? Activate it', s3_p: "Buy once, the key arrives in your email, paste it in the app and it's yours forever.",
      pr_h2: 'One payment. Yours forever.', pr_sub: 'No subscriptions, no surprise charges.', pr_amtsub: 'USD · one-time payment',
      pr_l1: 'Lifetime license', pr_l2: 'Use it on <b>2 Windows PCs</b> (you can switch PCs anytime)',
      pr_l3: 'All 14 styles, 8 backgrounds and every feature', pr_l4: 'Try it free for 48 h before paying',
      pr_l5: 'Works offline for up to 14 days straight', pr_buy: 'Buy now', pr_dl: '⬇ First try free for 48 h',
      pr_fine: 'Secure card payment through Polar. The key arrives in your email instantly.',
      faq_h2: 'Frequently asked questions',
      q1: 'What computers does it work on?', a1: "Windows 10 and 11. There's no Mac version yet. The Android version is on the way.",
      q2: 'Do I need internet?', a2: 'Yes, to find each song’s lyrics. The license is checked now and then, but the app keeps working for up to 14 days with no connection.',
      q3: 'On how many PCs can I use it?', a3: 'On 2 PCs at a time. If you change computer, deactivate it on the old one from Settings → License (or from your Polar customer portal) and activate it on the new one.',
      q4: 'Do all songs show up?', a4: "The app looks for synced lyrics on LRCLIB, an open community database with millions of songs. If a song isn't there, you can search it by hand or see it unsynced. We recommend trying your songs during the free trial.",
      q5: 'How do I pay? Is it safe?', a5: 'Payment is processed by Polar with a debit or credit card. We never see your card details.',
      q6: 'I lost my key, what do I do?', a6: "Find it in the purchase email or log in to your Polar customer portal with the same email. If you can't find it, write to us at <span class=\"js-mail\"></span>.",
      q7: 'Do I have to pay every month?', a7: "No. It's a one-time payment and the license never expires.",
      foot_terms: 'Terms', foot_priv: 'Privacy', foot_contact: 'Contact',
      dl_soon: 'Download available very soon',
      g_title: "Thank you! It's yours now. 🎉", g_sub: 'Your license key arrived in your email and also appears in the Polar confirmation.',
      g_s1: "<b>Download and install</b> JF Vyrex Lyrics if you don't have it yet.", g_s2: '<b>Copy your key</b> (it starts with <code>VYREX-</code>).',
      g_s3: 'In the app go to <b>Settings → 🔑 License → I have a key</b>, paste it and press <b>Activate on this device</b>.',
      g_dl: '⬇ Download JF Vyrex Lyrics', g_help: 'Any problem? Write to us at <span class="js-mail"></span>',
      styles: [['constelacion', 'Constellation', 'the whole line joined by lines of light'], ['orbita', 'Orbit 360°', 'the words spin on a 3D sphere'], ['bomba', 'Bomb', 'the letters gather and explode'], ['hacia-ti', 'Toward you', 'the words come from the back'], ['apple', 'Apple Music', 'cascade with a sweeping glow'], ['kinetico', 'Impact', 'one giant word at a time'], ['karaoke', 'Karaoke', 'the line fills with color as you sing'], ['profundidad', 'Depth', 'the line builds up in 3D from behind'], ['paisaje', 'Orbit on a landscape', 'with an animated aurora background']],
    },
    es: {
      _name: 'ES',
      nav_feat: 'Funciones', nav_styles: 'Estilos', nav_price: 'Precio', nav_faq: 'Preguntas', nav_dl: 'Descargar gratis',
      hero_h1: 'Tu música,<br><em>palabra por palabra.</em>',
      hero_lead: 'JF Vyrex Lyrics detecta la canción que suena en tu PC y te muestra la letra animada al ritmo exacto, con fondos que toman los colores de la portada.',
      hero_dl: '⬇ Descargar prueba gratis', hero_buy: 'Comprar · $<span class="js-price"></span>',
      hero_small: '48 horas gratis, sin tarjeta · Windows 10 y 11 · Pago único, sin suscripción',
      apps_label: 'Funciona con lo que ya escuchas', apps_more: '+ apps de Windows con controles de música',
      f1_h2: 'Se conecta solo.<br>Tú solo pones play.',
      f1_p: 'No hay que buscar ni pegar nada. La app lee lo que suena en Windows y en tu navegador, encuentra la letra sincronizada y la sigue segundo a segundo, aunque adelantes o pauses la canción.',
      f1_l1: 'Detecta la app que suena y cambia sola entre ellas',
      f1_l2: 'Con la extensión para Chrome o Edge sabe el segundo exacto de Spotify Web, YouTube y más',
      f1_l3: 'Controla play, pausa, anterior y siguiente desde la misma pantalla',
      f2_h2: 'Cada palabra cae<br>en el golpe.',
      f2_p: 'Las palabras aparecen al ritmo de la canción: la app calcula el tempo, alinea cada palabra con el compás y, si quieres, escucha el audio de tu PC para que los efectos latan con el bajo.',
      f2_l1: 'Sincronización palabra por palabra cuando la letra lo permite', f2_l2: 'Ajuste fino de adelanto y retraso',
      f2_l3: 'DJ inteligente: cambia de estilo y fondo en el coro según la energía de la canción',
      f3_h2: 'Tu portada<br>es el escenario.',
      f3_p: 'El fondo toma los colores de la portada de cada canción y se mueve con ella. Si prefieres, elige un paisaje, el espacio, una galaxia, niebla o un fondo retro.',
      f3_l1: '8 fondos animados, en calidad HD', f3_l2: 'Temas guardables: tu combinación favorita con un clic',
      f3_l3: 'Estudio 3D para elegir estilos y fondos viendo el resultado en vivo',
      ex1_h: 'Reloj de cristal', ex1_p: 'Grande y transparente, se funde con el fondo como en el iPhone. Con 5 diseños.',
      ex2_h: 'Borde LED', ex2_p: 'Una línea de luz recorre el contorno de la pantalla al ritmo, con los colores de la portada.',
      ex3_h: 'Miniatura flotante', ex3_p: 'Una ventanita siempre encima para seguir la letra mientras trabajas o juegas.',
      ex4_h: 'Pantalla completa', ex4_p: 'Para la tele, la fiesta o el segundo monitor. Los controles se esconden solos.',
      ex5_h: 'Tus propios archivos', ex5_p: 'También funciona con tus MP3 y archivos de música locales.',
      ex6_h: 'Atajos', ex6_p: 'Ctrl + Shift + L para mostrarla y Ctrl + Shift + M para la miniatura, desde cualquier app.',
      st_h2: '14 formas de ver<br>tu canción.',
      st_p: 'Desde una constelación que une las palabras con líneas, hasta letras que explotan en el golpe. Estos son algunos:',
      st_note: 'Capturas reales de la app con una canción y portada de ejemplo.',
      how_h2: 'Listo en 2 minutos.',
      s1_h: 'Descarga e instala', s1_p: 'Un instalador normal de Windows. Tienes 48 horas gratis con todas las funciones, sin poner tarjeta.',
      s2_h: 'Pon tu música', s2_p: 'Abre Spotify, YouTube Music o la app que uses. La letra aparece sola.',
      s3_h: '¿Te gustó? Actívala', s3_p: 'Compra una vez, te llega la clave al correo, la pegas en la app y es tuya para siempre.',
      pr_h2: 'Un solo pago. Tuya para siempre.', pr_sub: 'Sin suscripciones ni cobros sorpresa.', pr_amtsub: 'USD · pago único',
      pr_l1: 'Licencia de por vida', pr_l2: 'Úsala en <b>2 PCs</b> con Windows (puedes cambiar de PC cuando quieras)',
      pr_l3: 'Los 14 estilos, 8 fondos y todas las funciones', pr_l4: 'Pruébala 48 h gratis antes de pagar',
      pr_l5: 'Funciona sin internet hasta 14 días seguidos', pr_buy: 'Comprar ahora', pr_dl: '⬇ Primero probar gratis 48 h',
      pr_fine: 'Pago seguro con tarjeta a través de Polar. La clave te llega al correo al instante.',
      faq_h2: 'Preguntas frecuentes',
      q1: '¿En qué computadoras funciona?', a1: 'En Windows 10 y Windows 11. Por ahora no hay versión para Mac. La versión para Android está en camino.',
      q2: '¿Necesito internet?', a2: 'Sí, para buscar la letra de cada canción. La licencia se verifica de vez en cuando, pero la app sigue funcionando hasta 14 días sin conexión.',
      q3: '¿En cuántas PCs puedo usarla?', a3: 'En 2 PCs a la vez. Si cambias de computadora, desactívala en la vieja desde Ajustes → Licencia (o desde tu portal de cliente de Polar) y actívala en la nueva.',
      q4: '¿Salen todas las canciones?', a4: 'La app busca la letra sincronizada en LRCLIB, una base de datos abierta y hecha por la comunidad, que tiene millones de canciones. Si una canción no está, puedes buscarla a mano o verla sin sincronizar. Te recomendamos probar con tus canciones durante la prueba gratis.',
      q5: '¿Cómo pago? ¿Es seguro?', a5: 'El pago lo procesa Polar con tarjeta de débito o crédito. Nosotros nunca vemos los datos de tu tarjeta.',
      q6: 'Perdí mi clave, ¿qué hago?', a6: 'Búscala en el correo de la compra o entra a tu portal de cliente de Polar con el mismo correo. Si no la encuentras, escríbenos a <span class="js-mail"></span>.',
      q7: '¿Tengo que pagar cada mes?', a7: 'No. Es un pago único y la licencia no vence.',
      foot_terms: 'Términos', foot_priv: 'Privacidad', foot_contact: 'Contacto',
      dl_soon: 'Descarga disponible muy pronto',
      g_title: '¡Gracias! Ya es tuya. 🎉', g_sub: 'Tu clave de licencia te llegó al correo y también aparece en la confirmación de Polar.',
      g_s1: '<b>Descarga e instala</b> JF Vyrex Lyrics si todavía no la tienes.', g_s2: '<b>Copia tu clave</b> (empieza con <code>VYREX-</code>).',
      g_s3: 'En la app ve a <b>Ajustes → 🔑 Licencia → Tengo una clave</b>, pégala y pulsa <b>Activar en este equipo</b>.',
      g_dl: '⬇ Descargar JF Vyrex Lyrics', g_help: '¿Algún problema? Escríbenos a <span class="js-mail"></span>',
      styles: [['constelacion', 'Constelación', 'la frase completa unida con líneas de luz'], ['orbita', 'Órbita 360°', 'las palabras giran en una esfera 3D'], ['bomba', 'Bomba', 'las letras se juntan y explotan'], ['hacia-ti', 'Hacia ti', 'las palabras vienen desde el fondo'], ['apple', 'Apple Music', 'letra en cascada con brillo que avanza'], ['kinetico', 'Impacto', 'una palabra gigante a la vez'], ['karaoke', 'Karaoke', 'la línea se llena de color al cantar'], ['profundidad', 'Profundidad', 'la frase se arma en 3D desde atrás'], ['paisaje', 'Órbita en paisaje', 'con fondo de aurora animada']],
    },
    pt: {
      _name: 'PT',
      nav_feat: 'Recursos', nav_styles: 'Estilos', nav_price: 'Preço', nav_faq: 'Perguntas', nav_dl: 'Baixar grátis',
      hero_h1: 'Sua música,<br><em>palavra por palavra.</em>',
      hero_lead: 'O JF Vyrex Lyrics detecta a música que toca no seu PC e mostra a letra animada no ritmo exato, com fundos que assumem as cores da capa.',
      hero_dl: '⬇ Baixar teste grátis', hero_buy: 'Comprar · $<span class="js-price"></span>',
      hero_small: '48 horas grátis, sem cartão · Windows 10 e 11 · Pagamento único, sem assinatura',
      apps_label: 'Funciona com o que você já escuta', apps_more: '+ apps do Windows com controles de música',
      f1_h2: 'Conecta sozinho.<br>Você só dá play.',
      f1_p: 'Não precisa procurar nem colar nada. O app lê o que toca no Windows e no navegador, encontra a letra sincronizada e a acompanha segundo a segundo, mesmo se você adiantar ou pausar a música.',
      f1_l1: 'Detecta o app que está tocando e troca sozinho entre eles',
      f1_l2: 'Com a extensão para Chrome ou Edge sabe o segundo exato do Spotify Web, YouTube e mais',
      f1_l3: 'Controla play, pausa, anterior e próximo na mesma tela',
      f2_h2: 'Cada palavra cai<br>na batida.',
      f2_p: 'As palavras aparecem no ritmo da música: o app calcula o tempo, alinha cada palavra ao compasso e, se você quiser, ouve o áudio do PC para os efeitos pulsarem com o grave.',
      f2_l1: 'Sincronização palavra por palavra quando a letra permite', f2_l2: 'Ajuste fino de adiantamento e atraso',
      f2_l3: 'DJ inteligente: muda de estilo e fundo no refrão conforme a energia da música',
      f3_h2: 'Sua capa<br>é o palco.',
      f3_p: 'O fundo assume as cores da capa de cada música e se move com ela. Se preferir, escolha uma paisagem, o espaço, uma galáxia, névoa ou um fundo retrô.',
      f3_l1: '8 fundos animados, em HD', f3_l2: 'Temas salváveis: sua combinação favorita com um clique',
      f3_l3: 'Estúdio 3D para escolher estilos e fundos vendo o resultado ao vivo',
      ex1_h: 'Relógio de vidro', ex1_p: 'Grande e transparente, funde-se ao fundo como no iPhone. Com 5 designs.',
      ex2_h: 'Borda LED', ex2_p: 'Uma linha de luz percorre a borda da tela no ritmo, com as cores da capa.',
      ex3_h: 'Miniatura flutuante', ex3_p: 'Uma janelinha sempre no topo para acompanhar a letra enquanto trabalha ou joga.',
      ex4_h: 'Tela cheia', ex4_p: 'Para a TV, a festa ou o segundo monitor. Os controles se escondem sozinhos.',
      ex5_h: 'Seus próprios arquivos', ex5_p: 'Também funciona com seus MP3 e arquivos de música locais.',
      ex6_h: 'Atalhos', ex6_p: 'Ctrl + Shift + L para mostrar e Ctrl + Shift + M para a miniatura, de qualquer app.',
      st_h2: '14 formas de ver<br>sua música.',
      st_p: 'De uma constelação que une as palavras com linhas, a letras que explodem na batida. Estes são alguns:',
      st_note: 'Capturas reais do app com uma música e capa de exemplo.',
      how_h2: 'Pronto em 2 minutos.',
      s1_h: 'Baixe e instale', s1_p: 'Um instalador normal do Windows. Você tem 48 horas grátis com todos os recursos, sem cartão.',
      s2_h: 'Toque sua música', s2_p: 'Abra o Spotify, YouTube Music ou o app que usar. A letra aparece sozinha.',
      s3_h: 'Gostou? Ative', s3_p: 'Compre uma vez, a chave chega no seu e-mail, cole no app e é sua para sempre.',
      pr_h2: 'Um só pagamento. Sua para sempre.', pr_sub: 'Sem assinaturas nem cobranças surpresa.', pr_amtsub: 'USD · pagamento único',
      pr_l1: 'Licença vitalícia', pr_l2: 'Use em <b>2 PCs</b> com Windows (pode trocar de PC quando quiser)',
      pr_l3: 'Os 14 estilos, 8 fundos e todos os recursos', pr_l4: 'Teste 48 h grátis antes de pagar',
      pr_l5: 'Funciona sem internet por até 14 dias seguidos', pr_buy: 'Comprar agora', pr_dl: '⬇ Primeiro testar grátis 48 h',
      pr_fine: 'Pagamento seguro com cartão pela Polar. A chave chega no seu e-mail na hora.',
      faq_h2: 'Perguntas frequentes',
      q1: 'Em quais computadores funciona?', a1: 'No Windows 10 e 11. Por enquanto não há versão para Mac. A versão para Android está a caminho.',
      q2: 'Preciso de internet?', a2: 'Sim, para buscar a letra de cada música. A licença é verificada de vez em quando, mas o app continua funcionando por até 14 dias sem conexão.',
      q3: 'Em quantos PCs posso usar?', a3: 'Em 2 PCs ao mesmo tempo. Se trocar de computador, desative no antigo em Configurações → Licença (ou no seu portal de cliente da Polar) e ative no novo.',
      q4: 'Aparecem todas as músicas?', a4: 'O app busca a letra sincronizada no LRCLIB, um banco de dados aberto feito pela comunidade, com milhões de músicas. Se uma música não estiver lá, você pode procurá-la à mão ou vê-la sem sincronizar. Recomendamos testar com suas músicas durante o teste grátis.',
      q5: 'Como pago? É seguro?', a5: 'O pagamento é processado pela Polar com cartão de débito ou crédito. Nós nunca vemos os dados do seu cartão.',
      q6: 'Perdi minha chave, e agora?', a6: 'Procure no e-mail da compra ou entre no seu portal de cliente da Polar com o mesmo e-mail. Se não encontrar, escreva para <span class="js-mail"></span>.',
      q7: 'Preciso pagar todo mês?', a7: 'Não. É um pagamento único e a licença não expira.',
      foot_terms: 'Termos', foot_priv: 'Privacidade', foot_contact: 'Contato',
      dl_soon: 'Download disponível muito em breve',
      g_title: 'Obrigado! Agora é sua. 🎉', g_sub: 'Sua chave de licença chegou no seu e-mail e também aparece na confirmação da Polar.',
      g_s1: '<b>Baixe e instale</b> o JF Vyrex Lyrics se ainda não tiver.', g_s2: '<b>Copie sua chave</b> (começa com <code>VYREX-</code>).',
      g_s3: 'No app vá em <b>Configurações → 🔑 Licença → Tenho uma chave</b>, cole e clique em <b>Ativar neste dispositivo</b>.',
      g_dl: '⬇ Baixar o JF Vyrex Lyrics', g_help: 'Algum problema? Escreva para <span class="js-mail"></span>',
      styles: [['constelacion', 'Constelação', 'a frase inteira unida por linhas de luz'], ['orbita', 'Órbita 360°', 'as palavras giram numa esfera 3D'], ['bomba', 'Bomba', 'as letras se juntam e explodem'], ['hacia-ti', 'Até você', 'as palavras vêm do fundo'], ['apple', 'Apple Music', 'letra em cascata com brilho que avança'], ['kinetico', 'Impacto', 'uma palavra gigante por vez'], ['karaoke', 'Karaokê', 'a linha se enche de cor ao cantar'], ['profundidad', 'Profundidade', 'a frase se monta em 3D a partir do fundo'], ['paisaje', 'Órbita na paisagem', 'com fundo de aurora animada']],
    },
    de: {
      _name: 'DE',
      nav_feat: 'Funktionen', nav_styles: 'Stile', nav_price: 'Preis', nav_faq: 'Fragen', nav_dl: 'Gratis laden',
      hero_h1: 'Deine Musik,<br><em>Wort für Wort.</em>',
      hero_lead: 'JF Vyrex Lyrics erkennt den Song, der auf deinem PC läuft, und zeigt den Text animiert im genauen Takt – mit Hintergründen in den Farben des Covers.',
      hero_dl: '⬇ Gratis testen', hero_buy: 'Kaufen · $<span class="js-price"></span>',
      hero_small: '48 Stunden gratis, ohne Karte · Windows 10 und 11 · Einmalzahlung, kein Abo',
      apps_label: 'Funktioniert mit dem, was du schon hörst', apps_more: '+ Windows-Apps mit Mediensteuerung',
      f1_h2: 'Verbindet sich selbst.<br>Du drückst nur Play.',
      f1_p: 'Kein Suchen, kein Einfügen. Die App liest, was in Windows und im Browser läuft, findet den synchronisierten Text und folgt ihm Sekunde für Sekunde – auch wenn du vorspulst oder pausierst.',
      f1_l1: 'Erkennt die laufende App und wechselt von selbst zwischen ihnen',
      f1_l2: 'Mit der Chrome- oder Edge-Erweiterung kennt sie die genaue Sekunde von Spotify Web, YouTube und mehr',
      f1_l3: 'Steuere Play, Pause, Zurück und Weiter vom selben Bildschirm',
      f2_h2: 'Jedes Wort trifft<br>den Beat.',
      f2_p: 'Die Wörter erscheinen im Takt des Songs: Die App ermittelt das Tempo, richtet jedes Wort am Beat aus und hört auf Wunsch den PC-Ton mit, damit die Effekte mit dem Bass pulsieren.',
      f2_l1: 'Synchronisation Wort für Wort, wenn der Text es erlaubt', f2_l2: 'Feinabstimmung von Vorlauf und Verzögerung',
      f2_l3: 'Smart DJ: wechselt im Refrain Stil und Hintergrund je nach Energie des Songs',
      f3_h2: 'Dein Cover<br>ist die Bühne.',
      f3_p: 'Der Hintergrund nimmt die Farben des Covers jedes Songs an und bewegt sich mit ihm. Oder wähle eine Landschaft, den Weltraum, eine Galaxie, Nebel oder einen Retro-Hintergrund.',
      f3_l1: '8 animierte Hintergründe, in HD', f3_l2: 'Speicherbare Themes: deine Lieblingskombi mit einem Klick',
      f3_l3: '3D-Studio zum Auswählen von Stilen und Hintergründen mit Live-Vorschau',
      ex1_h: 'Glas-Uhr', ex1_p: 'Groß und transparent, verschmilzt mit dem Hintergrund wie am iPhone. Mit 5 Designs.',
      ex2_h: 'LED-Rand', ex2_p: 'Eine Lichtlinie läuft im Takt am Bildschirmrand entlang, in den Farben des Covers.',
      ex3_h: 'Schwebendes Mini-Fenster', ex3_p: 'Ein kleines Fenster immer im Vordergrund, um dem Text beim Arbeiten oder Spielen zu folgen.',
      ex4_h: 'Vollbild', ex4_p: 'Für den Fernseher, die Party oder den zweiten Monitor. Die Steuerung blendet sich selbst aus.',
      ex5_h: 'Deine eigenen Dateien', ex5_p: 'Funktioniert auch mit deinen lokalen MP3- und Musikdateien.',
      ex6_h: 'Tastenkürzel', ex6_p: 'Strg + Umschalt + L zum Anzeigen und Strg + Umschalt + M für das Mini-Fenster, aus jeder App.',
      st_h2: '14 Arten, deinen<br>Song zu sehen.',
      st_p: 'Von einer Konstellation, die die Wörter mit Linien verbindet, bis zu Buchstaben, die im Beat explodieren. Hier ein paar:',
      st_note: 'Echte Screenshots der App mit einem Beispielsong und -cover.',
      how_h2: 'Fertig in 2 Minuten.',
      s1_h: 'Herunterladen und installieren', s1_p: 'Ein normales Windows-Installationsprogramm. Du bekommst 48 Stunden gratis mit allen Funktionen, ohne Karte.',
      s2_h: 'Spiel deine Musik', s2_p: 'Öffne Spotify, YouTube Music oder was du nutzt. Der Text erscheint von selbst.',
      s3_h: 'Gefällt dir? Aktiviere sie', s3_p: 'Einmal kaufen, der Schlüssel kommt per E-Mail, in die App einfügen und sie gehört dir für immer.',
      pr_h2: 'Eine Zahlung. Für immer deine.', pr_sub: 'Keine Abos, keine Überraschungskosten.', pr_amtsub: 'USD · Einmalzahlung',
      pr_l1: 'Lebenslange Lizenz', pr_l2: 'Nutze sie auf <b>2 Windows-PCs</b> (du kannst jederzeit den PC wechseln)',
      pr_l3: 'Alle 14 Stile, 8 Hintergründe und sämtliche Funktionen', pr_l4: 'Teste sie 48 h gratis vor dem Kauf',
      pr_l5: 'Funktioniert bis zu 14 Tage am Stück offline', pr_buy: 'Jetzt kaufen', pr_dl: '⬇ Erst 48 h gratis testen',
      pr_fine: 'Sichere Kartenzahlung über Polar. Der Schlüssel kommt sofort per E-Mail.',
      faq_h2: 'Häufige Fragen',
      q1: 'Auf welchen Computern läuft es?', a1: 'Windows 10 und 11. Eine Mac-Version gibt es noch nicht. Die Android-Version ist in Arbeit.',
      q2: 'Brauche ich Internet?', a2: 'Ja, um den Text jedes Songs zu finden. Die Lizenz wird ab und zu geprüft, aber die App läuft bis zu 14 Tage ohne Verbindung weiter.',
      q3: 'Auf wie vielen PCs kann ich sie nutzen?', a3: 'Auf 2 PCs gleichzeitig. Wenn du den Computer wechselst, deaktiviere sie am alten unter Einstellungen → Lizenz (oder in deinem Polar-Kundenportal) und aktiviere sie am neuen.',
      q4: 'Erscheinen alle Songs?', a4: 'Die App sucht den synchronisierten Text bei LRCLIB, einer offenen Community-Datenbank mit Millionen von Songs. Fehlt ein Song, kannst du ihn von Hand suchen oder ohne Synchronisation ansehen. Teste am besten deine Songs während der Gratis-Testphase.',
      q5: 'Wie zahle ich? Ist es sicher?', a5: 'Die Zahlung wird von Polar per Debit- oder Kreditkarte abgewickelt. Wir sehen deine Kartendaten nie.',
      q6: 'Ich habe meinen Schlüssel verloren, was tun?', a6: 'Suche ihn in der Kauf-E-Mail oder melde dich mit derselben E-Mail im Polar-Kundenportal an. Findest du ihn nicht, schreib uns an <span class="js-mail"></span>.',
      q7: 'Muss ich jeden Monat zahlen?', a7: 'Nein. Es ist eine Einmalzahlung und die Lizenz läuft nie ab.',
      foot_terms: 'Nutzungsbedingungen', foot_priv: 'Datenschutz', foot_contact: 'Kontakt',
      dl_soon: 'Download sehr bald verfügbar',
      g_title: 'Danke! Sie gehört jetzt dir. 🎉', g_sub: 'Dein Lizenzschlüssel ist per E-Mail angekommen und steht auch in der Polar-Bestätigung.',
      g_s1: '<b>Lade und installiere</b> JF Vyrex Lyrics, falls du es noch nicht hast.', g_s2: '<b>Kopiere deinen Schlüssel</b> (beginnt mit <code>VYREX-</code>).',
      g_s3: 'Geh in der App zu <b>Einstellungen → 🔑 Lizenz → Ich habe einen Schlüssel</b>, füge ihn ein und klicke <b>Auf diesem Gerät aktivieren</b>.',
      g_dl: '⬇ JF Vyrex Lyrics herunterladen', g_help: 'Ein Problem? Schreib uns an <span class="js-mail"></span>',
      styles: [['constelacion', 'Konstellation', 'die ganze Zeile mit Lichtlinien verbunden'], ['orbita', 'Orbit 360°', 'die Wörter drehen sich auf einer 3D-Kugel'], ['bomba', 'Bombe', 'die Buchstaben sammeln sich und explodieren'], ['hacia-ti', 'Auf dich zu', 'die Wörter kommen aus der Tiefe'], ['apple', 'Apple Music', 'Kaskade mit wanderndem Glanz'], ['kinetico', 'Impakt', 'ein Riesenwort nach dem anderen'], ['karaoke', 'Karaoke', 'die Zeile füllt sich beim Singen mit Farbe'], ['profundidad', 'Tiefe', 'die Zeile baut sich in 3D von hinten auf'], ['paisaje', 'Orbit in Landschaft', 'mit animiertem Polarlicht-Hintergrund']],
    },
    it: {
      _name: 'IT',
      nav_feat: 'Funzioni', nav_styles: 'Stili', nav_price: 'Prezzo', nav_faq: 'Domande', nav_dl: 'Scarica gratis',
      hero_h1: 'La tua musica,<br><em>parola per parola.</em>',
      hero_lead: 'JF Vyrex Lyrics rileva la canzone che suona sul tuo PC e mostra il testo animato a tempo esatto, con sfondi che prendono i colori della copertina.',
      hero_dl: '⬇ Scarica la prova gratis', hero_buy: 'Acquista · $<span class="js-price"></span>',
      hero_small: '48 ore gratis, senza carta · Windows 10 e 11 · Pagamento unico, nessun abbonamento',
      apps_label: 'Funziona con quello che già ascolti', apps_more: '+ app di Windows con controlli musicali',
      f1_h2: 'Si collega da solo.<br>Tu premi solo play.',
      f1_p: 'Niente ricerche, niente da incollare. L’app legge ciò che suona in Windows e nel browser, trova il testo sincronizzato e lo segue secondo per secondo, anche se mandi avanti o metti in pausa.',
      f1_l1: 'Rileva l’app che suona e passa da sola tra di esse',
      f1_l2: 'Con l’estensione per Chrome o Edge conosce il secondo esatto di Spotify Web, YouTube e altro',
      f1_l3: 'Controlla play, pausa, precedente e successivo dalla stessa schermata',
      f2_h2: 'Ogni parola cade<br>sul battito.',
      f2_p: 'Le parole appaiono a tempo con la canzone: l’app calcola il tempo, allinea ogni parola alla battuta e, se vuoi, ascolta l’audio del PC così gli effetti pulsano con il basso.',
      f2_l1: 'Sincronizzazione parola per parola quando il testo lo consente', f2_l2: 'Regolazione fine di anticipo e ritardo',
      f2_l3: 'DJ intelligente: cambia stile e sfondo nel ritornello in base all’energia della canzone',
      f3_h2: 'La tua copertina<br>è il palco.',
      f3_p: 'Lo sfondo prende i colori della copertina di ogni canzone e si muove con essa. Oppure scegli un paesaggio, lo spazio, una galassia, nebbia o uno sfondo retrò.',
      f3_l1: '8 sfondi animati, in HD', f3_l2: 'Temi salvabili: la tua combinazione preferita con un clic',
      f3_l3: 'Studio 3D per scegliere stili e sfondi vedendo il risultato dal vivo',
      ex1_h: 'Orologio di vetro', ex1_p: 'Grande e trasparente, si fonde con lo sfondo come sull’iPhone. Con 5 design.',
      ex2_h: 'Bordo LED', ex2_p: 'Una linea di luce percorre il bordo dello schermo a tempo, con i colori della copertina.',
      ex3_h: 'Mini finestra flottante', ex3_p: 'Una finestrella sempre in primo piano per seguire il testo mentre lavori o giochi.',
      ex4_h: 'Schermo intero', ex4_p: 'Per la TV, la festa o il secondo monitor. I controlli si nascondono da soli.',
      ex5_h: 'I tuoi file', ex5_p: 'Funziona anche con i tuoi MP3 e file musicali locali.',
      ex6_h: 'Scorciatoie', ex6_p: 'Ctrl + Maiusc + L per mostrarla e Ctrl + Maiusc + M per la mini finestra, da qualsiasi app.',
      st_h2: '14 modi di vedere<br>la tua canzone.',
      st_p: 'Da una costellazione che unisce le parole con linee, a lettere che esplodono sul battito. Eccone alcuni:',
      st_note: 'Screenshot reali dell’app con una canzone e una copertina di esempio.',
      how_h2: 'Pronto in 2 minuti.',
      s1_h: 'Scarica e installa', s1_p: 'Un normale installer di Windows. Hai 48 ore gratis con tutte le funzioni, senza carta.',
      s2_h: 'Metti la tua musica', s2_p: 'Apri Spotify, YouTube Music o l’app che usi. Il testo appare da solo.',
      s3_h: 'Ti piace? Attivala', s3_p: 'Acquista una volta, la chiave arriva via email, incollala nell’app ed è tua per sempre.',
      pr_h2: 'Un solo pagamento. Tua per sempre.', pr_sub: 'Nessun abbonamento, nessun addebito a sorpresa.', pr_amtsub: 'USD · pagamento unico',
      pr_l1: 'Licenza a vita', pr_l2: 'Usala su <b>2 PC</b> Windows (puoi cambiare PC quando vuoi)',
      pr_l3: 'Tutti i 14 stili, 8 sfondi e ogni funzione', pr_l4: 'Provala 48 h gratis prima di pagare',
      pr_l5: 'Funziona offline fino a 14 giorni di fila', pr_buy: 'Acquista ora', pr_dl: '⬇ Prima prova gratis 48 h',
      pr_fine: 'Pagamento sicuro con carta tramite Polar. La chiave arriva subito via email.',
      faq_h2: 'Domande frequenti',
      q1: 'Su quali computer funziona?', a1: 'Windows 10 e 11. Per ora non c’è una versione per Mac. La versione per Android è in arrivo.',
      q2: 'Mi serve internet?', a2: 'Sì, per trovare il testo di ogni canzone. La licenza viene verificata ogni tanto, ma l’app continua a funzionare fino a 14 giorni senza connessione.',
      q3: 'Su quanti PC posso usarla?', a3: 'Su 2 PC alla volta. Se cambi computer, disattivala sul vecchio da Impostazioni → Licenza (o dal tuo portale cliente Polar) e attivala sul nuovo.',
      q4: 'Compaiono tutte le canzoni?', a4: 'L’app cerca il testo sincronizzato su LRCLIB, un database aperto fatto dalla comunità, con milioni di canzoni. Se una canzone non c’è, puoi cercarla a mano o vederla senza sincronizzazione. Ti consigliamo di provare con le tue canzoni durante la prova gratis.',
      q5: 'Come pago? È sicuro?', a5: 'Il pagamento è gestito da Polar con carta di debito o credito. Noi non vediamo mai i dati della tua carta.',
      q6: 'Ho perso la chiave, come faccio?', a6: 'Cercala nell’email dell’acquisto o accedi al tuo portale cliente Polar con la stessa email. Se non la trovi, scrivici a <span class="js-mail"></span>.',
      q7: 'Devo pagare ogni mese?', a7: 'No. È un pagamento unico e la licenza non scade.',
      foot_terms: 'Termini', foot_priv: 'Privacy', foot_contact: 'Contatti',
      dl_soon: 'Download disponibile prestissimo',
      g_title: 'Grazie! Ora è tua. 🎉', g_sub: 'La tua chiave di licenza è arrivata via email e appare anche nella conferma di Polar.',
      g_s1: "<b>Scarica e installa</b> JF Vyrex Lyrics se non ce l'hai ancora.", g_s2: '<b>Copia la tua chiave</b> (inizia con <code>VYREX-</code>).',
      g_s3: "Nell'app vai in <b>Impostazioni → 🔑 Licenza → Ho una chiave</b>, incollala e premi <b>Attiva su questo dispositivo</b>.",
      g_dl: '⬇ Scarica JF Vyrex Lyrics', g_help: 'Qualche problema? Scrivici a <span class="js-mail"></span>',
      styles: [['constelacion', 'Costellazione', 'l’intera frase unita da linee di luce'], ['orbita', 'Orbita 360°', 'le parole ruotano su una sfera 3D'], ['bomba', 'Bomba', 'le lettere si uniscono ed esplodono'], ['hacia-ti', 'Verso di te', 'le parole vengono dal fondo'], ['apple', 'Apple Music', 'cascata con bagliore che avanza'], ['kinetico', 'Impatto', 'una parola gigante alla volta'], ['karaoke', 'Karaoke', 'la riga si riempie di colore cantando'], ['profundidad', 'Profondità', 'la frase si costruisce in 3D dal fondo'], ['paisaje', 'Orbita nel paesaggio', 'con sfondo di aurora animata']],
    },
  };

  // ---- Lógica ----
  const SUP = Object.keys(T);
  const saved = (() => { try { return localStorage.getItem('vyrex_lang'); } catch { return null; } })();
  const browser = (navigator.language || 'en').slice(0, 2).toLowerCase();
  let current = SUP.includes(saved) ? saved : (SUP.includes(browser) ? browser : 'en');
  window.__T = T[current];

  const rail = document.getElementById('rail');
  function renderRail(d) {
    if (!rail) return;
    rail.innerHTML = d.styles.map(([f, t, desc]) =>
      `<figure><img src="img/${f}.webp" alt="${t}" loading="lazy" width="1100" height="619"><figcaption><b>${t}</b>${desc}</figcaption></figure>`).join('');
  }

  function fillVars() {
    const V = window.VYREX || {};
    document.querySelectorAll('.js-price').forEach((e) => (e.textContent = V.precio || '9.99'));
    document.querySelectorAll('.js-mail').forEach((e) => (e.textContent = V.correo || ''));
  }

  function apply(lang) {
    const d = T[lang] || T.en;
    window.__T = d; current = lang;
    document.documentElement.lang = lang;
    for (const el of document.querySelectorAll('[data-i18n]')) {
      const v = d[el.getAttribute('data-i18n')];
      if (v != null) el.innerHTML = v;
    }
    renderRail(d);
    fillVars();
    const flag = document.getElementById('langFlag'), name = document.getElementById('langName');
    if (flag) flag.innerHTML = FLAG[lang];
    if (name) name.textContent = d._name;
    try { localStorage.setItem('vyrex_lang', lang); } catch {}
    const btn = document.getElementById('langBtn'), menu = document.getElementById('langMenu');
    if (menu) { menu.hidden = true; btn.setAttribute('aria-expanded', 'false'); }
  }

  function buildMenu() {
    const menu = document.getElementById('langMenu'), btn = document.getElementById('langBtn');
    if (!menu || !btn) return;
    menu.innerHTML = LANGS.map(([code, label]) =>
      `<button role="option" data-lang="${code}"><span class="flag">${FLAG[code]}</span>${label}</button>`).join('');
    menu.querySelectorAll('button').forEach((b) => (b.onclick = () => apply(b.dataset.lang)));
    btn.onclick = (e) => { e.stopPropagation(); const h = menu.hidden; menu.hidden = !h; btn.setAttribute('aria-expanded', String(h)); };
    document.addEventListener('click', () => { if (!menu.hidden) { menu.hidden = true; btn.setAttribute('aria-expanded', 'false'); } });
    menu.onclick = (e) => e.stopPropagation();
  }

  // Carrusel de estilos
  function wireRail() {
    if (!rail) return;
    const go = (dir) => rail.firstElementChild && rail.scrollBy({ left: dir * rail.firstElementChild.offsetWidth * 1.03, behavior: 'smooth' });
    const p = document.getElementById('prev'), n = document.getElementById('next');
    if (p) p.onclick = () => go(-1);
    if (n) n.onclick = () => go(1);
    rail.tabIndex = 0;
    rail.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); });
  }

  function start() {
    const y = document.getElementById('year');
    if (y) y.textContent = new Date().getFullYear();
    buildMenu();
    wireRail();
    apply(current);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
}
