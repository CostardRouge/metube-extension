export default {
  // Meta, header
  metaTitle: 'MeTube Sender – YouTube をワンクリックで自分の MeTube へ',
  metaDescription:
    'YouTube 動画にダウンロードボタンを追加する Chrome 拡張機能。動画をセルフホストの MeTube に送信し、ダウンロードした動画を YouTube に重ねて表示するプレーヤーで再生します。',
  skip: 'コンテンツへスキップ',
  langSwitch: '言語',
  navFeatures: '機能',
  navInstall: 'インストール',
  navConfigure: '設定',
  navMenu: 'メニュー',
  navPlayer: 'プレーヤー',
  navServer: 'サーバー',
  navTroubleshooting: 'ヘルプ',

  // Hero
  heroTitle: 'すべての YouTube 動画にダウンロードボタンを',
  heroLead:
    'ワンクリックで、動画をセルフホストの <a href="https://github.com/alexta69/metube">MeTube</a> に送信します。ボタンには進行状況が表示され、終わればそのままファイルを再生できます。YouTube を離れる必要はありません。',
  heroDownload: '最新版をダウンロード',
  heroDownloadVersion: 'v$1 をダウンロード（zip）',
  heroInstall: 'インストール方法',
  heroNote: 'Chrome 用。無料のオープンソースです。',
  heroNoteVersion: '無料のオープンソースです。最新版の公開日：$1（SHA-256 チェックサム付き）。',

  // Captures and demo
  demoLabel:
    '画面の録画：サムネイルのボタンをクリックし、進行状況が表示され、拡張機能のプレーヤーで動画が再生されるまで',
  demoToggle: '録画を再生または一時停止',
  demoCaption:
    '実際に動作している拡張機能の録画です。周りの YouTube ページは再現したもので、Blender のオープンムービーを使っています。',
  featQuickText2:
    'MeTube に保存済みの動画には<b>再生</b>と表示され、ダウンロード中の動画にはどこまで進んだかが表示されます。',
  featPopupText2: 'ポップアップが不要なら、アイコンのクリックですぐにダウンロードするように設定できます。',
  shotWatch:
    'YouTube の動画ページ：プレーヤーのバーにあるコーラル色の 1080p ボタンと開いたメニュー、横に並ぶ他の動画の状態',
  shotPopup: '拡張機能のポップアップ：表示中の動画、64% まで進んだダウンロード、選択できるページ内の他の動画',
  shotPlayer: 'YouTube に重ねて表示された拡張機能のプレーヤー：MeTube から再生中の映画とコントロールバー',
  shotEnd: '動画の終了画面：MeTube から削除、もう一度見る、残す',
  shotSettings: '設定ページ：上部にダウンロード形式、場所ごとのタブ、リアルタイムのプレビュー',
  shotExt: 'デベロッパー モードにした Chrome の拡張機能ページに、MeTube Sender が読み込まれている様子',
  setPick: '設定のタブ',

  menuSettings: 'MeTube の設定…',
  menuOpen: 'MeTube を開く',
  menuPlay: 'ここで再生',
  menuVideo1080: '動画 · 1080p · MP4',
  menuAudioM4a: '音声 · M4A',
  menuSubsFrEn: '字幕 · フランス語 + 英語',
  menuMore: '他の画質と形式',
  menuVideoBest: '動画 · 最高画質 · MP4',
  menuVideo4k: '動画 · 2160p (4K) · MP4',
  menuVideo720: '動画 · 720p · MP4',
  menuAudioMp3: '音声 · MP3 · 320 kbps',
  menuAudioFlac: '音声 · FLAC · ロスレス',
  menuSubsFr: '字幕 · フランス語',
  menuSubsEn: '字幕 · 英語',

  // Features
  featQuickTitle: '視聴中の動画にもボタンを',
  featQuickText:
    'ボタンはサムネイルとプレーヤーのバーに表示されます。クリックするといつもの形式でダウンロードします。矢印からは、音声、字幕、<b>ここで再生</b>を選べます。',
  featTabTitle: 'タブのタイトルに進行状況',
  featTabText: '別の作業をしていても大丈夫です。YouTube のタブに、ダウンロードの進み具合と完了が表示されます。',
  featPopupTitle: 'アイコンから、ページ内の動画をまとめて',
  featPopupText:
    '表示中の動画、MeTube で処理中の動画、そしてページ内にリンクがある他の動画、ショート、再生リストがすべて表示されます。選択して送信するだけです。',
  featCleanTitle: '余計なものがないリンク',
  featCleanText:
    'トラッキング用のパラメータは取り除かれ、短縮リンク、モバイル版のリンク、埋め込み用のリンクは標準のアドレスになります。他のサイトのリンクはそのまま送信されます。MeTube は yt-dlp が対応するものをすべて扱えます。',
  featFeedbackTitle: '結果がすぐわかる',
  featFeedbackText:
    'バッジには送信した件数が表示されます。赤い <b>!</b> は失敗があったという印で、理由はポップアップに表示されます。',

  // Install
  installTitle: 'ブラウザで 3 クリック。ストアは不要です。',
  installLead:
    '最新の <code>metube-sender-&lt;version&gt;.zip</code> をダウンロードし、今後も残しておくフォルダに展開します。未公開のコードを使う場合は、代わりにリポジトリをクローンしてください。',
  installStep1: '<code>chrome://extensions</code> を開きます。',
  installStep2: '<b>デベロッパー モード</b>をオンにします（右上の切り替えボタン）。',
  installStep3:
    '<b>パッケージ化されていない拡張機能を読み込む</b>をクリックし、<code>manifest.json</code> が入っているフォルダを選択します。',
  installStep4:
    '設定ページが開きます。MeTube のアドレスを入力し、<b>接続</b>、<b>許可</b>の順にクリックします。',
  installStep5:
    '必要に応じて、パズルのアイコンをクリックして <b>MeTube Sender</b> を固定すると、バッジがいつも見えるようになります。',
  shortcutTitle: 'キーボードショートカット',
  shortcutText:
    'プレーヤーのショートカットは <kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>M</kbd>（Mac では <kbd>Option</kbd>+<kbd>Shift</kbd>+<kbd>M</kbd>）です。変更したい場合や、他の拡張機能がすでに使っている場合は、<code>chrome://extensions/shortcuts</code> を開き、<b>表示中の YouTube 動画を MeTube から再生</b>を編集してください。現在のショートカットは設定の<b>プレーヤー</b>タブに表示され、横に<b>変更</b>ボタンがあります。',
  updateTitle: 'アップデート',
  updateButton:
    '新しいバージョンが出ると設定ページに表示されます。<b>更新</b>をクリックし、初回のみ拡張機能のフォルダを選択してください。設定はそのままで、自動的に再起動します。',
  updateText:
    '手動の場合：新しいバージョンを<b>同じ</b>フォルダに展開してファイルを上書きし（または新しいコードをプルし）、拡張機能のカードにある再読み込みアイコンをクリックします。別のフォルダから読み込むと、設定が引き継がれない 2 つ目の拡張機能としてインストールされます。',
  updateCommand:
    'macOS または Linux では、このコマンドで更新できます。最後の部分を自分のフォルダのパスに変えて実行し、拡張機能を再読み込みしてください。',

  // Configure
  confTitle: 'アドレスを 1 つ入力すれば、接続完了です。',
  confLead:
    '上部には、すべての場所で共通して使うダウンロード形式があります。その下に、拡張機能が動作する場所ごとのタブがあり、それぞれにプレビューが付いています。変更はその都度保存されます。ボタンがあるのは接続だけで、<b>接続</b>をクリックするとブラウザが MeTube へのアクセス許可を求め（<b>許可</b>をクリックします）、見つかった MeTube と yt-dlp のバージョンが表示されます。',
  tabThumbs: 'サムネイル',
  tabPlayer: 'プレーヤー',
  tabMenu: '右クリック',
  tabIcon: 'アイコン',
  tabTitle: 'ブラウザタブ',
  tabServer: '接続先',
  setUrl:
    'MeTube のアドレス（例：<code>https://metube.example.com</code>）。MeTube をパスのプレフィックス（<code>URL_PREFIX</code>）付きで動かしている場合は、それも含めます（例：<code>https://example.com/metube</code>）。',
  setAuthName: '認証：パスワード',
  setAuth:
    'すべてのリクエストに <code>Authorization: Basic …</code> として付けて送信します。Traefik の <code>basicAuth</code> などに使えます。',
  setAccessName: '認証：Cloudflare Access',
  setAccess:
    'Cloudflare Access の<b>サービストークン</b>。すべてのリクエストに <code>CF-Access-Client-Id</code> と <code>CF-Access-Client-Secret</code> として付けて送信します。拡張機能はログインページに入力できないため、MeTube が Cloudflare Access の背後にある場合に使います。<b>Access controls → Service credentials</b> で作成し、MeTube のアプリケーションの <b>Service Auth</b> ポリシーで許可してください（<i>Allow</i> ポリシーではサービストークンは受け付けられません）。',
  setDefaultsName: 'ダウンロード形式',
  setDefaults:
    'すべてのボタン、メニュー、ショートカットで使われます。動画：最高画質、2160p … 360p、MP4 またはすべての形式。音声：M4A、MP3、Opus、FLAC、WAV。字幕：優先順に並べた言語コード（<code>fr, en</code>）。プレーヤーも同じ言語を探すため、MeTube がダウンロードする <code>subtitleslangs</code> と合わせる必要があります。フォルダ：MeTube のダウンロード先にあるサブフォルダ（省略可）。MeTube 側に <code>CUSTOM_DIRS=true</code> が必要で、フォルダがまだない場合は <code>CREATE_CUSTOM_DIRS=true</code> も必要です。',
  setMenu:
    'メニューを表示するかどうかと、表示する項目：動画、音声、字幕、<b>ここで再生</b>。<a href="#menu">右クリックメニュー</a>をご覧ください。',
  setThumbs: 'サムネイルのボタン：表示するかどうか、どの角に置くか、ホバー時だけか常に表示か。',
  setPlayer:
    '視聴中の動画のボタン：コントロールバー、動画の下、またはなし。プレーヤーのショートカットと、見終わった動画の削除を提案するかどうかもここで設定します（初期設定はオン。<a href="#deleting">動画の削除</a>をご覧ください）。',
  setIcon:
    '拡張機能のアイコンをクリックしたときの動作：ポップアップを開くか、タブの動画をすぐにダウンロードするか。',
  setTitle: 'YouTube のタブのタイトルに進行状況を表示するかどうか。',
  confPrivacy:
    'パスワードや Access の Client secret を含むすべての設定は、このブラウザの拡張機能用ストレージ（<code>chrome.storage.local</code>）に保存されます。お使いの MeTube のホスト以外に送信されることはありません。',

  // Menu
  menuTitle: 'いつもの形式を最初に、残りは 1 つ下の階層に。',
  menuLead:
    'リンク、ページ、選択したテキスト、YouTube 動画を右クリックします（プレーヤーの上では 2 回右クリックします。1 回目に開くのは YouTube 独自のメニューで、拡張機能からは変更できません）。',
  menuNoteContexts:
    '<b>選択したテキストの上</b>では、その中の YouTube リンクをすべて送信します。<code>&lt;a&gt;</code> リンクも、テキストとして書かれた URL も対象で、重複は除かれます。',
  menuNoteSubs:
    '<b>字幕</b>は SRT 形式の独立したファイルで、言語ごとに 1 つ作られます。人が作成した字幕があればそれを、なければ YouTube の自動字幕を使います。',
  menuNotePlace:
    '<b>拡張機能のアイコン</b>を右クリックしても、表示中のタブについて同じダウンロード項目が表示されます。ページのメニューでは、MeTube の項目の位置は Chrome が決め、<b>検証</b>の近くに表示されます。どの拡張機能も一番上には表示できません。',

  // Player
  playerTitle: 'YouTube を離れずに、MeTube から視聴。',
  playerLead:
    'MeTube に保存済みの動画のサムネイルで<b>再生</b>をクリックするか、<code>youtube.com/watch?v=…</code> のページでショートカットを押します。<b>ここで再生</b>は、ポップアップと右クリックメニューにもあります。プレーヤーは YouTube の再生を一時停止して視聴位置を控え、MeTube の履歴から動画 ID で動画を探します。その後の動作は次のとおりです。',
  stateDoneTitle: 'ダウンロード済み',
  stateDoneText: 'ファイルを再生します。YouTube で 5 秒を超えて視聴していた場合は、その続きから始まります。',
  stateQueuedTitle: '待機中またはダウンロード中',
  stateQueuedText: '進行状況を 2 秒ごとに更新して表示し、ダウンロードが終わると再生を始めます。',
  stateNewTitle: 'MeTube にない',
  stateNewText: '設定した形式で追加し、進行状況を表示します。',
  stateFailedTitle: 'MeTube で失敗',
  stateFailedText: 'MeTube のエラー（非公開、年齢制限、削除済みなど）を<b>再試行</b>ボタンとともに表示します。',
  keySpace: 'Space',
  keyDel: 'Del',
  keyEsc: 'Esc',
  keysTitle: 'キーボード',
  keyPlay: '再生 / 一時停止',
  keySeek: '5 秒戻る / 進む',
  keyFull: '全画面表示（映像のダブルクリックでも可）',
  keySubs: '字幕のオン / オフ',
  keyMute: 'ミュート',
  keyDelete: 'MeTube から削除',
  keyClose: '閉じる（YouTube は一時停止のまま）',
  keysNote:
    '映像の上には、10 秒戻る / 進む、再生 / 一時停止、音量、再生速度（0.5 倍～2 倍）、字幕（ある場合）、ピクチャー イン ピクチャー、全画面表示のボタンがあります。別の動画に移動したときも、プレーヤーは閉じます。',
  deleteTitle: '動画の削除',
  deleteText1:
    'このプレーヤーは、YouTube のストリーミングを利用できないときに、動画を一度だけ見るためのものです。見終わったファイルは削除できます。',
  deleteTrash:
    '<b>ゴミ箱ボタン</b>または <kbd>Del</kbd>：確認画面にタイトル、画質、サイズ、字幕が表示されます。最初から<b>キャンセル</b>が選択されているため、Enter キーで誤って削除することはありません。',
  deleteEnd:
    '<b>動画の再生が終わったとき</b>（設定でオフにしていない場合）：<b>MeTube から削除</b>、<b>もう一度見る</b>、<b>残して閉じる</b>から選べます。クリックしない限り、何も削除されません。',
  deleteNote:
    '削除した後、拡張機能はファイルが本当にサーバーからなくなったかを確認し、結果を表示します。MeTube がファイルを削除するのは、そのように設定されている場合だけです。<a href="#server">サーバーの設定</a>をご覧ください。',
  authHowTitle: '動画がベーシック認証を通る仕組み',
  authHowText:
    '<code>&lt;video&gt;</code> 要素は <code>Authorization</code> ヘッダーを送信できません。そこで拡張機能が <code>declarativeNetRequest</code> のルールを使ってヘッダーを追加します。ルールは設定が変わるたびに作り直されます。対象となるのは、拡張機能自身のプレーヤーがお使いの MeTube の URL に送る、メディアの <b>GET</b> リクエストだけです。YouTube や他のサイトからのリクエストに認証情報が付くことはないため、ウェブページがそれを使ってダウンロードを追加したり削除したりすることはできません。それ以外のリクエスト（<code>/history</code>、<code>/add</code>、字幕ファイル）は、すべて Service Worker が送信します。',

  // Server
  serverTitle: 'サーバーに 3 行加えると、すべての機能が使えます。',
  serverLead:
    '送信はどの MeTube でも使えます。プレーヤーにはもう少し準備が必要です。動画と同じ場所に保存された字幕、HTTPS、ファイルを削除する許可です。',
  srvSubsTitle: '字幕',
  srvSubsText:
    'MeTube が字幕ファイルを保存するのは、yt-dlp にそう指示した場合だけです。次の行を MeTube の環境変数に追加し、言語は拡張機能の設定と同じにしてください。すると yt-dlp が各動画と同じ場所に <code>&lt;動画&gt;.&lt;言語&gt;.vtt</code> を保存し、プレーヤーは見つかった字幕をすべて読み込みます。字幕が付くのは、この変更の後にダウンロードした動画だけです。',
  srvDeleteTitle: 'ファイルの削除',
  srvDeleteText:
    'MeTube の初期設定（<code>DELETE_FILE_ON_TRASHCAN=false</code>）では、リストから項目が消えるだけで、ファイルは残ります。プレーヤーの削除ボタンでファイルも削除するには、下の行を追加してください。<code>true</code> でも動作しますが、その場合は MeTube 自体のゴミ箱ボタンでも必ずファイルが削除されます。初期設定のままなら、ファイルが残っていることをプレーヤーが知らせます。',
  srvHttpsTitle: 'HTTPS',
  srvHttpsText:
    'YouTube は HTTPS のページなので、ブラウザはその中で <code>http://</code> の動画を読み込みません。MeTube に <code>https://</code> でアクセスできるようにする必要があります（証明書を設定した Traefik を経由するなど）。例外は <code>localhost</code> だけです。',
  srvUrlsTitle: '標準のダウンロード URL',
  srvUrlsText:
    'プレーヤーは MeTube の標準のファイル URL を前提にしています。<code>{MeTube の URL}/download/…</code>、音声の場合は <code>/audio_download/…</code> です。<code>PUBLIC_HOST_URL</code> を変更して別の場所からファイルを配信している場合、プレーヤーはファイルを見つけられません。',
  srvEntryTitle: '動画 1 本につき履歴は 1 件',
  srvEntryText:
    'MeTube の履歴には、動画の URL ごとに 1 件だけ記録されます。ダウンロード済みの動画の音声や字幕をダウンロードすると、その動画の記録が置き換わります（動画ファイルはディスクに残ります）。するとプレーヤーは動画を見つけられなくなり、もう一度ダウンロードしようとします。再生中に表示する字幕には <code>YTDL_OPTIONS</code> をおすすめします。メニューの字幕の項目は、字幕ファイルそのものが必要なときに使ってください。',
  srvFormatsTitle: '形式',
  srvFormatsText:
    'ファイルはブラウザで再生できるものでなければなりません。MP4（H.264/AAC）と WebM はどこでも再生できます。<i>このファイルはブラウザで再生できません</i>と表示された場合は、設定で動画の形式を <b>MP4</b> にしてください。',
  composeTitle: 'docker-compose.yml の例',
  composeText:
    'このサービスは、<a href="https://github.com/alexta69">alexta69</a> さんのプロジェクト <a href="https://github.com/alexta69/metube">MeTube</a> です。<a href="https://github.com/alexta69/metube#quick-start">公式ドキュメントのファイル</a>を元に、拡張機能で使える設定を加えています。HTTPS のリバースプロキシの背後に配置してください。',
  linksTitle: 'MeTube での特殊なリンクの扱い',
  linksT:
    '<b><code>t=</code> による時間指定</b>：現在の MeTube では、<code>t</code> パラメータが切り抜きの開始位置として扱われます。そのため <code>watch?v=…&amp;t=90</code> は 1:30 以降だけがダウンロードされます。動画全体が必要な場合は、<code>t</code> のないリンクを送信してください。',
  linksList:
    '<b>再生リストから開いた動画</b>（<code>watch?v=…&amp;list=…</code>）：ポップアップでは<b>再生リスト内</b>と表示されます。MeTube がその動画だけをダウンロードするか、再生リスト全体をダウンロードするかは、MeTube の<i>再生リストの厳密モード</i>（<code>DEFAULT_OPTION_PLAYLIST_STRICT_MODE</code>）によって決まります。',
  linksPrivate:
    'YouTube へのログインが必要な非公開のリストは無視されます：後で見る（<code>WL</code>）、高く評価した動画（<code>LL</code>）、高く評価した曲（<code>LM</code>）。',

  // Troubleshooting
  tsTitle: 'メッセージの意味と対処方法。',
  tsPopup: 'ポップアップ：',
  tsPlayer: 'プレーヤー：',
  ts1q: '認証に失敗しました（401）',
  ts1a: '設定のユーザー名とパスワードを確認してください。',
  ts2q: '… に接続できません',
  ts2a: 'URL が間違っているか、サーバーが停止しているか、このパソコンからサーバーに到達できません（VPN、DNS、TLS 証明書）。',
  ts3q: '見つかりません（404）',
  ts3a: 'URL に MeTube のパスのプレフィックスが入っていないか、別のサービスを指しています。',
  ts4q: 'MeTube がリクエストを拒否しました（400）：…',
  ts4a: 'MeTube がオプションを受け付けませんでした。理由は MeTube が返したものです。例：フォルダを設定しているのに <code>CUSTOM_DIRS</code> がオフになっている。',
  ts5q: '応答が JSON ではありませんでした',
  ts5a:
    'Authelia や Authentik のログインページ、プロキシのエラーページなど、MeTube 以外のものが応答しています。この拡張機能が対応しているログイン方法は、ベーシック認証と Cloudflare Access のサービストークンだけです。',
  tsRedirQ: 'リクエストをリダイレクトしました',
  tsRedirA:
    'MeTube の手前にログインページがあります。Cloudflare Access を使っている場合は、設定（<b>接続先</b> → <b>Cloudflare Access</b>）でサービストークンを入力してください。それ以外の場合は、URL が <code>https://</code> で始まっているかを確認してください。',
  ts6q: '… へのアクセスが許可されていません',
  ts6a:
    '設定の<b>接続先</b>タブを開き、<b>接続</b>、<b>許可</b>の順にクリックしてください。許可を求める画面が表示されない場合は、拡張機能の<b>詳細</b>ページ → <b>サイトへのアクセス</b>で、MeTube のサイトを追加してください。',
  ts7q: 'このページは読み取れません',
  ts7a:
    'ブラウザ自体のページ（<code>chrome://</code> や Chrome ウェブストア）は、拡張機能では読み取れません。通常のウェブページであれば、<b>ダウンロード</b>でそのページ自体を送信できます。',
  ts8q: 'MeTube でこの動画をダウンロードできませんでした',
  ts8a: 'その下に MeTube のエラー（非公開、年齢制限、削除済みなど）が表示されます。<b>再試行</b>で動画を追加し直せます。',
  ts9q: 'ファイルがサーバーにありません',
  ts9a: 'ダウンロードしたファイルはディスクから削除されていますが、MeTube の履歴には残っています。<b>再ダウンロード</b>で追加し直せます。',
  ts10q: 'ブラウザは http:// の動画を読み込みません',
  ts10a: 'MeTube を HTTPS で公開してください（<a href="#server">サーバーの設定</a>をご覧ください）。',
  ts11q: 'このファイルはブラウザで再生できません',
  ts11a: 'ファイルの形式がブラウザでサポートされていません。設定で動画の形式を <b>MP4</b> にしてください。',
  ts12q: '字幕が表示されない',
  ts12a:
    '<code>YTDL_OPTIONS</code> の設定（<a href="#server">サーバーの設定</a>をご覧ください）と、言語が一致しているかを確認してください。変更前にダウンロードした動画には字幕がありません。',
  ts13q: 'ファイルはサーバーに残っています',
  ts13a: 'MeTube はリストから項目を削除しましたが、ファイルは削除していません。<code>DELETE_FILE_ON_TRASHCAN=ask</code> を指定して実行してください。',
  ts14q: 'メニューの項目が足りない',
  ts14a:
    '設定の<b>右クリック</b>タブを確認してください。字幕の項目を表示するには、<b>ダウンロード形式</b>で言語を 1 つ以上設定する必要があります。',
  ts16q: 'YouTube 動画にボタンが表示されない',
  ts16a:
    'YouTube のページを再読み込みしてください。次に、設定の<b>サムネイル</b>タブと<b>プレーヤー</b>タブ、そして拡張機能が YouTube で動作を許可されているか（<b>詳細</b> → <b>サイトへのアクセス</b>）を確認してください。',
  ts15q: 'ショートカットが効かない',
  ts15a:
    '他の拡張機能が使っている可能性があります。別のショートカットを設定してください（<a href="#install">キーボードショートカット</a>をご覧ください）。ショートカットは <code>youtube.com/watch?v=…</code> のページでのみ動作します。',

  // Privacy
  privTitle: 'あなたのデータの送信先は、自分の MeTube だけ。',
  privLead:
    'MeTube への通信はすべてバックグラウンドの Service Worker が行い、閲覧中のページが行うことはありません。YouTube のページが拡張機能から読み込めるファイルは、プレーヤーのページだけです。',
  permMenus: '右クリックメニュー（拡張機能のアイコンのメニューを含む）。',
  permStorage: '設定の保存と、ポップアップに表示する直前のエラーの記録。',
  permScripting:
    '表示中のタブのリンクの読み取りと、そのタブでのプレーヤーの表示。拡張機能の項目をクリックするか、ショートカットを押したときだけ行います。',
  permNotif: '結果の通知（ブラウザが通知を表示する場合）。',
  permDnr:
    'プレーヤーの動画リクエストに認証情報を追加するルール。<code>declarativeNetRequest</code> とは異なり、許可したホストだけに作用し、インストール時の警告も増えません。',
  permYoutube:
    'YouTube のすべてのページでの、動画のダウンロードボタンとタブのタイトルの進行状況の表示。ページのリンクの読み取りと、プレーヤーの表示。YouTube のページに MeTube のアドレスや認証情報が渡ることはありません。',
  permHostName: 'お使いの MeTube のホスト',
  permHost: '任意の権限で、接続するときに許可を求めます。MeTube にリクエストを送信するために使います。',
  permGithub:
    '設定ページを開くと最新バージョンを問い合わせ、<b>更新</b>をクリックするとそのファイルをダウンロードします。設定の内容は送信されず、追加の権限も不要です。',

  // Development
  devTitle: 'ごく普通の JavaScript。クローンして、読み込んで、改造。',
  devLead:
    'ビルドは不要で、インストールする依存パッケージもありません。唯一のライブラリである、プレーヤー用の <a href="https://github.com/muxinc/media-chrome">Media Chrome</a> はリポジトリに同梱しています（Manifest V3 では、インターネットからコードを読み込むことが禁止されています）。テストには Node 22 以降が必要です。',
  devRunTitle: 'テストとビルド',
  devRunText:
    'CI ワークフローは、プルリクエストと <code>main</code> へのプッシュのたびにテストを実行し、zip をビルドします。zip は 14 日間、その実行結果に添付されるので、公開前の変更を試せます。',
  devReleaseTitle: 'リリース',
  devReleaseText:
    'リリースは 1 つのプルリクエストです。<code>CHANGELOG.md</code> の <code>Unreleased</code> の行を新しいバージョンの下に移し、そのバージョンを <code>package.json</code> と <code>manifest.json</code> に設定します。<code>main</code> にマージされると、Release ワークフローがタグを付け、その部分をリリースノートとして GitHub リリースを公開し、zip と SHA-256 チェックサムを添付します。',
  devTreeTitle: 'ファイルの構成',
  treeBackground: 'Service Worker の入り口：リスナーの登録、メッセージの振り分け',
  treeSw: 'メニュー、送信、ダウンロードの状態、結果の通知、プレーヤーのリクエスト、認証ルール',
  treeLib: '設定、形式、i18n、メニューのモデル、MeTube API クライアント、履歴、YouTube の URL',
  treeContent: 'YouTube 上：ダウンロードボタン、タブのタイトル、プレーヤーの iframe',
  treeOverlay: 'その iframe に表示されるプレーヤーのページ',
  treeUi: 'ツールバーのポップアップ、設定ページ、共通のスタイル',
  treeLocales: 'メッセージ（言語ごとに 1 フォルダ、既定は英語）',
  treeVendor: 'Media Chrome（MIT）と Archivo フォント（OFL）、いずれも無改変',
  treeTests: 'URL の処理、履歴の照合、メニュー、メッセージ、マニフェスト、このサイト',
  treeDocs: 'このウェブサイト（GitHub Pages）',

  // Legal notice
  legalTitle: '運営者とホスティング先、そしてこのページが閲覧者について把握すること（ごくわずかです）。',
  legalPubName: '運営者',
  legalPub:
    'Steeve Pommier（個人、非営利）。拡張機能とこのページは無料で、広告はなく、何も販売していません。連絡先：リポジトリの <a href="https://github.com/CostardRouge/metube-extension/issues">Issue</a>。',
  legalHostName: 'ホスティング',
  legalHost:
    'GitHub Pages：GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, アメリカ合衆国、<a href="https://github.com">github.com</a>。他のホスティング事業者と同様に、GitHub はページを配信するために閲覧者の IP アドレスを処理します。<a href="https://docs.github.com/ja/site-policy/privacy-policies/github-general-privacy-statement">GitHub のプライバシーに関する声明</a>をご覧ください。',
  legalMeasureName: 'アクセス解析',
  legalMeasure:
    'このページへのアクセスは、運営者が <code>insight.steevepommier.com</code> でセルフホストしている <a href="https://umami.is">Umami</a> で集計しています。データが第三者に渡ることはなく、広告に使われることもありません。アクセスごとに記録するのは、閲覧したページ（アドレス。クエリ文字列とフラグメントは除く）、参照元のサイト、ブラウザ、OS、デバイスの種類、画面サイズ、言語、そして IP アドレスから判定した国です。IP アドレスは保存しません。Cookie は使わないため、同意バナーもありません。イベントの記録はなく、個人を特定するものや、サイトをまたいで追跡するものもありません。集計の対象は <code>costardrouge.github.io</code> へのアクセスだけです。拡張機能自体は何も計測しません。',
  legalDeclineName: '拒否する方法',
  legalDecline:
    'ブラウザが <i>Do Not Track</i> または <i>Global Privacy Control</i> を送信している場合や、下のボタンで集計をオフにした場合は、カウンターは読み込まれず、何も送信されません。オフにした設定は、このブラウザに <code>umami.disabled</code> というキーで保存されます。',
  legalDeviceName: 'お使いのデバイス上のデータ',
  legalDevice:
    'このページは、最新リリースのバージョン番号を GitHub の API に問い合わせます。また、選択した言語を、ブラウザのローカルストレージに <code>lang</code> というキーで保存します。保存先はお使いのデバイスだけです。',
  legalMetubeName: 'MeTube',
  legalMetube:
    '動画をダウンロードして保管するサーバー <a href="https://github.com/alexta69/metube">MeTube</a> は、<a href="https://github.com/alexta69">alexta69</a> さんが作成し、コントリビューターとともに <a href="https://github.com/alexta69/metube/blob/master/LICENSE">AGPL-3.0 ライセンス</a>で開発しています。MeTube がなければ、この拡張機能にできることは何もありません。この拡張機能は MeTube に追加して使う独立したツールで、MeTube のプロジェクトの一部ではありません。',
  legalLicenceName: 'ライセンス',
  legalLicence:
    '拡張機能とこのページは <a href="https://github.com/CostardRouge/metube-extension/blob/main/LICENSE">MIT ライセンス</a>の自由ソフトウェアです。フォントの Archivo は <a href="https://github.com/CostardRouge/metube-extension/blob/main/docs/fonts/LICENSE">SIL Open Font License</a> で提供されています。',

  legalFilmsName: '画面に写っている映画',
  legalFilms:
    'Big Buck Bunny、Caminandes 3: Llamigos、Cosmos Laundromat、Glass Half、Spring、Tears of Steel、© Blender Foundation および Blender Studio。<a href="https://video.blender.org">video.blender.org</a> でクリエイティブ・コモンズ 表示ライセンスのもと公開されています。静止画と短い抜粋を、トリミングして使用しています。',

  // Footer
  footTagline: 'Chrome 用、作者は CostardRouge。',
  footReleases: 'リリース',
  footIssues: 'Issue',
  footMetube: 'MeTube（alexta69 作）',
  footLegal: '法的情報',

  // Audience switch (legal notice), built by site.js
  audienceOff: 'このページのコピーでは、アクセスを集計していません。',
  audienceSignal:
    'お使いのブラウザがトラッキングの拒否（Do Not Track または Global Privacy Control）を求めているため、カウンターは読み込まれず、アクセスは集計されません。',
  audienceNoStorage:
    'アクセスは匿名で集計されています。このブラウザはサイトのデータを保存しないため、オフにする設定を保存できません。集計を止めるには、Do Not Track または Global Privacy Control を送信してください。',
  audienceDeclined: 'このブラウザからのアクセスは集計されていません。カウンターは読み込まれません。',
  audienceCounted: 'このブラウザからのアクセスは匿名で集計されています。',
  audienceStop: 'アクセスの集計を止める',
  audienceResume: 'アクセスの集計を再開する',
  footNote:
    'このページもごく普通の HTML、CSS、JavaScript で、リポジトリの <code>docs/</code> フォルダから配信されています。YouTube および Google とは関係ありません。',
  copy: 'コピー',
};
