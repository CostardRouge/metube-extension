export default {
  // Meta, header
  metaTitle: 'MeTube Sender – De YouTube a tu MeTube, en un clic',
  metaDescription:
    'Una extensión de Chrome que pone un botón de descarga en los videos de YouTube, los envía a tu MeTube autoalojado y reproduce sus descargas en un reproductor superpuesto a YouTube.',
  skip: 'Ir al contenido',
  langSwitch: 'Idioma',
  navFeatures: 'Funciones',
  navInstall: 'Instalación',
  navConfigure: 'Configuración',
  navMenu: 'Menú',
  navPlayer: 'Reproductor',
  navServer: 'Servidor',
  navTroubleshooting: 'Ayuda',

  // Hero
  heroTitle: 'Un botón de descarga en cada video de YouTube',
  heroLead:
    'Con un clic, el video va a tu <a href="https://github.com/alexta69/metube">MeTube</a> autoalojado. El botón muestra el progreso y luego reproduce el archivo, sin salir de YouTube.',
  heroDownload: 'Descargar la última versión',
  heroDownloadVersion: 'Descargar la v$1 (zip)',
  heroInstall: 'Guía de instalación',
  heroNote: 'Para Chrome. Gratis y de código abierto.',
  heroNoteVersion:
    'Gratis y de código abierto. Última versión publicada el $1, con su suma de comprobación SHA-256.',

  // Captures and demo
  demoLabel:
    'Grabación de pantalla: un clic en el botón de una miniatura, el progreso y luego el video en el reproductor de la extensión',
  demoToggle: 'Reproducir o pausar la grabación',
  demoCaption:
    'La extensión, grabada en funcionamiento. La página de YouTube que la rodea es una reconstrucción, con las películas libres de Blender.',
  featQuickText2: 'Los videos que MeTube ya tiene muestran <b>Ver</b>; los que están en camino indican cuánto llevan.',
  featPopupText2: '¿Prefieres no abrir ninguna ventana? Con una opción, el clic en el icono descarga al instante.',
  shotWatch:
    'La página de un video de YouTube: el botón coral 1080p en la barra del reproductor, su menú abierto y el estado de los demás videos al lado',
  shotPopup:
    'La ventana de la extensión: el video actual, una descarga al 64 % y los demás videos de la página para marcar',
  shotPlayer:
    'El reproductor de la extensión sobre YouTube: la película se reproduce desde MeTube, con su barra de control',
  shotEnd: 'Final del video: eliminarlo de MeTube, volver a verlo o conservarlo',
  shotSettings:
    'La página de configuración: tus formatos arriba, una pestaña por lugar y una vista previa en vivo',
  shotExt: 'La página de extensiones de Chrome, en modo de desarrollador, con MeTube Sender cargada',
  setPick: 'Pestañas de la configuración',

  menuSettings: 'Configuración de MeTube…',
  menuOpen: 'Abrir MeTube',
  menuPlay: 'Ver aquí',
  menuVideo1080: 'Video · 1080p · MP4',
  menuAudioM4a: 'Audio · M4A',
  menuSubsFrEn: 'Subtítulos · Francés + Inglés',
  menuMore: 'Otras calidades',
  menuVideoBest: 'Video · Mejor calidad · MP4',
  menuVideo4k: 'Video · 2160p (4K) · MP4',
  menuVideo720: 'Video · 720p · MP4',
  menuAudioMp3: 'Audio · MP3 · 320 kbps',
  menuAudioFlac: 'Audio · FLAC · sin pérdida',
  menuSubsFr: 'Subtítulos · Francés',
  menuSubsEn: 'Subtítulos · Inglés',

  // Features
  featQuickTitle: 'También en el video que estás viendo',
  featQuickText:
    'El botón está en las miniaturas y en la barra del reproductor. Un clic usa tu formato habitual; la flecha ofrece el audio, los subtítulos o <b>Ver aquí</b>.',
  featTabTitle: 'El progreso en el título de la pestaña',
  featTabText:
    'Ponte a otra cosa: la pestaña de YouTube dice por dónde va la descarga y te avisa cuando termina.',
  featPopupTitle: 'El icono abre todo lo que hay en la página',
  featPopupText:
    'El video actual, lo que MeTube está haciendo y todos los demás videos, Shorts y listas de reproducción enlazados en la página: marca y envía.',
  featCleanTitle: 'Enlaces limpios',
  featCleanText:
    'Los parámetros de seguimiento se quitan; los enlaces cortos, móviles e insertados pasan a la dirección estándar. Los de otros sitios no se tocan: MeTube acepta todo lo que acepta yt-dlp.',
  featFeedbackTitle: 'Sabes si funcionó',
  featFeedbackText:
    'La insignia del icono cuenta los envíos. Un <b>!</b> rojo significa que algo falló: la ventana dice por qué.',

  // Install
  installTitle: 'Tres clics en tu navegador. Sin pasar por ninguna tienda.',
  installLead:
    'Descarga el último <code>metube-sender-&lt;version&gt;.zip</code> y descomprímelo en una carpeta que vayas a conservar. Si prefieres usar el código aún sin publicar, clona el repositorio.',
  installStep1: 'Abre <code>chrome://extensions</code>.',
  installStep2: 'Activa el <b>Modo Desarrollador</b> (interruptor de arriba a la derecha).',
  installStep3:
    'Haz clic en <b>Cargar descomprimida</b> (en Latinoamérica, “Cargar extensión sin empaquetar”) y selecciona la carpeta que contiene <code>manifest.json</code>.',
  installStep4:
    'Se abre la página de configuración. Escribe la dirección de tu MeTube, haz clic en <b>Conectar</b> y luego en <b>Permitir</b>.',
  installStep5:
    'Opcional: haz clic en el icono del rompecabezas y fija <b>MeTube Sender</b>, para que su insignia esté siempre visible.',
  shortcutTitle: 'Atajo de teclado',
  shortcutText:
    'El atajo del reproductor es <kbd>Alt</kbd>+<kbd>Mayús</kbd>+<kbd>M</kbd> (<kbd>Opción</kbd>+<kbd>Mayús</kbd>+<kbd>M</kbd> en Mac). Para cambiarlo, o si otra extensión ya lo usa, abre <code>chrome://extensions/shortcuts</code> y edita <b>Ver desde MeTube el video de YouTube actual</b>. La configuración muestra el atajo actual en la pestaña <b>Reproductor</b>, con un botón <b>Cambiar</b>.',
  updateTitle: 'Actualizar',
  updateButton:
    'La configuración te avisa cuando hay una versión nueva: haz clic en <b>Actualizar</b> y, la primera vez, elige la carpeta de la extensión. Se reinicia sola, con tu configuración.',
  updateText:
    'A mano: descomprime la nueva versión en la <b>misma</b> carpeta, reemplazando sus archivos (o actualiza tu copia del repositorio), y haz clic en el icono de volver a cargar en la tarjeta de la extensión. Si la cargas desde otra carpeta, se instala una segunda extensión, sin tu configuración.',
  updateCommand:
    'En macOS o Linux, este comando lo hace por ti. Pon al final la ruta de tu carpeta y luego vuelve a cargar la extensión.',

  // Configure
  confTitle: 'Una dirección y ya tienes conexión.',
  confLead:
    'Arriba, tus formatos, que se usan en todas partes. Debajo, una pestaña por cada lugar donde actúa la extensión, con su vista previa en vivo. Todo se guarda a medida que lo cambias; solo la conexión tiene un botón: <b>Conectar</b> le pide al navegador acceso a tu MeTube (haz clic en <b>Permitir</b>) y luego muestra las versiones de MeTube y de yt-dlp que encuentra.',
  tabThumbs: 'Miniaturas',
  tabPlayer: 'Reproductor',
  tabMenu: 'Clic derecho',
  tabIcon: 'Icono',
  tabTitle: 'Pestaña',
  tabServer: 'Conexión',
  setUrl:
    'La dirección de MeTube, p. ej. <code>https://metube.example.com</code>. Si MeTube usa un prefijo de ruta (<code>URL_PREFIX</code>), inclúyelo: <code>https://example.com/metube</code>.',
  setAuthName: 'Protección: contraseña',
  setAuth:
    'Se envía como <code>Authorization: Basic …</code> en cada solicitud, p. ej. para el <code>basicAuth</code> de Traefik.',
  setAccessName: 'Protección: Cloudflare Access',
  setAccess:
    'Un <b>token de servicio</b> de Cloudflare Access, enviado como <code>CF-Access-Client-Id</code> y <code>CF-Access-Client-Secret</code> en cada solicitud, para un MeTube protegido por Cloudflare Access, cuya página de inicio de sesión la extensión no puede rellenar. Créalo en <b>Access controls → Service credentials</b> y autorízalo en la aplicación de MeTube con una política <b>Service Auth</b> (una política <i>Allow</i> no lo acepta).',
  setDefaultsName: 'Tus formatos',
  setDefaults:
    'Los usan todos los botones, menús y atajos. Video: mejor calidad, 2160p … 360p, en MP4 o cualquier formato. Audio: M4A, MP3, Opus, FLAC o WAV. Subtítulos: códigos de idioma, en orden (<code>fr, en</code>); el reproductor busca los mismos, así que deben coincidir con los <code>subtitleslangs</code> que descarga MeTube. Carpeta: una subcarpeta opcional del directorio de descargas de MeTube (MeTube necesita <code>CUSTOM_DIRS=true</code>, y además <code>CREATE_CUSTOM_DIRS=true</code> si la carpeta aún no existe).',
  setMenu:
    'Si aparece y qué ofrece: video, audio, subtítulos, <b>Ver aquí</b>. Consulta <a href="#menu">Menú contextual</a>.',
  setThumbs: 'El botón en las miniaturas: activado o no, en qué esquina, al pasar el cursor o siempre.',
  setPlayer:
    'El botón en el video que estás viendo: en la barra de control, debajo del video o ninguno. El atajo del reproductor, y si ofrece eliminar un video después de verlo (activado de forma predeterminada, consulta <a href="#deleting">Eliminar un video</a>).',
  setIcon:
    'Qué hace un clic en el icono de la extensión: abrir la ventana o descargar al instante el video de la pestaña.',
  setTitle: 'El progreso en el título de la pestaña de YouTube, activado o no.',
  confPrivacy:
    'Toda la configuración, incluidos la contraseña y el client secret de Access, se guarda en el almacenamiento de la extensión en este navegador (<code>chrome.storage.local</code>). Nunca se envía a ningún otro sitio que no sea el host de tu MeTube.',

  // Menu
  menuTitle: 'Primero tus formatos; lo demás, un nivel más abajo.',
  menuLead:
    'Haz clic derecho en un enlace, una página, un texto seleccionado o un video de YouTube (en el reproductor, el segundo clic derecho: el primero abre el menú propio de YouTube, que las extensiones no pueden modificar).',
  menuNoteContexts:
    '<b>En un texto seleccionado</b>, envía todos los enlaces de YouTube que contiene, tanto los enlaces <code>&lt;a&gt;</code> como las URL escritas como texto, sin duplicados.',
  menuNoteSubs:
    '<b>Los subtítulos</b> son archivos aparte, en SRT, uno por idioma: los hechos a mano si el video los tiene; si no, los automáticos de YouTube.',
  menuNotePlace:
    '<b>El icono de la extensión</b> ofrece las mismas descargas con el clic derecho, para la pestaña actual. En el menú de una página, es Chrome quien coloca la entrada de MeTube, cerca de <b>Inspeccionar</b>: ninguna extensión puede ponerla arriba del todo.',

  // Player
  playerTitle: 'Míralo desde MeTube, sin salir de YouTube.',
  playerLead:
    'Haz clic en <b>Ver</b> en una miniatura que MeTube ya tiene, o usa el atajo en una página <code>youtube.com/watch?v=…</code>; <b>Ver aquí</b> también está en la ventana y en el menú contextual. El reproductor superpuesto pausa el de YouTube, anota por dónde ibas y busca el video en el historial de MeTube por su ID. Después:',
  stateDoneTitle: 'Ya descargado',
  stateDoneText: 'Reproduce el archivo. Si habías visto más de 5 segundos en YouTube, empieza desde ahí.',
  stateQueuedTitle: 'En cola o descargándose',
  stateQueuedText:
    'Muestra el progreso, actualizado cada 2 segundos, y empieza a reproducir cuando termina la descarga.',
  stateNewTitle: 'No está en MeTube',
  stateNewText: 'Lo añade en tu formato y luego muestra el progreso.',
  stateFailedTitle: 'Falló en MeTube',
  stateFailedText:
    'Muestra el error de MeTube (privado, con restricción de edad, eliminado…), con <b>Reintentar</b>.',
  keySpace: 'Espacio',
  keyDel: 'Supr',
  keyEsc: 'Esc',
  keysTitle: 'Teclado',
  keyPlay: 'reproducir / pausar',
  keySeek: 'retroceder / avanzar 5 segundos',
  keyFull: 'pantalla completa (o doble clic en la imagen)',
  keySubs: 'activar / desactivar subtítulos',
  keyMute: 'silenciar',
  keyDelete: 'eliminar de MeTube',
  keyClose: 'cerrar (YouTube sigue en pausa)',
  keysNote:
    'Sobre la imagen: retroceder o avanzar 10 segundos, reproducir/pausar, volumen, velocidad (de 0,5× a 2×), subtítulos cuando los hay, imagen en imagen y pantalla completa. El reproductor superpuesto también se cierra cuando pasas a otro video.',
  deleteTitle: 'Eliminar un video',
  deleteText1:
    'El reproductor sirve para ver un video una vez, cuando no se puede ver en streaming en YouTube. Una vez visto, el archivo ya puede borrarse:',
  deleteTrash:
    '<b>Botón de la papelera</b> o <kbd>Supr</kbd>: una confirmación muestra el título, la calidad, el tamaño y los subtítulos. <b>Cancelar</b> está seleccionado, así que Enter nunca elimina por accidente.',
  deleteEnd:
    '<b>Cuando termina el video</b> (salvo que lo desactives en la configuración): <b>Eliminar de MeTube</b>, <b>Volver a ver</b> o <b>Conservar y cerrar</b>. No se elimina nada sin un clic.',
  deleteNote:
    'Después de eliminar, la extensión comprueba si el archivo desapareció de verdad del servidor y te lo dice. MeTube solo borra los archivos si está configurado para ello: consulta <a href="#server">Configurar el servidor</a>.',
  authHowTitle: 'Cómo pasa el video la autenticación básica',
  authHowText:
    'Un elemento <code>&lt;video&gt;</code> no puede enviar una cabecera <code>Authorization</code>. La extensión la añade con una regla <code>declarativeNetRequest</code>, que se rehace cada vez que cambia la configuración. La regla solo se aplica a las solicitudes <b>GET</b> de contenido multimedia, iniciadas por el reproductor de la extensión, hacia la URL de tu MeTube. Las solicitudes de YouTube o de cualquier otro sitio nunca reciben tus credenciales, así que una página web no puede usarlas para añadir o eliminar descargas. Todas las demás solicitudes (<code>/history</code>, <code>/add</code>, archivos de subtítulos) las envía el service worker.',

  // Server
  serverTitle: 'Tres líneas en el servidor, para la experiencia completa.',
  serverLead:
    'El envío funciona con cualquier MeTube. El reproductor pide un poco más: subtítulos guardados junto a los videos, HTTPS y permiso para borrar archivos.',
  srvSubsTitle: 'Subtítulos',
  srvSubsText:
    'MeTube solo guarda archivos de subtítulos si se le indica a yt-dlp. Añade esto al entorno de MeTube, con los mismos idiomas que en la configuración de la extensión. yt-dlp guarda entonces <code>&lt;video&gt;.&lt;idioma&gt;.vtt</code> junto a cada video, y el reproductor carga todos los que encuentra. Solo tienen subtítulos los videos descargados después de este cambio.',
  srvDeleteTitle: 'Borrar archivos',
  srvDeleteText:
    'De forma predeterminada (<code>DELETE_FILE_ON_TRASHCAN=false</code>), MeTube solo quita la entrada de su lista y conserva el archivo. Para que el botón de eliminar del reproductor borre los archivos, añade la línea de abajo. <code>true</code> también sirve, pero entonces la papelera de MeTube también borra siempre los archivos. Con el valor predeterminado, el reproductor te avisa de que el archivo se conservó.',
  srvHttpsTitle: 'HTTPS',
  srvHttpsText:
    'YouTube es una página HTTPS, y los navegadores no cargan en ella videos <code>http://</code>. MeTube debe ser accesible por <code>https://</code>, por ejemplo a través de Traefik con un certificado. <code>localhost</code> es la única excepción.',
  srvUrlsTitle: 'URL de descarga predeterminadas',
  srvUrlsText:
    'El reproductor espera las URL de archivos estándar de MeTube: <code>{URL de MeTube}/download/…</code>, o <code>/audio_download/…</code> para el audio. Si cambiaste <code>PUBLIC_HOST_URL</code> para servir los archivos desde otro lugar, el reproductor no los encontrará.',
  srvEntryTitle: 'Una entrada por video',
  srvEntryText:
    'MeTube guarda una entrada en el historial por cada URL de video. Si descargas el audio o los subtítulos de un video ya descargado, su entrada se reemplaza (el archivo de video sigue en el disco); el reproductor ya no encuentra el video y lo descargaría de nuevo. Para ver un video con subtítulos, es mejor usar <code>YTDL_OPTIONS</code>; usa la entrada de subtítulos del menú para obtener los propios archivos.',
  srvFormatsTitle: 'Formatos',
  srvFormatsText:
    'El navegador debe poder reproducir el archivo. MP4 (H.264/AAC) y WebM funcionan en todas partes. Si aparece <i>no puede reproducir este archivo</i>, elige <b>MP4</b> como formato de video en la configuración.',
  composeTitle: 'Ejemplo de docker-compose.yml',
  composeText:
    'Este servicio es <a href="https://github.com/alexta69/metube">MeTube</a>, el proyecto de <a href="https://github.com/alexta69">alexta69</a>. El archivo parte <a href="https://github.com/alexta69/metube#quick-start">del que aparece en su documentación</a> y añade lo que la extensión puede aprovechar. Ponlo detrás de tu proxy inverso HTTPS.',
  linksTitle: 'Cómo trata MeTube algunos enlaces',
  linksT:
    '<b>Marcas de tiempo <code>t=</code></b>: las versiones actuales de MeTube convierten el parámetro <code>t</code> en el inicio de un fragmento, así que <code>watch?v=…&amp;t=90</code> descarga a partir de 1:30. Para obtener el video completo, envía un enlace sin <code>t</code>.',
  linksList:
    '<b>Videos abiertos desde una lista de reproducción</b> (<code>watch?v=…&amp;list=…</code>): la ventana los marca con <b>En una lista</b>. Que MeTube descargue solo ese video o la lista completa depende de su <i>modo estricto de listas de reproducción</i> (<code>DEFAULT_OPTION_PLAYLIST_STRICT_MODE</code>).',
  linksPrivate:
    'Se ignoran las listas privadas que requieren tu sesión de YouTube: Ver más tarde (<code>WL</code>), Videos que me gustan (<code>LL</code>) y Música que me gusta (<code>LM</code>).',

  // Troubleshooting
  tsTitle: 'Qué significa el mensaje y qué hacer.',
  tsPopup: 'Ventana:',
  tsPlayer: 'Reproductor:',
  ts1q: 'Error de autenticación (401)',
  ts1a: 'Revisa el nombre de usuario y la contraseña en la configuración.',
  ts2q: 'No se puede conectar con …',
  ts2a: 'La URL no es correcta, el servidor está apagado o no se puede acceder a él desde este equipo (VPN, DNS, certificado TLS).',
  ts3q: 'No encontrado (404)',
  ts3a: 'A la URL le falta el prefijo de ruta de MeTube, o apunta a otro servicio.',
  ts4q: 'MeTube rechazó la solicitud (400): …',
  ts4a: 'MeTube no aceptó las opciones; el motivo lo da el propio MeTube. Ejemplo: indicaste una carpeta, pero <code>CUSTOM_DIRS</code> está desactivado.',
  ts5q: 'no respondió con JSON',
  ts5a: 'Respondió algo que no es MeTube, como una página de inicio de sesión de Authelia o Authentik, o la página de error de un proxy. La autenticación básica y un token de servicio de Cloudflare Access son los únicos métodos de inicio de sesión que admite esta extensión.',
  tsRedirQ: 'redirigió la solicitud',
  tsRedirA:
    'Hay una página de inicio de sesión delante de MeTube. Si usas Cloudflare Access, añade un token de servicio en la configuración (<b>Conexión</b> → <b>Cloudflare Access</b>); si no, revisa que la URL empiece por <code>https://</code>.',
  ts6q: 'no tiene permiso para acceder a …',
  ts6a: 'Abre la configuración, pestaña <b>Conexión</b>, y haz clic en <b>Conectar</b> y luego en <b>Permitir</b>. Si no aparece ninguna solicitud, ve a la página <b>Detalles</b> de la extensión → <b>Acceso a sitios</b> y añade el sitio de tu MeTube.',
  ts7q: 'No se puede analizar esta página',
  ts7a: 'Las extensiones no pueden leer las páginas del navegador (<code>chrome://</code>, la Chrome Web Store). En una página web normal, <b>Descargar</b> envía igualmente la propia página.',
  ts8q: 'MeTube no pudo descargar este video',
  ts8a: 'Debajo aparece el error de MeTube (privado, con restricción de edad, eliminado…). <b>Reintentar</b> vuelve a añadir el video.',
  ts9q: 'el archivo ya no está en el servidor',
  ts9a: 'La descarga se borró del disco, pero sigue en el historial de MeTube. <b>Volver a descargar</b> la añade de nuevo.',
  ts10q: 'no carga videos http://',
  ts10a: 'Publica MeTube por HTTPS (consulta <a href="#server">Configurar el servidor</a>).',
  ts11q: 'no puede reproducir este archivo',
  ts11a: 'El navegador no es compatible con el formato del archivo. Elige <b>MP4</b> como formato de video en la configuración.',
  ts12q: 'sin subtítulos',
  ts12a:
    'Revisa <code>YTDL_OPTIONS</code> (consulta <a href="#server">Configurar el servidor</a>) y que los idiomas coincidan. Los videos descargados antes del cambio no tienen.',
  ts13q: 'el servidor conservó el archivo',
  ts13a:
    'MeTube quitó la entrada, pero no el archivo: ejecútalo con <code>DELETE_FILE_ON_TRASHCAN=ask</code>.',
  ts14q: 'Falta una entrada del menú',
  ts14a:
    'Revisa la pestaña <b>Clic derecho</b> de la configuración. Los subtítulos necesitan al menos un idioma en <b>Tus formatos</b>.',
  ts16q: 'No hay botón en los videos de YouTube',
  ts16a:
    'Vuelve a cargar la página de YouTube. Luego revisa las pestañas <b>Miniaturas</b> y <b>Reproductor</b> de la configuración, y que la extensión tenga permiso para actuar en YouTube (<b>Detalles</b> → <b>Acceso a sitios</b>).',
  ts15q: 'El atajo no hace nada',
  ts15a:
    'Puede que lo use otra extensión: elige otro (consulta <a href="#install">Atajo de teclado</a>). Solo funciona en las páginas <code>youtube.com/watch?v=…</code>.',

  // Privacy
  privTitle: 'Tus datos no salen de tu navegador, salvo hacia tu MeTube.',
  privLead:
    'Todas las llamadas a MeTube las hace el service worker en segundo plano, nunca las páginas que visitas. La página del reproductor es el único archivo de la extensión que las páginas de YouTube pueden cargar.',
  permMenus: 'Los menús contextuales, incluido el del icono de la extensión.',
  permStorage: 'Guardar la configuración y recordar el último error para la ventana.',
  permScripting:
    'Leer los enlaces de la pestaña actual y abrir en ella el reproductor, solo después de que hagas clic en algo de la extensión o uses el atajo.',
  permNotif: 'Las notificaciones de resultado, cuando el navegador las muestra.',
  permDnr:
    'La regla que añade tus credenciales a las solicitudes de video del reproductor. A diferencia de <code>declarativeNetRequest</code>, solo actúa en los hosts que autorizaste y no añade ninguna advertencia a la instalación.',
  permYoutube:
    'El botón de descarga en los videos de YouTube y el progreso en el título de la pestaña, presentes en todas las páginas de YouTube; leer sus enlaces y abrir en ellas el reproductor. Las páginas de YouTube nunca reciben la dirección de tu MeTube ni tus credenciales.',
  permHostName: 'El host de tu MeTube',
  permHost: 'Opcional, se pide al conectar. Enviar las solicitudes a MeTube.',
  permGithub:
    'La página de configuración le pregunta cuál es la última versión al abrirse, y descarga sus archivos cuando haces clic en <b>Actualizar</b>. No se envía nada de tu configuración, y no hace falta ningún permiso.',

  // Development
  devTitle: 'JavaScript puro. Clona, carga, modifica.',
  devLead:
    'Sin compilación ni dependencias que instalar. La única biblioteca, <a href="https://github.com/muxinc/media-chrome">Media Chrome</a>, para el reproductor, está incluida en el repositorio (Manifest V3 no permite cargar código de Internet). Las pruebas necesitan Node 22+.',
  devRunTitle: 'Probar y empaquetar',
  devRunText:
    'El workflow de CI ejecuta las pruebas y genera el zip en cada pull request y en cada push a <code>main</code>. El zip queda adjunto a la ejecución durante 14 días, para probar un cambio antes de que se publique.',
  devReleaseTitle: 'Publicar una versión',
  devReleaseText:
    'Una versión es una pull request: pasa las líneas <code>Unreleased</code> de <code>CHANGELOG.md</code> a una nueva versión, indicada en <code>package.json</code> y <code>manifest.json</code>. Una vez fusionada en <code>main</code>, el workflow Release le pone su etiqueta, publica una release de GitHub con esa sección como notas y adjunta el zip y su suma de comprobación SHA-256.',
  devTreeTitle: 'Dónde está cada cosa',
  treeBackground: 'entrada del service worker: registra los listeners, distribuye los mensajes',
  treeSw:
    'menús, envío, estado de las descargas, avisos, solicitudes del reproductor, la regla de autenticación',
  treeLib: 'configuración, formatos, i18n, modelo del menú, cliente de la API de MeTube, historial, URL de YouTube',
  treeContent: 'en YouTube: el botón de descarga, el título de la pestaña y el iframe del reproductor',
  treeOverlay: 'la página del reproductor que se muestra en ese iframe',
  treeUi: 'ventana de la barra de herramientas, página de configuración, estilo común',
  treeLocales: 'los mensajes, una carpeta por idioma (inglés de forma predeterminada)',
  treeVendor: 'Media Chrome (MIT) y la fuente Archivo (OFL), sin modificar',
  treeTests: 'tratamiento de las URL, búsqueda en el historial, menús, mensajes, el manifiesto, este sitio',
  treeDocs: 'este sitio web (GitHub Pages)',

  // Legal notice
  legalTitle: 'Quién publica esta página, quién la aloja y qué sabe de ti: muy poco.',
  legalPubName: 'Editor',
  legalPub:
    'Steeve Pommier, particular, sin ánimo comercial: la extensión y esta página son gratuitas, no muestran publicidad y no venden nada. Contacto: las <a href="https://github.com/CostardRouge/metube-extension/issues">incidencias</a> del repositorio.',
  legalHostName: 'Alojamiento',
  legalHost:
    'GitHub Pages: GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, Estados Unidos, <a href="https://github.com">github.com</a>. Como cualquier servicio de alojamiento, GitHub trata tu dirección IP para entregar la página: consulta la <a href="https://docs.github.com/es/site-policy/privacy-policies/github-general-privacy-statement">declaración de privacidad de GitHub</a>.',
  legalMeasureName: 'Medición de audiencia',
  legalMeasure:
    'Las visitas a esta página se cuentan con <a href="https://umami.is">Umami</a>, autoalojado por el editor en <code>insight.steevepommier.com</code>: ningún tercero recibe los datos, y ninguno se usa con fines publicitarios. De cada visita: la página vista (su dirección, sin parámetros de consulta ni fragmento), el sitio del que vienes, tu navegador, tu sistema operativo, el tipo de dispositivo, el tamaño de tu pantalla, tu idioma y tu país, deducido de tu dirección IP, que no se guarda. Ninguna cookie, y por eso ningún aviso de consentimiento; ningún evento, nada que te identifique ni que te siga de un sitio a otro. Las visitas solo se cuentan en <code>costardrouge.github.io</code>. La extensión en sí no mide nada.',
  legalDeclineName: 'Negarse',
  legalDecline:
    'El contador ni siquiera se carga, y no se envía nada, cuando tu navegador envía <i>Do Not Track</i> o <i>Global Privacy Control</i>, o cuando lo desactivas aquí abajo; esa elección se guarda en este navegador con la clave <code>umami.disabled</code>.',
  legalDeviceName: 'En tu dispositivo',
  legalDevice:
    'La página también consulta a la API de GitHub el número de la última versión, y guarda el idioma que eliges en el almacenamiento local de tu navegador, con la clave <code>lang</code>, solo en tu dispositivo.',
  legalMetubeName: 'MeTube',
  legalMetube:
    '<a href="https://github.com/alexta69/metube">MeTube</a>, el servidor que descarga y guarda los videos, fue creado por <a href="https://github.com/alexta69">alexta69</a> y se desarrolla con sus colaboradores, bajo la <a href="https://github.com/alexta69/metube/blob/master/LICENSE">licencia AGPL-3.0</a>. Sin él, esta extensión no tendría nada que hacer: es una herramienta aparte que complementa a MeTube y no forma parte de ese proyecto.',
  legalLicenceName: 'Licencia',
  legalLicence:
    'La extensión y esta página son software libre bajo la <a href="https://github.com/CostardRouge/metube-extension/blob/main/LICENSE">licencia MIT</a>; la fuente, Archivo, bajo la <a href="https://github.com/CostardRouge/metube-extension/blob/main/docs/fonts/LICENSE">SIL Open Font License</a>.',

  legalFilmsName: 'Películas de las capturas',
  legalFilms:
    'Big Buck Bunny, Caminandes 3: Llamigos, Cosmos Laundromat, Glass Half, Spring y Tears of Steel, © Blender Foundation y Blender Studio, publicadas en <a href="https://video.blender.org">video.blender.org</a> bajo una licencia Creative Commons Atribución; se muestran como imágenes fijas y fragmentos cortos, recortados.',

  // Footer
  footTagline: 'para Chrome, por CostardRouge.',
  footReleases: 'Versiones',
  footIssues: 'Incidencias',
  footMetube: 'MeTube, por alexta69',
  footLegal: 'Aviso legal',

  // Audience switch (legal notice), built by site.js
  audienceOff: 'Esta copia de la página no cuenta las visitas.',
  audienceSignal:
    'Tu navegador pide que no se te rastree (Do Not Track o Global Privacy Control): el contador no se carga, tus visitas no se cuentan.',
  audienceNoStorage:
    'Tus visitas se cuentan, de forma anónima. Este navegador no guarda datos de sitios, así que tu elección no se puede guardar: activa Do Not Track o Global Privacy Control para que dejen de contarse.',
  audienceDeclined: 'Tus visitas no se cuentan en este navegador: el contador no se carga.',
  audienceCounted: 'Tus visitas se cuentan, de forma anónima, en este navegador.',
  audienceStop: 'Dejar de contar mis visitas',
  audienceResume: 'Volver a contar mis visitas',
  footNote:
    'Esta página también es HTML, CSS y JavaScript puros, servidos desde la carpeta <code>docs/</code> del repositorio. Sin relación con YouTube ni con Google.',
  copy: 'Copiar',
};
