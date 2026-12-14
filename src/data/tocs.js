const tocs = [
    {
        name: "HomeWorld",
        coordinates: { T: 0, O: 0, C: 0 },
        notes: "Mundo original de Hel e Cia",
        text: "Este é o plano original onde a maioria das histórias do multiverso Hromeu se passa. É a nossa Terra, na nossa dimensão, apenas 597 anos no futuro. Nesta época, a humanidade está dividida em várias raças metahumanas, a magia é presente no dia a dia das pessoas, poderes psíquicos são uma realidade, e a tecnologia é avançada, mesmo sendo um mundo se reconstruindo de uma guerra mundial.\n\n***\n\n #### **Personagens Notórios:**\n\n Nossa! Demais pra listar todos aqui! Mas os principais são Helric, Stella, Lucy, Simjang, Raizzo... e aí vai."
    },
    {
        name: "Gender Swap",
        coordinates: { O: 0, C: -1 },
        notes: "todo mundo com sexo trocado",
        text: "Neste Plano, todas as pessoas nascem com o sexo oposto ao que teriam em HomeWorld. Homens são mulheres e mulheres são homens. As características biológicas e sociais associadas a cada sexo também são invertidas. \n\n***\n\n #### **Personagens Notórios:**\n\n Hela, Lucyen, Fix, Etnar, entre outros."
    },
    {
        name: "Race Shift",
        coordinates: { T: 0, O: 0, C: 2 },
        notes: "todo mundo tem outra raça",
        text: "O Race Shift é um plano totalmente aleatório: todo mundo nasce com uma raça diferente, sem lógica, padrão ou coerência genética. Humanos, elfos, anões, lagartos, gente-peixe, tudo misturado. Ninguém estranha nada — é simplesmente a vida. Um mundo caótico, colorido e quase pastelão, perfeito para aventuras leves e piadas internas. \n\n***\n\n #### **Personagens Notórios:**\n\n Helric Ogro, Lucy Gigante, Gulim Elfo, Raavi Anão, Joe Therian, entre outros."
    },
    {
        name: "Mirror Universe",
        coordinates: { O: 0, C: 3 },
        notes: "eixo moral invertido",
        text: "O Mirror Universe é o plano onde toda estrutura moral, ética e social está completamente invertida. Aqui, atos considerados nobres no Homeworld são vistos como sinais de fraqueza, enquanto crueldade, dominação e ambição desmedida são tratadas como virtudes essenciais. A sociedade é construída sobre poder, força e hierarquia rígida, onde cada um tenta subir esmagando o próximo. Leis que deveriam trazer ordem acabam promovendo o caos, e o caos é tido como a forma mais 'natural' de organização. Mesmo assim, os alinhamentos neutros permanecem neutros, criando figuras imprevisíveis que tanto podem ajudar quanto trair, dependendo do que é mais interessante para o momento. Este plano é especialmente útil para introduzir versões alternativas e distorcidas dos personagens principais: líderes tiranos, heróis caídos, ou aliados transformados em antagonistas. Também funciona como um excelente contraste dramático quando alguém desse universo cruza para o mainstream, carregando consigo sua lógica perversa e suas motivações perigosamente diferentes. "
    },
    {
        name: "Heaven",
        coordinates: { T: "???", O: "???", C: 999 },
        notes: "dimensão de pura ordem",
        text: "Heaven é a casca externa da hiperesfera que contém toda a realidade. Para quem pisa ali, o chão é uma planície branca suave e silenciosa, iluminada por uma luz confortável que não cansa os olhos. A superfície parece infinita em todas as direções, mas na verdade curva-se sobre si mesma, formando a fronteira absoluta do universo. Acima, o céu é um vazio negro perfeito, pontilhado por trilhões de estrelas tão distantes que parecem imóveis, criando uma sensação de paz indescritível.\n\n Este é o ponto mais próximo do Pai Celestial que qualquer ser pode alcançar enquanto ainda existe dentro da criação. Como Heaven é o limite da realidade, aqui não há fluxo de tempo, nem ramificações quânticas: só existe um único e eterno Céu. Nenhuma variante, nenhuma diferença, nenhuma alternativa. Tudo é estável, imutável e sagrado. A presença aqui é sentida como um chamado de origem, um eco da própria alma antes de existir. \n\n Dizem ser um local de descanço eterno para almas bondosas, mas como tudo no universo do Escolhido, nada é para sempre..."
    },
    {
        name: "Hell",
        coordinates: { T: "???", O: "???", C: -666 },
        notes: "Dimensão de puro Caos",
        text: "O inferno. É o plano mais distante do PaiCelestial, lugar de trevas, egoísmo e sofrimento. Criaturas trazidas aqui encontram estranhamente muita luz, que emana do chão com um brilho desconfortável. O inferno é o 'centro' de uma HiperEsfera oca, uma planície branca, luminosa, e infinitamente curva. Olhando para todos os lados se vê espaço aparentementemente infinito, e o céu é igual o chão, curvo em todas as direções."
    },
    {
        name: "Sheol",
        coordinates: { O: 0, C: -333 },
        notes: "vazio absoluto",
        text: "Sheol é um plano inteiro de trevas silenciosas, sem luz, sem horizonte e sem direção. Não é um inferno de fogo nem um abismo de tortura; é simplesmente a ausência total de estímulo, cor e forma. Um lugar onde nada cresce, nada brilha e nada responde. As tradições antigas o descreviam como o 'reino das sombras' — não de maldade, mas de neutralidade absoluta, onde almas perdidas vagam sem dores, mas também sem propósito.\n\nA física aqui é suspensa: o som não ecoa, a luz não existe, e até os pensamentos parecem andar devagar, como se o próprio plano drenasse significado das coisas. Sheol não julga, não pune e não recompensa. Ele apenas é. Um grande útero de escuridão, um limbo primordial onde vida e morte perdem suas diferenças. Aqueles que entram encontram o silêncio mais profundo da existência — e talvez a si mesmos."
    },
    {
        name: "Limbo",
        coordinates: { O: 0, C: 667 },
        notes: "escuro, estranho,",
        text: ""
    },
    {
        name: "Dreaming",
        coordinates: { T: 0, O: 0, C: 728 },
        notes: "o sonhar",
        text: `Sonhar é o plano físico onde todos os sonhos ganham forma. Aqui, a matéria não obedece às leis do Homeworld: ela é subjetiva, moldada diretamente pela imaginação, memória e emoção de cada mente que adentra esse reino. Em Sonhar, tudo é possível. Mechas colossais surgem do nada, cidades flutuam com a mesma naturalidade de nuvens, e riqueza infinita pode ser conjurada com um simples pensamento — mas tudo é tão instável quanto o sonhador que o gera.

Este plano funciona como um vasto refúgio psicoespiritual, um espaço de descanso onde as consciências de todos os seres vivos passam, em média, um terço de suas vidas. Sonhar repara, organiza e equilibra a mente, permitindo que memórias sejam processadas e emoções arrumadas.

Embora pareça caótico, Sonhar possui sua própria lógica profunda, baseada em símbolos e arquétipos compartilhados entre todos os seres. Cada mente cria seu próprio espaço dentro dele, mas todas coexistem na mesma vastidão onírica — um oceano infinito de possibilidades, histórias e mundos que duram apenas enquanto alguém dorme.`
    },
    {
        name: "Astral Plane",
        coordinates: { O: 0, C: 167 },
        notes: "realm of souls",
        text: "É nestle plano onde as almas existem de fato em forma física; em todos os outros planos, a alma é apenas uma projeção. \n\n Detalhe: Este plano é o centro de toda a existência, o ponto onde todas as hiperesferas se conectam. Por isso, é possível viajar para qualquer outro plano a partir daqui, desde que se tenha o conhecimento e a habilidade necessária."
    },
    {
        name: "End of Time",
        coordinates: { T: "INFINITO", O: "???", C: "???" },
        notes: "o FIM DOS TEMPOS",
        text: `Este plano representa o fim absoluto do tempo e do espaço. É o eterno instante após o fim de todas as coisas. Tempo já não faz mais sentido aqui, passado, presente e futuro se fundem em um único ponto infinito. Depois do fim dos tempos, o GRANDE ESPÍRITO nascerá, e a realidade será desfeita. Devido à natureza do universo, o fim do tempo também é o fim da variação quântica, então todos os passados trazem aqui.`
    },
    {
        name: "Sentai",
        coordinates: { O: 1, C: 0 },
        notes: "exoForce",
        text: ""
    },
    {
        name: "magical girl",
        coordinates: { O: -1, C: 0 },
        notes: "crystal jewels",
        text: ""
    },
    {
        name: "KaijuVerse",
        coordinates: { O: 1, C: 1 },
        notes: "Mechas, IA, monstros gigantes, humanidade unida contra kaijus.",
        text: ""
    },
    {
        name: "SuperHero",
        coordinates: { O: 4, C: 0 },
        notes: "marvel, dc, invincible, etc",
        text: ""
    },
    {
        name: "Alderson",
        coordinates: { O: 60, C: 0 },
        notes: "Disco habitável nos dois lados; culturas espelhadas; superstições mútuas.",
        text: ""
    },
    {
        name: "Nightmare Frontier",
        coordinates: { O: 44, C: 0 },
        notes: "Velho oeste + monstros; expansão humana contra hordas sobrenaturais.",
        text: ""
    },
    {
        name: "Nuclear Punk",
        coordinates: { O: 3, C: 0 },
        notes: "fallout, retrofuturista nuclear",
        text: ""
    },
    {
        name: "Eastworld",
        coordinates: { O: 22, C: 0 },
        notes: "Planeta dominado por culturas orientais; ninjas, samurais, artes marciais, mechas leves.",
        text: ""
    },
    {
        name: "URTH",
        coordinates: { O: 65, C: 0 },
        notes: "Meteoro errou; dragões dominam; humanos primitivos; OOGA é o Hel local.",
        text: ""
    },
    {
        name: "SuperLuminal",
        coordinates: { T: 0, O: 0, C: 222 },
        notes: "Velocidade da luz é infinita.",
        text: ""
    },
    {
        name: "Space Opera",
        coordinates: { O: 0, C: 222 },
        notes: "duna, starwars, uma novela espacial, pelas galaxias",
        text: ""
    },
    {
        name: "hemo apoc",
        coordinates: { O: -10, C: 0 },
        notes: "vampires take over the world",
        text: ""
    },
    {
        name: "ep apoc",
        coordinates: { O: -11, C: 0 },
        notes: "ghosts everywhere",
        text: ""
    },
    {
        name: "legion apoc",
        coordinates: { O: -12, C: 0 },
        notes: "terminator, matrix, machine world",
        text: ""
    },
    {
        name: "radiant apoc",
        coordinates: { O: -13, C: 0 },
        notes: "mages wreck the world to forces of chaos",
        text: ""
    },
    {
        name: "infestec apoc",
        coordinates: { O: -14, C: 0 },
        notes: "zombie fungus, from space",
        text: ""
    },
    {
        name: "cursed apoc",
        coordinates: { O: -15, C: 0 },
        notes: "cursed creatures take over the earth",
        text: ""
    },
    {
        name: "Magic Dimension",
        coordinates: { O: 0, C: 666 },
        notes: "dimensão da magia",
        text: ""
    },
    {
        name: "Antiqua",
        coordinates: { O: 33, C: 0 },
        notes: "Antiguidade eterna; magia como psique ancestral; civilizações ritualistas.",
        text: ""
    },
    {
        name: "LuckyVerse",
        coordinates: { O: 0, C: 777 },
        notes: "Mundo onde a luz carrega sorte (lucs) e a gravidade é neutra — dias são abençoados, sombras parecem azar.",
        text: `No Luckyverse, a luz carrega uma partícula/onda chamada Luc, responsável por manipular probabilidades de forma natural. Quanto mais intensa e coerente a luz, maior o Luc emitido e mais eventos favoráveis ocorrem. A distribuição de Luc segue uma hierarquia biológica: matéria inanimada → vida simples → vida complexa → vida inteligente, onde cada nível recebe mais “proteção probabilística” que o anterior. Isso faz do Sol o maior “campo de sorte” do universo, e de áreas sombrias zonas de Luc neutro. A luz não é mágica, é uma força física que curva possibilidades em favor da vida.\n\nDiferente da luz, a gravidade destrói Lucs, atuando como um campo de probabilidade pura e determinística. Regiões de campo gravitacional intenso anulam completamente qualquer “sorte”, fazendo tudo operar por leis mecânicas exatas. Isso torna a gravidade a única força capaz de ferir humanos sob luz solar, pois remove a camada protetora probabilística que impede acidentes e violência. Para muitos, a gravidade é vista como a “verdade cruel” do universo — imparcial, fria e inevitável.\n\nHumanos deste plano evoluíram sob proteção constante da luz, tornando sua história livre de catástrofes, doenças graves e predadores bem-sucedidos. Acidentes raramente causam dano real, pois Lucs desviam golpes, amortecem quedas e evitam impactos fatais. A medicina é avançada, mas muitas vezes redundante, já que a fisiologia deles é continuamente beneficiada por eventos improváveis. A expectativa de vida adulta comum varia entre 120 e 150 anos, e a mortalidade infantil é quase inexistente.Por causa da sorte universal, a sociedade é pacífica, próspera e quase inteiramente livre de crime. Não existe polícia, exército ou punições formais — simplesmente não há motivação ou oportunidade para violência significativa. Agricultura, comércio, relacionamentos e invenções prosperam naturalmente, e a tecnologia cresce de forma rápida e harmônica. A noite, apesar de física e biologicamente neutra, é culturalmente temida, levando as pessoas a se recolher em casas iluminadas em rituais de tranquilidade e proteção.\n\n Sob a luz do dia, nenhuma arma convencional funciona: projéteis desviam, lâminas falham, acidentes não fecham o ângulo, e brigas acabam em trapalhadas dignas de comédia. A violência só se torna real quando armas gravitônicas são inventadas, pois criam zonas anti-Luc capazes de “matar por verdade”. Esses dispositivos não precisam perfurar; basta remover Lucs do alvo para que danos reais aconteçam. O impacto social dessa descoberta foi enorme: pela primeira vez na história, ferimentos e mortes intencionais se tornaram possíveis.\n\n Uma rara mutação genética impede certas pessoas de absorver Lucs, condenando-as a viver em “noite eterna”, mesmo sob o Sol. Sem a proteção probabilística, são constantemente azarados, sofrem acidentes, adoecem mais e vivem com dor e frustração desde o nascimento. Esses mutantes formaram cultos e tribos gravíticas, acreditando que a luz é uma mentira cruel e que a gravidade é a única força honesta do universo. Fanáticos, rejeitam a sociedade luminosa e empunham armas gravitônicas com fervor quase religioso.\n\n Explorar o espaço é psicologicamente difícil, pois o vazio é Luc-neutro e culturalmente percebido como perigoso. Porém, os poucos que se atrevem — os Caminhantes da Luz — tornam-se heróis, já que cada estrela age como uma fonte colossal de Lucs, criando oportunidades impossíveis e fenômenos raros. Estações orbitais ao redor de estrelas são ricas em materiais, energia e eventos improváveis, tornando a exploração estelar uma mina de ouro para quem supera o medo ancestral da escuridão cósmica.`
    },
    {
        name: "Unstable Realm",
        coordinates: { O: 0, C: 333 },
        notes: "Força fraca ×1.000.000; matéria instável; radioatividade extrema; elétrons quebram fácil, decaimentos acontecem rápido e energia jorra.",
        text: ` ##### **1. A Física da Força Fraca Elevada ao Extremo**\n\n
Neste plano, a Força Fraca — responsável por decaimentos nucleares, neutrinos e fusões específicas — é milhão de vezes mais intensa que no nosso universo. Isso faz partículas instáveis decaírem instantaneamente e átomos comuns se tornarem altamente radioativos. A matéria vive num estado de transformação constante: elementos mudam, núcleos quebram, e reações subatômicas ocorrem sem necessidade de alta energia. Isso cria um universo literalmente vibrante, movido por uma instabilidade natural que desafia qualquer tentativa de equilíbrio químico.

##### **2. Química Caótica e Matéria Efêmera**\n\n
Moléculas tradicionais são impossíveis de manter — ligações químicas se quebram antes de se formarem completamente, gerando um ambiente onde a química orgânica é inviável. Compostos simples como água ou dióxido de carbono não existem; tudo está sempre decaindo em partículas menores. Somente estruturas exóticas baseadas em neutrinos, bósons fracos ou partículas inéditas conseguem permanecer estáveis por mais que alguns segundos. “Matéria sólida” é rara e, quando existe, costuma ser bizarra, brilhante e pulsante, como objetos feitos de pós-luminosidade nuclear.

##### **3. Energia, Temperatura e Radiação**\n\n
O ambiente é tomado por campos de radiação fraca, com neutrinos densos atravessando tudo como uma tempestade constante. Temperaturas são altamente variáveis, pois decaimentos liberam energia pulsante que esquenta e resfria a matéria em ciclos rápidos. A energia é abundante, mas impossível de armazenar de forma tradicional, tornando qualquer tecnologia externa vulnerável à degradação. Mesmo naves do C=0 que viajem para cá começam a se desfazer, já que a matéria comum não foi feita para uma dança tão caótica no nível nuclear.

##### **4. Gravidade e Eletromagnetismo neste Ambiente**\n\n
A força fraca intensa quase iguala seu comportamento ao do eletromagnetismo em fases muito energéticas, recriando de forma natural um estado eletrofraco primitivo. Isso faz campos elétricos e magnéticos perderem suas funções tradicionais — eletricidade se dispersa rapidamente, fótons se tornam instáveis e até a luz pode decair em partículas sem massa real. Gravidade ainda existe, mas o ambiente é tão energizado que massas podem evaporar espontaneamente quando núcleos se desfazem, criando um espaço onde matéria aparece e desaparece num ritmo frenético.

##### **5. Vida Baseada em Decaimento (Seres Neutrínicos)** \n\n
Impossível existir vida barionica; os habitantes daqui são feitos de matéria exótica, principalmente campos de neutrinos densificados ou estruturas vivas compostas por bósons fracos. Esses seres parecem fantasmas luminosos, ondulando com instabilidade constante, como silhuetas feitas de energia que vibra entre existência e não-existência. Eles não possuem químicos, órgãos ou moléculas; são ecos de decaimento que mantêm “consciência” enquanto conseguem se organizar. Comunicam-se por padrões de decaimento, emitindo rajadas fracas como linguagem.

##### **6. Ecos do Big Bang e Fisicismo Puro**\n\n
Este plano se parece com uma “amostra viva” dos instantes iniciais do universo, onde forças ainda não haviam se separado. De certa forma, visitar este lugar é testemunhar o próprio nascimento da física, um mundo antes da química, da luz e até da matéria estável. Por isso ele é um dos planos mais perigosos do TOC, mas também um dos mais cientificamente valiosos: aqui ainda existe informação primordial, e cada centímetro deste mundo pulsa com ecos do início da realidade.

##### **7. Civilização Neutrínica e Cultura da Impermanência**\n\n
Os seres daqui não temem a morte — eles são decaimento. Vivem num estado de constante mudança, renascendo a cada segundo em novas formas, movimentos e frequências. Sua filosofia é baseada na impermanência absoluta: nada é fixo, nada é eterno, tudo é processo. Para eles, “ser” significa “estar mudando”, e sua cultura reflete isso com rituais de dissolução e recomposição. Eles enxergam universos mais estáveis (como o C=0) como “prisões de matéria”, lugares onde a mudança é lenta demais para ser considerada vida plena.

##### **8. Impacto em Visitantes de Outros Planos**\n\n
Visitantes feitos de matéria comum não sobrevivem por mais que alguns segundos sem proteção extrema. Equipamentos eletrônicos colapsam, combustíveis se desintegram, metal se desfaz em poeira subatômica. Apenas seres muito poderosos (como Ilimitados, Dorians ou Raizzo supercarregado) podem existir aqui por períodos curtos. Até mesmo a luz das roupas, magia ou mana começa a decair. Este plano é um teste final para qualquer tecnologia, poder ou mente, sendo considerado o “Reino do Colapso”, onde tudo é temporário.
`
    },
    {
        name: "Gravity Ocean",
        coordinates: { O: 0, C: 444 },
        notes: "Plano de onde toda a gravidade do Omniverso emana; gravidade neutra e absoluta; espaço “estendido” e estranho.",
        text: ""
    },
    {
        name: "Abyss",
        coordinates: { O: 0, C: -444 },
        notes: "Sem força eletromagnética; sem luz; sem moléculas; seres abissais alienígenas.",
        text: ""
    },
    {
        name: "HiggsForge",
        coordinates: { O: 0, C: 555 },
        notes: "A dimensão onde o Campo de Higgs é gerado; aqui matéria e energia são indistinguíveis — tudo existe como um “mar” de potencial puro.",
        text: `A Forja da Massa\n\n
Higgsforge é a dimensão onde o Criador instalou a “função” universal responsável por gerar o Campo de Higgs — o mecanismo que permite que partículas tenham massa, peso e inércia.\n
Aqui não existe matéria como conhecemos: tudo é um mar hiperdenso de energia pré-condensada, oscilando entre luz e substância a cada instante. Nesse plano, energia e matéria são a mesma coisa, variando conforme o campo vibra. O espaço se comporta como um fluido luminoso, onde bolhas temporárias de massa aparecem e desaparecem como ondas.\n
Higgsforge não foi criado para abrigar vida — é um módulo do “sistema operacional do Universo”, uma DLL cósmica. Qualquer forma de consciência que tente existir aqui precisa se manter coesa contra a própria dissolução. Somente entidades muito especiais conseguem sobreviver: seres que alternam entre luz e matéria, ecos de partículas tentando se estabilizar, ou visitantes protegidos por tecnologia ou magia extrema.\n\n
Sem Higgsforge, não haveria planetas, átomos, corpos ou estrelas. Nada teria peso ou forma. É o plano onde a realidade aprende a ser sólida — onde o universo decide o que significa existir.`
    },
    {
        name: "Gravity Abyss",
        coordinates: { O: 0, C: 888 },
        notes: "Gravidade ≈ 100.000× maior; planetas colapsam; estrelas minúsculas; vida é quase impossível; poeira espacial vira “mar” denso.",
        text: `### A Gravidade de 100.000×

Gravity Abyss é o plano onde a gravidade é cerca de cem mil vezes mais forte do que no Homeworld. Aqui, planetas não podem existir — qualquer corpo grande colapsa imediatamente — e estrelas ficam comprimidas ao tamanho de uma bola de praia, brilhando com intensidade estelar apesar do tamanho minúsculo. 
Toda matéria solta forma um mar denso de poeira e plasma, que se comporta como um fluido espesso, criando ilhas de detritos ligadas por gradientes gravitacionais extremos.

Os campos mudam tão violentamente a cada centímetro que nada pode sobreviver longe de uma superfície. Habitantes precisam viver colados em cascos de naves minúsculas reforçadas com anti-gravidade; qualquer queda é fatal.

Se existe vida nativa, ela não é biológica, mas entidades de densidade, plasma ou poeira viva, nadando no caos gravitacional.

Gravity Abyss é um plano que não deveria abrigar vida — um erro cósmico ou uma zona proibida — e qualquer visitante só sobrevive com tecnologia ou magia absurdamente avançada. É o abismo final, onde tudo cai, tudo pesa e nada permanece.`
    },
    {
        name: "Photon Sea",
        coordinates: { O: 0, C: 111 },
        notes: "A dimensão onde a Força Forte não existe — o universo é luz pura.\nSem átomos. Sem matéria. Só fótons e campos conscientes.",
        text: `Onde a Força Forte Não Existe
Photon Sea é o plano onde a Força Forte simplesmente não atua — e, sem ela, prótons e nêutrons não podem se unir, núcleos atômicos não podem existir, e a própria ideia de matéria se torna impossível. Aqui não há sólidos, líquidos ou gases; não há átomos, moléculas ou elementos. Todo o “universo” deste plano é um oceano infinito de luz, radiação e campos puros vibrando em padrões complexos, criando ondas que se cruzam, colidem e se recombinam em ritmos eternos.
Sem matéria para bloquear, absorver ou esfriar, a luz se espalha como um mar vivo — um cosmos translúcido e ondulante, onde cores impossíveis deslizam como correntes. Se existe vida nativa, ela é composta de padrões de fótons auto-organizados, consciências fluidas feitas de luz e ressonância, incapazes de compreender matéria sólida da mesma forma que nós não compreendemos um sonho sem forma.
Photon Sea não foi feito para ser habitado; é um plano onde o Criador testou o que significa existir sem estrutura, sem gravidade significativa, sem peso, sem átomos. Visitar esse mundo exige proteção absoluta — e mesmo assim, qualquer corpo físico tende a se desfazer em pura radiação ao menor contato.
É o reino da luz absoluta, onde a realidade brilha, mas nunca se solidifica.
`
    }
];

export default tocs;
