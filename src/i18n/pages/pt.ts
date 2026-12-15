import type { LocalePagesDictionary } from "@/i18n/types";

export const PT_PAGES: LocalePagesDictionary = {
  stepBadgePrefix: "PASSO",
  home: {
    metaTitle: "Converter MP3 para MIDI Grátis Online — Ilimitado, Local e Sem Cadastro",
    metaDescription:
      "Converta áudios MP3 e WAV em arquivos MIDI (.mid) padrão grátis direto no navegador. Com corte de trecho, gravação por microfone, Piano Roll e zero envios ao servidor.",
    h1: "Conversor Grátis de MP3 para MIDI Online",
    subtitle:
      "Carregue um MP3 ou WAV, grave pelo microfone, corte o trecho desejado, visualize as notas no Piano Roll e baixe um arquivo .mid padrão.",
    howKicker: "01 / COMO FUNCIONA",
    howHeading: "Converta MP3 para MIDI no navegador em 3 passos",
    steps: [
      {
        title: "Carregue um áudio ou grave pelo microfone",
        desc: "Arraste arquivos MP3, WAV, M4A, FLAC ou OGG, ou cantarole diretamente no microfone. Nada é enviado para servidores.",
      },
      {
        title: "Corte o trecho e escolha a precisão",
        desc: "Use o recorte de áudio para isolar de 15 a 120 segundos de melodia limpa e escolha entre Limpo, Equilibrado ou Detalhado.",
      },
      {
        title: "Ouça no Piano Roll e baixe o .mid",
        desc: "Confira altura e ritmo com o sintetizador embutido e baixe seu arquivo .mid padrão em um clique.",
      },
    ],
    casesKicker: "02 / MELHORES RESULTADOS E LIMITES",
    casesHeading: "Quais áudios funcionam melhor na conversão para MIDI?",
    bestTitle: "Melhores fontes de áudio",
    bestPoints: [
      "Piano solo, piano elétrico, violão dedilhado e linhas vocais limpas",
      "Ideias musicais cantaroladas e gravadas no celular",
      "Stems isolados de piano, baixo ou voz extraídos por separação de faixas",
      "Arquivos WAV sem perda ou MP3 nítidos a partir de 192 kbps",
    ],
    limitsTitle: "Limitações honestas",
    limitsPoints: [
      "Mixagens completas com bateria, baixo, voz e guitarra juntas podem gerar notas extras",
      "Reverb muito forte ou ruído de fundo reduz a precisão do ataque das notas",
      "Funciona apenas com arquivos locais (não extrai links do YouTube ou Spotify)",
      "Converta apenas áudios sobre os quais você possua direitos ou permissão",
    ],
    faqs: [
      {
        question: "O MP3toMIDI.cc é realmente 100% grátis e sem limite oculto?",
        lead: "Sim, o conversor de MP3 para MIDI e todas as 10 ferramentas são 100% grátis e ilimitados.",
        body: "Não pedimos cadastro, cartão nem assinatura, e os arquivos .mid baixados vêm sem marca d'água ou restrições.",
      },
      {
        question: "Meus arquivos de áudio são enviados para algum servidor?",
        lead: "Não, seu áudio nunca sai do seu dispositivo.",
        body: "A decodificação, o corte, a transcrição por IA open-source e a criação do .mid acontecem integralmente na memória do navegador.",
      },
      {
        question: "Qual é a precisão ao converter uma música MP3 completa para MIDI?",
        lead: "A precisão é alta em instrumentos solo e voz limpa, e aproximada em mixagens densas.",
        body: "Para resultados mais limpos, corte um trecho de 15 a 120 segundos ou use um stem isolado de piano ou vocal.",
      },
      {
        question: "Onde posso abrir o arquivo .mid baixado?",
        lead: "Em qualquer DAW (programa de produção musical) ou aplicativo de piano.",
        body: "Importe no FL Studio, Ableton Live, Logic Pro, GarageBand ou Cubase para trocar de instrumento virtual, ou abra no MuseScore e Synthesia para estudar.",
      },
      {
        question: "Por que a prévia MIDI soa diferente do meu MP3 original?",
        lead: "Porque MIDI guarda instruções musicais (altura, duração e tempo), não o áudio gravado.",
        body: "O sintetizador leve do navegador serve para conferir as notas; na sua DAW você pode aplicar qualquer timbre de piano, cordas ou guitarra.",
      },
    ],
  },

  tools: {
    "wav-to-midi": {
      metaTitle: "Converter WAV para MIDI Grátis Online — Sem Perdas, Local e Sem Cadastro",
      metaDescription:
        "Converta gravações WAV (PCM) sem compressão em arquivos MIDI (.mid) grátis no navegador. Com cortador de onda, Piano Roll e zero envios ao servidor.",
      h1: "Conversor Grátis de WAV para MIDI Online",
      subtitle:
        "Converta gravações WAV PCM sem perda (também aceita MP3) em arquivos .mid editáveis localmente no navegador com prévia em Piano Roll.",
      ctaLabel: "Escolher arquivo WAV / áudio",
      stepsKicker: "01 / ETAPAS DE CONVERSÃO",
      stepsHeading: "Converta WAV de alta fidelidade para MIDI em 3 passos",
      steps: [
        {
          title: "Carregue seu arquivo WAV PCM",
          desc: "Arraste um WAV de 16 ou 24 bits (ou MP3). Mesmo arquivos grandes abrem na hora, sem tempo de upload.",
        },
        {
          title: "Selecione o trecho melódico ideal",
          desc: "Isole de 15 a 120 segundos limpos com o recorte de áudio para acelerar a detecção e evitar notas indesejadas.",
        },
        {
          title: "Confira no Piano Roll e baixe o .mid",
          desc: "Ouça a transcrição no navegador e salve um arquivo .mid pronto para sua DAW.",
        },
      ],
      table: {
        kicker: "02 / COMPARATIVO DE FORMATOS",
        heading: "WAV vs MP3 na conversão para MIDI",
        columns: ["Critério", "WAV (PCM sem compressão)", "MP3 (compressão com perda)"],
        rows: [
          ["Ataque e harmônicos", "Preserva transientes e harmônicos originais intactos", "Bitrates baixos suavizam agudos e ataques"],
          ["Tamanho por minuto", "~10 MB (44,1 kHz, 16 bits)", "~1 a 1,5 MB (128–192 kbps)"],
          ["Processamento local", "100% no navegador, sem espera de upload", "100% no navegador, sem espera de upload"],
          ["Melhor uso", "Stems de DAW, gravações de estúdio, transcrição precisa", "Trechos de músicas comuns, gravações de celular"],
        ],
      },
      faqs: [
        {
          question: "Por que o WAV gera um MIDI mais limpo que um MP3 de baixa qualidade?",
          lead: "O formato WAV PCM preserva cada transiente e harmônico sem artefatos de compressão.",
          body: "Isso ajuda a IA local a detectar com mais exatidão o início e o fim de cada nota em piano e violão.",
        },
        {
          question: "Arquivos WAV grandes demoram muito para processar?",
          lead: "Não há tempo de envio pela internet, pois o arquivo é lido direto da sua máquina.",
          body: "Ao cortar um trecho de 15 a 120 segundos, a transcrição leva apenas alguns segundos na maioria dos navegadores.",
        },
        {
          question: "Posso enviar um MP3 nesta página de WAV para MIDI?",
          lead: "Sim, o motor aceita WAV, MP3, FLAC, M4A e OGG normalmente.",
          body: "Você não precisa trocar de página para converter outros formatos compatíveis.",
        },
      ],
    },

    "audio-to-midi": {
      metaTitle: "Converter Áudio para MIDI Grátis Online — MP3, WAV, M4A, FLAC e Voz",
      metaDescription:
        "Transcreva arquivos MP3, WAV, M4A, FLAC, OGG ou gravações de microfone em MIDI (.mid) grátis direto no navegador. 100% local e sem cadastro.",
      h1: "Conversor Grátis de Áudio para MIDI Online",
      subtitle:
        "Transcreva MP3, WAV, M4A, FLAC, OGG ou áudio do microfone em arquivos .mid editáveis com IA local no navegador.",
      stepsKicker: "01 / ETAPAS DE TRANSCRIÇÃO",
      stepsHeading: "Transcreva qualquer áudio compatível para MIDI em 3 passos",
      steps: [
        {
          title: "Carregue o áudio ou grave no microfone",
          desc: "Use gravações de voz do celular (M4A), arquivos FLAC/WAV sem perda, MP3 ou capture sua ideia ao vivo.",
        },
        {
          title: "Recorte o trecho e ajuste a precisão",
          desc: "Escolha o melhor trecho no recorte de áudio e selecione Limpo, Equilibrado ou Detalhado.",
        },
        {
          title: "Exporte o .mid para sua DAW",
          desc: "Revise no Piano Roll e abra o .mid no FL Studio, Logic Pro, Ableton Live ou GarageBand.",
        },
      ],
      table: {
        kicker: "02 / FORMATOS COMPATÍVEIS",
        heading: "Formatos de áudio suportados no navegador",
        columns: ["Formato", "Origem comum", "Compatibilidade no navegador"],
        rows: [
          ["MP3 (.mp3)", "Músicas, bases, podcasts", "Suporte nativo em todos os navegadores"],
          ["WAV (.wav)", "Exportações de DAW, gravadores digitais", "Decodificação sem perda em todos os navegadores"],
          ["M4A / AAC", "Gravador do iPhone, notas de voz no celular", "Compatível com Chrome, Edge e Safari"],
          ["FLAC / OGG", "Bibliotecas sem perda, áudios open-source", "Suporte direto nos navegadores modernos"],
        ],
      },
      faqs: [
        {
          question: "Consigo converter uma nota de voz do celular (M4A) em MIDI?",
          lead: "Sim, basta soltar o arquivo M4A ou gravar diretamente na aba Gravar microfone.",
          body: "Melodias cantaroladas sem acompanhamento costumam gerar notas muito limpas para compor.",
        },
        {
          question: "O conversor separa voz e instrumentos em faixas MIDI diferentes?",
          lead: "Ele exporta uma faixa MIDI polifônica unificada.",
          body: "Para músicas completas, vale separar primeiro o stem de piano ou vocal antes de converter.",
        },
        {
          question: "Existe limite diário de conversões?",
          lead: "Não há nenhum limite diário nem exigência de conta.",
          body: "Como tudo roda localmente no seu navegador, você pode usar quantas vezes precisar.",
        },
      ],
    },

    "midi-player": {
      metaTitle: "Player MIDI Online Grátis — Ouvir .mid com Piano Roll e Sem DAW",
      metaDescription:
        "Reproduza qualquer arquivo .mid ou .midi direto no navegador com sintetizador embutido e Piano Roll em tela cheia. 100% grátis, local e sem cadastro.",
      h1: "Player MIDI Online Grátis",
      subtitle:
        "Reproduza qualquer arquivo .mid no navegador com sintetizador instantâneo e visualização completa no Piano Roll — sem instalar nenhuma DAW.",
      stepsKicker: "01 / COMO USAR",
      stepsHeading: "Reproduza arquivos MIDI online em 3 passos",
      steps: [
        {
          title: "Solte seu arquivo .mid ou .midi",
          desc: "Todas as faixas e eventos de nota são carregados instantaneamente no navegador.",
        },
        {
          title: "Veja todas as notas no Piano Roll",
          desc: "O enquadramento automático exibe toda a extensão das notas sem precisar rolar verticalmente.",
        },
        {
          title: "Dê play e ajuste o volume",
          desc: "Ouça na hora com o sintetizador web embutido e avance pela linha do tempo.",
        },
      ],
      table: {
        kicker: "02 / QUANDO USAR",
        heading: "Por que usar um Player MIDI no navegador",
        columns: ["Situação", "Problema comum", "Vantagem do player online"],
        rows: [
          ["Conferir um .mid baixado", "Windows e macOS não tocam .mid nativamente", "Prévia sonora imediata em menos de 1 segundo"],
          ["Organizar packs de MIDI", "Abrir uma DAW pesada só para testar cansa", "Navegue e ouça notas rapidamente no Piano Roll"],
          ["Aulas e estudo musical", "Computadores da escola ou celular sem DAW", "Basta abrir a página e reproduzir localmente"],
        ],
      },
      faqs: [
        {
          question: "Por que meu computador não toca som quando abro um arquivo .mid?",
          lead: "Porque o MIDI contém apenas instruções musicais e precisa de um sintetizador para virar som.",
          body: "Sistemas modernos removeram o sintetizador MIDI padrão, mas este player traz um sintetizador embutido no navegador.",
        },
        {
          question: "Ele reproduz arquivos MIDI com várias faixas?",
          lead: "Sim, todas as faixas de notas são mescladas para reprodução imediata e exibidas no Piano Roll.",
          body: "É ideal para conferir arranjos de piano, progressões de acordes e melodias rapidamente.",
        },
        {
          question: "Posso converter o MIDI em MP3 ou partitura depois de ouvir?",
          lead: "Sim, use as ferramentas MIDI para MP3 ou Partituras no menu superior.",
          body: "Todas funcionam grátis e localmente no navegador.",
        },
      ],
    },

    "bpm-finder": {
      metaTitle: "Detector de BPM Grátis Online — Descobrir Tempo, Metrônomo e Tom",
      metaDescription:
        "Descubra o BPM exato, meio/dobro de tempo e tonalidade de qualquer MP3 ou WAV grátis no navegador. Inclui metrônomo sincronizado e Tap Tempo manual.",
      h1: "Detector de BPM Grátis Online",
      subtitle:
        "Descubra o andamento (BPM), meio/dobro de tempo e o tom de qualquer MP3 ou WAV localmente no navegador, com metrônomo e Tap Tempo.",
      stepsKicker: "01 / COMO MEDIR",
      stepsHeading: "Descubra o BPM exato de uma música em 3 passos",
      steps: [
        {
          title: "Carregue seu arquivo MP3 ou WAV",
          desc: "A análise DSP roda 100% no navegador e detecta os picos de batida sem enviar o arquivo.",
        },
        {
          title: "Veja BPM inteiro, decimal e meio/dobro",
          desc: "Confira o BPM arredondado, BPM preciso com casa decimal, indicação de andamento e referências de 0,5× / 2×.",
        },
        {
          title: "Valide com metrônomo ou Tap Tempo",
          desc: "Ative o clique do metrônomo sobre a música ou bata o ritmo manualmente para confirmar o compasso.",
        },
      ],
      table: {
        kicker: "02 / REFERÊNCIA POR ESTILO",
        heading: "Faixas típicas de BPM por gênero musical",
        columns: ["Gênero musical", "Faixa comum de BPM", "Uso frequente"],
        rows: [
          ["Hip-Hop / Lo-Fi / R&B", "70 – 95 BPM", "Beats de rap, batidas relaxantes, baladas"],
          ["Pop / Sertanejo / MPB", "95 – 128 BPM", "Sucessos de rádio, violão e voz, vídeos curtos"],
          ["House / EDM / Techno", "120 – 135 BPM", "Sets de DJ, pistas, playlists de treino"],
          ["Drum & Bass / Trap acelerado", "140 – 175 BPM", "Eletrônica energética e batidas em double-time"],
        ],
      },
      faqs: [
        {
          question: "Por que o detector às vezes mostra metade ou o dobro do BPM que eu sinto?",
          lead: "Em estilos como trap, rock ou eletrônica, tanto o tempo simples quanto o dobrado são musicalmente válidos.",
          body: "Por isso exibimos sempre o meio-tempo e o dobro junto ao resultado, além do metrônomo para você escolher na hora.",
        },
        {
          question: "Para que serve o controle de velocidade (0,5× a 1,5×)?",
          lead: "Permite ouvir a música mais lenta ou mais rápida vendo o novo BPM recalculado ao vivo.",
          body: "Muito útil para DJs, remixes e músicos que querem estudar um trecho em andamento reduzido.",
        },
        {
          question: "Minha música é enviada para algum servidor na análise?",
          lead: "Não, toda a medição de BPM ocorre localmente no seu navegador.",
          body: "Você pode analisar demos inéditas com privacidade total.",
        },
      ],
    },

    "key-finder": {
      metaTitle: "Detector de Tom Musical Grátis Online — Tonalidade, Escala e Camelot",
      metaDescription:
        "Descubra o tom (maior/menor), relativo, código Camelot para DJs, 7 notas da escala e cromagrama de qualquer MP3 ou WAV grátis no navegador.",
      h1: "Detector de Tom Musical (Tonalidade) Grátis",
      subtitle:
        "Detecte o tom da música, relativo maior/menor, código Camelot, notas da escala e cromagrama de 12 notas localmente no navegador.",
      stepsKicker: "01 / COMO ANALISAR",
      stepsHeading: "Descubra o tom e a escala de uma música em 3 passos",
      steps: [
        {
          title: "Carregue um arquivo MP3 ou WAV",
          desc: "O navegador extrai localmente a energia das 12 classes de altura (cromagrama) da faixa.",
        },
        {
          title: "Confira tom principal, relativo e Camelot",
          desc: "Veja a tonalidade mais provável, o relativo maior/menor e os tons compatíveis para mixagem harmônica.",
        },
        {
          title: "Use as 7 notas da escala ou configure o Auto-Tune",
          desc: "Aplique o tom e as 7 notas exibidas diretamente em solos, composições ou correção vocal.",
        },
      ],
      table: {
        kicker: "02 / GUIA CAMELOT",
        heading: "Tonalidades comuns e roda Camelot para mixagem harmônica",
        columns: ["Tom (Maior / Relativo Menor)", "Código Camelot", "Tons compatíveis vizinhos"],
        rows: [
          ["C Maior / A Menor (Dó / Lá menor)", "8B / 8A", "7B (F) · 9B (G) · 8A (Am)"],
          ["G Maior / E Menor (Sol / Mi menor)", "9B / 9A", "8B (C) · 10B (D) · 9A (Em)"],
          ["D Maior / B Menor (Ré / Si menor)", "10B / 10A", "9B (G) · 11B (A) · 10A (Bm)"],
          ["F Maior / D Menor (Fá / Ré menor)", "7B / 7A", "6B (Bb) · 8B (C) · 7A (Dm)"],
          ["Eb Maior / C Menor (Mi♭ / Dó menor)", "5B / 5A", "4B (Ab) · 6B (Bb) · 5A (Cm)"],
        ],
      },
      faqs: [
        {
          question: "O que é o código Camelot (ex.: 8B ou 8A)?",
          lead: "É um sistema numérico usado por DJs e produtores para mixar músicas sem choque harmônico.",
          body: "Faixas com o mesmo código, ±1 número (8B→9B) ou a troca A↔B no mesmo número (8B↔8A) combinam perfeitamente.",
        },
        {
          question: "Por que o tom relativo (como Dó Maior e Lá Menor) aparece junto?",
          lead: "Porque um tom maior e seu relativo menor compartilham exatamente as mesmas 7 notas.",
          body: "Mostrar ambos ajuda você a confirmar rapidamente se a música tem caráter mais alegre (maior) ou melancólico (menor).",
        },
        {
          question: "Como usar o resultado no Auto-Tune ou Melodyne?",
          lead: "Selecione a tônica e o modo (Maior ou Menor) detectados no campo Scale do plugin.",
          body: "Assim a afinação vocal respeitará as 7 notas corretas da escala da música.",
        },
      ],
    },

    "chord-detector": {
      metaTitle: "Detector de Acordes Grátis Online — Cifras ao Vivo, Piano e Exportar .mid",
      metaDescription:
        "Descubra os acordes de qualquer música MP3 ou WAV grátis no navegador. Acompanhe com teclado de piano ao vivo, 0,5×, transposição (capotraste) e exportação .mid.",
      h1: "Detector de Acordes Grátis Online",
      subtitle:
        "Detecte a progressão de acordes de qualquer MP3 ou WAV localmente, com teclado de piano sincronizado, velocidade lenta, transposição (±6 semitons) e exportação .mid.",
      stepsKicker: "01 / COMO TIRAR ACORDES",
      stepsHeading: "Descubra e toque os acordes de uma música em 3 passos",
      steps: [
        {
          title: "Carregue sua música MP3 ou WAV",
          desc: "A análise local extrai a linha do tempo de tríades maiores e menores junto com o tom e o BPM.",
        },
        {
          title: "Acompanhe no piano com velocidade lenta e loop",
          desc: "Veja o acorde atual e o próximo em destaque ao vivo, use 0,5×, repita trechos difíceis e transponha em até ±6 semitons.",
        },
        {
          title: "Copie as cifras ou exporte a faixa .mid",
          desc: "Copie a sequência de acordes com minutagem ou baixe um arquivo .mid pronto para usar na sua DAW.",
        },
      ],
      table: {
        kicker: "02 / PROGRESSÕES CLÁSSICAS",
        heading: "Progressões de acordes mais comuns no Pop, Rock e MPB",
        columns: ["Progressão (em Dó Maior)", "Graus harmônicos", "Clima e estilos"],
        rows: [
          ["C – G – Am – F", "I – V – vi – IV", "Progressão universal de pop, sertanejo e baladas"],
          ["Am – F – C – G", "vi – IV – I – V", "Acústico emotivo, rock alternativo e violão"],
          ["F – G – Em – Am", "IV – V – iii – vi", "Melodia marcante muito usada em pop e trilhas"],
          ["Dm – G – C – Am", "ii – V – I – vi", "Cadência suave de MPB, R&B e jazz pop"],
        ],
      },
      faqs: [
        {
          question: "Para que serve a transposição de ±6 semitons?",
          lead: "Permite adaptar as cifras instantaneamente para o uso de capotraste no violão ou para o seu tom de voz.",
          body: "Os cartões da linha do tempo, o teclado de piano e o arquivo .mid exportado acompanham a transposição ao vivo.",
        },
        {
          question: "O que vem dentro do arquivo 'Exportar acordes .mid'?",
          lead: "Uma faixa MIDI padrão contendo as tríades detectadas no tempo e BPM da música.",
          body: "Arraste para o FL Studio, Logic, Ableton ou GarageBand para ter uma base de piano ou pad pronta na hora.",
        },
        {
          question: "Posso repetir apenas um trecho difícil para treinar?",
          lead: "Sim, ative 'Repetir trecho' e reduza a velocidade para 0,5× ou 0,75×.",
          body: "Ao clicar em qualquer acorde da grade, o player entra em loop automático naquele segmento.",
        },
      ],
    },

    "midi-to-mp3": {
      metaTitle: "Converter MIDI para MP3 Grátis Online — MP3 e WAV Sem Cadastro",
      metaDescription:
        "Converta arquivos MIDI (.mid) em áudio MP3 de 128 kbps e WAV sem perda grátis direto no navegador. Sintetizador de piano local e zero envios.",
      h1: "Conversor Grátis de MIDI para MP3 Online",
      subtitle:
        "Sintetize qualquer arquivo .mid com piano embutido no navegador e baixe áudio MP3 (128 kbps) e WAV sem perda na hora.",
      stepsKicker: "01 / ETAPAS DE CONVERSÃO",
      stepsHeading: "Transforme MIDI em áudio MP3 e WAV em 3 passos",
      steps: [
        {
          title: "Escolha seu arquivo .mid",
          desc: "Arraste qualquer arquivo MIDI padrão. Sem filas de servidor nem cobranças por tamanho.",
        },
        {
          title: "Síntese local de piano e codificação MP3",
          desc: "O sintetizador do navegador renderiza todas as notas e gera automaticamente MP3 (128 kbps) e WAV sem perda.",
        },
        {
          title: "Ouça a prévia e faça o download",
          desc: "Escute direto na página e baixe o arquivo .mp3 ou .wav com um clique.",
        },
      ],
      table: {
        kicker: "02 / FORMATOS DE SAÍDA",
        heading: "MIDI para MP3 vs MIDI para WAV: qual escolher?",
        columns: ["Formato", "Tamanho aproximado", "Uso recomendado"],
        rows: [
          ["MIDI (.mid)", "~1 a 50 KB", "Edição em DAW, prática no Synthesia, partitura no MuseScore"],
          ["MP3 (128 kbps)", "~1 MB / min", "Enviar no WhatsApp ou e-mail, ouvir no celular, demos rápidas"],
          ["WAV (PCM 16 bits)", "~5 MB / min", "Importar sem perda em editores de vídeo ou mixagens"],
        ],
      },
      faqs: [
        {
          question: "Por que o MP3 convertido toca com som de piano?",
          lead: "Usamos um sintetizador de piano leve para converter em segundos sem baixar bancos de som de centenas de MB.",
          body: "Se quiser timbres de orquestra, bateria ou guitarra, abra o arquivo .mid na sua DAW com seus instrumentos virtuais.",
        },
        {
          question: "Posso colocar título, artista e capa no MP3 gerado?",
          lead: "Sim, abra o MP3 no nosso Editor de Tags MP3 para adicionar título, artista e capa sem perda de qualidade.",
          body: "Tudo gratuito e processado localmente no navegador.",
        },
        {
          question: "Meu arquivo MIDI vai para algum servidor?",
          lead: "Não, tanto a síntese quanto a codificação LAME MP3 acontecem 100% no seu navegador.",
          body: "Suas composições permanecem totalmente privadas.",
        },
      ],
    },

    "midi-to-sheet-music": {
      metaTitle: "Converter MIDI para Partitura Grátis Online — Claves Sol/Fá, PDF e MusicXML",
      metaDescription:
        "Visualize arquivos MIDI (.mid) como partitura de piano (claves de Sol e Fá) grátis no navegador. Ouça acompanhando, imprima em PDF ou exporte MusicXML.",
      h1: "Conversor Grátis de MIDI para Partitura Online",
      subtitle:
        "Visualize qualquer arquivo .mid em partitura de piano com claves de Sol e Fá, ouça acompanhando, imprima em PDF ou exporte MusicXML para o MuseScore.",
      stepsKicker: "01 / COMO GERAR PARTITURA",
      stepsHeading: "Transforme MIDI em partitura imprimível em 3 passos",
      steps: [
        {
          title: "Carregue seu arquivo .mid / .midi",
          desc: "As notas são divididas automaticamente no Dó central (C4) entre mão direita (clave de Sol) e esquerda (clave de Fá).",
        },
        {
          title: "Ajuste o zoom e ouça acompanhando",
          desc: "Amplie a partitura para leitura confortável e toque no sintetizador embutido para conferir cada compasso.",
        },
        {
          title: "Imprima em PDF ou exporte MusicXML",
          desc: "Salve como PDF pelo navegador ou baixe um arquivo .musicxml editável para o MuseScore.",
        },
      ],
      table: {
        kicker: "02 / OPÇÕES DE EXPORTAÇÃO",
        heading: "Imprimir PDF vs exportar MusicXML",
        columns: ["Formato de saída", "Permite editar depois?", "Ideal para"],
        rows: [
          ["Imprimir / Salvar PDF", "Layout fixo pronto para imprimir", "Estudantes de piano, leitura rápida em tablet ou papel"],
          ["MusicXML (.musicxml)", "100% editável (notas, dedilhado, letra)", "Usuários de MuseScore, Sibelius, Finale e Dorico"],
          ["Visualização online", "Zoom e reprodução instantâneos", "Conferir rapidamente um MIDI sem instalar programas"],
        ],
      },
      faqs: [
        {
          question: "Quais programas abrem o arquivo MusicXML exportado?",
          lead: "Praticamente todos os editores profissionais de partitura.",
          body: "Você pode abrir e editar livremente no MuseScore (gratuito), Dorico, Sibelius, Finale e Guitar Pro.",
        },
        {
          question: "Posso transformar um MP3 em partitura?",
          lead: "Sim, em dois passos gratuitos: primeiro converta MP3 para MIDI na página inicial e depois carregue o .mid aqui.",
          body: "As duas etapas rodam localmente no navegador, sem cadastro.",
        },
        {
          question: "Vale a pena refinar peças complexas no MuseScore?",
          lead: "Sim, gravações MIDI ao vivo têm pequenas variações de tempo que ficam perfeitas após um ajuste rápido em MusicXML.",
          body: "Use esta página para gerar o rascunho imediato e refine a edição final no MuseScore se desejar.",
        },
      ],
    },

    "mp3-to-sheet-music": {
      metaTitle: "Conversor Grátis de MP3 para Partitura Online — PDF, MusicXML e MIDI",
      metaDescription:
        "Transcreva MP3, WAV, M4A ou gravações de microfone diretamente em partitura de piano interativa no navegador. 100% grátis, sem cadastro, PDF limpo, MusicXML e MIDI.",
      h1: "Conversor Grátis de MP3 para Partitura Online",
      subtitle:
        "Transcreva qualquer MP3, WAV ou melodia gravada no microfone direto para partitura interativa (claves de Sol e Fá) com cursor ao vivo, nomes das notas, PDF limpo, MusicXML, SVG e .mid.",
      stepsKicker: "01 / Áudio para Partitura",
      stepsHeading: "Converta MP3 em partitura imprimível em 3 passos",
      steps: [
        {
          title: "Carregue MP3 / WAV ou grave no microfone",
          desc: "Abra um áudio local ou cantarole uma melodia e recorte o trecho exato de 15–120 segundos.",
        },
        {
          title: "Escolha a precisão e a pauta",
          desc: "Selecione Limpo, Equilibrado ou Detalhado e escolha Piano (Sol e Fá), só Sol ou só Fá.",
        },
        {
          title: "Ouça com cursor ao vivo e exporte PDF / MusicXML / MIDI",
          desc: "Ative os nomes Dó Ré Mi ou C D E e baixe PDF pronto para impressão, .musicxml, .svg ou .mid.",
        },
      ],
      table: {
        kicker: "02 / Configurações recomendadas",
        heading: "Melhores ajustes por instrumento para MP3 em partitura",
        columns: ["Fonte de áudio", "Ajuste recomendado", "Por que funciona melhor"],
        rows: [
          ["Piano solo / teclado", "Equilibrado + Duas mãos", "Separa automaticamente mão direita e esquerda no Dó central (C4)"],
          ["Voz, flauta, violino", "Limpo + só Clave de Sol", "Remove ruídos graves para uma melodia limpa em uma pauta"],
          ["Baixo / violoncelo", "Limpo + só Clave de Fá", "Foca no registro grave sem excesso de linhas suplementares"],
          ["Música completa com banda", "Recortar 15–60 s + modo Limpo", "Isolar um refrão suave ou stem de piano/voz gera partituras mais legíveis"],
        ],
      },
      faqs: [
        {
          question: "Posso converter MP3 em partitura de piano PDF grátis sem criar conta?",
          lead: "Sim, 100% grátis, sem cadastro e sem travar a exportação após 15 segundos.",
          body: "Nossa IA local transcreve o trecho no navegador e libera PDF limpo, MusicXML, SVG e .mid imediatamente.",
        },
        {
          question: "Por que recortar 15–120 segundos antes de gerar a partitura?",
          lead: "Trechos curtos e focados convertem mais rápido e geram partituras muito mais limpas.",
          body: "Pular introduções de bateria evita notas extras na pauta.",
        },
        {
          question: "Posso exibir o nome das notas (Dó Ré Mi) para iniciantes?",
          lead: "Sim, mude \"Notas\" para \"Do Re\" ou \"C D E\" na barra acima da partitura.",
          body: "Os rótulos aparecem ao lado de cada nota e permanecem visíveis no PDF impresso.",
        },
      ],
    },

    "piano-to-midi": {
      metaTitle: "Conversor Grátis de Piano para MIDI Online — 2 Faixas para Synthesia",
      metaDescription:
        "Converta gravações de piano solo (MP3, WAV, M4A ou microfone) em MIDI de 2 faixas (mão direita/esquerda) para Synthesia e DAWs. 100% grátis e local.",
      h1: "Conversor Grátis de Piano para MIDI Online",
      subtitle:
        "Transcreva áudio de piano em MIDI de 2 faixas (mão direita e esquerda) pronto para Synthesia — com Piano Roll bicolor, ponto de divisão ajustável e escuta por mão.",
      stepsKicker: "01 / Transcrição de Piano",
      stepsHeading: "Converta áudio de piano em MIDI de 2 faixas em 3 passos",
      steps: [
        {
          title: "Carregue áudio de piano ou grave no microfone",
          desc: "Abra um MP3, WAV ou M4A de piano solo e recorte exatamente o trecho desejado.",
        },
        {
          title: "Ajuste a divisão das mãos e ouça cada mão",
          desc: "Mão direita em laranja e esquerda em azul: alterne G3, C4 ou E4 ao vivo e pratique em 0,5×–1×.",
        },
        {
          title: "Baixe .mid de 2 faixas para Synthesia ou DAW",
          desc: "Exporte um arquivo .mid padrão de 2 faixas pronto para Synthesia, MuseScore, FL Studio ou Logic Pro.",
        },
      ],
      table: {
        kicker: "02 / MIDI 2 Faixas vs 1 Faixa",
        heading: "Por que usar MIDI de piano em 2 faixas (mão direita e esquerda)?",
        columns: ["Recurso", "MIDI Piano 2 Faixas (aqui)", "MIDI 1 Faixa genérico"],
        rows: [
          ["Synthesia (notas caindo)", "Colore mão direita (Faixa 1) e esquerda (Faixa 2) separadamente", "Todas as notas na mesma cor"],
          ["Ponto de divisão", "Mude G3, C4 ou E4 ao vivo sem refazer a IA", "Sem separação de mãos"],
          ["Escuta por mão", "Ouça só direita ou só esquerda em 0,5×–1×", "Apenas reprodução junta"],
          ["Extensão 88 teclas e velocity", "Filtrado em A0–C8 preservando a dinâmica do toque", "Faixa genérica"],
        ],
      },
      faqs: [
        {
          question: "O arquivo .mid de 2 faixas separa mão direita e esquerda automaticamente no Synthesia?",
          lead: "Sim — grava faixas separadas de Piano Right Hand e Piano Left Hand.",
          body: "Ao abrir no Synthesia, Flowkey ou MuseScore, cada mão aparece com uma cor diferente.",
        },
        {
          question: "Como escolher o ponto de divisão (G3, C4 ou E4)?",
          lead: "Comece no Dó central (C4) e ajuste olhando as cores no Piano Roll.",
          body: "A mudança atualiza as cores e a exportação na hora, sem rodar a IA novamente.",
        },
        {
          question: "A dinâmica (velocity) das teclas é mantida?",
          lead: "Sim, cada nota preserva sua intensidade de toque e duração medidas.",
          body: "Suas nuances suaves e fortes permanecem fiéis no Synthesia ou na DAW.",
        },
      ],
    },

    "vocal-to-midi": {
      metaTitle: "Conversor Grátis de Voz e Cantarolar para MIDI — Monofônico",
      metaDescription:
        "Transforme canto, cantarolar, acapella ou áudios M4A do celular em MIDI monofônico limpo no navegador. Trava monofônica, filtro de respiração e transposição ±12.",
      h1: "Conversor Grátis de Voz e Cantarolar para MIDI",
      subtitle:
        "Cante ou cantarole no microfone — ou carregue um áudio M4A do celular — para extrair melodias .mid monofônicas limpas com filtro de respiração, alcance vocal e transposição.",
      stepsKicker: "01 / Voz para MIDI",
      stepsHeading: "Transforme voz ou cantarolar em MIDI limpo em 3 passos",
      steps: [
        {
          title: "Grave sua voz ou carregue um áudio M4A",
          desc: "Cantarole no microfone ou abra MP3, WAV ou M4A e recorte exatamente a frase vocal.",
        },
        {
          title: "Ative trava monofônica, filtro de respiração e transposição",
          desc: "Remova notas fantasmas (80/140ms) e transponha ±12 semitons ao vivo sem repetir a análise.",
        },
        {
          title: "Ouça e baixe .mid pronto para sua DAW",
          desc: "Arraste a melodia para o FL Studio, Ableton Live, Logic Pro ou GarageBand com qualquer timbre.",
        },
      ],
      table: {
        kicker: "02 / MIDI Vocal Monofônico vs Genérico",
        heading: "Por que o modo vocal monofônico gera melodias muito mais limpas?",
        columns: ["Recurso", "Voz para MIDI (aqui)", "Conversor polifônico genérico"],
        rows: [
          ["Trava monofônica", "Mantém apenas a nota principal mais forte a cada instante", "Cria acordes acidentais com harmônicos da voz"],
          ["Filtro de respiração (80/140ms)", "Remove micro-notas de fôlego e consoantes ao vivo", "Deixa pontinhos soltos antes das frases"],
          ["Alcance Masculino / Feminino", "Filtra em E2–G4, F3–C6 ou E2–C6", "Capta ruído grave do ambiente"],
          ["Transposição instantânea (±12)", "Ajuste semitons ou oitavas antes de baixar o .mid", "Exige transpor manualmente na DAW"],
        ],
      },
      faqs: [
        {
          question: "Posso apenas cantarolar ou assobiar no microfone para gerar MIDI?",
          lead: "Sim — clique em Iniciar gravação, cantarole sua ideia e obtenha um .mid padrão em segundos.",
          body: "Ideal para compositores sem teclado MIDI.",
        },
        {
          question: "Para que servem a trava monofônica e o filtro de respiração?",
          lead: "Eles removem notas fantasmas de respiração e harmônicos vocais em tempo real.",
          body: "Tudo atualiza na hora no Piano Roll sem refazer a transcrição.",
        },
        {
          question: "Funciona com gravações de voz do iPhone (.m4a)?",
          lead: "Sim, aceita .m4a, .mp3 e .wav 100% localmente no navegador.",
          body: "Seus rascunhos vocais nunca são enviados para servidores.",
        },
      ],
    },

    "m4a-to-midi": {
      metaTitle: "Conversor Grátis de M4A para MIDI Online — Áudios do iPhone em .mid",
      metaDescription:
        "Converta arquivos M4A (AAC) e gravações de voz do iPhone direto em notas MIDI (.mid) no navegador. 100% grátis, sem cadastro e sem converter para MP3 antes.",
      h1: "Conversor Grátis de M4A para MIDI Online",
      subtitle:
        "Transforme gravações de voz do iPhone e arquivos M4A (AAC) direto em notas .mid editáveis no navegador, com recorte de trecho e prévia no Piano Roll.",
      ctaLabel: "Escolher M4A / Áudio de Voz",
      stepsKicker: "01 / Áudio de Voz para MIDI",
      stepsHeading: "Converta M4A e gravações do iPhone para MIDI em 3 passos",
      steps: [
        {
          title: "Carregue seu M4A ou gravação do iPhone",
          desc: "No app Gravador do iPhone, toque em Compartilhar → Salvar em Arquivos (ou AirDrop) e solte o .m4a aqui.",
        },
        {
          title: "Recorte ruídos iniciais e escolha a precisão",
          desc: "Remova barulhos de manuseio no início/fim e selecione Limpo, Equilibrado ou Detalhado.",
        },
        {
          title: "Ouça no Piano Roll e baixe o .mid",
          desc: "Importe o arquivo .mid padrão diretamente no GarageBand, Logic Pro, Ableton Live ou FL Studio.",
        },
      ],
      table: {
        kicker: "02 / M4A vs MP3 vs WAV",
        heading: "Por que converter M4A direto para MIDI é melhor que passar por MP3?",
        columns: ["Formato", "Origens comuns", "Nota para transcrição MIDI"],
        rows: [
          ["M4A / AAC (.m4a)", "Gravador do iPhone, Android, exportações Apple", "Decodificação nativa no navegador sem dupla compressão com perda"],
          ["MP3 (.mp3)", "Músicas, playbacks, demos", "Ampla compatibilidade, ligeiramente menos eficiente que AAC"],
          ["WAV (.wav)", "Stems de estúdio e PCM sem compressão", "Máxima nitidez para piano polifônico complexo"],
        ],
      },
      faqs: [
        {
          question: "Como converter uma gravação do Gravador do iPhone (.m4a) em MIDI?",
          lead: "Toque em Compartilhar → Salvar em Arquivos (ou AirDrop) no iPhone e solte o .m4a nesta página.",
          body: "Recorte o trecho limpo e baixe seu .mid padrão em segundos.",
        },
        {
          question: "Preciso converter M4A para MP3 ou WAV antes de gerar o MIDI?",
          lead: "Não — o navegador decodifica M4A (AAC) nativamente no seu dispositivo.",
          body: "Evitar a conversão intermediária para MP3 mantém o áudio mais limpo.",
        },
        {
          question: "O .mid funciona no GarageBand e no Logic Pro?",
          lead: "Sim, é um arquivo SMF (.mid) padrão compatível com todas as DAWs no Mac, iPad e Windows.",
          body: "Basta arrastar para uma faixa de instrumento virtual.",
        },
      ],
    },

    "mp3-tag-editor": {
      metaTitle: "Editor de Tags MP3 Grátis Online — Alterar Metadados e Capa Sem Perda",
      metaDescription:
        "Edite título, artista, álbum, ano, gênero, comentários e imagem de capa de arquivos MP3 grátis no navegador. Salvamento ID3v2.3 100% sem perda e local.",
      h1: "Editor de Tags MP3 Grátis Online",
      subtitle:
        "Edite título, artista, álbum, gênero e capa do álbum dos seus arquivos MP3 direto no navegador — 100% sem perda de áudio e sem envio ao servidor.",
      stepsKicker: "01 / COMO EDITAR",
      stepsHeading: "Edite metadados e capa de MP3 sem perdas em 3 passos",
      steps: [
        {
          title: "Arraste seu arquivo MP3",
          desc: "Os campos existentes de ID3v2.3, ID3v2.4 ou ID3v1 e a capa atual são lidos localmente na hora.",
        },
        {
          title: "Edite as informações e a capa",
          desc: "Altere título, artista, álbum, ano, faixa, gênero, comentários e envie uma capa JPG, PNG ou WebP.",
        },
        {
          title: "Salve e baixe o .mp3 sem perda",
          desc: "Apenas o cabeçalho ID3v2.3 é reescrito; o áudio original permanece intacto bit a bit.",
        },
      ],
      table: {
        kicker: "02 / CAMPOS ID3v2.3 SUPORTADOS",
        heading: "Metadados MP3 e quadros ID3v2 editáveis",
        columns: ["Campo", "Quadro ID3v2", "Onde aparece nos players"],
        rows: [
          ["Título da música", "TIT2", "Apple Music, Windows, Android, iOS e som automotivo"],
          ["Artista / Artista do álbum", "TPE1 / TPE2", "Crédito do intérprete e agrupamento de coletâneas"],
          ["Álbum / Ano / Faixa", "TALB / TYER / TRCK", "Organização do disco e ordem correta (ex.: 1/12)"],
          ["Gênero / Comentário", "TCON / COMM", "Classificação por estilo ou anotações de BPM e tom"],
          ["Capa do álbum", "APIC", "Imagem quadrada JPG/PNG embutida direto no cabeçalho MP3"],
        ],
      },
      faqs: [
        {
          question: "Editar as tags do MP3 reduz a qualidade do áudio?",
          lead: "Não, a edição de tags ID3v2 é 100% sem perdas.",
          body: "Substituímos apenas o cabeçalho de metadados no início do arquivo e copiamos os quadros de áudio originais sem recodificar.",
        },
        {
          question: "Acentos em português (ç, ã, é) funcionam corretamente no Windows e no carro?",
          lead: "Sim, salvamos em ID3v2.3 com codificação Unicode UTF-16, o padrão mais compatível.",
          body: "Os nomes aparecem sem caracteres quebrados no Windows, macOS, iOS, Android, VLC e players automotivos.",
        },
        {
          question: "Qual o tamanho ideal para a imagem de capa do álbum?",
          lead: "Recomendamos uma imagem quadrada JPG ou PNG entre 500×500 e 1000×1000 pixels.",
          body: "Se você enviar uma imagem WebP, o navegador converte automaticamente para JPEG compatível.",
        },
      ],
    },
  },

  legal: {
    about: {
      metaTitle: "Sobre o MP3toMIDI.cc — Ferramentas Grátis de Áudio e MIDI no Navegador",
      metaDescription:
        "Saiba como o MP3toMIDI.cc oferece 10 ferramentas grátis de áudio e MIDI 100% locais no navegador e confira os créditos open-source.",
      kicker: "SOBRE",
      h1: "Sobre o MP3toMIDI.cc",
      intro:
        "O MP3toMIDI.cc é um conjunto 100% gratuito e focado em privacidade de ferramentas de áudio e MIDI no navegador, criado para músicos, produtores independentes, professores e estudantes.",
      sections: [
        {
          heading: "Por que processamento local no navegador?",
          body: "Para eliminar filas, limites ocultos e envio de arquivos para servidores externos, todas as 10 ferramentas foram construídas para rodar integralmente dentro do seu navegador.",
        },
        {
          heading: "Créditos open-source",
          body: "A transcrição de áudio para MIDI utiliza @spotify/basic-pitch (Apache-2.0), a leitura e síntese MIDI utilizam @tonejs/midi e Tone.js (MIT) e a codificação MP3 local usa @breezystack/lamejs (LGPL-3.0).",
        },
      ],
      contactPrompt: "Sugestões, relatos de erro ou parcerias:",
    },
    privacy: {
      metaTitle: "Política de Privacidade — MP3toMIDI.cc",
      metaDescription:
        "Política de Privacidade do MP3toMIDI.cc: todos os arquivos de áudio, MIDI e imagem são processados localmente no navegador e nunca enviados ao servidor.",
      kicker: "PRIVACIDADE",
      h1: "Política de Privacidade",
      updatedLabel: "Última atualização: 2026",
      sections: [
        {
          heading: "1. Zero envio de áudios ou arquivos",
          body: "Todas as ferramentas de conversão e análise funcionam exclusivamente na memória local do seu navegador. Nenhum MP3, WAV, MIDI, gravação de microfone ou imagem de capa é enviado ou armazenado em nossos servidores.",
        },
        {
          heading: "2. Cookies de análise opcionais",
          body: "Carregamos Google Analytics 4, Microsoft Clarity e Ahrefs Analytics somente quando você clica em 'Aceitar' no banner de cookies. Ao escolher 'Apenas essenciais', nenhum script de análise é executado.",
        },
      ],
      contactPrompt: "Dúvidas sobre privacidade:",
    },
    "cookie-policy": {
      metaTitle: "Política de Cookies — MP3toMIDI.cc",
      metaDescription:
        "Como o MP3toMIDI.cc utiliza armazenamento local essencial e cookies de análise opcionais.",
      kicker: "COOKIES",
      h1: "Política de Cookies",
      sections: [
        {
          heading: "1. Armazenamento essencial",
          body: "Guardamos sua escolha do banner de cookies no localStorage do navegador para não exibir o aviso repetidamente. Como não há contas de usuário, não usamos cookies de sessão de login.",
        },
        {
          heading: "2. Cookies opcionais de estatística",
          body: "Ativados apenas se você clicar em 'Aceitar', ajudando a melhorar a estabilidade e o desempenho das ferramentas.",
        },
      ],
      contactPrompt: "Dúvidas sobre cookies:",
    },
    terms: {
      metaTitle: "Termos de Uso — MP3toMIDI.cc",
      metaDescription:
        "Termos de Uso do MP3toMIDI.cc: processamento local, responsabilidade por direitos autorais e aviso de precisão.",
      kicker: "TERMOS",
      h1: "Termos de Uso",
      sections: [
        {
          heading: "1. Direitos autorais e uso legal",
          body: "Você confirma possuir os direitos ou a devida autorização sobre os arquivos de áudio, MIDI ou imagem processados no MP3toMIDI.cc. Converter uma música comercial para MIDI não transfere direitos autorais da obra original.",
        },
        {
          heading: "2. Serviço fornecido 'como está'",
          body: "Todas as ferramentas são oferecidas gratuitamente no estado em que se encontram. Resultados automáticos (notas, BPM, tom e acordes) podem variar em mixagens complexas e servem como apoio criativo e de estudo.",
        },
      ],
      contactPrompt: "Questões jurídicas ou de direitos autorais:",
    },
    contact: {
      metaTitle: "Contato e Direitos Autorais — MP3toMIDI.cc",
      metaDescription:
        "Entre em contato com a equipe do MP3toMIDI.cc para relatar erros, sugerir recursos ou tratar de direitos autorais.",
      kicker: "SUPORTE",
      h1: "Contato e Direitos Autorais",
      intro:
        "Se encontrar algum problema de compatibilidade no navegador, quiser sugerir melhorias ou enviar uma solicitação relacionada a direitos autorais, escreva para o e-mail abaixo.",
      sections: [
        {
          heading: "Aviso de não hospedagem de arquivos",
          body: "O MP3toMIDI.cc fornece apenas ferramentas locais de áudio e MIDI no navegador e não hospeda, armazena nem distribui arquivos de usuários ou conteúdos protegidos de plataformas de streaming.",
        },
      ],
      contactPrompt: "E-mail oficial de contato:",
    },
  },
};
