export default {
  // Meta, header
  metaTitle: 'MeTube Sender – von YouTube in dein MeTube, mit einem Klick',
  metaDescription:
    'Eine Chrome-Erweiterung, die YouTube-Videos mit einem Download-Button versieht, sie an dein selbst gehostetes MeTube sendet und dessen Downloads in einem Overlay auf YouTube abspielt.',
  skip: 'Zum Inhalt springen',
  langSwitch: 'Sprache',
  navFeatures: 'Funktionen',
  navInstall: 'Installation',
  navConfigure: 'Einstellungen',
  navMenu: 'Menü',
  navPlayer: 'Player',
  navServer: 'Server',
  navTroubleshooting: 'Hilfe',

  // Hero
  heroTitle: 'Ein Download-Button auf jedem YouTube-Video',
  heroLead:
    'Ein Klick sendet das Video an dein selbst gehostetes <a href="https://github.com/alexta69/metube">MeTube</a>. Der Button zeigt den Fortschritt und spielt dann die Datei ab, ohne dass du YouTube verlässt.',
  heroDownload: 'Neueste Version herunterladen',
  heroDownloadVersion: 'v$1 herunterladen (ZIP)',
  heroInstall: 'Installationsanleitung',
  heroNote: 'Für Chrome. Frei und Open Source.',
  heroNoteVersion: 'Frei und Open Source. Neueste Version vom $1, mit SHA-256-Prüfsumme.',

  // Captures and demo
  demoLabel:
    'Bildschirmaufnahme: ein Klick auf den Button eines Thumbnails, der Fortschritt, dann das Video im Player der Erweiterung',
  demoToggle: 'Aufnahme abspielen oder pausieren',
  demoCaption:
    'Die Erweiterung, im laufenden Betrieb aufgenommen. Die YouTube-Seite drumherum ist nachgebaut, mit den freien Filmen von Blender.',
  featQuickText2:
    'Bei Videos, die MeTube schon hat, steht <b>Abspielen</b>; laufende Downloads zeigen, wie weit sie sind.',
  featPopupText2: 'Lieber ohne Pop-up? Auf Wunsch startet der Klick auf das Symbol sofort den Download.',
  shotWatch:
    'Die Seite eines YouTube-Videos: der korallenrote 1080p-Button in der Leiste des Players, sein geöffnetes Menü und daneben der Stand der anderen Videos',
  shotPopup:
    'Das Pop-up der Erweiterung: das aktuelle Video, ein Download bei 64 % und die anderen Videos der Seite zum Ankreuzen',
  shotPlayer: 'Der Player der Erweiterung über YouTube: Der Film läuft aus MeTube, mit Steuerleiste',
  shotEnd: 'Ende des Videos: aus MeTube löschen, noch mal ansehen oder behalten',
  shotSettings: 'Die Einstellungsseite: oben deine Formate, ein Tab pro Ort, eine Live-Vorschau',
  shotExt: 'Die Erweiterungsseite von Chrome im Entwicklermodus, mit geladenem MeTube Sender',
  setPick: 'Tabs der Einstellungen',

  menuSettings: 'MeTube-Einstellungen…',
  menuOpen: 'MeTube öffnen',
  menuPlay: 'Hier abspielen',
  menuVideo1080: 'Video · 1080p · MP4',
  menuAudioM4a: 'Audio · M4A',
  menuSubsFrEn: 'Untertitel · Französisch + Englisch',
  menuMore: 'Andere Qualitäten',
  menuVideoBest: 'Video · Beste Qualität · MP4',
  menuVideo4k: 'Video · 2160p (4K) · MP4',
  menuVideo720: 'Video · 720p · MP4',
  menuAudioMp3: 'Audio · MP3 · 320 kbit/s',
  menuAudioFlac: 'Audio · FLAC · verlustfrei',
  menuSubsFr: 'Untertitel · Französisch',
  menuSubsEn: 'Untertitel · Englisch',

  // Features
  featQuickTitle: 'Auch auf dem Video, das du gerade ansiehst',
  featQuickText:
    'Der Button sitzt auf den Thumbnails und in der Leiste des Players. Ein Klick nimmt dein übliches Format; der Pfeil bietet Audio, Untertitel oder <b>Hier abspielen</b> an.',
  featTabTitle: 'Der Fortschritt im Tab-Titel',
  featTabText:
    'Mach inzwischen etwas anderes: Der YouTube-Tab zeigt, wie weit der Download ist und wann er fertig ist.',
  featPopupTitle: 'Das Symbol öffnet alles, was auf der Seite ist',
  featPopupText:
    'Das aktuelle Video, die laufenden Downloads von MeTube und alle weiteren Videos, Shorts und Playlists, die auf der Seite verlinkt sind: ankreuzen, senden.',
  featCleanTitle: 'Saubere Links',
  featCleanText:
    'Tracking-Parameter werden entfernt; Kurzlinks, mobile und eingebettete Links werden zur Standardadresse. Andere Websites bleiben unverändert: MeTube nimmt alles, was yt-dlp unterstützt.',
  featFeedbackTitle: 'Du weißt, ob es geklappt hat',
  featFeedbackText:
    'Das Badge zählt, was gesendet wurde. Ein rotes <b>!</b> heißt, dass etwas fehlgeschlagen ist: Das Pop-up sagt, warum.',

  // Install
  installTitle: 'Drei Klicks in deinem Browser. Kein Store nötig.',
  installLead:
    'Lade die neueste <code>metube-sender-&lt;version&gt;.zip</code> herunter und entpacke sie in einen Ordner, den du behältst. Wenn du lieber den noch unveröffentlichten Code nutzen willst, klone das Repository.',
  installStep1: 'Öffne <code>chrome://extensions</code>.',
  installStep2: 'Schalte den <b>Entwicklermodus</b> ein (Schalter oben rechts).',
  installStep3:
    'Klicke auf <b>Entpackte Erweiterung laden</b> und wähle den Ordner aus, der <code>manifest.json</code> enthält.',
  installStep4:
    'Die Einstellungsseite öffnet sich. Gib deine MeTube-Adresse ein und klicke auf <b>Verbinden</b>, dann auf <b>Zulassen</b>.',
  installStep5:
    'Optional: Klicke auf das Puzzle-Symbol und pinne <b>MeTube Sender</b> an, damit das Badge immer sichtbar ist.',
  shortcutTitle: 'Tastenkombination',
  shortcutText:
    'Der Player öffnet sich mit <kbd>Alt</kbd>+<kbd>Umschalt</kbd>+<kbd>M</kbd> (<kbd>Option</kbd>+<kbd>Umschalt</kbd>+<kbd>M</kbd> auf dem Mac). Um das zu ändern, oder wenn eine andere Erweiterung die Kombination schon belegt, öffne <code>chrome://extensions/shortcuts</code> und bearbeite <b>Aktuelles YouTube-Video aus MeTube abspielen</b>. Die Einstellungen zeigen die aktuelle Tastenkombination im Tab <b>Player</b>, mit einem Button <b>Ändern</b>.',
  updateTitle: 'Aktualisieren',
  updateButton:
    'Die Einstellungen zeigen an, wenn es eine neue Version gibt: Klicke auf <b>Aktualisieren</b> und wähle beim ersten Mal den Ordner der Erweiterung aus. Sie startet dann von selbst neu, mit deinen Einstellungen.',
  updateText:
    'Von Hand: Entpacke die neue Version in <b>denselben</b> Ordner und ersetze die Dateien (oder hol dir den neuen Code per Pull), dann klicke auf das Neu-laden-Symbol auf der Karte der Erweiterung. Lädst du sie aus einem anderen Ordner, wird eine zweite Erweiterung installiert, ohne deine Einstellungen.',
  updateCommand:
    'Unter macOS oder Linux erledigt das dieser Befehl. Gib am Ende den Pfad deines Ordners an, dann lade die Erweiterung neu.',

  // Configure
  confTitle: 'Eine Adresse, und du bist verbunden.',
  confLead:
    'Oben deine Formate, die überall gelten. Darunter ein Tab für jeden Ort, an dem die Erweiterung aktiv ist, jeweils mit Live-Vorschau. Jede Änderung wird sofort gespeichert; nur die Verbindung hat einen Button: <b>Verbinden</b> bittet den Browser um Zugriff auf dein MeTube (klicke auf <b>Zulassen</b>) und zeigt dann die gefundenen Versionen von MeTube und yt-dlp.',
  tabThumbs: 'Thumbnails',
  tabPlayer: 'Player',
  tabMenu: 'Kontextmenü',
  tabIcon: 'Symbol',
  tabTitle: 'Tab-Titel',
  tabServer: 'Verbindung',
  setUrl:
    'Die MeTube-Adresse, z. B. <code>https://metube.example.com</code>. Läuft MeTube unter einem Pfadpräfix (<code>URL_PREFIX</code>), gib es mit an: <code>https://example.com/metube</code>.',
  setAuthName: 'Schutz: Passwort',
  setAuth:
    'Wird mit jeder Anfrage als <code>Authorization: Basic …</code> gesendet, z. B. für <code>basicAuth</code> in Traefik.',
  setAccessName: 'Schutz: Cloudflare Access',
  setAccess:
    'Ein <b>Service-Token</b> von Cloudflare Access, mit jeder Anfrage als <code>CF-Access-Client-Id</code> und <code>CF-Access-Client-Secret</code> gesendet, für ein MeTube hinter Cloudflare Access, dessen Anmeldeseite die Erweiterung nicht ausfüllen kann. Erstelle es unter <b>Access controls → Service credentials</b> und lass es für die MeTube-Anwendung mit einer <b>Service Auth</b>-Richtlinie zu (eine <i>Allow</i>-Richtlinie akzeptiert es nicht).',
  setDefaultsName: 'Deine Formate',
  setDefaults:
    'Gelten für jeden Button, jedes Menü und die Tastenkombination. Video: Beste, 2160p … 360p, in MP4 oder beliebigem Format. Audio: M4A, MP3, Opus, FLAC oder WAV. Untertitel: Sprachcodes, der Reihe nach (<code>fr, en</code>); der Player sucht nach denselben, sie müssen also zu den <code>subtitleslangs</code> passen, die MeTube herunterlädt. Ordner: ein optionaler Unterordner im Download-Verzeichnis von MeTube (MeTube braucht <code>CUSTOM_DIRS=true</code>, dazu <code>CREATE_CUSTOM_DIRS=true</code>, wenn es den Ordner noch nicht gibt).',
  setMenu:
    'Ob es erscheint und was es anbietet: Video, Audio, Untertitel, <b>Hier abspielen</b>. Siehe <a href="#menu">Kontextmenü</a>.',
  setThumbs: 'Der Button auf den Thumbnails: an oder aus, in welcher Ecke, bei Mouseover oder immer.',
  setPlayer:
    'Der Button auf dem Video, das du gerade ansiehst: in der Steuerleiste, unter dem Video oder keiner. Dazu die Tastenkombination des Players, und ob er nach dem Ansehen das Löschen des Videos anbietet (standardmäßig an, siehe <a href="#deleting">Ein Video löschen</a>).',
  setIcon:
    'Was ein Klick auf das Symbol der Erweiterung macht: das Pop-up öffnen oder das Video des Tabs sofort herunterladen.',
  setTitle: 'Der Fortschritt im Titel des YouTube-Tabs, an oder aus.',
  confPrivacy:
    'Alle Einstellungen, auch das Passwort und das Client-Secret für Access, liegen im Erweiterungsspeicher dieses Browsers (<code>chrome.storage.local</code>). Sie werden nirgendwohin gesendet außer an deinen MeTube-Host.',

  // Menu
  menuTitle: 'Deine Formate zuerst, alles andere eine Ebene tiefer.',
  menuLead:
    'Klicke mit der rechten Maustaste auf einen Link, eine Seite, markierten Text oder ein YouTube-Video (auf dem Player zweimal: Der erste Rechtsklick öffnet das Menü von YouTube, das Erweiterungen nicht ändern können).',
  menuNoteContexts:
    '<b>Auf markiertem Text</b> sendet es jeden YouTube-Link darin, <code>&lt;a&gt;</code>-Links ebenso wie als Text ausgeschriebene URLs, ohne Duplikate.',
  menuNoteSubs:
    '<b>Untertitel</b> sind eigene Dateien im SRT-Format, eine pro Sprache: von Hand erstellte, wenn das Video welche hat, sonst die automatischen von YouTube.',
  menuNotePlace:
    '<b>Das Symbol der Erweiterung</b> bietet per Rechtsklick dieselben Downloads für den aktuellen Tab. Im Menü einer Seite legt Chrome selbst fest, wo der MeTube-Eintrag steht, in der Nähe von <b>Untersuchen</b>: Keine Erweiterung kann ihn ganz nach oben setzen.',

  // Player
  playerTitle: 'Aus MeTube ansehen, ohne YouTube zu verlassen.',
  playerLead:
    'Klicke auf <b>Abspielen</b> auf einem Thumbnail, das MeTube schon hat, oder drücke die Tastenkombination auf einer Seite <code>youtube.com/watch?v=…</code>; <b>Hier abspielen</b> gibt es auch im Pop-up und im Kontextmenü. Das Overlay pausiert den YouTube-Player, merkt sich die Stelle und sucht das Video anhand der Video-ID im Verlauf von MeTube. Dann:',
  stateDoneTitle: 'Schon heruntergeladen',
  stateDoneText:
    'Spielt die Datei ab. Wenn du auf YouTube schon mehr als 5 Sekunden gesehen hattest, geht es dort weiter.',
  stateQueuedTitle: 'In der Warteschlange oder im Download',
  stateQueuedText:
    'Zeigt den Fortschritt, alle 2 Sekunden aktualisiert, und startet die Wiedergabe, sobald der Download fertig ist.',
  stateNewTitle: 'Nicht in MeTube',
  stateNewText: 'Fügt es in deinem Format hinzu und zeigt dann den Fortschritt.',
  stateFailedTitle: 'In MeTube fehlgeschlagen',
  stateFailedText:
    'Zeigt den Fehler von MeTube (privat, mit Altersbeschränkung, entfernt …), mit <b>Erneut versuchen</b>.',
  keySpace: 'Leertaste',
  keyDel: 'Entf',
  keyEsc: 'Esc',
  keysTitle: 'Tastatur',
  keyPlay: 'Wiedergabe / Pause',
  keySeek: '5 Sekunden vor- oder zurückspringen',
  keyFull: 'Vollbild (oder Doppelklick auf das Bild)',
  keySubs: 'Untertitel ein / aus',
  keyMute: 'Ton aus',
  keyDelete: 'aus MeTube löschen',
  keyClose: 'schließen (YouTube bleibt pausiert)',
  keysNote:
    'Auf dem Bild: 10 Sekunden zurück oder vor, Wiedergabe/Pause, Lautstärke, Geschwindigkeit (0,5× bis 2×), Untertitel, falls vorhanden, Bild im Bild und Vollbild. Das Overlay schließt sich auch, wenn du zu einem anderen Video wechselst.',
  deleteTitle: 'Ein Video löschen',
  deleteText1:
    'Der Player ist dafür gedacht, ein Video einmal anzusehen, wenn YouTube-Streaming gerade nicht möglich ist. Danach kann die Datei weg:',
  deleteTrash:
    '<b>Papierkorb-Button</b> oder <kbd>Entf</kbd>: Eine Rückfrage zeigt Titel, Qualität, Größe und Untertitel. <b>Abbrechen</b> ist vorausgewählt, die Eingabetaste löscht also nie aus Versehen.',
  deleteEnd:
    '<b>Wenn das Video zu Ende ist</b> (sofern in den Einstellungen nicht abgeschaltet): <b>Aus MeTube löschen</b>, <b>Noch mal ansehen</b> oder <b>Behalten und schließen</b>. Ohne Klick wird nichts gelöscht.',
  deleteNote:
    'Nach dem Löschen prüft die Erweiterung, ob die Datei wirklich vom Server verschwunden ist, und sagt es dir. MeTube löscht Dateien nur, wenn es dafür eingerichtet ist: siehe <a href="#server">Server einrichten</a>.',
  authHowTitle: 'Wie das Video durch die Basic Auth kommt',
  authHowText:
    'Ein <code>&lt;video&gt;</code>-Element kann keinen <code>Authorization</code>-Header senden. Die Erweiterung fügt ihn mit einer <code>declarativeNetRequest</code>-Regel hinzu, die bei jeder Änderung der Einstellungen neu erstellt wird. Die Regel gilt nur für <b>GET</b>-Anfragen nach Mediendateien, die vom Player der Erweiterung ausgehen und an deine MeTube-URL gerichtet sind. Anfragen von YouTube oder anderen Websites erhalten deine Zugangsdaten nie; eine Webseite kann damit also keine Downloads hinzufügen oder löschen. Alle anderen Anfragen (<code>/history</code>, <code>/add</code>, Untertiteldateien) sendet der Service Worker.',

  // Server
  serverTitle: 'Drei Zeilen auf dem Server, damit alles funktioniert.',
  serverLead:
    'Das Senden klappt mit jedem MeTube. Der Player braucht etwas mehr: Untertitel, die neben den Videos gespeichert werden, HTTPS und die Erlaubnis, Dateien zu löschen.',
  srvSubsTitle: 'Untertitel',
  srvSubsText:
    'MeTube schreibt Untertiteldateien nur, wenn yt-dlp dazu angewiesen wird. Ergänze dies in den Umgebungsvariablen von MeTube, mit denselben Sprachen wie in den Einstellungen der Erweiterung. yt-dlp speichert dann <code>&lt;Video&gt;.&lt;Sprache&gt;.vtt</code> neben jedem Video, und der Player lädt jede Datei, die er findet. Nur Videos, die nach dieser Änderung heruntergeladen wurden, haben Untertitel.',
  srvDeleteTitle: 'Dateien löschen',
  srvDeleteText:
    'Standardmäßig (<code>DELETE_FILE_ON_TRASHCAN=false</code>) entfernt MeTube nur den Eintrag aus seiner Liste und behält die Datei. Damit der Löschen-Button des Players auch Dateien löscht, füge die Zeile unten hinzu. <code>true</code> geht auch, aber dann löscht der Papierkorb-Button in MeTube selbst ebenfalls immer die Dateien. Mit dem Standardwert sagt dir der Player, dass die Datei behalten wurde.',
  srvHttpsTitle: 'HTTPS',
  srvHttpsText:
    'YouTube ist eine HTTPS-Seite, und Browser laden darin keine <code>http://</code>-Videos. MeTube muss über <code>https://</code> erreichbar sein, zum Beispiel über Traefik mit einem Zertifikat. <code>localhost</code> ist die einzige Ausnahme.',
  srvUrlsTitle: 'Standard-URLs für Downloads',
  srvUrlsText:
    'Der Player erwartet die Standard-Datei-URLs von MeTube: <code>{MeTube-URL}/download/…</code> oder <code>/audio_download/…</code> für Audio. Wenn du <code>PUBLIC_HOST_URL</code> geändert hast, um die Dateien von anderswo auszuliefern, findet der Player sie nicht.',
  srvEntryTitle: 'Ein Eintrag pro Video',
  srvEntryText:
    'MeTube behält im Verlauf einen Eintrag pro Video-URL. Wenn du Audio oder Untertitel eines schon heruntergeladenen Videos herunterlädst, wird sein Eintrag ersetzt (die Videodatei bleibt auf der Festplatte); der Player findet das Video dann nicht mehr und würde es erneut herunterladen. Für Untertitel zum Mitlesen nimm lieber <code>YTDL_OPTIONS</code>; der Untertitel-Eintrag im Menü ist für die Dateien selbst da.',
  srvFormatsTitle: 'Formate',
  srvFormatsText:
    'Der Browser muss die Datei abspielen können. MP4 (H.264/AAC) und WebM laufen überall. Wenn <i>kann diese Datei nicht abspielen</i> erscheint, stelle das Videoformat in den Einstellungen auf <b>MP4</b>.',
  composeTitle: 'Beispiel für docker-compose.yml',
  composeText:
    'Dieser Dienst ist <a href="https://github.com/alexta69/metube">MeTube</a>, das Projekt von <a href="https://github.com/alexta69">alexta69</a>. Die Datei geht von <a href="https://github.com/alexta69/metube#quick-start">der in seiner Dokumentation</a> aus und ergänzt, was die Erweiterung nutzen kann. Stelle sie hinter deinen HTTPS-Reverse-Proxy.',
  linksTitle: 'Wie MeTube mit manchen Links umgeht',
  linksT:
    '<b>Zeitmarken mit <code>t=</code></b>: Aktuelle MeTube-Versionen machen aus dem Parameter <code>t</code> den Anfang eines Ausschnitts, <code>watch?v=…&amp;t=90</code> lädt also erst ab 1:30 herunter. Für das ganze Video sende einen Link ohne <code>t</code>.',
  linksList:
    '<b>Videos, die aus einer Playlist geöffnet wurden</b> (<code>watch?v=…&amp;list=…</code>): Das Pop-up kennzeichnet sie mit <b>In Playlist</b>. Ob MeTube nur dieses Video oder die ganze Playlist herunterlädt, hängt von seinem <i>strikten Playlist-Modus</i> ab (<code>DEFAULT_OPTION_PLAYLIST_STRICT_MODE</code>).',
  linksPrivate:
    'Private Listen, für die du bei YouTube angemeldet sein musst, werden ignoriert: „Später ansehen“ (<code>WL</code>), „Videos, die ich mag“ (<code>LL</code>) und „Musik, die ich mag“ (<code>LM</code>).',

  // Troubleshooting
  tsTitle: 'Was die Meldung bedeutet und was du tun kannst.',
  tsPopup: 'Pop-up:',
  tsPlayer: 'Player:',
  ts1q: 'Anmeldung fehlgeschlagen (401)',
  ts1a: 'Prüfe Benutzername und Passwort in den Einstellungen.',
  ts2q: 'ist nicht erreichbar',
  ts2a: 'Die URL ist falsch, der Server läuft nicht oder ist von diesem Rechner aus nicht erreichbar (VPN, DNS, TLS-Zertifikat).',
  ts3q: 'Nicht gefunden (404)',
  ts3a: 'In der URL fehlt das Pfadpräfix von MeTube, oder sie zeigt auf den falschen Dienst.',
  ts4q: 'MeTube hat die Anfrage abgelehnt (400): …',
  ts4a: 'MeTube hat die Optionen abgelehnt; der Grund kommt von MeTube. Beispiel: Ein Ordner ist angegeben, aber <code>CUSTOM_DIRS</code> ist nicht aktiv.',
  ts5q: 'hat nicht mit JSON geantwortet',
  ts5a:
    'Etwas anderes als MeTube hat geantwortet, etwa eine Anmeldeseite von Authelia oder Authentik oder die Fehlerseite eines Proxys. Basic Auth und ein Service-Token von Cloudflare Access sind die einzigen Anmeldeverfahren, die diese Erweiterung unterstützt.',
  tsRedirQ: 'hat die Anfrage umgeleitet',
  tsRedirA:
    'Vor MeTube liegt eine Anmeldeseite. Hinter Cloudflare Access trägst du in den Einstellungen ein Service-Token ein (<b>Verbindung</b> → <b>Cloudflare Access</b>); sonst prüfe, ob die URL mit <code>https://</code> beginnt.',
  ts6q: 'darf nicht auf … zugreifen',
  ts6a:
    'Öffne in den Einstellungen den Tab <b>Verbindung</b> und klicke auf <b>Verbinden</b>, dann auf <b>Zulassen</b>. Erscheint keine Abfrage, gehe auf die Seite <b>Details</b> der Erweiterung → <b>Websitezugriff</b> und füge deine MeTube-Website hinzu.',
  ts7q: 'Diese Seite kann nicht durchsucht werden',
  ts7a:
    'Browserseiten (<code>chrome://</code>, der Web Store) können von Erweiterungen nicht gelesen werden. Auf einer normalen Webseite sendet <b>Download</b> trotzdem die Seite selbst.',
  ts8q: 'MeTube konnte dieses Video nicht herunterladen',
  ts8a: 'Darunter steht der Fehler von MeTube selbst (privat, mit Altersbeschränkung, entfernt …). <b>Erneut versuchen</b> fügt das Video noch einmal hinzu.',
  ts9q: 'die Datei ist nicht mehr auf dem Server',
  ts9a: 'Der Download wurde von der Festplatte gelöscht, steht aber noch im Verlauf von MeTube. <b>Erneut herunterladen</b> fügt ihn wieder hinzu.',
  ts10q: 'lädt keine http://-Videos',
  ts10a: 'Stelle MeTube über HTTPS bereit (siehe <a href="#server">Server einrichten</a>).',
  ts11q: 'kann diese Datei nicht abspielen',
  ts11a: 'Der Browser unterstützt das Format der Datei nicht. Stelle das Videoformat in den Einstellungen auf <b>MP4</b>.',
  ts12q: 'keine Untertitel',
  ts12a:
    'Prüfe <code>YTDL_OPTIONS</code> (siehe <a href="#server">Server einrichten</a>) und ob die Sprachen übereinstimmen. Videos, die vor der Änderung heruntergeladen wurden, haben keine.',
  ts13q: 'der Server hat die Datei behalten',
  ts13a: 'MeTube hat den Eintrag entfernt, aber nicht die Datei: Starte es mit <code>DELETE_FILE_ON_TRASHCAN=ask</code>.',
  ts14q: 'Ein Menüeintrag fehlt',
  ts14a:
    'Sieh in den Einstellungen im Tab <b>Kontextmenü</b> nach. Für Untertitel braucht es mindestens eine Sprache unter <b>Deine Formate</b>.',
  ts16q: 'Kein Button auf den YouTube-Videos',
  ts16a:
    'Lade die YouTube-Seite neu. Prüfe dann in den Einstellungen die Tabs <b>Thumbnails</b> und <b>Player</b>, und ob die Erweiterung auf YouTube aktiv sein darf (<b>Details</b> → <b>Websitezugriff</b>).',
  ts15q: 'Die Tastenkombination bewirkt nichts',
  ts15a:
    'Vielleicht belegt eine andere Erweiterung sie: Lege eine andere fest (siehe <a href="#install">Tastenkombination</a>). Sie funktioniert nur auf Seiten der Form <code>youtube.com/watch?v=…</code>.',

  // Privacy
  privTitle: 'Deine Daten verlassen den Browser nur in Richtung deines MeTube.',
  privLead:
    'Jeden Aufruf an MeTube macht der Service Worker im Hintergrund, nie die Seiten, die du besuchst. Die Player-Seite ist die einzige Datei, die YouTube-Seiten aus der Erweiterung laden können.',
  permMenus: 'Die Kontextmenüs, auch das des Erweiterungssymbols.',
  permStorage: 'Einstellungen speichern und den letzten Fehler für das Pop-up merken.',
  permScripting:
    'Die Links des aktuellen Tabs lesen und den Player darin öffnen, nur nachdem du etwas in der Erweiterung angeklickt oder die Tastenkombination gedrückt hast.',
  permNotif: 'Benachrichtigungen über das Ergebnis, wenn der Browser sie anzeigt.',
  permDnr:
    'Die Regel, die deine Zugangsdaten zu den Videoanfragen des Players hinzufügt. Anders als <code>declarativeNetRequest</code> wirkt sie nur auf Hosts, die du freigegeben hast, und löst bei der Installation keine zusätzliche Warnung aus.',
  permYoutube:
    'Der Download-Button auf den YouTube-Videos und der Fortschritt im Tab-Titel, auf jeder YouTube-Seite; die Links der Seite lesen und den Player dort öffnen. Die Seiten von YouTube erhalten nie deine MeTube-Adresse oder deine Zugangsdaten.',
  permHostName: 'Dein MeTube-Host',
  permHost: 'Optional, wird beim Verbinden angefragt. Anfragen an MeTube senden.',
  permGithub:
    'Die Einstellungsseite fragt dort beim Öffnen nach der neuesten Version und lädt deren Dateien herunter, wenn du auf <b>Aktualisieren</b> klickst. Nichts aus deinen Einstellungen wird gesendet, und es braucht keine Berechtigung.',

  // Development
  devTitle: 'Reines JavaScript. Klonen, laden, basteln.',
  devLead:
    'Kein Build-Schritt, keine Abhängigkeiten zu installieren. Die einzige Bibliothek, <a href="https://github.com/muxinc/media-chrome">Media Chrome</a> für den Player, liegt bei (Manifest V3 erlaubt es nicht, Code aus dem Internet zu laden). Die Tests brauchen Node 22+.',
  devRunTitle: 'Testen und bauen',
  devRunText:
    'Der CI-Workflow führt bei jedem Pull Request und jedem Push auf <code>main</code> die Tests aus und baut das ZIP. Das ZIP bleibt 14 Tage am Lauf angehängt, damit sich eine Änderung vor der Veröffentlichung ausprobieren lässt.',
  devReleaseTitle: 'Veröffentlichen',
  devReleaseText:
    'Ein Release ist ein Pull Request: Er verschiebt die <code>Unreleased</code>-Zeilen der <code>CHANGELOG.md</code> unter eine neue Version, die in <code>package.json</code> und <code>manifest.json</code> eingetragen wird. Sobald er in <code>main</code> gemergt ist, setzt der Release-Workflow den Tag, veröffentlicht ein GitHub-Release mit diesem Abschnitt als Beschreibung und hängt das ZIP und seine SHA-256-Prüfsumme an.',
  devTreeTitle: 'Was wo liegt',
  treeBackground: 'Einstiegspunkt des Service Workers: registriert Listener, leitet Nachrichten weiter',
  treeSw: 'Menüs, Senden, Download-Status, Rückmeldungen, Anfragen des Players, die Auth-Regel',
  treeLib: 'Einstellungen, Formate, i18n, Menümodell, MeTube-API-Client, Verlauf, YouTube-URLs',
  treeContent: 'auf YouTube: der Download-Button, der Tab-Titel und das Overlay-iframe',
  treeOverlay: 'die Player-Seite, die in diesem iframe angezeigt wird',
  treeUi: 'Pop-up der Symbolleiste, Einstellungsseite, gemeinsame Gestaltung',
  treeLocales: 'die Texte, ein Ordner pro Sprache (standardmäßig Englisch)',
  treeVendor: 'Media Chrome (MIT) und die Schrift Archivo (OFL), unverändert',
  treeTests: 'URL-Verarbeitung, Abgleich mit dem Verlauf, Menüs, Texte, das Manifest, diese Website',
  treeDocs: 'diese Website (GitHub Pages)',

  // Legal notice
  legalTitle: 'Wer diese Seite veröffentlicht, wer sie hostet und was sie über dich weiß: sehr wenig.',
  legalPubName: 'Herausgeber',
  legalPub:
    'Steeve Pommier, Privatperson, nicht kommerziell: Die Erweiterung und diese Seite sind kostenlos, zeigen keine Werbung und verkaufen nichts. Kontakt: die <a href="https://github.com/CostardRouge/metube-extension/issues">Issues</a> des Repositorys.',
  legalHostName: 'Hosting',
  legalHost:
    'GitHub Pages: GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA, <a href="https://github.com">github.com</a>. Wie jeder Hoster verarbeitet GitHub deine IP-Adresse, um die Seite auszuliefern: siehe die <a href="https://docs.github.com/de/site-policy/privacy-policies/github-general-privacy-statement">Datenschutzerklärung von GitHub</a>.',
  legalMeasureName: 'Reichweitenmessung',
  legalMeasure:
    'Die Besuche dieser Seite werden mit <a href="https://umami.is">Umami</a> gezählt, vom Herausgeber selbst gehostet unter <code>insight.steevepommier.com</code>: Kein Dritter erhält die Daten, und nichts davon dient der Werbung. Für jeden Besuch: die aufgerufene Seite (ihre Adresse, ohne Query-String und Fragment), die Website, von der du kommst, dein Browser, dein Betriebssystem, die Art des Geräts, deine Bildschirmgröße, deine Sprache und dein Land, abgeleitet aus deiner IP-Adresse, die nicht gespeichert wird. Kein Cookie, also kein Einwilligungsbanner; kein Event, nichts, was dich namentlich nennt oder dir von einer Website zur anderen folgt. Besuche zählen nur auf <code>costardrouge.github.io</code>. Die Erweiterung selbst misst nichts.',
  legalDeclineName: 'Widersprechen',
  legalDecline:
    'Der Zähler wird gar nicht erst geladen und nichts wird gesendet, wenn dein Browser <i>Do Not Track</i> oder <i>Global Privacy Control</i> sendet oder wenn du ihn unten abschaltest; diese Entscheidung wird in diesem Browser unter dem Schlüssel <code>umami.disabled</code> gespeichert.',
  legalDeviceName: 'Auf deinem Gerät',
  legalDevice:
    'Die Seite fragt außerdem die API von GitHub nach der Nummer der neuesten Version und speichert die von dir gewählte Sprache im lokalen Speicher deines Browsers, unter dem Schlüssel <code>lang</code>, nur auf deinem Gerät.',
  legalMetubeName: 'MeTube',
  legalMetube:
    '<a href="https://github.com/alexta69/metube">MeTube</a>, der Server, der die Videos herunterlädt und aufbewahrt, wurde von <a href="https://github.com/alexta69">alexta69</a> geschaffen und wird mit seinen Mitwirkenden weiterentwickelt, unter der <a href="https://github.com/alexta69/metube/blob/master/LICENSE">Lizenz AGPL-3.0</a>. Ohne MeTube hätte diese Erweiterung nichts zu tun: Sie ist ein eigenständiges Werkzeug, das MeTube ergänzt, und gehört nicht zu diesem Projekt.',
  legalLicenceName: 'Lizenz',
  legalLicence:
    'Die Erweiterung und diese Seite sind freie Software unter der <a href="https://github.com/CostardRouge/metube-extension/blob/main/LICENSE">MIT-Lizenz</a>; die Schrift Archivo steht unter der <a href="https://github.com/CostardRouge/metube-extension/blob/main/docs/fonts/LICENSE">SIL Open Font License</a>.',

  legalFilmsName: 'Filme in den Aufnahmen',
  legalFilms:
    'Big Buck Bunny, Caminandes 3: Llamigos, Cosmos Laundromat, Glass Half, Spring und Tears of Steel, © Blender Foundation und Blender Studio, veröffentlicht auf <a href="https://video.blender.org">video.blender.org</a> unter einer Creative-Commons-Lizenz mit Namensnennung (Attribution); gezeigt als Standbilder und kurze Ausschnitte, beschnitten.',

  // Footer
  footTagline: 'für Chrome, von CostardRouge.',
  footReleases: 'Versionen',
  footIssues: 'Issues',
  footMetube: 'MeTube, von alexta69',
  footLegal: 'Rechtliche Hinweise',

  // Audience switch (legal notice), built by site.js
  audienceOff: 'Diese Kopie der Seite zählt keine Besuche.',
  audienceSignal:
    'Dein Browser bittet darum, nicht verfolgt zu werden (Do Not Track oder Global Privacy Control): Der Zähler wird nicht geladen, deine Besuche werden nicht gezählt.',
  audienceNoStorage:
    'Deine Besuche werden gezählt, anonym. Dieser Browser speichert keine Websitedaten, deshalb kann die Einstellung nicht behalten werden: Sende Do Not Track oder Global Privacy Control, um nicht mehr gezählt zu werden.',
  audienceDeclined: 'Deine Besuche werden in diesem Browser nicht gezählt: Der Zähler wird nicht geladen.',
  audienceCounted: 'Deine Besuche werden in diesem Browser gezählt, anonym.',
  audienceStop: 'Meine Besuche nicht mehr zählen',
  audienceResume: 'Meine Besuche wieder zählen',
  footNote:
    'Auch diese Seite ist reines HTML, CSS und JavaScript, ausgeliefert aus dem Ordner <code>docs/</code> des Repositorys. Nicht mit YouTube oder Google verbunden.',
  copy: 'Kopieren',
};
