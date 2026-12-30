export default {
  // Meta, header
  metaTitle: 'MeTube Sender – Da YouTube al tuo MeTube, con un clic',
  metaDescription:
    'Un’estensione Chrome che aggiunge un pulsante di download ai video di YouTube, li invia al tuo MeTube self-hosted e ne riproduce i download in un player sovrapposto a YouTube.',
  skip: 'Vai al contenuto',
  langSwitch: 'Lingua',
  navFeatures: 'Funzioni',
  navInstall: 'Installazione',
  navConfigure: 'Impostazioni',
  navMenu: 'Menu',
  navPlayer: 'Player',
  navServer: 'Server',
  navTroubleshooting: 'Aiuto',

  // Hero
  heroTitle: 'Un pulsante di download su ogni video di YouTube',
  heroLead:
    'Un clic invia il video al tuo <a href="https://github.com/alexta69/metube">MeTube</a> self-hosted. Il pulsante mostra l’avanzamento, poi riproduce il file, senza uscire da YouTube.',
  heroDownload: 'Scarica l’ultima versione',
  heroDownloadVersion: 'Scarica la v$1 (zip)',
  heroInstall: 'Guida all’installazione',
  heroNote: 'Per Chrome. Gratuita e open source.',
  heroNoteVersion: 'Gratuita e open source. Ultima versione pubblicata il $1, con il suo checksum SHA-256.',

  // Captures and demo
  demoLabel:
    'Registrazione dello schermo: un clic sul pulsante di una miniatura, l’avanzamento, poi il video riprodotto nel player dell’estensione',
  demoToggle: 'Avvia o metti in pausa la registrazione',
  demoCaption:
    'L’estensione, ripresa mentre funziona. La pagina di YouTube intorno è una ricostruzione, con i film liberi di Blender.',
  featQuickText2:
    'I video che MeTube ha già mostrano <b>Guarda</b>, quelli in download indicano a che punto sono.',
  featPopupText2: 'Preferisci fare a meno del popup? Un’impostazione avvia il download appena fai clic sull’icona.',
  shotWatch:
    'La pagina di un video di YouTube: il pulsante corallo 1080p nella barra del player, il suo menu aperto e lo stato degli altri video a lato',
  shotPopup:
    'Il popup dell’estensione: il video corrente, un download al 64% e gli altri video della pagina da selezionare',
  shotPlayer: 'Il player dell’estensione sopra YouTube: il film riprodotto da MeTube, con la sua barra dei controlli',
  shotEnd: 'Fine del video: eliminarlo da MeTube, riguardarlo o conservarlo',
  shotSettings:
    'La pagina delle impostazioni: i tuoi formati in alto, una scheda per ogni punto in cui agisce l’estensione, un’anteprima dal vivo',
  shotExt: 'La pagina delle estensioni di Chrome, in modalità sviluppatore, con MeTube Sender caricata',
  setPick: 'Schede delle impostazioni',

  menuSettings: 'Impostazioni di MeTube…',
  menuOpen: 'Apri MeTube',
  menuPlay: 'Guarda qui',
  menuVideo1080: 'Video · 1080p · MP4',
  menuAudioM4a: 'Audio · M4A',
  menuSubsFrEn: 'Sottotitoli · Francese + Inglese',
  menuMore: 'Altre qualità',
  menuVideoBest: 'Video · Migliore qualità · MP4',
  menuVideo4k: 'Video · 2160p (4K) · MP4',
  menuVideo720: 'Video · 720p · MP4',
  menuAudioMp3: 'Audio · MP3 · 320 kbps',
  menuAudioFlac: 'Audio · FLAC · lossless',
  menuSubsFr: 'Sottotitoli · Francese',
  menuSubsEn: 'Sottotitoli · Inglese',

  // Features
  featQuickTitle: 'Anche sul video che stai guardando',
  featQuickText:
    'Il pulsante è sulle miniature e nella barra del player. Un clic scarica nel tuo formato abituale; la freccia propone l’audio, i sottotitoli o <b>Guarda qui</b>.',
  featTabTitle: 'L’avanzamento nel titolo della scheda',
  featTabText: 'Dedicati pure ad altro: la scheda di YouTube dice a che punto è il download, poi che è finito.',
  featPopupTitle: 'L’icona apre tutto ciò che c’è nella pagina',
  featPopupText:
    'Il video corrente, i download in corso su MeTube e tutti gli altri video, Short e playlist linkati dalla pagina: seleziona e invia.',
  featCleanTitle: 'Link puliti',
  featCleanText:
    'I parametri di tracciamento vengono rimossi; i link brevi, mobili e incorporati diventano l’indirizzo standard. Gli altri siti passano invariati: MeTube accetta tutto ciò che accetta yt-dlp.',
  featFeedbackTitle: 'Sai sempre se ha funzionato',
  featFeedbackText:
    'Il badge conta gli elementi inviati. Un <b>!</b> rosso segnala che qualcosa non è riuscito: il popup dice perché.',

  // Install
  installTitle: 'Tre clic nel browser, senza passare da uno store.',
  installLead:
    'Scarica l’ultimo <code>metube-sender-&lt;version&gt;.zip</code> ed estrailo in una cartella che conserverai. Per usare invece il codice non ancora pubblicato, clona il repository.',
  installStep1: 'Apri <code>chrome://extensions</code>.',
  installStep2: 'Attiva la <b>Modalità sviluppatore</b> (interruttore in alto a destra).',
  installStep3:
    'Fai clic su <b>Carica estensione non pacchettizzata</b> e seleziona la cartella che contiene <code>manifest.json</code>.',
  installStep4:
    'Si apre la pagina delle impostazioni. Inserisci l’indirizzo del tuo MeTube, fai clic su <b>Connetti</b>, poi su <b>Consenti</b>.',
  installStep5:
    'Facoltativo: fai clic sull’icona a forma di puzzle e fissa <b>MeTube Sender</b>, così il suo badge è sempre visibile.',
  shortcutTitle: 'Scorciatoia da tastiera',
  shortcutText:
    'La scorciatoia del player è <kbd>Alt</kbd>+<kbd>Maiusc</kbd>+<kbd>M</kbd> (<kbd>Opzione</kbd>+<kbd>Maiusc</kbd>+<kbd>M</kbd> su Mac). Per cambiarla, o se un’altra estensione la usa già, apri <code>chrome://extensions/shortcuts</code> e modifica <b>Guarda il video YouTube corrente da MeTube</b>. Le impostazioni mostrano la scorciatoia attuale nella scheda <b>Player</b>, con un pulsante <b>Modifica</b>.',
  updateTitle: 'Aggiornamento',
  updateButton:
    'Le impostazioni ti avvisano quando esce una nuova versione: fai clic su <b>Aggiorna</b> e, la prima volta, scegli la cartella dell’estensione. Si riavvia da sola, con le tue impostazioni.',
  updateText:
    'A mano: estrai la nuova versione nella <b>stessa</b> cartella, sostituendo i file (o aggiorna il repository con un pull), poi fai clic sull’icona di ricarica nel riquadro dell’estensione. Se la carichi da un’altra cartella, Chrome installa una seconda estensione, senza le tue impostazioni.',
  updateCommand:
    'Su macOS o Linux ci pensa questo comando. Metti alla fine il percorso della tua cartella, poi ricarica l’estensione.',

  // Configure
  confTitle: 'Basta un indirizzo per connettersi.',
  confLead:
    'I tuoi formati in alto, usati ovunque. Sotto, una scheda per ogni punto in cui agisce l’estensione, ognuna con un’anteprima dal vivo. Ogni modifica viene salvata subito; solo la connessione ha un pulsante: <b>Connetti</b> chiede al browser l’accesso al tuo MeTube (fai clic su <b>Consenti</b>), poi mostra le versioni di MeTube e yt-dlp che trova.',
  tabThumbs: 'Miniature',
  tabPlayer: 'Player',
  tabMenu: 'Tasto destro',
  tabIcon: 'Icona',
  tabTitle: 'Scheda',
  tabServer: 'Connessione',
  setUrl:
    'L’indirizzo di MeTube, per esempio <code>https://metube.example.com</code>. Se MeTube usa un prefisso nel percorso (<code>URL_PREFIX</code>), includilo: <code>https://example.com/metube</code>.',
  setAuthName: 'Protezione: password',
  setAuth:
    'Nome utente e password, inviati come <code>Authorization: Basic …</code> con ogni richiesta, per esempio per il <code>basicAuth</code> di Traefik.',
  setAccessName: 'Protezione: Cloudflare Access',
  setAccess:
    'Un <b>service token</b> di Cloudflare Access, inviato come <code>CF-Access-Client-Id</code> e <code>CF-Access-Client-Secret</code> con ogni richiesta, per un MeTube protetto da Cloudflare Access, di cui l’estensione non può compilare la pagina di accesso. Crealo in <b>Access controls → Service credentials</b> e autorizzalo sull’applicazione di MeTube con una policy <b>Service Auth</b> (una policy <i>Allow</i> non lo accetta).',
  setDefaultsName: 'I tuoi formati',
  setDefaults:
    'Usati da ogni pulsante, menu e scorciatoia. Video: Migliore qualità, 2160p … 360p, in MP4 o in qualsiasi formato. Audio: M4A, MP3, Opus, FLAC o WAV. Sottotitoli: codici lingua, in ordine (<code>fr, en</code>); il player cerca gli stessi, quindi devono corrispondere ai <code>subtitleslangs</code> che MeTube scarica. Cartella: una sottocartella facoltativa della directory di download di MeTube (a MeTube serve <code>CUSTOM_DIRS=true</code>, più <code>CREATE_CUSTOM_DIRS=true</code> se la cartella non esiste ancora).',
  setMenu:
    'Se compare e che cosa propone: video, audio, sottotitoli, <b>Guarda qui</b>. Vedi <a href="#menu">Menu del tasto destro</a>.',
  setThumbs: 'Il pulsante sulle miniature: attivo o no, in quale angolo, al passaggio del mouse o sempre.',
  setPlayer:
    'Il pulsante sul video che stai guardando: nella barra dei controlli, sotto il video o nessuno. La scorciatoia del player, e se il player propone di eliminare un video dopo averlo visto (attivo per impostazione predefinita, vedi <a href="#deleting">Eliminare un video</a>).',
  setIcon: 'Che cosa fa un clic sull’icona dell’estensione: aprire il popup o scaricare subito il video della scheda.',
  setTitle: 'L’avanzamento nel titolo della scheda di YouTube, attivo o no.',
  confPrivacy:
    'Tutte le impostazioni, compresi la password e il client secret di Access, sono salvate nello spazio di archiviazione dell’estensione in questo browser (<code>chrome.storage.local</code>). Non vengono mai inviate altrove, solo all’host del tuo MeTube.',

  // Menu
  menuTitle: 'Prima i tuoi formati, tutto il resto un livello più sotto.',
  menuLead:
    'Fai clic con il tasto destro su un link, una pagina, un testo selezionato o un video di YouTube (due volte sul player: il primo clic apre il menu di YouTube, che le estensioni non possono modificare).',
  menuNoteContexts:
    '<b>Su un testo selezionato</b>, invia tutti i link YouTube che contiene, sia i link <code>&lt;a&gt;</code> sia gli URL scritti come semplice testo, senza duplicati.',
  menuNoteSubs:
    '<b>I sottotitoli</b> sono file a parte, in SRT, uno per lingua: quelli scritti a mano se il video ne ha, altrimenti quelli automatici di YouTube.',
  menuNotePlace:
    '<b>L’icona dell’estensione</b> propone gli stessi download con il tasto destro, per la scheda corrente. Nel menu di una pagina è Chrome a posizionare la voce MeTube, vicino a <b>Ispeziona</b>: nessuna estensione può metterla in cima.',

  // Player
  playerTitle: 'Guardalo da MeTube, senza uscire da YouTube.',
  playerLead:
    'Fai clic su <b>Guarda</b> sulla miniatura di un video che MeTube ha già, oppure premi la scorciatoia in una pagina <code>youtube.com/watch?v=…</code>; <b>Guarda qui</b> è anche nel popup e nel menu del tasto destro. Il player sovrapposto mette in pausa quello di YouTube, ricorda a che punto eri e cerca il video nella cronologia di MeTube tramite il suo ID. Poi:',
  stateDoneTitle: 'Già scaricato',
  stateDoneText: 'Riproduce il file. Se avevi guardato più di 5 secondi su YouTube, riparte da lì.',
  stateQueuedTitle: 'In coda o in download',
  stateQueuedText:
    'Mostra l’avanzamento, aggiornato ogni 2 secondi, e avvia la riproduzione quando il download è finito.',
  stateNewTitle: 'Non presente su MeTube',
  stateNewText: 'Lo aggiunge nel tuo formato, poi mostra l’avanzamento.',
  stateFailedTitle: 'Non riuscito su MeTube',
  stateFailedText: 'Mostra l’errore di MeTube (privato, con limiti di età, rimosso…), con <b>Riprova</b>.',
  keySpace: 'Spazio',
  keyDel: 'Canc',
  keyEsc: 'Esc',
  keysTitle: 'Tastiera',
  keyPlay: 'riproduci / pausa',
  keySeek: 'avanti / indietro di 5 secondi',
  keyFull: 'schermo intero (o doppio clic sull’immagine)',
  keySubs: 'attiva / disattiva i sottotitoli',
  keyMute: 'disattiva l’audio',
  keyDelete: 'elimina da MeTube',
  keyClose: 'chiudi (YouTube resta in pausa)',
  keysNote:
    'Sull’immagine: indietro o avanti di 10 secondi, riproduci/pausa, volume, velocità (da 0,5× a 2×), sottotitoli quando ci sono, Picture in picture e schermo intero. Il player si chiude anche quando passi a un altro video.',
  deleteTitle: 'Eliminare un video',
  deleteText1:
    'Il player serve a guardare un video una volta, quando lo streaming di YouTube non è disponibile. Una volta visto, il file si può eliminare:',
  deleteTrash:
    '<b>Pulsante del cestino</b> o <kbd>Canc</kbd>: una conferma mostra titolo, qualità, dimensioni e sottotitoli. È selezionato <b>Annulla</b>, quindi Invio non elimina mai per sbaglio.',
  deleteEnd:
    '<b>Alla fine del video</b> (se l’opzione non è disattivata nelle impostazioni): <b>Elimina da MeTube</b>, <b>Riguarda</b> o <b>Conserva e chiudi</b>. Niente viene eliminato senza un clic.',
  deleteNote:
    'Dopo l’eliminazione, l’estensione controlla se il file è davvero sparito dal server e te lo dice. MeTube cancella i file solo se è configurato per farlo: vedi <a href="#server">Configurazione del server</a>.',
  authHowTitle: 'Come il video supera l’autenticazione basic',
  authHowText:
    'Un elemento <code>&lt;video&gt;</code> non può inviare un header <code>Authorization</code>. L’estensione lo aggiunge con una regola <code>declarativeNetRequest</code>, ricostruita ogni volta che cambiano le impostazioni. La regola si applica solo alle richieste <b>GET</b> di contenuti multimediali, avviate dal player dell’estensione, verso l’URL del tuo MeTube. Le richieste di YouTube o di qualsiasi altro sito non ricevono mai le tue credenziali, quindi una pagina web non può usarle per aggiungere o eliminare download. Tutte le altre richieste (<code>/history</code>, <code>/add</code>, file dei sottotitoli) sono inviate dal service worker.',

  // Server
  serverTitle: 'Tre righe sul server, per l’esperienza completa.',
  serverLead:
    'L’invio funziona con qualsiasi MeTube. Il player chiede qualcosa in più: sottotitoli salvati accanto ai video, HTTPS e il permesso di cancellare i file.',
  srvSubsTitle: 'Sottotitoli',
  srvSubsText:
    'MeTube scrive i file dei sottotitoli solo se yt-dlp ha l’istruzione di farlo. Aggiungi questo all’ambiente di MeTube, con le stesse lingue delle impostazioni dell’estensione. yt-dlp salva allora <code>&lt;video&gt;.&lt;lingua&gt;.vtt</code> accanto a ogni video, e il player carica tutti quelli che trova. Hanno i sottotitoli solo i video scaricati dopo questa modifica.',
  srvDeleteTitle: 'Cancellare i file',
  srvDeleteText:
    'Per impostazione predefinita (<code>DELETE_FILE_ON_TRASHCAN=false</code>), MeTube toglie solo la voce dal suo elenco e conserva il file. Perché il pulsante di eliminazione del player cancelli i file, aggiungi la riga qui sotto. Funziona anche <code>true</code>, ma allora anche il cestino di MeTube cancella sempre i file. Con il valore predefinito, il player ti avvisa che il file è stato conservato.',
  srvHttpsTitle: 'HTTPS',
  srvHttpsText:
    'YouTube è una pagina HTTPS e i browser non vi caricano video <code>http://</code>. MeTube deve essere raggiungibile in <code>https://</code>, per esempio tramite Traefik con un certificato. <code>localhost</code> è l’unica eccezione.',
  srvUrlsTitle: 'URL di download predefiniti',
  srvUrlsText:
    'Il player si aspetta gli URL standard dei file di MeTube: <code>{URL di MeTube}/download/…</code>, o <code>/audio_download/…</code> per l’audio. Se hai modificato <code>PUBLIC_HOST_URL</code> per servire i file da un’altra posizione, il player non li troverà.',
  srvEntryTitle: 'Una voce per video',
  srvEntryText:
    'MeTube conserva nella cronologia una voce per ogni URL di video. Scaricare l’audio o i sottotitoli di un video già scaricato ne sostituisce la voce (il file del video resta sul disco); il player allora non trova più il video e lo scaricherebbe di nuovo. Per i sottotitoli da vedere nel player, preferisci <code>YTDL_OPTIONS</code>; usa la voce dei sottotitoli nel menu per ottenere i file veri e propri.',
  srvFormatsTitle: 'Formati',
  srvFormatsText:
    'Il browser deve poter riprodurre il file. MP4 (H.264/AAC) e WebM funzionano ovunque. Se compare <i>non può riprodurre questo file</i>, imposta il formato video su <b>MP4</b> nelle impostazioni.',
  composeTitle: 'Esempio di docker-compose.yml',
  composeText:
    'Questo servizio è <a href="https://github.com/alexta69/metube">MeTube</a>, il progetto di <a href="https://github.com/alexta69">alexta69</a>. Il file parte da <a href="https://github.com/alexta69/metube#quick-start">quello della sua documentazione</a> e aggiunge ciò che l’estensione può usare. Mettilo dietro il tuo reverse proxy HTTPS.',
  linksTitle: 'Come MeTube tratta certi link',
  linksT:
    '<b>Riferimenti temporali <code>t=</code></b>: le versioni attuali di MeTube trasformano un parametro <code>t</code> nell’inizio di una clip, quindi <code>watch?v=…&amp;t=90</code> scarica da 1:30 in poi. Per avere il video intero, invia un link senza <code>t</code>.',
  linksList:
    '<b>Video aperti da una playlist</b> (<code>watch?v=…&amp;list=…</code>): il popup li contrassegna con <b>In una playlist</b>. Che MeTube scarichi solo quel video o tutta la playlist dipende dalla sua <i>strict playlist mode</i> (<code>DEFAULT_OPTION_PLAYLIST_STRICT_MODE</code>).',
  linksPrivate:
    'Le playlist private che richiedono l’accesso a YouTube vengono ignorate: Guarda più tardi (<code>WL</code>), Video piaciuti (<code>LL</code>) e Musica che mi piace (<code>LM</code>).',

  // Troubleshooting
  tsTitle: 'Che cosa significa il messaggio, e che cosa fare.',
  tsPopup: 'Popup:',
  tsPlayer: 'Player:',
  ts1q: 'Autenticazione non riuscita (401)',
  ts1a: 'Controlla nome utente e password nelle impostazioni.',
  ts2q: 'Impossibile raggiungere …',
  ts2a:
    'L’URL è sbagliato, il server è spento oppure non è raggiungibile da questo computer (VPN, DNS, certificato TLS).',
  ts3q: 'Non trovato (404)',
  ts3a: 'Nell’URL manca il prefisso del percorso di MeTube, oppure l’URL punta al servizio sbagliato.',
  ts4q: 'MeTube ha rifiutato la richiesta (400): …',
  ts4a:
    'MeTube ha rifiutato le opzioni; il motivo è quello indicato da MeTube. Esempio: è impostata una cartella ma <code>CUSTOM_DIRS</code> è disattivato.',
  ts5q: 'non ha risposto in JSON',
  ts5a:
    'Ha risposto qualcosa di diverso da MeTube, come una pagina di accesso di Authelia o Authentik, o la pagina di errore di un proxy. L’autenticazione basic e un service token di Cloudflare Access sono gli unici metodi di accesso supportati da questa estensione.',
  tsRedirQ: 'ha reindirizzato la richiesta',
  tsRedirA:
    'Davanti a MeTube c’è una pagina di accesso. Se usi Cloudflare Access, inserisci un service token nelle impostazioni (<b>Connessione</b> → <b>Cloudflare Access</b>); altrimenti controlla che l’URL inizi con <code>https://</code>.',
  ts6q: 'non è autorizzata ad accedere a …',
  ts6a:
    'Apri le impostazioni, scheda <b>Connessione</b>, e fai clic su <b>Connetti</b>, poi su <b>Consenti</b>. Se non compare nessuna richiesta, vai alla pagina <b>Dettagli</b> dell’estensione → <b>Accesso al sito</b> e aggiungi il sito del tuo MeTube.',
  ts7q: 'Impossibile analizzare questa pagina',
  ts7a:
    'Le estensioni non possono leggere le pagine del browser (<code>chrome://</code>, il Web Store). In una normale pagina web, <b>Scarica</b> invia comunque la pagina stessa.',
  ts8q: 'MeTube non è riuscito a scaricare questo video',
  ts8a:
    'Sotto è riportato l’errore di MeTube (privato, con limiti di età, rimosso…). <b>Riprova</b> aggiunge di nuovo il video.',
  ts9q: 'il file non è più sul server',
  ts9a:
    'Il download è stato eliminato dal disco ma è ancora nella cronologia di MeTube. <b>Scarica di nuovo</b> lo aggiunge un’altra volta.',
  ts10q: 'non carica video http://',
  ts10a: 'Rendi MeTube accessibile in HTTPS (vedi <a href="#server">Configurazione del server</a>).',
  ts11q: 'non può riprodurre questo file',
  ts11a:
    'Il browser non supporta il formato del file. Imposta il formato video su <b>MP4</b> nelle impostazioni.',
  ts12q: 'nessun sottotitolo',
  ts12a:
    'Controlla <code>YTDL_OPTIONS</code> (vedi <a href="#server">Configurazione del server</a>) e che le lingue corrispondano. I video scaricati prima della modifica non ne hanno.',
  ts13q: 'il server ha conservato il file',
  ts13a: 'MeTube ha tolto la voce ma non il file: avvialo con <code>DELETE_FILE_ON_TRASHCAN=ask</code>.',
  ts14q: 'Manca una voce del menu',
  ts14a:
    'Controlla la scheda <b>Tasto destro</b> nelle impostazioni. Per i sottotitoli serve almeno una lingua in <b>I tuoi formati</b>.',
  ts16q: 'Nessun pulsante sui video di YouTube',
  ts16a:
    'Ricarica la pagina di YouTube. Poi controlla le schede <b>Miniature</b> e <b>Player</b> nelle impostazioni, e che l’estensione possa agire su YouTube (<b>Dettagli</b> → <b>Accesso al sito</b>).',
  ts15q: 'La scorciatoia non fa niente',
  ts15a:
    'Forse la usa un’altra estensione: impostane una diversa (vedi <a href="#install">Scorciatoia da tastiera</a>). Funziona solo nelle pagine <code>youtube.com/watch?v=…</code>.',

  // Privacy
  privTitle: 'I tuoi dati non escono dal browser, se non verso il tuo MeTube.',
  privLead:
    'Ogni chiamata a MeTube è fatta dal service worker in background, mai dalle pagine che visiti. La pagina del player è l’unico file che le pagine di YouTube possono caricare dall’estensione.',
  permMenus: 'I menu del tasto destro, compreso quello dell’icona dell’estensione.',
  permStorage: 'Salvare le impostazioni e ricordare l’ultimo errore per il popup.',
  permScripting:
    'Leggere i link della scheda corrente e aprirvi il player, solo dopo un clic su un elemento dell’estensione o l’uso della scorciatoia.',
  permNotif: 'Le notifiche con il risultato, quando il browser le mostra.',
  permDnr:
    'La regola che aggiunge le tue credenziali alle richieste video del player. A differenza di <code>declarativeNetRequest</code>, agisce solo sugli host che hai autorizzato e non aggiunge avvisi all’installazione.',
  permYoutube:
    'Il pulsante di download sui video di YouTube e l’avanzamento nel titolo della scheda, presenti in ogni pagina di YouTube; leggerne i link e aprirvi il player. Le pagine di YouTube non ricevono mai l’indirizzo del tuo MeTube né le tue credenziali.',
  permHostName: 'L’host del tuo MeTube',
  permHost: 'Facoltativo, richiesto quando fai clic su Connetti. Inviare le richieste a MeTube.',
  permGithub:
    'La pagina delle impostazioni gli chiede qual è l’ultima versione quando la apri, e ne scarica i file quando fai clic su <b>Aggiorna</b>. Delle tue impostazioni non viene inviato nulla e non serve alcuna autorizzazione.',

  // Development
  devTitle: 'JavaScript puro. Clona, carica, smanetta.',
  devLead:
    'Nessuna build, nessuna dipendenza da installare. L’unica libreria, <a href="https://github.com/muxinc/media-chrome">Media Chrome</a> per il player, è inclusa nel repository (Manifest V3 non permette di caricare codice da Internet). Per i test serve Node 22+.',
  devRunTitle: 'Test e build',
  devRunText:
    'Il workflow CI esegue i test e crea lo zip a ogni pull request e a ogni push su <code>main</code>. Lo zip resta allegato all’esecuzione per 14 giorni, per provare una modifica prima che venga pubblicata.',
  devReleaseTitle: 'Pubblicare una versione',
  devReleaseText:
    'Una versione è una pull request: sposta le righe <code>Unreleased</code> di <code>CHANGELOG.md</code> sotto un nuovo numero di versione, impostato in <code>package.json</code> e <code>manifest.json</code>. Dopo il merge in <code>main</code>, il workflow Release crea il tag, pubblica una release su GitHub con quella sezione come note e vi allega lo zip e il suo checksum SHA-256.',
  devTreeTitle: 'Dove si trova che cosa',
  treeBackground: 'punto di ingresso del service worker: registra i listener, smista i messaggi',
  treeSw: 'menu, invio, stato dei download, feedback, richieste del player, la regola di autenticazione',
  treeLib: 'impostazioni, formati, i18n, modello del menu, client dell’API di MeTube, cronologia, URL di YouTube',
  treeContent: 'su YouTube: il pulsante di download, il titolo della scheda e l’iframe del player',
  treeOverlay: 'la pagina del player mostrata in quell’iframe',
  treeUi: 'popup della barra degli strumenti, pagina delle impostazioni, stile condiviso',
  treeLocales: 'i messaggi, una cartella per lingua (inglese per impostazione predefinita)',
  treeVendor: 'Media Chrome (MIT) e il font Archivo (OFL), non modificati',
  treeTests: 'gestione degli URL, ricerca nella cronologia, menu, messaggi, il manifest, questo sito',
  treeDocs: 'questo sito web (GitHub Pages)',

  // Legal notice
  legalTitle: 'Chi pubblica questa pagina, chi la ospita e che cosa sa di te: molto poco.',
  legalPubName: 'Editore',
  legalPub:
    'Steeve Pommier, privato cittadino, a titolo non commerciale: l’estensione e questa pagina sono gratuite, non mostrano pubblicità e non vendono niente. Contatto: le <a href="https://github.com/CostardRouge/metube-extension/issues">issue</a> del repository.',
  legalHostName: 'Hosting',
  legalHost:
    'GitHub Pages: GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, Stati Uniti, <a href="https://github.com">github.com</a>. Come ogni servizio di hosting, GitHub tratta il tuo indirizzo IP per fornire la pagina: vedi l’<a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">informativa sulla privacy di GitHub</a>.',
  legalMeasureName: 'Misurazione delle visite',
  legalMeasure:
    'Le visite a questa pagina sono contate con <a href="https://umami.is">Umami</a>, ospitato dall’editore stesso su <code>insight.steevepommier.com</code>: nessun terzo riceve i dati, e nessuno di essi serve alla pubblicità. Per ogni visita: la pagina vista (il suo indirizzo, senza parametri né frammento), il sito da cui arrivi, il browser, il sistema operativo, il tipo di dispositivo, le dimensioni dello schermo, la lingua e il paese, ricavato dal tuo indirizzo IP, che non viene conservato. Nessun cookie, quindi nessun banner di consenso; nessun evento, niente che ti identifichi o ti segua da un sito all’altro. Le visite sono contate solo su <code>costardrouge.github.io</code>. L’estensione in sé non misura niente.',
  legalDeclineName: 'Dire di no',
  legalDecline:
    'Il contatore non viene nemmeno caricato, e niente viene inviato, quando il tuo browser invia <i>Do Not Track</i> o <i>Global Privacy Control</i>, o quando lo disattivi qui sotto; la scelta è conservata in questo browser con la chiave <code>umami.disabled</code>.',
  legalDeviceName: 'Sul tuo dispositivo',
  legalDevice:
    'La pagina chiede anche all’API di GitHub il numero dell’ultima versione, e conserva la lingua che scegli nell’archiviazione locale del browser, con la chiave <code>lang</code>, solo sul tuo dispositivo.',
  legalMetubeName: 'MeTube',
  legalMetube:
    '<a href="https://github.com/alexta69/metube">MeTube</a>, il server che scarica e conserva i video, è stato creato da <a href="https://github.com/alexta69">alexta69</a> ed è sviluppato insieme ai suoi collaboratori, con <a href="https://github.com/alexta69/metube/blob/master/LICENSE">licenza AGPL-3.0</a>. Senza MeTube, questa estensione non avrebbe niente da fare: è uno strumento separato che si aggiunge a MeTube e non fa parte di quel progetto.',
  legalLicenceName: 'Licenza',
  legalLicence:
    'L’estensione e questa pagina sono software libero con <a href="https://github.com/CostardRouge/metube-extension/blob/main/LICENSE">licenza MIT</a>; il font, Archivo, è distribuito con la <a href="https://github.com/CostardRouge/metube-extension/blob/main/docs/fonts/LICENSE">SIL Open Font License</a>.',

  legalFilmsName: 'Film nelle immagini',
  legalFilms:
    'Big Buck Bunny, Caminandes 3: Llamigos, Cosmos Laundromat, Glass Half, Spring e Tears of Steel, © Blender Foundation e Blender Studio, pubblicati su <a href="https://video.blender.org">video.blender.org</a> con licenza Creative Commons Attribuzione; mostrati come fotogrammi e brevi estratti, ritagliati.',

  // Footer
  footTagline: 'per Chrome, di CostardRouge.',
  footReleases: 'Versioni',
  footIssues: 'Issue',
  footMetube: 'MeTube, di alexta69',
  footLegal: 'Note legali',

  // Audience switch (legal notice), built by site.js
  audienceOff: 'Questa copia della pagina non conta le visite.',
  audienceSignal:
    'Il tuo browser chiede di non essere tracciato (Do Not Track o Global Privacy Control): il contatore non è caricato, le tue visite non sono contate.',
  audienceNoStorage:
    'Le tue visite sono contate, in forma anonima. Questo browser non conserva i dati dei siti, quindi la scelta non può essere salvata: per non essere più nel conteggio, invia Do Not Track o Global Privacy Control.',
  audienceDeclined: 'Le tue visite non sono contate in questo browser: il contatore non è caricato.',
  audienceCounted: 'Le tue visite sono contate, in forma anonima, in questo browser.',
  audienceStop: 'Non contare più le mie visite',
  audienceResume: 'Conta di nuovo le mie visite',
  footNote:
    'Anche questa pagina è fatta di semplici HTML, CSS e JavaScript, serviti dalla cartella <code>docs/</code> del repository. Non affiliata a YouTube né a Google.',
  copy: 'Copia',
};
