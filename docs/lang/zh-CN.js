export default {
  // Meta, header
  metaTitle: 'MeTube Sender – 一键把 YouTube 视频发送到你的 MeTube',
  metaDescription:
    '一款 Chrome 扩展程序：为 YouTube 视频添加下载按钮，把视频发送到你自托管的 MeTube，并在 YouTube 上用悬浮播放器播放下载好的视频。',
  skip: '跳到正文',
  langSwitch: '语言',
  navFeatures: '功能',
  navInstall: '安装',
  navConfigure: '设置',
  navMenu: '菜单',
  navPlayer: '播放器',
  navServer: '服务器',
  navTroubleshooting: '帮助',

  // Hero
  heroTitle: '每个 YouTube 视频上，都有一个下载按钮',
  heroLead:
    '点击一下，视频就会发送到你自托管的 <a href="https://github.com/alexta69/metube">MeTube</a>。按钮会显示下载进度，完成后直接播放文件，全程不用离开 YouTube。',
  heroDownload: '下载最新版本',
  heroDownloadVersion: '下载 v$1 (zip)',
  heroInstall: '安装指南',
  heroNote: '适用于 Chrome。免费、开源。',
  heroNoteVersion: '免费、开源。最新版本发布于 $1，附有 SHA-256 校验和。',

  // Captures and demo
  demoLabel: '屏幕录像：点击缩略图上的按钮，显示进度，随后视频在扩展程序的播放器中播放',
  demoToggle: '播放或暂停录像',
  demoCaption: '扩展程序实际运行时的录像。周围的 YouTube 页面是仿制的，其中的影片是 Blender 的开放电影。',
  featQuickText2: 'MeTube 中已有的视频会显示<b>播放</b>，正在下载的视频会显示进度。',
  featPopupText2: '不想要弹出窗口？可以在设置中改为点击图标立即下载。',
  shotWatch: 'YouTube 视频页面：播放器控制栏中的珊瑚色 1080p 按钮及其展开的菜单，旁边是其他视频的状态',
  shotPopup: '扩展程序的弹出窗口：当前视频、一个进度为 64% 的下载，以及页面上可供勾选的其他视频',
  shotPlayer: '覆盖在 YouTube 上的扩展程序播放器：正在播放 MeTube 中的影片，下方是控制栏',
  shotEnd: '视频播完时：从 MeTube 删除、重新观看，或保留',
  shotSettings: '设置页面：顶部是常用格式，每个生效位置各有一个选项卡，并带有实时预览',
  shotExt: 'Chrome 的扩展程序页面：已开启开发者模式，并加载了 MeTube Sender',
  setPick: '设置选项卡',

  menuSettings: 'MeTube 设置…',
  menuOpen: '打开 MeTube',
  menuPlay: '在此播放',
  menuVideo1080: '视频 · 1080p · MP4',
  menuAudioM4a: '音频 · M4A',
  menuSubsFrEn: '字幕 · 法语 + 英语',
  menuMore: '其他格式',
  menuVideoBest: '视频 · 最高画质 · MP4',
  menuVideo4k: '视频 · 2160p (4K) · MP4',
  menuVideo720: '视频 · 720p · MP4',
  menuAudioMp3: '音频 · MP3 · 320 kbps',
  menuAudioFlac: '音频 · FLAC · 无损',
  menuSubsFr: '字幕 · 法语',
  menuSubsEn: '字幕 · 英语',

  // Features
  featQuickTitle: '正在观看的视频上也有',
  featQuickText:
    '缩略图上和播放器的控制栏中都有这个按钮。点击按钮，按常用格式下载；点击箭头，可以选择音频、字幕或<b>在此播放</b>。',
  featTabTitle: '标签页标题中的进度',
  featTabText: '你可以去忙别的：YouTube 标签页会显示下载进度，下载完成后也会告诉你。',
  featPopupTitle: '点击图标，页面上的视频一目了然',
  featPopupText:
    '当前视频、MeTube 正在处理的任务，以及页面上链接的所有其他视频、Shorts 和播放列表：勾选，然后发送。',
  featCleanTitle: '干净的链接',
  featCleanText:
    '跟踪参数会被去掉；短链接、移动版链接和嵌入链接会转换为标准地址。其他网站的链接原样发送：yt-dlp 支持的，MeTube 都能下载。',
  featFeedbackTitle: '是否成功，一看便知',
  featFeedbackText: '图标上的角标显示已发送的数量。红色的 <b>!</b> 表示有内容发送失败：弹出窗口会说明原因。',

  // Install
  installTitle: '在浏览器中点击三下即可，无需应用商店。',
  installLead:
    '下载最新的 <code>metube-sender-&lt;version&gt;.zip</code>，解压到一个会长期保留的文件夹。如果想运行尚未发布的代码，请改为克隆代码库。',
  installStep1: '打开 <code>chrome://extensions</code>。',
  installStep2: '开启<b>开发者模式</b>（右上角的开关）。',
  installStep3: '点击<b>加载未打包的扩展程序</b>，然后选择包含 <code>manifest.json</code> 的文件夹。',
  installStep4: '设置页面会自动打开。输入你的 MeTube 地址，点击<b>连接</b>，再点击<b>允许</b>。',
  installStep5: '可选：点击拼图图标，固定 <b>MeTube Sender</b>，这样就能一直看到它的角标。',
  shortcutTitle: '键盘快捷键',
  shortcutText:
    '播放器的快捷键是 <kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>M</kbd>（Mac 上是 <kbd>Option</kbd>+<kbd>Shift</kbd>+<kbd>M</kbd>）。如果想更改，或者它已被其他扩展程序占用，请打开 <code>chrome://extensions/shortcuts</code>，修改<b>用 MeTube 播放当前 YouTube 视频</b>。当前快捷键显示在设置的<b>播放器</b>选项卡中，旁边有<b>更改</b>按钮。',
  updateTitle: '更新',
  updateButton:
    '有新版本时，设置页面会提示：点击<b>更新</b>，首次更新时选择扩展程序的文件夹即可。扩展程序会自动重新启动，你的设置保持不变。',
  updateText:
    '手动更新：把新版本解压到<b>同一个</b>文件夹，覆盖原有文件（或拉取新代码），然后点击扩展程序卡片上的重新加载图标。如果从其他文件夹加载，会安装成另一个扩展程序，而且没有你的设置。',
  updateCommand:
    '在 macOS 或 Linux 上，可以用这条命令完成更新。把末尾换成你的文件夹路径，运行后重新加载扩展程序。',

  // Configure
  confTitle: '填一个地址，就能连接。',
  confLead:
    '顶部是常用格式，各处通用。下方每个选项卡对应扩展程序的一个生效位置，并带有实时预览。更改会自动保存，只有连接需要点击按钮：点击<b>连接</b>后，浏览器会询问是否允许访问你的 MeTube（请点击<b>允许</b>），随后显示检测到的 MeTube 和 yt-dlp 版本。',
  tabThumbs: '缩略图',
  tabPlayer: '播放器',
  tabMenu: '右键菜单',
  tabIcon: '图标',
  tabTitle: '标签页',
  tabServer: '连接',
  setUrl:
    'MeTube 的地址，例如 <code>https://metube.example.com</code>。如果 MeTube 使用了路径前缀 (<code>URL_PREFIX</code>)，请一并填写：<code>https://example.com/metube</code>。',
  setAuthName: '访问保护：密码',
  setAuth: '随每个请求以 <code>Authorization: Basic …</code> 发送，例如用于 Traefik 的 <code>basicAuth</code>。',
  setAccessName: '访问保护：Cloudflare Access',
  setAccess:
    'Cloudflare Access 的<b>服务令牌</b>，随每个请求以 <code>CF-Access-Client-Id</code> 和 <code>CF-Access-Client-Secret</code> 发送。适用于受 Cloudflare Access 保护的 MeTube，因为扩展程序无法填写它的登录页面。请在 <b>Access controls → Service credentials</b> 中创建令牌，并在 MeTube 的应用上用 <b>Service Auth</b> 策略放行（<i>Allow</i> 策略不接受服务令牌）。',
  setDefaultsName: '常用格式',
  setDefaults:
    '用于所有按钮、菜单和快捷键。视频：最高画质、2160p … 360p，MP4 或任意格式。音频：M4A、MP3、Opus、FLAC 或 WAV。字幕：按顺序填写的语言代码 (<code>fr, en</code>)；播放器也会查找这些语言，因此它们必须与 MeTube 下载的 <code>subtitleslangs</code> 一致。文件夹：MeTube 下载目录中的子文件夹，可不填（MeTube 需要设置 <code>CUSTOM_DIRS=true</code>；如果文件夹尚不存在，还需要 <code>CREATE_CUSTOM_DIRS=true</code>）。',
  setMenu:
    '是否显示菜单，以及菜单中包含哪些内容：视频、音频、字幕、<b>在此播放</b>。请参阅<a href="#menu">右键菜单</a>。',
  setThumbs: '缩略图上的按钮：是否显示、显示在哪个角、悬停时显示还是始终显示。',
  setPlayer:
    '正在观看的视频上的按钮：在控制栏中、在视频下方，或不显示。还有播放器的快捷键，以及看完视频后是否询问删除（默认开启，请参阅<a href="#deleting">删除视频</a>）。',
  setIcon: '点击扩展程序图标时的操作：打开弹出窗口，或立即下载标签页中的视频。',
  setTitle: '是否在 YouTube 标签页的标题中显示进度。',
  confPrivacy:
    '所有设置（包括密码和 Access 客户端密钥）都保存在此浏览器的扩展程序存储空间中 (<code>chrome.storage.local</code>)。除了你的 MeTube 主机，它们不会发送到任何地方。',

  // Menu
  menuTitle: '常用格式在最前面，其他的都在下一级。',
  menuLead:
    '右键点击链接、页面、选中的文字或 YouTube 视频即可（在播放器上需要点击两次右键：第一次打开的是 YouTube 自己的菜单，扩展程序无法修改）。',
  menuNoteContexts:
    '<b>用在选中的文字上</b>时，它会发送其中的每个 YouTube 链接，无论是 <code>&lt;a&gt;</code> 链接还是以纯文本写出的 URL，重复的只发送一次。',
  menuNoteSubs:
    '<b>字幕</b>是单独的 SRT 文件，每种语言一个：视频有人工字幕时用人工字幕，否则用 YouTube 自动生成的字幕。',
  menuNotePlace:
    '<b>扩展程序图标</b>的右键菜单提供同样的下载选项，针对当前标签页。在页面的右键菜单中，MeTube 菜单项的位置由 Chrome 决定，在<b>检查</b>附近：任何扩展程序都无法把它放到最上面。',

  // Player
  playerTitle: '用 MeTube 观看，不用离开 YouTube。',
  playerLead:
    '如果 MeTube 中已有某个视频，点击其缩略图上的<b>播放</b>即可；也可以在 <code>youtube.com/watch?v=…</code> 页面上按快捷键；弹出窗口和右键菜单中也有<b>在此播放</b>。悬浮播放器会暂停 YouTube 的播放器，记下你看到的位置，并按视频 ID 在 MeTube 的历史记录中查找该视频。接下来：',
  stateDoneTitle: '已下载',
  stateDoneText: '播放文件。如果你在 YouTube 上已经看了超过 5 秒，就从那里继续播放。',
  stateQueuedTitle: '排队中或正在下载',
  stateQueuedText: '显示进度，每 2 秒刷新一次，下载完成后开始播放。',
  stateNewTitle: '不在 MeTube 中',
  stateNewText: '按常用格式添加视频，然后显示进度。',
  stateFailedTitle: '在 MeTube 中失败',
  stateFailedText: '显示 MeTube 的错误信息（私享、有年龄限制、已移除等），并提供<b>重试</b>按钮。',
  keySpace: '空格',
  keyDel: 'Del',
  keyEsc: 'Esc',
  keysTitle: '键盘',
  keyPlay: '播放 / 暂停',
  keySeek: '后退 / 前进 5 秒',
  keyFull: '全屏（或双击画面）',
  keySubs: '开启 / 关闭字幕',
  keyMute: '静音',
  keyDelete: '从 MeTube 删除',
  keyClose: '关闭（YouTube 保持暂停）',
  keysNote:
    '画面上的控件：后退或前进 10 秒、播放/暂停、音量、速度（0.5× 到 2×）、字幕（如果有）、画中画和全屏。转到其他视频时，悬浮播放器也会关闭。',
  deleteTitle: '删除视频',
  deleteText1: '这个播放器适合在没法在线观看 YouTube 时，把视频看上一遍。看完之后，文件就可以删除了：',
  deleteTrash:
    '<b>垃圾桶按钮</b>或 <kbd>Del</kbd>：确认框会显示标题、画质、大小和字幕。默认选中的是<b>取消</b>，因此按 Enter 键绝不会误删。',
  deleteEnd:
    '<b>视频播完时</b>（除非已在设置中关闭）：<b>从 MeTube 删除</b>、<b>重新观看</b>或<b>保留并关闭</b>。没有你的点击，什么都不会删除。',
  deleteNote:
    '删除后，扩展程序会检查文件是否真的已从服务器上消失，并告诉你结果。只有经过相应配置，MeTube 才会删除文件：请参阅<a href="#server">服务器配置</a>。',
  authHowTitle: '视频如何通过基本身份验证',
  authHowText:
    '<code>&lt;video&gt;</code> 元素无法发送 <code>Authorization</code> 标头。扩展程序会通过一条 <code>declarativeNetRequest</code> 规则添加该标头，并在每次更改设置时重建规则。这条规则只适用于由扩展程序自己的播放器向你的 MeTube URL 发起的媒体 <b>GET</b> 请求。YouTube 或任何其他网站发出的请求都不会获得你的凭据，因此网页无法利用它们来添加或删除下载。所有其他请求（<code>/history</code>、<code>/add</code>、字幕文件）都由 Service Worker 发送。',

  // Server
  serverTitle: '在服务器上加三行，体验更完整。',
  serverLead: '发送功能适用于任何 MeTube。播放器的要求稍多一些：字幕文件与视频放在一起、使用 HTTPS，以及允许删除文件。',
  srvSubsTitle: '字幕',
  srvSubsText:
    '只有让 yt-dlp 写入字幕，MeTube 才会生成字幕文件。请把下面这行添加到 MeTube 的环境变量中，语言要与扩展程序设置中的一致。之后，yt-dlp 会在每个视频旁边保存 <code>&lt;video&gt;.&lt;lang&gt;.vtt</code>，播放器会加载找到的每个字幕文件。只有在此更改之后下载的视频才有字幕。',
  srvDeleteTitle: '删除文件',
  srvDeleteText:
    '默认情况下 (<code>DELETE_FILE_ON_TRASHCAN=false</code>)，MeTube 只会从列表中移除条目，文件会保留。要让播放器的删除按钮真正删除文件，请添加下面这行。设为 <code>true</code> 也可以，但这样一来，MeTube 自己的垃圾桶按钮也会始终删除文件。如果保持默认值，播放器会告诉你文件已保留。',
  srvHttpsTitle: 'HTTPS',
  srvHttpsText:
    'YouTube 是 HTTPS 页面，浏览器不会在其中加载 <code>http://</code> 视频。MeTube 必须可以通过 <code>https://</code> 访问，例如使用配置了证书的 Traefik。唯一的例外是 <code>localhost</code>。',
  srvUrlsTitle: '默认下载 URL',
  srvUrlsText:
    '播放器使用 MeTube 的标准文件 URL：<code>{MeTube URL}/download/…</code>，音频则是 <code>/audio_download/…</code>。如果你更改了 <code>PUBLIC_HOST_URL</code>，改从其他位置提供文件，播放器就找不到这些文件。',
  srvEntryTitle: '每个视频只有一个条目',
  srvEntryText:
    'MeTube 为每个视频 URL 保留一个历史记录条目。如果某个视频已经下载，再下载它的音频或字幕就会替换原来的条目（视频文件仍留在磁盘上）；此后播放器找不到该视频，会重新下载。如果要在观看时显示字幕，建议使用 <code>YTDL_OPTIONS</code>；菜单中的字幕选项用于获取字幕文件本身。',
  srvFormatsTitle: '格式',
  srvFormatsText:
    '浏览器必须能够播放该文件。MP4 (H.264/AAC) 和 WebM 在各种浏览器中都能播放。如果看到<i>无法播放此文件</i>，请在设置中将视频格式设为 <b>MP4</b>。',
  composeTitle: 'docker-compose.yml 示例',
  composeText:
    '这个服务就是 <a href="https://github.com/alexta69/metube">MeTube</a>，<a href="https://github.com/alexta69">alexta69</a> 的项目。此文件以<a href="https://github.com/alexta69/metube#quick-start">其文档中的示例</a>为基础，加入了扩展程序可以用到的选项。请将它放在你的 HTTPS 反向代理之后。',
  linksTitle: 'MeTube 如何处理某些链接',
  linksT:
    '<b><code>t=</code> 时间戳</b>：当前版本的 MeTube 会把 <code>t</code> 参数当作片段的起点，因此 <code>watch?v=…&amp;t=90</code> 会从 1:30 开始下载。要获取完整视频，请发送不带 <code>t</code> 的链接。',
  linksList:
    '<b>从播放列表打开的视频</b> (<code>watch?v=…&amp;list=…</code>)：弹出窗口会将其标记为<b>在播放列表中</b>。MeTube 是只下载该视频还是下载整个播放列表，取决于它的<i>严格播放列表模式</i> (<code>DEFAULT_OPTION_PLAYLIST_STRICT_MODE</code>)。',
  linksPrivate:
    '需要登录 YouTube 的私享列表会被忽略：稍后观看 (<code>WL</code>)、赞过的视频 (<code>LL</code>) 和赞过的音乐 (<code>LM</code>)。',

  // Troubleshooting
  tsTitle: '提示信息的含义和解决办法。',
  tsPopup: '弹出窗口：',
  tsPlayer: '播放器：',
  ts1q: '身份验证失败 (401)',
  ts1a: '请检查设置中的用户名和密码。',
  ts2q: '无法连接到主机',
  ts2a: 'URL 有误、服务器已停止运行，或者这台设备无法访问服务器（VPN、DNS、TLS 证书）。',
  ts3q: '未找到 (404)',
  ts3a: 'URL 缺少 MeTube 的路径前缀，或者指向了错误的服务。',
  ts4q: 'MeTube 拒绝了请求 (400)：…',
  ts4a: 'MeTube 不接受这些选项；具体原因由 MeTube 给出。例如：设置了文件夹，但 <code>CUSTOM_DIRS</code> 未启用。',
  ts5q: '返回的不是 JSON',
  ts5a:
    '响应的不是 MeTube，而是其他内容，例如 Authelia 或 Authentik 的登录页面，或者代理的错误页面。此扩展程序只支持两种登录方式：基本身份验证和 Cloudflare Access 服务令牌。',
  tsRedirQ: '重定向了请求',
  tsRedirA:
    'MeTube 前面有一个登录页面。如果 MeTube 受 Cloudflare Access 保护，请在设置中填写服务令牌（<b>连接</b> → <b>Cloudflare Access</b>）；否则请检查 URL 是否以 <code>https://</code> 开头。',
  ts6q: '无权访问 …',
  ts6a:
    '打开设置中的<b>连接</b>选项卡，点击<b>连接</b>，再点击<b>允许</b>。如果没有出现授权提示，请前往扩展程序的<b>详情</b>页面 → <b>有权访问的网站</b>，添加你的 MeTube 网站。',
  ts7q: '无法扫描此页面',
  ts7a:
    '扩展程序无法读取浏览器自身的页面（<code>chrome://</code>、Chrome 应用商店）。在普通网页上，<b>下载</b>仍然可以发送页面本身。',
  ts8q: 'MeTube 无法下载此视频',
  ts8a: '下方会显示 MeTube 自己的错误信息（私享、有年龄限制、已移除等）。点击<b>重试</b>会重新添加该视频。',
  ts9q: '文件已不在服务器上',
  ts9a: '下载的文件已从磁盘上删除，但仍在 MeTube 的历史记录中。点击<b>重新下载</b>会再次添加它。',
  ts10q: '浏览器不会加载 http:// 视频',
  ts10a: '请通过 HTTPS 提供 MeTube（请参阅<a href="#server">服务器配置</a>）。',
  ts11q: '无法播放此文件',
  ts11a: '浏览器不支持该文件的格式。请在设置中将视频格式设为 <b>MP4</b>。',
  ts12q: '没有字幕',
  ts12a:
    '请检查 <code>YTDL_OPTIONS</code>（请参阅<a href="#server">服务器配置</a>），并确认语言一致。在更改之前下载的视频没有字幕。',
  ts13q: '服务器保留了文件',
  ts13a: 'MeTube 移除了条目，但没有删除文件：请以 <code>DELETE_FILE_ON_TRASHCAN=ask</code> 运行 MeTube。',
  ts14q: '菜单中缺少某个选项',
  ts14a: '请检查设置中的<b>右键菜单</b>选项卡。要显示字幕选项，<b>常用格式</b>中至少要有一种字幕语言。',
  ts16q: 'YouTube 视频上没有按钮',
  ts16a:
    '重新加载 YouTube 页面。然后检查设置中的<b>缩略图</b>和<b>播放器</b>选项卡，并确认扩展程序可以在 YouTube 上运行（<b>详情</b> → <b>有权访问的网站</b>）。',
  ts15q: '按快捷键没有反应',
  ts15a:
    '快捷键可能已被其他扩展程序占用：请换一个（请参阅<a href="#install">键盘快捷键</a>）。快捷键只在 <code>youtube.com/watch?v=…</code> 页面上有效。',

  // Privacy
  privTitle: '除了发往你的 MeTube，你的数据不会离开浏览器。',
  privLead:
    '所有对 MeTube 的调用都由后台的 Service Worker 发出，绝不会由你访问的页面发出。YouTube 页面能从扩展程序加载的文件只有播放器页面。',
  permMenus: '右键菜单，包括扩展程序图标的右键菜单。',
  permStorage: '保存设置，并记住最近一次错误，以便在弹出窗口中显示。',
  permScripting: '读取当前标签页中的链接，并在其中打开播放器。仅在你点击扩展程序的某个按钮或菜单项，或按下快捷键之后才会进行。',
  permNotif: '显示结果的通知（如果浏览器会显示通知）。',
  permDnr:
    '用于在播放器的视频请求中添加凭据的规则。与 <code>declarativeNetRequest</code> 不同，它只对你已授权的主机生效，也不会增加安装时的警告。',
  permYoutube:
    'YouTube 视频上的下载按钮和标签页标题中的进度，在每个 YouTube 页面上显示；读取页面中的链接，并在其中打开播放器。YouTube 的页面绝不会获得你的 MeTube 地址或凭据。',
  permHostName: '你的 MeTube 主机',
  permHost: '可选，在点击“连接”时请求。用于向 MeTube 发送请求。',
  permGithub:
    '打开设置页面时会向它查询最新版本，点击<b>更新</b>后下载相应文件。不会发送你的任何设置，也不需要任何权限。',

  // Development
  devTitle: '纯 JavaScript。克隆、加载、随意改。',
  devLead:
    '没有构建步骤，也不需要安装依赖。唯一的库是播放器使用的 <a href="https://github.com/muxinc/media-chrome">Media Chrome</a>，已直接包含在代码库中（Manifest V3 不允许从互联网加载代码）。运行测试需要 Node 22+。',
  devRunTitle: '测试和构建',
  devRunText:
    '每次有拉取请求或推送到 <code>main</code> 时，CI 工作流都会运行测试并构建 zip。zip 会在该次运行中保留 14 天，方便在发布前试用更改。',
  devReleaseTitle: '发布版本',
  devReleaseText:
    '发布版本就是提交一个拉取请求：把 <code>CHANGELOG.md</code> 中 <code>Unreleased</code> 下的内容移到新版本号之下，并在 <code>package.json</code> 和 <code>manifest.json</code> 中设置该版本号。合并到 <code>main</code> 后，Release 工作流会为它打上标签，以该部分内容作为说明发布 GitHub Release，并附上 zip 及其 SHA-256 校验和。',
  devTreeTitle: '代码结构',
  treeBackground: 'Service Worker 入口：注册监听器，分发消息',
  treeSw: '菜单、发送、下载状态、反馈、播放器请求、身份验证规则',
  treeLib: '设置、格式、i18n、菜单模型、MeTube API 客户端、历史记录、YouTube URL',
  treeContent: '在 YouTube 上：下载按钮、标签页标题，以及悬浮播放器的 iframe',
  treeOverlay: '显示在该 iframe 中的播放器页面',
  treeUi: '工具栏弹出窗口、设置页面、共用样式',
  treeLocales: '界面文本，每种语言一个文件夹（默认为英语）',
  treeVendor: 'Media Chrome (MIT) 和 Archivo 字体 (OFL)，均未经修改',
  treeTests: 'URL 处理、历史记录匹配、菜单、界面文本、manifest、本网站',
  treeDocs: '本网站 (GitHub Pages)',

  // Legal notice
  legalTitle: '谁发布本页面，谁托管它，它又了解你多少：非常少。',
  legalPubName: '发布者',
  legalPub:
    'Steeve Pommier，以个人身份、非商业性质发布：扩展程序和本页面均免费，不展示广告，也不销售任何东西。联系方式：代码库的 <a href="https://github.com/CostardRouge/metube-extension/issues">Issues</a>。',
  legalHostName: '托管',
  legalHost:
    'GitHub Pages：GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107，美国，<a href="https://github.com">github.com</a>。与任何托管服务商一样，GitHub 会处理你的 IP 地址以传送页面：请参阅 <a href="https://docs.github.com/zh/site-policy/privacy-policies/github-general-privacy-statement">GitHub 的隐私声明</a>。',
  legalMeasureName: '访问统计',
  legalMeasure:
    '本页面的访问量通过 <a href="https://umami.is">Umami</a> 统计，由发布者自行托管在 <code>insight.steevepommier.com</code>：没有任何第三方会收到这些数据，数据也不会用于广告。每次访问会记录：所浏览的页面（其地址，不含查询字符串和片段）、来源网站、浏览器、操作系统、设备类型、屏幕尺寸、语言，以及根据 IP 地址推断出的国家/地区，IP 地址本身不会保存。不使用 Cookie，因此没有征求同意的横幅；不记录任何事件，也没有任何信息能指明你的身份或跨网站跟踪你。只有 <code>costardrouge.github.io</code> 上的访问会计入统计。扩展程序本身不做任何统计。',
  legalDeclineName: '拒绝统计',
  legalDecline:
    '如果你的浏览器发送 <i>Do Not Track</i> 或 <i>Global Privacy Control</i>，或者你在下方关闭统计，计数器根本不会加载，也不会发送任何数据；这一选择保存在此浏览器中，键名为 <code>umami.disabled</code>。',
  legalDeviceName: '在你的设备上',
  legalDevice:
    '本页面还会向 GitHub 的 API 查询最新版本号，并把你选择的语言保存在浏览器的本地存储中，键名为 <code>lang</code>，仅保存在你的设备上。',
  legalMetubeName: 'MeTube',
  legalMetube:
    '<a href="https://github.com/alexta69/metube">MeTube</a> 是负责下载和保存视频的服务器，由 <a href="https://github.com/alexta69">alexta69</a> 创建，并与贡献者共同开发，采用 <a href="https://github.com/alexta69/metube/blob/master/LICENSE">AGPL-3.0 许可证</a>。没有它，这个扩展程序就无事可做：扩展程序是配合 MeTube 使用的独立工具，不属于该项目。',
  legalLicenceName: '许可证',
  legalLicence:
    '扩展程序和本页面是自由软件，采用 <a href="https://github.com/CostardRouge/metube-extension/blob/main/LICENSE">MIT 许可证</a>；Archivo 字体采用 <a href="https://github.com/CostardRouge/metube-extension/blob/main/docs/fonts/LICENSE">SIL Open Font License</a>。',

  legalFilmsName: '截图和录像中的影片',
  legalFilms:
    'Big Buck Bunny、Caminandes 3: Llamigos、Cosmos Laundromat、Glass Half、Spring 和 Tears of Steel，© Blender Foundation 和 Blender Studio，发布于 <a href="https://video.blender.org">video.blender.org</a>，采用知识共享署名 (Creative Commons Attribution) 许可；以静态画面和短片段的形式展示，并经过裁剪。',

  // Footer
  footTagline: '适用于 Chrome，由 CostardRouge 制作。',
  footReleases: '版本',
  footIssues: 'Issues',
  footMetube: 'MeTube，作者 alexta69',
  footLegal: '法律声明',

  // Audience switch (legal notice), built by site.js
  audienceOff: '本页面的这个副本不统计访问量。',
  audienceSignal:
    '你的浏览器要求不被跟踪（Do Not Track 或 Global Privacy Control）：计数器未加载，你的访问不会计入统计。',
  audienceNoStorage:
    '你的访问会以匿名方式计入统计。此浏览器不保存任何网站数据，因此无法记住开关的状态：如需停止统计，请让浏览器发送 Do Not Track 或 Global Privacy Control。',
  audienceDeclined: '你在此浏览器中的访问不会计入统计：计数器未加载。',
  audienceCounted: '你在此浏览器中的访问会以匿名方式计入统计。',
  audienceStop: '停止统计我的访问',
  audienceResume: '重新统计我的访问',
  footNote:
    '本页面同样是纯 HTML、CSS 和 JavaScript，由代码库的 <code>docs/</code> 文件夹提供。与 YouTube 或 Google 没有关联。',
  copy: '复制',
};
