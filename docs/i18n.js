// Site texts. English lives in index.html (site.js captures it from the
// data-i18n elements); `en` below only holds the strings that JavaScript
// builds itself. `fr` holds every key. tests/site.test.mjs checks that the
// two sets match.

export const en = {
  heroDownloadVersion: 'Download v$1 (zip)',
  heroNoteVersion: 'Free and open source. Latest release published on $1, with its SHA-256 checksum.',
  menuPlay: 'Play here',
  menuMore: 'Other qualities',
  menuVideoBest: 'Video · Best quality · MP4',
  menuVideo4k: 'Video · 2160p (4K) · MP4',
  menuVideo720: 'Video · 720p · MP4',
  menuAudioMp3: 'Audio · MP3 · 320 kbps',
  menuAudioFlac: 'Audio · FLAC · lossless',
  menuSubsFr: 'Subtitles · French',
  menuSubsEn: 'Subtitles · English',
  menuSettings: 'MeTube settings…',
  menuOpen: 'Open MeTube',
  quickPlay: 'Play',
  optConnecting: 'Connecting to $1…',
  optConnectedDemo: 'MeTube answers. MeTube 2026.x, yt-dlp 2026.x.',
  overlayDownloading: 'MeTube is downloading this video…',
  overlayProgress: '$1 % · $2',
  popupSelected3: '3 selected',
  popupSend3: 'Send 3 selected',
  toastSent1: 'Sent to MeTube · 1080p · MP4',
  toastDeleted: 'Deleted from MeTube. The file is gone from the server.',
  audienceOff: 'This copy of the page does not count visits.',
  audienceSignal:
    'Your browser asks not to be tracked (Do Not Track or Global Privacy Control): the counter is not loaded, your visits are not counted.',
  audienceNoStorage:
    'Your visits are counted, anonymously. This browser keeps no site data, so the switch cannot be kept: send Do Not Track or Global Privacy Control to stop counting.',
  audienceDeclined: 'Your visits are not counted in this browser: the counter is not loaded.',
  audienceCounted: 'Your visits are counted, anonymously, in this browser.',
  audienceStop: 'Stop counting my visits',
  audienceResume: 'Count my visits again',
};

export const fr = {
  // Meta, header
  metaTitle: 'MeTube Sender – YouTube vers votre MeTube, en un clic',
  metaDescription:
    'Une extension Chrome et Arc qui ajoute un bouton de téléchargement aux vidéos YouTube, les envoie vers votre MeTube auto-hébergé, et lit ses téléchargements dans un lecteur superposé sur YouTube.',
  skip: 'Aller au contenu',
  langSwitch: 'Changer de langue',
  navFeatures: 'Fonctions',
  navInstall: 'Installation',
  navConfigure: 'Réglages',
  navMenu: 'Menu',
  navPlayer: 'Lecteur',
  navServer: 'Serveur',
  navTroubleshooting: 'Aide',

  // Hero
  heroNoBuild: 'Sans build',
  heroTitle: 'YouTube → votre MeTube,<br />en un clic.',
  heroLead:
    'MeTube Sender pose un bouton de téléchargement sur chaque vidéo YouTube et l’envoie vers votre <a href="https://github.com/alexta69/metube">MeTube</a> auto-hébergé, puis lit ce que MeTube a téléchargé dans un lecteur superposé, directement sur YouTube.',
  heroDownload: 'Télécharger la dernière version',
  heroDownloadVersion: 'Télécharger la v$1 (zip)',
  heroInstall: 'Guide d’installation',
  heroNote: 'Libre et open source. Un zip avec sa somme SHA-256 à chaque version.',
  heroNoteVersion: 'Libre et open source. Dernière version publiée le $1, avec sa somme SHA-256.',

  // Teaser
  teaserLabel: 'Démonstration animée de l’extension',
  teaserReplay: 'Rejouer',
  teaser0: 'N’importe quelle vidéo sur YouTube.',
  teaser1: 'Survolez-la, cliquez sur le bouton : elle part vers MeTube, dans la qualité que vous avez choisie.',
  teaser2: 'Ou ouvrez la fenêtre : la vidéo en cours, et toutes les autres de la page. Cochez, envoyez.',
  teaser3: 'Puis Alt+Maj+M : regardez-la depuis MeTube, directement sur YouTube.',
  teaser4: 'Vue une fois ? Supprimez-la de MeTube. Terminé.',
  teaserSubtitle: '— Des sous-titres, là où vous avez quitté YouTube.',
  menuSettings: 'Réglages MeTube…',
  menuOpen: 'Ouvrir MeTube',
  menuPlay: 'Lire ici',
  menuVideo1080: 'Vidéo · 1080p · MP4',
  menuAudioM4a: 'Audio · M4A',
  menuSubsFrEn: 'Sous-titres · Français + Anglais',
  menuMore: 'Autres qualités',
  menuVideoBest: 'Vidéo · Meilleure qualité · MP4',
  menuVideo4k: 'Vidéo · 2160p (4K) · MP4',
  menuVideo720: 'Vidéo · 720p · MP4',
  menuAudioMp3: 'Audio · MP3 · 320 kbit/s',
  menuAudioFlac: 'Audio · FLAC · sans perte',
  menuSubsFr: 'Sous-titres · Français',
  menuSubsEn: 'Sous-titres · Anglais',
  popupAll: 'Tout',
  popupNone: 'Aucun',
  popupDownload: 'Télécharger · 1080p · MP4',
  popupOthers: '3 autres vidéos sur cette page',
  popupSelected3: '3 sélectionnées',
  popupSend3: 'Envoyer 3 liens',
  quickPlay: 'Lire',
  popupAudioOnly: 'Audio seul (M4A)',
  popupSendSelected: 'Envoyer la sélection',
  overlayLookingUp: 'Recherche de cette vidéo dans MeTube…',
  overlayDownloading: 'MeTube télécharge cette vidéo…',
  overlayProgress: '$1 % · $2',
  overlayEndTitle: 'Vidéo terminée',
  deleteFromMeTube: 'Supprimer de MeTube',
  overlayWatchAgain: 'Revoir',
  overlayKeep: 'Garder et fermer',
  overlayKeys: 'Espace lecture/pause · ←/→ 5 s · F plein écran · C sous-titres · M muet · Suppr supprimer · Échap fermer',
  toastSent1: 'Envoyé à MeTube · 1080p · MP4',
  toastDeleted: 'Supprimé de MeTube. Le fichier a bien disparu du serveur.',

  // Features
  featKicker: 'Ce qu’elle fait',
  featTitle: 'Un bouton sur chaque vidéo, et un endroit pour la regarder.',
  featQuickTitle: 'Bouton de téléchargement sur les vidéos',
  featQuickText:
    'Sur les miniatures et sur la vidéo que vous regardez : un clic l’envoie à MeTube dans votre format, la flèche propose les autres. Le bouton montre ensuite l’avancement, et devient <b>Lire</b> quand MeTube a la vidéo.',
  featTabTitle: 'L’avancement dans le titre de l’onglet',
  featTabText:
    'Lancez un téléchargement, changez d’onglet : le titre de l’onglet YouTube dit où il en est, puis qu’il est terminé. Le titre d’origine revient ensuite.',
  featMenuTitle: 'Menu du clic droit',
  featMenuText:
    'Une entrée <b>MeTube</b> sur les liens, les pages, le texte sélectionné et le lecteur YouTube, sur n’importe quel site : vos formats en un clic, les autres sous <b>Autres qualités</b>.',
  featPopupTitle: 'La fenêtre : cette vidéo, et les autres',
  featPopupText:
    'Le bouton de la barre d’outils montre la vidéo en cours avec ses téléchargements, ce que MeTube est en train de faire, et les autres vidéos, shorts et playlists liés depuis la page. Pas envie d’une fenêtre ? Un réglage fait télécharger aussitôt au clic.',
  featPlayerTitle: 'Lecteur sur YouTube',
  featPlayerText:
    '<b>Lire</b> sur une miniature, ou <kbd>Alt</kbd>+<kbd>Maj</kbd>+<kbd>M</kbd> sur une page de vidéo, ouvre la copie de MeTube dans un lecteur superposé : il reprend là où vous étiez, affiche l’avancement du téléchargement s’il est encore en cours, et lit vos sous-titres.',
  featCleanTitle: 'URL propres',
  featCleanText:
    'Les liens YouTube sont réduits à <code>v</code>, <code>list</code> et <code>t</code> : plus de <code>si</code>, <code>pp</code>, <code>feature</code> ni <code>index</code>. Les liens courts, mobiles, live et embed deviennent l’URL watch standard. Les autres sites passent tels quels, puisque MeTube accepte tout ce que yt-dlp sait faire.',
  featFeedbackTitle: 'Un retour visible',
  featFeedbackText:
    'Le badge compte ce qui a été envoyé. Un <b>!</b> rouge signale un échec : ouvrez la fenêtre pour en lire la raison. Quand le navigateur affiche les notifications, vous en recevez une aussi.',
  featLangTitle: 'Anglais et français',
  featLangText:
    'Menus, fenêtre, réglages, lecteur, notifications et erreurs suivent la langue du navigateur, nombres et tailles compris (<code>1.2 GB</code>, <code>1,2 Go</code>). Ajouter une langue, c’est un fichier JSON.',

  // Install
  installKicker: 'Installation',
  installTitle: 'Trois clics dans votre navigateur. Sans boutique.',
  installLead:
    'Téléchargez le dernier <code>metube-sender-&lt;version&gt;.zip</code> et décompressez-le dans un dossier que vous garderez. Pour utiliser le code non publié, clonez plutôt le dépôt.',
  installStep1: 'Ouvrez <code class="browser-url">chrome://extensions</code>.',
  installStep2: 'Activez le <b>Mode développeur</b> (interrupteur en haut à droite).',
  installStep3: 'Cliquez sur <b>Charger l’extension non empaquetée</b> et choisissez le dossier qui contient <code>manifest.json</code>.',
  installStep4:
    'La page des réglages s’ouvre. Saisissez l’adresse de votre MeTube, cliquez sur <b>Connecter</b>, puis <b>Autoriser</b>.',
  installStep5Chrome: 'Facultatif : cliquez sur l’icône puzzle et épinglez <b>MeTube Sender</b>, pour que son badge reste visible.',
  installStep5Arc:
    'Épinglez l’extension (menu des extensions dans la barre latérale / barre d’adresse) pour atteindre la fenêtre et voir le badge. Arc affiche rarement les notifications des extensions : le badge et la fenêtre montrent chaque résultat quand même.',
  devMode: 'Mode développeur',
  loadUnpacked: 'Charger l’extension non empaquetée',
  packExt: 'Empaqueter l’extension',
  updateExt: 'Mettre à jour',
  extDescription:
    'Envoyez des vidéos YouTube vers votre MeTube auto-hébergé, et regardez ses téléchargements dans un lecteur superposé sur YouTube.',
  extDetails: 'Détails',
  extRemove: 'Supprimer',
  extErrors: 'Erreurs',
  shortcutTitle: 'Raccourci clavier',
  shortcutText:
    'Le raccourci du lecteur est <kbd>Alt</kbd>+<kbd>Maj</kbd>+<kbd>M</kbd> (<kbd>Option</kbd>+<kbd>Maj</kbd>+<kbd>M</kbd> sur Mac). Pour le changer, ou si une autre extension l’utilise déjà, ouvrez <code class="browser-url">chrome://extensions</code><code>/shortcuts</code> et modifiez <b>Lire la vidéo YouTube en cours depuis MeTube</b>. Les réglages affichent le raccourci actuel dans l’onglet <b>Lecteur</b>, avec un bouton <b>Modifier</b>.',
  updateTitle: 'Mise à jour',
  updateText:
    'Décompressez la nouvelle version dans le <b>même</b> dossier, en remplaçant ses fichiers (ou tirez le nouveau code), puis cliquez sur l’icône de rechargement sur la carte de l’extension. La charger depuis un autre dossier installe une seconde extension, sans vos réglages.',

  // Configure
  confKicker: 'Réglages',
  confTitle: 'Une adresse, et vous êtes connecté.',
  confLead:
    'Vos formats en haut, utilisés partout. En dessous, un onglet par endroit où l’extension agit, chacun avec son aperçu. Tout est enregistré au fur et à mesure ; seule la connexion a un bouton : <b>Connecter</b> demande au navigateur l’accès à votre MeTube (cliquez sur <b>Autoriser</b>), puis affiche les versions de MeTube et de yt-dlp.',
  optSettingsTitle: 'Réglages',
  optBaseUrl: 'Adresse de MeTube',
  optUsername: 'Nom d’utilisateur',
  optPassword: 'Mot de passe',
  optConnect: 'Connecter',
  smVideo: 'Vidéo',
  smAudio: 'Audio',
  smSubtitles: 'Sous-titres',
  tabThumbs: 'Miniatures',
  tabPlayer: 'Lecteur',
  tabMenu: 'Clic droit',
  tabIcon: 'Icône',
  tabTitle: 'Onglet',
  tabServer: 'Connexion',
  optConnecting: 'Connexion à $1…',
  optConnectedDemo: 'MeTube répond. MeTube 2026.x, yt-dlp 2026.x.',
  setUrl:
    'L’adresse de MeTube, p. ex. <code>https://metube.example.com</code>. Si MeTube tourne sous un préfixe de chemin (<code>URL_PREFIX</code>), incluez-le : <code>https://example.com/metube</code>.',
  setAuthName: 'Protection : mot de passe',
  setAuth:
    'Envoyés en <code>Authorization: Basic …</code> avec chaque requête, p. ex. pour le <code>basicAuth</code> de Traefik.',
  setAccessName: 'Protection : Cloudflare Access',
  setAccess:
    'Un <b>jeton de service</b> Cloudflare Access, envoyé en <code>CF-Access-Client-Id</code> et <code>CF-Access-Client-Secret</code> avec chaque requête, pour un MeTube derrière Cloudflare Access, dont l’extension ne peut pas remplir la page de connexion. Créez-le sous <b>Access controls → Service credentials</b>, et autorisez-le sur l’application de MeTube par une règle <b>Service Auth</b> (une règle <i>Allow</i> ne l’accepte pas).',
  setDefaultsName: 'Vos formats',
  setDefaults:
    'Utilisés par chaque bouton, menu et raccourci. Vidéo : Meilleure, 2160p … 360p, en MP4 ou tous formats. Audio : M4A, MP3, Opus, FLAC ou WAV. Sous-titres : des codes de langue, dans l’ordre (<code>fr, en</code>) ; le lecteur cherche les mêmes, ils doivent donc correspondre aux <code>subtitleslangs</code> que MeTube télécharge. Dossier : un sous-dossier facultatif du répertoire de téléchargement de MeTube (MeTube a besoin de <code>CUSTOM_DIRS=true</code>, plus <code>CREATE_CUSTOM_DIRS=true</code> si le dossier n’existe pas encore).',
  setMenu:
    'S’il apparaît, et ce qu’il propose : vidéo, audio, sous-titres, <b>Lire ici</b>. Voir <a href="#menu">Menu du clic droit</a>.',
  setThumbs: 'Le bouton sur les miniatures : affiché ou non, dans quel coin, au survol ou toujours.',
  setPlayer:
    'Le bouton sur la vidéo que vous regardez : dans la barre de contrôle, sous la vidéo, ou aucun. Le raccourci du lecteur, et s’il propose de supprimer une vidéo une fois vue (activé par défaut, voir <a href="#deleting">Supprimer une vidéo</a>).',
  setIcon:
    'Ce que fait un clic sur l’icône de l’extension : ouvrir la fenêtre, ou télécharger aussitôt la vidéo de l’onglet.',
  setTitle: 'L’avancement dans le titre de l’onglet YouTube, affiché ou non.',
  confPrivacy:
    'Tous les réglages, mot de passe et client secret Access compris, sont conservés dans le stockage de l’extension de ce navigateur (<code>chrome.storage.local</code>). Ils ne sont envoyés nulle part ailleurs que vers votre hôte MeTube.',

  // Menu
  menuKicker: 'Menu du clic droit',
  menuTitle: 'Vos formats d’abord, le reste un niveau plus bas.',
  menuLead:
    'Faites un clic droit sur un lien, une page, du texte sélectionné ou une vidéo YouTube (second clic droit sur le lecteur : le premier ouvre le menu de YouTube, que les extensions ne peuvent pas modifier).',
  menuNoteContexts:
    '<b>Sur un texte sélectionné</b>, il envoie chaque lien YouTube qu’il contient, liens <code>&lt;a&gt;</code> comme URL écrites en clair, sans doublon.',
  menuNoteSubs:
    '<b>Les sous-titres</b> sont des fichiers à part, en SRT, un par langue : faits main quand la vidéo en a, ceux automatiques de YouTube sinon.',
  menuNotePlace:
    '<b>L’icône de l’extension</b> propose les mêmes téléchargements au clic droit, pour l’onglet courant. Dans le menu d’une page, c’est Chrome qui place l’entrée MeTube, près d’<b>Inspecter</b> : aucune extension ne peut la mettre tout en haut.',

  // Player
  playerKicker: 'Lecteur sur YouTube',
  playerTitle: 'Regardez-la depuis MeTube, sans quitter YouTube.',
  playerLead:
    'Cliquez sur <b>Lire</b> sur une miniature que MeTube a déjà, ou appuyez sur le raccourci sur une page <code>youtube.com/watch?v=…</code> ; <b>Lire ici</b> est aussi dans la fenêtre et le menu du clic droit. Le lecteur superposé met le lecteur YouTube en pause, note où vous en étiez, et cherche la vidéo dans l’historique de MeTube par identifiant. Ensuite :',
  stateDoneTitle: 'Déjà téléchargée',
  stateDoneText: 'Lit le fichier. Si vous aviez regardé plus de 5 secondes sur YouTube, il reprend là.',
  stateQueuedTitle: 'En file ou en cours',
  stateQueuedText: 'Affiche la progression, rafraîchie toutes les 2 secondes, et lance la lecture à la fin du téléchargement.',
  stateNewTitle: 'Absente de MeTube',
  stateNewText: 'L’ajoute dans votre format, puis affiche la progression.',
  stateFailedTitle: 'En échec dans MeTube',
  stateFailedText: 'Affiche l’erreur de MeTube (privée, limite d’âge, supprimée…), avec <b>Réessayer</b>.',
  keysTitle: 'Clavier',
  keyPlay: 'lecture / pause',
  keySeek: 'avancer / reculer de 5 secondes',
  keyFull: 'plein écran (ou double-clic sur l’image)',
  keySubs: 'sous-titres activés / désactivés',
  keyMute: 'muet',
  keyDelete: 'supprimer de MeTube',
  keyClose: 'fermer (YouTube reste en pause)',
  keysNote:
    'Lecture/pause, navigation, volume, vitesse (0,5× à 2× dans le menu <b>⋯</b>), sous-titres, image dans l’image et plein écran sont dans la barre de contrôle. Le lecteur se ferme aussi quand vous passez à une autre vidéo.',
  deleteTitle: 'Supprimer une vidéo',
  deleteText1:
    'Le lecteur sert à regarder une vidéo une fois, quand le streaming YouTube est hors de portée. Une fois vue, le fichier peut partir :',
  deleteTrash:
    '<b>Bouton corbeille</b> ou <kbd>Suppr</kbd> : une confirmation affiche le titre, la qualité, la taille et les sous-titres. <b>Annuler</b> est présélectionné, donc Entrée ne supprime jamais par accident.',
  deleteEnd:
    '<b>À la fin de la vidéo</b> (sauf si désactivé dans les réglages) : <b>Supprimer de MeTube</b>, <b>Revoir</b>, ou <b>Garder et fermer</b>. Rien n’est supprimé sans un clic.',
  deleteNote:
    'Après la suppression, l’extension vérifie si le fichier a vraiment disparu du serveur et le dit. MeTube n’efface les fichiers que s’il est configuré pour : voir <a href="#server">Réglage du serveur</a>.',
  authHowTitle: 'Comment la vidéo passe l’authentification basique',
  authHowText:
    'Un élément <code>&lt;video&gt;</code> ne peut pas envoyer d’en-tête <code>Authorization</code>. L’extension en ajoute un avec une règle <code>declarativeNetRequest</code>, reconstruite à chaque changement des réglages. La règle ne s’applique qu’aux requêtes <b>GET</b> de média, lancées par le lecteur de l’extension, vers l’URL de votre MeTube. Les requêtes de YouTube ou de tout autre site ne reçoivent jamais vos identifiants : une page web ne peut donc pas s’en servir pour ajouter ou supprimer des téléchargements. Toute autre requête (<code>/history</code>, <code>/add</code>, fichiers de sous-titres) est envoyée par le service worker.',

  // Server
  serverKicker: 'Réglage du serveur MeTube',
  serverTitle: 'Trois lignes côté serveur, pour l’expérience complète.',
  serverLead:
    'L’envoi marche avec n’importe quel MeTube. Le lecteur en demande un peu plus : des sous-titres écrits à côté des vidéos, du HTTPS, et la permission d’effacer les fichiers.',
  srvSubsTitle: 'Sous-titres',
  srvSubsText:
    'MeTube n’écrit des fichiers de sous-titres que si on le demande à yt-dlp. Ajoutez ceci à l’environnement de MeTube, avec les mêmes langues que dans les réglages de l’extension. yt-dlp enregistre alors <code>&lt;vidéo&gt;.&lt;langue&gt;.vtt</code> à côté de chaque vidéo, et le lecteur charge chacun qu’il trouve. Seules les vidéos téléchargées après ce changement ont des sous-titres.',
  srvDeleteTitle: 'Effacer les fichiers',
  srvDeleteText:
    'Par défaut (<code>DELETE_FILE_ON_TRASHCAN=false</code>), MeTube ne retire que l’entrée de sa liste et garde le fichier. Pour que le bouton de suppression du lecteur efface les fichiers, ajoutez la ligne ci-dessous. <code>true</code> marche aussi, mais alors la corbeille de MeTube efface toujours les fichiers elle aussi. Avec la valeur par défaut, le lecteur vous dit que le fichier a été gardé.',
  srvHttpsTitle: 'HTTPS',
  srvHttpsText:
    'YouTube est une page HTTPS, et les navigateurs refusent d’y charger de la vidéo en <code>http://</code>. MeTube doit être joignable en <code>https://</code>, par exemple via Traefik avec un certificat. <code>localhost</code> est la seule exception.',
  srvUrlsTitle: 'URL de téléchargement par défaut',
  srvUrlsText:
    'Le lecteur attend les URL de fichiers standard de MeTube : <code>{URL MeTube}/download/…</code>, ou <code>/audio_download/…</code> pour l’audio. Si vous avez changé <code>PUBLIC_HOST_URL</code> pour servir les fichiers d’ailleurs, le lecteur ne les trouvera pas.',
  srvEntryTitle: 'Une entrée par vidéo',
  srvEntryText:
    'MeTube garde une entrée d’historique par URL de vidéo. Télécharger l’audio ou les sous-titres d’une vidéo déjà téléchargée remplace son entrée (le fichier vidéo reste sur le disque) ; le lecteur ne retrouve alors plus la vidéo et la téléchargerait à nouveau. Pour des sous-titres à regarder, préférez <code>YTDL_OPTIONS</code> ; utilisez l’entrée sous-titres du menu pour obtenir les fichiers eux-mêmes.',
  srvFormatsTitle: 'Formats',
  srvFormatsText:
    'Le navigateur doit savoir lire le fichier. MP4 (H.264/AAC) et WebM passent partout. Si vous obtenez <i>impossible de lire ce fichier</i>, mettez le format vidéo sur <b>MP4</b> dans les réglages.',
  composeTitle: 'Exemple de docker-compose.yml',
  composeText: 'Un service MeTube avec tout ce que l’extension sait utiliser. Placez-le derrière votre reverse proxy HTTPS.',
  linksTitle: 'Comment MeTube traite certains liens',
  linksT:
    '<b>Horodatages <code>t=</code></b> : les versions actuelles de MeTube transforment un paramètre <code>t</code> en début d’extrait, donc <code>watch?v=…&amp;t=90</code> télécharge à partir de 1:30. Pour la vidéo entière, envoyez un lien sans <code>t</code>.',
  linksList:
    '<b>Vidéos ouvertes depuis une playlist</b> (<code>watch?v=…&amp;list=…</code>) : la fenêtre les marque <b>Dans une playlist</b>. Que MeTube télécharge seulement cette vidéo ou toute la playlist dépend de son <i>mode playlist strict</i> (<code>DEFAULT_OPTION_PLAYLIST_STRICT_MODE</code>).',
  linksPrivate:
    'Les listes privées qui exigent votre connexion YouTube sont ignorées : À regarder plus tard (<code>WL</code>), Vidéos aimées (<code>LL</code>) et Musique aimée (<code>LM</code>).',

  // Troubleshooting
  tsKicker: 'Dépannage',
  tsTitle: 'Ce que veut dire le message, et quoi faire.',
  tsPopup: 'Fenêtre :',
  tsPlayer: 'Lecteur :',
  ts1q: 'Échec de l’authentification (401)',
  ts1a: 'Vérifiez le nom d’utilisateur et le mot de passe dans les réglages.',
  ts2q: 'Hôte injoignable',
  ts2a: 'L’URL est fausse, le serveur est arrêté, ou il est injoignable depuis cette machine (VPN, DNS, certificat TLS).',
  ts3q: 'Introuvable (404)',
  ts3a: 'Il manque le préfixe de chemin de MeTube à l’URL, ou elle pointe vers le mauvais service.',
  ts4q: 'MeTube a refusé la requête (400) : …',
  ts4a: 'MeTube a refusé les options ; la raison vient de MeTube. Exemple : un dossier est réglé mais <code>CUSTOM_DIRS</code> est désactivé.',
  ts5q: 'n’a pas répondu en JSON',
  ts5a:
    'Autre chose que MeTube a répondu, comme une page de connexion d’Authelia ou d’Authentik, ou une page d’erreur de proxy. L’authentification basique et un jeton de service Cloudflare Access sont les seules méthodes de connexion que cette extension prend en charge.',
  tsRedirQ: 'a redirigé la requête',
  tsRedirA:
    'Une page de connexion se trouve devant MeTube. Derrière Cloudflare Access, renseignez un jeton de service dans les réglages (<b>Connexion</b> → <b>Cloudflare Access</b>) ; sinon, vérifiez que l’URL commence par <code>https://</code>.',
  ts6q: 'accès non autorisé à …',
  ts6a:
    'Ouvrez les réglages, onglet <b>Connexion</b>, et cliquez sur <b>Connecter</b>, puis <b>Autoriser</b>. Si aucune demande n’apparaît, allez sur la page <b>Détails</b> de l’extension → <b>Accès au site</b> et ajoutez votre site MeTube.',
  ts7q: 'Impossible d’analyser cette page',
  ts7a:
    'Les pages du navigateur (<code>chrome://</code>, <code>arc://</code>, le Web Store) ne peuvent pas être lues par les extensions. Sur une page web normale, <b>Télécharger</b> envoie toujours la page elle-même.',
  ts8q: 'MeTube n’a pas pu télécharger cette vidéo',
  ts8a: 'L’erreur de MeTube est affichée dessous (privée, limite d’âge, supprimée…). <b>Réessayer</b> rajoute la vidéo.',
  ts9q: 'le fichier n’est plus sur le serveur',
  ts9a: 'Le téléchargement a été supprimé du disque mais est toujours dans l’historique de MeTube. <b>Télécharger à nouveau</b> le rajoute.',
  ts10q: 'refuse de charger de la vidéo http://',
  ts10a: 'Servez MeTube en HTTPS (voir <a href="#server">Réglage du serveur</a>).',
  ts11q: 'impossible de lire ce fichier',
  ts11a: 'Le navigateur ne prend pas en charge le format du fichier. Mettez le format vidéo sur <b>MP4</b> dans les réglages.',
  ts12q: 'pas de sous-titres',
  ts12a:
    'Vérifiez <code>YTDL_OPTIONS</code> (voir <a href="#server">Réglage du serveur</a>), et que les langues correspondent. Les vidéos téléchargées avant le changement n’en ont pas.',
  ts13q: 'le serveur a gardé le fichier',
  ts13a: 'MeTube a retiré l’entrée mais pas le fichier : lancez-le avec <code>DELETE_FILE_ON_TRASHCAN=ask</code>.',
  ts14q: 'Une entrée du menu manque',
  ts14a:
    'Vérifiez l’onglet <b>Clic droit</b> des réglages. Les sous-titres ont besoin d’au moins une langue dans <b>Vos formats</b>.',
  ts16q: 'Pas de bouton sur les vidéos YouTube',
  ts16a:
    'Rechargez la page YouTube. Puis vérifiez les onglets <b>Miniatures</b> et <b>Lecteur</b> des réglages, et que l’extension peut agir sur YouTube (<b>Détails</b> → <b>Accès au site</b>).',
  ts15q: 'Le raccourci ne fait rien',
  ts15a:
    'Une autre extension l’utilise peut-être : réglez-en un autre (voir <a href="#install">Raccourci clavier</a>). Il ne marche que sur les pages <code>youtube.com/watch?v=…</code>.',

  // Privacy
  privKicker: 'Permissions et vie privée',
  privTitle: 'Rien ne sort de votre navigateur, sauf vers votre MeTube.',
  privLead:
    'Chaque appel à MeTube est fait par le service worker en arrière-plan, jamais par les pages que vous visitez. La page du lecteur est le seul fichier que les pages YouTube peuvent charger depuis l’extension.',
  permMenus: 'Les menus du clic droit, y compris celui de l’icône de l’extension.',
  permStorage: 'Enregistrer les réglages, et mémoriser la dernière erreur pour la fenêtre.',
  permScripting:
    'Lire les liens de l’onglet courant, et y ouvrir le lecteur, seulement après un clic sur un élément de l’extension ou le raccourci.',
  permNotif: 'Les notifications de résultat, quand le navigateur les affiche.',
  permDnr:
    'La règle qui ajoute vos identifiants aux requêtes vidéo du lecteur. Contrairement à <code>declarativeNetRequest</code>, elle n’agit que sur les hôtes que vous avez autorisés, et n’ajoute aucun avertissement à l’installation.',
  permYoutube:
    'Le bouton de téléchargement sur les vidéos YouTube et l’avancement dans le titre de l’onglet, présents sur chaque page YouTube ; lire ses liens, et y ouvrir le lecteur. Les pages de YouTube ne reçoivent jamais l’adresse de votre MeTube ni vos identifiants.',
  permHostName: 'Votre hôte MeTube',
  permHost: 'Facultatif, demandé au moment de connecter. Envoyer les requêtes à MeTube.',

  // Development
  devKicker: 'Développement',
  devTitle: 'Du JavaScript brut. Clonez, chargez, bidouillez.',
  devLead:
    'Pas de build, aucune dépendance à installer. La seule bibliothèque, <a href="https://github.com/muxinc/media-chrome">Media Chrome</a> pour le lecteur, est embarquée (le Manifest V3 interdit de charger du code depuis Internet). Les tests demandent Node 22+.',
  devRunTitle: 'Tester et construire',
  devRunText:
    'Le workflow CI lance les tests et construit le zip à chaque pull request et chaque push sur <code>main</code>. Le zip reste attaché à l’exécution 14 jours, pour essayer un changement avant sa publication.',
  devReleaseTitle: 'Publier une version',
  devReleaseText:
    'Une version est une pull request : elle range les lignes <code>Unreleased</code> de <code>CHANGELOG.md</code> sous un nouveau numéro, reporté dans <code>package.json</code> et <code>manifest.json</code>. Une fois fusionnée dans <code>main</code>, le workflow Release la tague, publie une release GitHub avec cette section pour notes, et y joint le zip et sa somme SHA-256.',
  devTreeTitle: 'Où sont les choses',
  treeBackground: 'entrée du service worker : enregistre les écouteurs, route les messages',
  treeSw: 'menus, envoi, état des téléchargements, retour, requêtes du lecteur, la règle d’authentification',
  treeLib: 'réglages, formats, i18n, modèle du menu, client de l’API MeTube, historique, URL YouTube',
  treeContent: 'sur YouTube : le bouton de téléchargement, le titre de l’onglet, et l’iframe du lecteur',
  treeOverlay: 'la page du lecteur affichée dans cette iframe',
  treeUi: 'fenêtre de la barre d’outils, page des réglages, habillage partagé',
  treeLocales: 'messages en anglais (par défaut) et en français',
  treeVendor: 'Media Chrome (MIT) et la police Archivo (OFL), non modifiés',
  treeTests: 'traitement des URL, recherche dans l’historique, menus, messages, le manifest, ce site',
  treeDocs: 'ce site web (GitHub Pages)',

  // Legal notice
  legalKicker: 'Mentions légales',
  legalTitle: 'Qui publie cette page, qui l’héberge, et ce qu’elle sait de vous : très peu.',
  legalPubName: 'Éditeur',
  legalPub:
    'Steeve Pommier, particulier, à titre non commercial : l’extension et cette page sont gratuites, sans publicité, et ne vendent rien. Contact : les <a href="https://github.com/CostardRouge/metube-extension/issues">tickets</a> du dépôt.',
  legalHostName: 'Hébergement',
  legalHost:
    'GitHub Pages : GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis, <a href="https://github.com">github.com</a>. Comme tout hébergeur, GitHub traite votre adresse IP pour délivrer la page : voir la <a href="https://docs.github.com/fr/site-policy/privacy-policies/github-general-privacy-statement">déclaration de confidentialité de GitHub</a>.',
  legalMeasureName: 'Mesure d’audience',
  legalMeasure:
    'Les visites de cette page sont comptées avec <a href="https://umami.is">Umami</a>, auto-hébergé par l’éditeur à l’adresse <code>insight.steevepommier.com</code> : aucun tiers ne reçoit les données, et rien ne sert à la publicité. Pour chaque visite : la page vue (son adresse, sans paramètres ni fragment), le site d’où vous venez, votre navigateur, votre système, le type d’appareil, la taille de l’écran, votre langue, et votre pays, déduit de votre adresse IP, qui n’est pas conservée. Aucun cookie, donc aucun bandeau de consentement ; aucun événement, rien qui vous nomme ou vous suive d’un site à l’autre. Les visites ne comptent que sur <code>costardrouge.github.io</code>. L’extension elle-même ne mesure rien.',
  legalDeclineName: 'Refuser',
  legalDecline:
    'Le compteur n’est même pas chargé, et rien n’est envoyé, quand votre navigateur envoie <i>Do Not Track</i> ou <i>Global Privacy Control</i>, ou quand vous le coupez ci-dessous ; ce choix est gardé dans ce navigateur sous la clé <code>umami.disabled</code>.',
  legalDeviceName: 'Sur votre appareil',
  legalDevice:
    'La page demande aussi à l’API de GitHub le numéro de la dernière version, et garde la langue que vous choisissez dans le stockage local de votre navigateur, sous la clé <code>lang</code>, sur votre appareil seulement.',
  legalLicenceName: 'Licence',
  legalLicence:
    'L’extension et cette page sont des logiciels libres sous <a href="https://github.com/CostardRouge/metube-extension/blob/main/LICENSE">licence MIT</a> ; la police, Instrument Sans, sous <a href="https://github.com/CostardRouge/metube-extension/blob/main/docs/fonts/LICENSE">SIL Open Font License</a>.',

  // Footer
  footTagline: 'pour Chrome et Arc, par CostardRouge.',
  footReleases: 'Versions',
  footIssues: 'Tickets',
  footLegal: 'Mentions légales',

  // Audience switch (legal notice), built by site.js
  audienceOff: 'Cette copie de la page ne compte pas les visites.',
  audienceSignal:
    'Votre navigateur demande à ne pas être suivi (Do Not Track ou Global Privacy Control) : le compteur n’est pas chargé, vos visites ne sont pas comptées.',
  audienceNoStorage:
    'Vos visites sont comptées, anonymement. Ce navigateur ne garde aucune donnée de site, le choix ne peut donc pas être gardé : envoyez Do Not Track ou Global Privacy Control pour ne plus être compté.',
  audienceDeclined: 'Vos visites ne sont pas comptées dans ce navigateur : le compteur n’est pas chargé.',
  audienceCounted: 'Vos visites sont comptées, anonymement, dans ce navigateur.',
  audienceStop: 'Ne plus compter mes visites',
  audienceResume: 'Compter à nouveau mes visites',
  footNote:
    'Cette page aussi est du HTML, du CSS et du JavaScript bruts, servis depuis le dossier <code>docs/</code> du dépôt. Sans lien avec YouTube ni Google.',
  copy: 'Copier',
};
