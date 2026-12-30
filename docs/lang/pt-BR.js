export default {
  // Meta, header
  metaTitle: 'MeTube Sender – do YouTube para o seu MeTube, em um clique',
  metaDescription:
    'Uma extensão do Chrome que coloca um botão de download nos vídeos do YouTube, envia os vídeos para o seu MeTube auto-hospedado e reproduz os downloads em um player sobreposto ao YouTube.',
  skip: 'Ir para o conteúdo',
  langSwitch: 'Idioma',
  navFeatures: 'Recursos',
  navInstall: 'Instalação',
  navConfigure: 'Configuração',
  navMenu: 'Menu',
  navPlayer: 'Player',
  navServer: 'Servidor',
  navTroubleshooting: 'Ajuda',

  // Hero
  heroTitle: 'Um botão de download em cada vídeo do YouTube',
  heroLead:
    'Um clique envia o vídeo para o seu <a href="https://github.com/alexta69/metube">MeTube</a> auto-hospedado. O botão mostra o progresso e depois reproduz o arquivo, sem sair do YouTube.',
  heroDownload: 'Baixar a versão mais recente',
  heroDownloadVersion: 'Baixar a v$1 (zip)',
  heroInstall: 'Guia de instalação',
  heroNote: 'Para o Chrome. Gratuita e de código aberto.',
  heroNoteVersion:
    'Gratuita e de código aberto. Versão mais recente publicada em $1, com a soma de verificação SHA-256.',

  // Captures and demo
  demoLabel:
    'Gravação de tela: um clique no botão de uma miniatura, o progresso e, em seguida, o vídeo em reprodução no player da extensão',
  demoToggle: 'Reproduzir ou pausar a gravação',
  demoCaption:
    'A extensão, gravada em funcionamento. A página do YouTube ao redor é uma reconstituição, com os filmes abertos do Blender.',
  featQuickText2:
    'Os vídeos que o MeTube já tem mostram <b>Assistir</b>; os que estão a caminho mostram em que ponto estão.',
  featPopupText2: 'Prefere não abrir janela nenhuma? Uma opção faz o clique no ícone baixar imediatamente.',
  shotWatch:
    'A página de um vídeo do YouTube: o botão coral 1080p na barra do player, com o menu aberto, e o estado dos outros vídeos ao lado',
  shotPopup:
    'A janela da extensão: o vídeo atual, um download em 64% e os outros vídeos da página para marcar',
  shotPlayer: 'O player da extensão sobre o YouTube: o filme reproduzido pelo MeTube, com a barra de controles',
  shotEnd: 'Fim do vídeo: excluir do MeTube, assistir de novo ou manter',
  shotSettings: 'A página de configurações: seus formatos no topo, uma aba para cada lugar, uma prévia ao vivo',
  shotExt: 'A página de extensões do Chrome, no modo do desenvolvedor, com o MeTube Sender carregado',
  setPick: 'Abas das configurações',

  menuSettings: 'Configurações do MeTube…',
  menuOpen: 'Abrir o MeTube',
  menuPlay: 'Assistir aqui',
  menuVideo1080: 'Vídeo · 1080p · MP4',
  menuAudioM4a: 'Áudio · M4A',
  menuSubsFrEn: 'Legendas · Francês + Inglês',
  menuMore: 'Outras qualidades',
  menuVideoBest: 'Vídeo · Melhor qualidade · MP4',
  menuVideo4k: 'Vídeo · 2160p (4K) · MP4',
  menuVideo720: 'Vídeo · 720p · MP4',
  menuAudioMp3: 'Áudio · MP3 · 320 kbps',
  menuAudioFlac: 'Áudio · FLAC · sem perdas',
  menuSubsFr: 'Legendas · Francês',
  menuSubsEn: 'Legendas · Inglês',

  // Features
  featQuickTitle: 'Também no vídeo que você está assistindo',
  featQuickText:
    'O botão fica nas miniaturas e na barra do player. Um clique baixa no seu formato habitual; a seta oferece o áudio, as legendas ou <b>Assistir aqui</b>.',
  featTabTitle: 'O progresso no título da guia',
  featTabText: 'Vá fazer outra coisa: a guia do YouTube mostra em que ponto está o download e avisa quando ele termina.',
  featPopupTitle: 'O ícone abre tudo o que há na página',
  featPopupText:
    'O vídeo atual, o que o MeTube está fazendo e todos os outros vídeos, Shorts e playlists com link na página: marque e envie.',
  featCleanTitle: 'Links limpos',
  featCleanText:
    'Os parâmetros de rastreamento são removidos; links curtos, de celular e incorporados viram o endereço padrão. Os outros sites passam sem alteração: o MeTube aceita tudo o que o yt-dlp aceita.',
  featFeedbackTitle: 'Você sabe se deu certo',
  featFeedbackText:
    'O selo no ícone conta o que foi enviado. Um <b>!</b> vermelho indica que algo falhou: a janela explica o motivo.',

  // Install
  installTitle: 'Três cliques no navegador. Sem precisar de loja.',
  installLead:
    'Baixe o <code>metube-sender-&lt;version&gt;.zip</code> mais recente e descompacte-o em uma pasta que você vai manter. Para usar o código ainda não publicado, clone o repositório.',
  installStep1: 'Abra <code>chrome://extensions</code>.',
  installStep2: 'Ative o <b>Modo do desenvolvedor</b> (botão no canto superior direito).',
  installStep3:
    'Clique em <b>Carregar sem compactação</b> e selecione a pasta que contém o <code>manifest.json</code>.',
  installStep4:
    'A página de configurações é aberta. Informe o endereço do seu MeTube, clique em <b>Conectar</b> e depois em <b>Permitir</b>.',
  installStep5:
    'Opcional: clique no ícone de quebra-cabeça e fixe o <b>MeTube Sender</b>, para que o selo fique sempre visível.',
  shortcutTitle: 'Atalho de teclado',
  shortcutText:
    'O atalho do player é <kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>M</kbd> (<kbd>Option</kbd>+<kbd>Shift</kbd>+<kbd>M</kbd> no Mac). Para mudá-lo, ou se outra extensão já o usa, abra <code>chrome://extensions/shortcuts</code> e edite <b>Assistir ao vídeo atual do YouTube pelo MeTube</b>. As configurações mostram o atalho atual na aba <b>Player</b>, com um botão <b>Alterar</b>.',
  updateTitle: 'Atualização',
  updateButton:
    'As configurações avisam quando há uma nova versão: clique em <b>Atualizar</b> e, na primeira vez, escolha a pasta da extensão. Ela reinicia sozinha, com as suas configurações.',
  updateText:
    'Manualmente: descompacte a nova versão na <b>mesma</b> pasta, substituindo os arquivos (ou faça um pull do novo código), e clique no ícone de recarregar no cartão da extensão. Carregá-la de outra pasta instala uma segunda extensão, sem as suas configurações.',
  updateCommand:
    'No macOS ou no Linux, este comando faz isso. Coloque no final o caminho da sua pasta e depois recarregue a extensão.',

  // Configure
  confTitle: 'Um endereço e pronto: você está conectado.',
  confLead:
    'Seus formatos no topo, usados em todo lugar. Abaixo, uma aba para cada lugar onde a extensão atua, com uma prévia ao vivo. Cada mudança é salva na hora; só a conexão tem um botão: <b>Conectar</b> pede ao navegador acesso ao seu MeTube (clique em <b>Permitir</b>) e depois mostra as versões do MeTube e do yt-dlp que encontrou.',
  tabThumbs: 'Miniaturas',
  tabPlayer: 'Player',
  tabMenu: 'Botão direito',
  tabIcon: 'Ícone',
  tabTitle: 'Título da guia',
  tabServer: 'Conexão',
  setUrl:
    'O endereço do MeTube, por exemplo <code>https://metube.example.com</code>. Se o MeTube usa um prefixo de caminho (<code>URL_PREFIX</code>), inclua-o: <code>https://example.com/metube</code>.',
  setAuthName: 'Proteção: senha',
  setAuth:
    'Nome de usuário e senha, enviados como <code>Authorization: Basic …</code> em cada solicitação, por exemplo para o <code>basicAuth</code> do Traefik.',
  setAccessName: 'Proteção: Cloudflare Access',
  setAccess:
    'Um <b>token de serviço</b> do Cloudflare Access, enviado como <code>CF-Access-Client-Id</code> e <code>CF-Access-Client-Secret</code> em cada solicitação, para um MeTube atrás do Cloudflare Access, cuja página de login a extensão não consegue preencher. Crie-o em <b>Access controls → Service credentials</b> e autorize-o no aplicativo do MeTube com uma política <b>Service Auth</b> (uma política <i>Allow</i> não o aceita).',
  setDefaultsName: 'Seus formatos',
  setDefaults:
    'Usados por todos os botões, menus e atalhos. Vídeo: melhor qualidade, 2160p … 360p, em MP4 ou qualquer formato. Áudio: M4A, MP3, Opus, FLAC ou WAV. Legendas: códigos de idioma, em ordem (<code>fr, en</code>); o player procura os mesmos, então eles precisam corresponder aos <code>subtitleslangs</code> que o MeTube baixa. Pasta: uma subpasta opcional do diretório de downloads do MeTube (o MeTube precisa de <code>CUSTOM_DIRS=true</code> e também de <code>CREATE_CUSTOM_DIRS=true</code> se a pasta ainda não existir).',
  setMenu:
    'Se ele aparece e o que oferece: vídeo, áudio, legendas, <b>Assistir aqui</b>. Consulte <a href="#menu">Menu do botão direito</a>.',
  setThumbs: 'O botão nas miniaturas: ativado ou não, em que canto, ao passar o mouse ou sempre.',
  setPlayer:
    'O botão no vídeo que você está assistindo: na barra de controles, abaixo do vídeo ou nenhum. O atalho do player e se ele sugere excluir um vídeo já assistido (ativado por padrão, consulte <a href="#deleting">Excluir um vídeo</a>).',
  setIcon: 'O que faz um clique no ícone da extensão: abrir a janela ou baixar imediatamente o vídeo da guia.',
  setTitle: 'O progresso no título da guia do YouTube, ativado ou não.',
  confPrivacy:
    'Todas as configurações, incluindo a senha e o client secret do Access, ficam no armazenamento da extensão neste navegador (<code>chrome.storage.local</code>). Elas nunca são enviadas a nenhum lugar além do host do seu MeTube.',

  // Menu
  menuTitle: 'Seus formatos primeiro, todo o resto um nível abaixo.',
  menuLead:
    'Clique com o botão direito em um link, uma página, um texto selecionado ou um vídeo do YouTube (no player, clique duas vezes com o botão direito: o primeiro clique abre o menu do próprio YouTube, que as extensões não podem alterar).',
  menuNoteContexts:
    '<b>Em um texto selecionado</b>, ele envia todos os links do YouTube contidos nele, tanto os links <code>&lt;a&gt;</code> quanto as URLs escritas como texto simples, sem repetições.',
  menuNoteSubs:
    '<b>As legendas</b> são arquivos separados, em SRT, um por idioma: as feitas à mão quando o vídeo tem, senão as automáticas do YouTube.',
  menuNotePlace:
    '<b>O ícone da extensão</b> oferece os mesmos downloads com o botão direito, para a guia atual. No menu de uma página, é o Chrome que posiciona a entrada do MeTube, perto de <b>Inspecionar</b>: nenhuma extensão pode colocá-la no topo.',

  // Player
  playerTitle: 'Assista pelo MeTube, sem sair do YouTube.',
  playerLead:
    'Clique em <b>Assistir</b> na miniatura de um vídeo que o MeTube já tem ou use o atalho em uma página <code>youtube.com/watch?v=…</code>; <b>Assistir aqui</b> também está na janela e no menu do botão direito. O player sobreposto pausa o do YouTube, guarda o ponto em que você estava e procura o vídeo no histórico do MeTube pelo ID. Em seguida:',
  stateDoneTitle: 'Já baixado',
  stateDoneText: 'Reproduz o arquivo. Se você já tinha assistido a mais de 5 segundos no YouTube, continua desse ponto.',
  stateQueuedTitle: 'Na fila ou baixando',
  stateQueuedText:
    'Mostra o progresso, atualizado a cada 2 segundos, e inicia a reprodução quando o download termina.',
  stateNewTitle: 'Fora do MeTube',
  stateNewText: 'Adiciona o vídeo no seu formato e mostra o progresso.',
  stateFailedTitle: 'Com falha no MeTube',
  stateFailedText:
    'Mostra o erro do MeTube (privado, com restrição de idade, removido…), com <b>Tentar de novo</b>.',
  keySpace: 'Espaço',
  keyDel: 'Del',
  keyEsc: 'Esc',
  keysTitle: 'Teclado',
  keyPlay: 'reproduzir / pausar',
  keySeek: 'voltar / avançar 5 segundos',
  keyFull: 'tela cheia (ou clique duplo na imagem)',
  keySubs: 'ativar / desativar legendas',
  keyMute: 'silenciar',
  keyDelete: 'excluir do MeTube',
  keyClose: 'fechar (o YouTube continua pausado)',
  keysNote:
    'Sobre a imagem: voltar ou avançar 10 segundos, reproduzir/pausar, volume, velocidade (0,5× a 2×), legendas quando houver, picture-in-picture e tela cheia. O player também se fecha quando você passa para outro vídeo.',
  deleteTitle: 'Excluir um vídeo',
  deleteText1:
    'O player serve para assistir a um vídeo uma vez, quando o streaming do YouTube está fora de alcance. Depois disso, o arquivo já pode ser excluído:',
  deleteTrash:
    '<b>Botão da lixeira</b> ou <kbd>Del</kbd>: uma confirmação mostra o título, a qualidade, o tamanho e as legendas. <b>Cancelar</b> já vem selecionado, então Enter nunca exclui por acidente.',
  deleteEnd:
    '<b>Quando o vídeo termina</b> (a menos que isso esteja desativado nas configurações): <b>Excluir do MeTube</b>, <b>Assistir de novo</b> ou <b>Manter e fechar</b>. Nada é excluído sem um clique.',
  deleteNote:
    'Após a exclusão, a extensão verifica se o arquivo realmente saiu do servidor e informa o resultado. O MeTube só apaga arquivos quando está configurado para isso: consulte <a href="#server">Configuração do servidor</a>.',
  authHowTitle: 'Como o vídeo passa pela autenticação básica',
  authHowText:
    'Um elemento <code>&lt;video&gt;</code> não pode enviar um cabeçalho <code>Authorization</code>. A extensão adiciona um com uma regra <code>declarativeNetRequest</code>, refeita sempre que as configurações mudam. A regra só se aplica a solicitações <b>GET</b> de mídia, iniciadas pelo player da própria extensão, para a URL do seu MeTube. As solicitações feitas pelo YouTube ou por qualquer outro site nunca recebem as suas credenciais, então uma página web não pode usá-las para adicionar ou excluir downloads. Todas as outras solicitações (<code>/history</code>, <code>/add</code>, arquivos de legendas) são enviadas pelo service worker.',

  // Server
  serverTitle: 'Três linhas no servidor, para a experiência completa.',
  serverLead:
    'O envio funciona com qualquer MeTube. O player pede um pouco mais: legendas gravadas ao lado dos vídeos, HTTPS e permissão para apagar arquivos.',
  srvSubsTitle: 'Legendas',
  srvSubsText:
    'O MeTube só grava arquivos de legendas se o yt-dlp for instruído a fazer isso. Adicione o seguinte ao ambiente do MeTube, com os mesmos idiomas das configurações da extensão. O yt-dlp passa a salvar <code>&lt;vídeo&gt;.&lt;idioma&gt;.vtt</code> ao lado de cada vídeo, e o player carrega todos os que encontrar. Só os vídeos baixados depois dessa mudança têm legendas.',
  srvDeleteTitle: 'Apagar arquivos',
  srvDeleteText:
    'Por padrão (<code>DELETE_FILE_ON_TRASHCAN=false</code>), o MeTube só remove a entrada da lista e mantém o arquivo. Para que o botão de excluir do player apague os arquivos, adicione a linha abaixo. <code>true</code> também funciona, mas nesse caso a lixeira do próprio MeTube também sempre apaga os arquivos. Com o valor padrão, o player avisa que o arquivo foi mantido.',
  srvHttpsTitle: 'HTTPS',
  srvHttpsText:
    'O YouTube é uma página HTTPS, e os navegadores não carregam vídeos <code>http://</code> dentro dela. O MeTube precisa estar acessível por <code>https://</code>, por exemplo pelo Traefik com um certificado. <code>localhost</code> é a única exceção.',
  srvUrlsTitle: 'URLs de download padrão',
  srvUrlsText:
    'O player espera as URLs de arquivo padrão do MeTube: <code>{URL do MeTube}/download/…</code>, ou <code>/audio_download/…</code> para áudio. Se você mudou <code>PUBLIC_HOST_URL</code> para disponibilizar os arquivos em outro lugar, o player não vai encontrá-los.',
  srvEntryTitle: 'Uma entrada por vídeo',
  srvEntryText:
    'O MeTube mantém uma entrada no histórico por URL de vídeo. Baixar o áudio ou as legendas de um vídeo já baixado substitui a entrada dele (o arquivo de vídeo continua no disco); o player deixa então de encontrar o vídeo e o baixaria de novo. Para assistir com legendas, prefira <code>YTDL_OPTIONS</code>; use a entrada de legendas do menu para obter os arquivos em si.',
  srvFormatsTitle: 'Formatos',
  srvFormatsText:
    'O navegador precisa conseguir reproduzir o arquivo. MP4 (H.264/AAC) e WebM funcionam em qualquer lugar. Se aparecer <i>não consegue reproduzir este arquivo</i>, defina o formato do vídeo como <b>MP4</b> nas configurações.',
  composeTitle: 'Exemplo de docker-compose.yml',
  composeText:
    'Este serviço é o <a href="https://github.com/alexta69/metube">MeTube</a>, o projeto de <a href="https://github.com/alexta69">alexta69</a>. O arquivo parte do <a href="https://github.com/alexta69/metube#quick-start">exemplo da documentação dele</a> e acrescenta o que a extensão pode usar. Coloque-o atrás do seu proxy reverso HTTPS.',
  linksTitle: 'Como o MeTube trata alguns links',
  linksT:
    '<b>Marcações de tempo <code>t=</code></b>: as versões atuais do MeTube transformam um parâmetro <code>t</code> no início de um trecho, então <code>watch?v=…&amp;t=90</code> é baixado a partir de 1:30. Para ter o vídeo inteiro, envie um link sem <code>t</code>.',
  linksList:
    '<b>Vídeos abertos a partir de uma playlist</b> (<code>watch?v=…&amp;list=…</code>): a janela os marca como <b>Em playlist</b>. Se o MeTube baixa só esse vídeo ou a playlist inteira depende do <i>modo estrito de playlist</i> dele (<code>DEFAULT_OPTION_PLAYLIST_STRICT_MODE</code>).',
  linksPrivate:
    'As listas privadas que exigem o seu login no YouTube são ignoradas: Assistir mais tarde (<code>WL</code>), Vídeos marcados com “Gostei” (<code>LL</code>) e Músicas marcadas com “Gostei” (<code>LM</code>).',

  // Troubleshooting
  tsTitle: 'O que a mensagem significa e o que fazer.',
  tsPopup: 'Janela:',
  tsPlayer: 'Player:',
  ts1q: 'Falha na autenticação (401)',
  ts1a: 'Verifique o nome de usuário e a senha nas configurações.',
  ts2q: 'Não foi possível acessar …',
  ts2a: 'A URL está errada, o servidor está fora do ar ou não pode ser acessado por este computador (VPN, DNS, certificado TLS).',
  ts3q: 'Não encontrado (404)',
  ts3a: 'Falta o prefixo de caminho do MeTube na URL, ou ela aponta para o serviço errado.',
  ts4q: 'O MeTube recusou a solicitação (400): …',
  ts4a: 'O MeTube recusou as opções; o motivo vem do MeTube. Exemplo: uma pasta foi definida, mas <code>CUSTOM_DIRS</code> está desativado.',
  ts5q: 'não respondeu em JSON',
  ts5a:
    'Quem respondeu não foi o MeTube, e sim, por exemplo, uma página de login do Authelia ou do Authentik, ou uma página de erro de um proxy. A autenticação básica e um token de serviço do Cloudflare Access são os únicos métodos de login compatíveis com esta extensão.',
  tsRedirQ: 'redirecionou a solicitação',
  tsRedirA:
    'Há uma página de login na frente do MeTube. Se ele estiver atrás do Cloudflare Access, informe um token de serviço nas configurações (<b>Conexão</b> → <b>Cloudflare Access</b>); caso contrário, verifique se a URL começa com <code>https://</code>.',
  ts6q: 'não tem permissão para acessar …',
  ts6a:
    'Abra as configurações, aba <b>Conexão</b>, e clique em <b>Conectar</b> e depois em <b>Permitir</b>. Se nenhum pedido aparecer, vá à página <b>Saiba mais</b> da extensão → <b>Acesso a sites</b> e adicione o site do seu MeTube.',
  ts7q: 'Não foi possível analisar esta página',
  ts7a:
    'As páginas do navegador (<code>chrome://</code>, a Chrome Web Store) não podem ser lidas por extensões. Em uma página web normal, <b>Baixar</b> ainda envia a própria página.',
  ts8q: 'O MeTube não conseguiu baixar este vídeo',
  ts8a: 'O erro do próprio MeTube aparece logo abaixo (privado, com restrição de idade, removido…). <b>Tentar de novo</b> adiciona o vídeo outra vez.',
  ts9q: 'o arquivo não está mais no servidor',
  ts9a: 'O download foi apagado do disco, mas continua no histórico do MeTube. <b>Baixar de novo</b> o adiciona outra vez.',
  ts10q: 'não carrega vídeos http://',
  ts10a: 'Disponibilize o MeTube por HTTPS (consulte <a href="#server">Configuração do servidor</a>).',
  ts11q: 'não consegue reproduzir este arquivo',
  ts11a:
    'O navegador não é compatível com o formato do arquivo. Defina o formato do vídeo como <b>MP4</b> nas configurações.',
  ts12q: 'sem legendas',
  ts12a:
    'Verifique <code>YTDL_OPTIONS</code> (consulte <a href="#server">Configuração do servidor</a>) e se os idiomas correspondem. Os vídeos baixados antes da mudança não têm legendas.',
  ts13q: 'o servidor manteve o arquivo',
  ts13a:
    'O MeTube removeu a entrada, mas não o arquivo: execute-o com <code>DELETE_FILE_ON_TRASHCAN=ask</code>.',
  ts14q: 'Falta uma entrada no menu',
  ts14a:
    'Verifique a aba <b>Botão direito</b> nas configurações. As legendas precisam de pelo menos um idioma em <b>Seus formatos</b>.',
  ts16q: 'Nenhum botão nos vídeos do YouTube',
  ts16a:
    'Recarregue a página do YouTube. Depois, verifique as abas <b>Miniaturas</b> e <b>Player</b> nas configurações e se a extensão tem permissão para atuar no YouTube (<b>Saiba mais</b> → <b>Acesso a sites</b>).',
  ts15q: 'O atalho não faz nada',
  ts15a:
    'Outra extensão talvez o esteja usando: defina um diferente (consulte <a href="#install">Atalho de teclado</a>). Ele só funciona em páginas <code>youtube.com/watch?v=…</code>.',

  // Privacy
  privTitle: 'Seus dados não saem do navegador, exceto para o seu MeTube.',
  privLead:
    'Todas as chamadas ao MeTube são feitas pelo service worker em segundo plano, nunca pelas páginas que você visita. A página do player é o único arquivo da extensão que as páginas do YouTube podem carregar.',
  permMenus: 'Os menus do botão direito, incluindo o do ícone da extensão.',
  permStorage: 'Salvar as configurações e guardar o último erro para mostrá-lo na janela.',
  permScripting:
    'Ler os links da guia atual e abrir o player nela, somente depois que você clica em algo da extensão ou usa o atalho.',
  permNotif: 'As notificações de resultado, quando o navegador as mostra.',
  permDnr:
    'A regra que adiciona as suas credenciais às solicitações de vídeo do player. Ao contrário de <code>declarativeNetRequest</code>, ela só atua nos hosts que você autorizou e não acrescenta nenhum aviso na instalação.',
  permYoutube:
    'O botão de download nos vídeos do YouTube e o progresso no título da guia, presentes em todas as páginas do YouTube; ler os links delas e abrir o player ali. As páginas do YouTube nunca recebem o endereço do seu MeTube nem as suas credenciais.',
  permHostName: 'O host do seu MeTube',
  permHost: 'Opcional, solicitada ao conectar. Enviar solicitações ao MeTube.',
  permGithub:
    'A página de configurações pergunta qual é a versão mais recente quando você a abre e baixa os arquivos quando você clica em <b>Atualizar</b>. Nada das suas configurações é enviado, e nenhuma permissão é necessária.',

  // Development
  devTitle: 'JavaScript puro. Clone, carregue, modifique.',
  devLead:
    'Sem etapa de build, sem dependências para instalar. A única biblioteca, <a href="https://github.com/muxinc/media-chrome">Media Chrome</a>, para o player, está incluída no repositório (o Manifest V3 não permite carregar código da internet). Os testes precisam do Node 22+.',
  devRunTitle: 'Testar e gerar o zip',
  devRunText:
    'O workflow de CI executa os testes e gera o zip a cada pull request e a cada push para <code>main</code>. O zip fica anexado à execução por 14 dias, para experimentar uma mudança antes de ela ser publicada.',
  devReleaseTitle: 'Publicar uma versão',
  devReleaseText:
    'Uma versão é um pull request: ele move as linhas <code>Unreleased</code> do <code>CHANGELOG.md</code> para uma nova versão, definida em <code>package.json</code> e <code>manifest.json</code>. Depois do merge em <code>main</code>, o workflow Release cria a tag, publica uma release no GitHub com essa seção como notas e anexa o zip e a soma de verificação SHA-256.',
  devTreeTitle: 'Onde fica cada coisa',
  treeBackground: 'entrada do service worker: registra os listeners, encaminha as mensagens',
  treeSw: 'menus, envio, estado dos downloads, avisos, solicitações do player, a regra de autenticação',
  treeLib: 'configurações, formatos, i18n, modelo do menu, cliente da API do MeTube, histórico, URLs do YouTube',
  treeContent: 'no YouTube: o botão de download, o título da guia e o iframe do player',
  treeOverlay: 'a página do player mostrada nesse iframe',
  treeUi: 'janela da barra de ferramentas, página de configurações, visual compartilhado',
  treeLocales: 'as mensagens, uma pasta por idioma (inglês por padrão)',
  treeVendor: 'Media Chrome (MIT) e a fonte Archivo (OFL), sem modificações',
  treeTests: 'tratamento de URLs, busca no histórico, menus, mensagens, o manifest, este site',
  treeDocs: 'este site (GitHub Pages)',

  // Legal notice
  legalTitle: 'Quem publica esta página, quem a hospeda e o que ela sabe sobre você: muito pouco.',
  legalPubName: 'Responsável pela publicação',
  legalPub:
    'Steeve Pommier, pessoa física, sem fins comerciais: a extensão e esta página são gratuitas, não exibem anúncios e não vendem nada. Contato: as <a href="https://github.com/CostardRouge/metube-extension/issues">issues</a> do repositório.',
  legalHostName: 'Hospedagem',
  legalHost:
    'GitHub Pages: GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, Estados Unidos, <a href="https://github.com">github.com</a>. Como qualquer serviço de hospedagem, o GitHub trata o seu endereço IP para entregar a página: consulte a <a href="https://docs.github.com/pt/site-policy/privacy-policies/github-general-privacy-statement">declaração de privacidade do GitHub</a>.',
  legalMeasureName: 'Medição de audiência',
  legalMeasure:
    'As visitas a esta página são contadas com o <a href="https://umami.is">Umami</a>, hospedado pelo próprio responsável pela publicação em <code>insight.steevepommier.com</code>: nenhum terceiro recebe os dados, e nada é usado para publicidade. Para cada visita: a página vista (o endereço, sem parâmetros nem fragmento), o site de onde você veio, o navegador, o sistema operacional, o tipo de dispositivo, o tamanho da tela, o idioma e o país, deduzido do seu endereço IP, que não é armazenado. Nenhum cookie, portanto nenhum aviso de consentimento; nenhum evento, nada que identifique você pelo nome ou siga você de um site para outro. As visitas só são contadas em <code>costardrouge.github.io</code>. A extensão em si não mede nada.',
  legalDeclineName: 'Recusar',
  legalDecline:
    'O contador nem sequer é carregado, e nada é enviado, quando o seu navegador envia <i>Do Not Track</i> ou <i>Global Privacy Control</i>, ou quando você o desativa abaixo; essa escolha fica guardada neste navegador com a chave <code>umami.disabled</code>.',
  legalDeviceName: 'No seu dispositivo',
  legalDevice:
    'A página também pede à API do GitHub o número da versão mais recente e guarda o idioma que você escolher no armazenamento local do navegador, com a chave <code>lang</code>, somente no seu dispositivo.',
  legalMetubeName: 'MeTube',
  legalMetube:
    'O <a href="https://github.com/alexta69/metube">MeTube</a>, o servidor que baixa e guarda os vídeos, foi criado por <a href="https://github.com/alexta69">alexta69</a> e é desenvolvido com seus colaboradores, sob a <a href="https://github.com/alexta69/metube/blob/master/LICENSE">licença AGPL-3.0</a>. Sem ele, esta extensão não teria nada para fazer: ela é uma ferramenta separada, que complementa o MeTube e não faz parte desse projeto.',
  legalLicenceName: 'Licença',
  legalLicence:
    'A extensão e esta página são software livre sob a <a href="https://github.com/CostardRouge/metube-extension/blob/main/LICENSE">licença MIT</a>; a fonte, Archivo, sob a <a href="https://github.com/CostardRouge/metube-extension/blob/main/docs/fonts/LICENSE">SIL Open Font License</a>.',

  legalFilmsName: 'Filmes nas capturas',
  legalFilms:
    'Big Buck Bunny, Caminandes 3: Llamigos, Cosmos Laundromat, Glass Half, Spring e Tears of Steel, © Blender Foundation e Blender Studio, publicados em <a href="https://video.blender.org">video.blender.org</a> sob uma licença Creative Commons Atribuição; mostrados em imagens estáticas e trechos curtos, recortados.',

  // Footer
  footTagline: 'para o Chrome, por CostardRouge.',
  footReleases: 'Versões',
  footIssues: 'Issues',
  footMetube: 'MeTube, por alexta69',
  footLegal: 'Aviso legal',

  // Audience switch (legal notice), built by site.js
  audienceOff: 'Esta cópia da página não conta visitas.',
  audienceSignal:
    'O seu navegador pede para não ser rastreado (Do Not Track ou Global Privacy Control): o contador não é carregado, as suas visitas não são contadas.',
  audienceNoStorage:
    'As suas visitas são contadas, de forma anônima. Este navegador não guarda dados de sites, então a escolha não pode ser mantida: envie Do Not Track ou Global Privacy Control para interromper a contagem.',
  audienceDeclined: 'As suas visitas não são contadas neste navegador: o contador não é carregado.',
  audienceCounted: 'As suas visitas são contadas, de forma anônima, neste navegador.',
  audienceStop: 'Parar de contar minhas visitas',
  audienceResume: 'Voltar a contar minhas visitas',
  footNote:
    'Esta página também é HTML, CSS e JavaScript puros, servidos a partir da pasta <code>docs/</code> do repositório. Sem vínculo com o YouTube nem com o Google.',
  copy: 'Copiar',
};
