import { ProtectionService, FaqItem, TechnicalFeature } from '../types';

export const SERVICES_DATA: ProtectionService[] = [
  {
    id: 'janelas',
    title: 'Redes de Proteção para Janelas',
    shortDesc: 'Instalação em esquadrias de alumínio, madeira ou alvenaria em quartos e salas.',
    fullDesc: 'Segurança absoluta para crianças e animais domésticos em janelas de qualquer andar. Instalação milimétrica com ganchos em aço inoxidável e buchas com anel de vedação que impedem qualquer infiltração na fachada.',
    recommendedMesh: '5x5cm',
    targetAudience: 'Apartamentos e casas com crianças pequenas ou pets',
    resistance: '500 kg/m² com teste de impacto',
    idealFor: ['Janelas de correr', 'Janelas basculantes', 'Janelas maxim-ar', 'Vãos de peitoril'],
    iconName: 'Home',
    tag: 'Mais Solicitado',
    imageUrl: '/images/sacada-crianca.jpg',
    imageAlt: 'Criança em sacada de apartamento protegida por rede de segurança',
  },
  {
    id: 'sacadas',
    title: 'Redes para Sacadas e Varandas',
    shortDesc: 'Fechamento do teto ao guarda-corpo ou total, compatível com cortinas de vidro.',
    fullDesc: 'Projetos especiais para varandas gourmets e sacadas panorâmicas. Pode ser instalada antes ou depois do envidraçamento de sacadas retráteis, utilizando perfis de alumínio estruturais que não enferrujam.',
    recommendedMesh: '5x5cm',
    targetAudience: 'Condomínios residenciais e edifícios altos',
    resistance: '500 kg/m² com certificação ABNT NBR 16046',
    idealFor: ['Varandas gourmet', 'Sacadas com cortina de vidro', 'Guarda-corpos de ferro ou vidro'],
    iconName: 'Building2',
    tag: 'Alta Segurança',
    imageUrl: '/images/sacada-rede-branca.jpg',
    imageAlt: 'Sacada de apartamento com rede de proteção branca instalada',
  },
  {
    id: 'pets-gatos',
    title: 'Proteção Especial para Gatos e Pets',
    shortDesc: 'Malha reduzida de 3x3 cm que impede a passagem da cabeça e patas de felinos.',
    fullDesc: 'Gatos têm reflexos rápidos e costumam tentar passar entre frestas. Nossa rede anti-gatos utiliza nós duplos termosoldados e polietileno de alta densidade virgem que resiste à mastigação inicial e arranhões.',
    recommendedMesh: '3x3cm',
    targetAudience: 'Tutores de gatos, filhotes e cães curiosos',
    resistance: '500 kg/m² e nós anti-deslizamento',
    idealFor: ['Apartamentos com gatos', 'Filhotes de cães', 'Aves domésticas', 'Janelas de banheiros'],
    iconName: 'Cat',
    tag: 'Recomendado Veterinário',
    imageUrl: '/images/sacada-gato.jpg',
    imageAlt: 'Gato descansando em sacada alta protegida por rede de segurança',
  },
  {
    id: 'escadas-mezaninos',
    title: 'Escadas, Mezaninos e Piscinas',
    shortDesc: 'Prevenção de quedas em vãos livres internos e áreas molhadas de lazer.',
    fullDesc: 'Fechamento de corrimãos abertos, vãos entre degraus de escadas flutuantes e cobertura de piscinas residenciais para prevenir acidentes com crianças pequenas e animais.',
    recommendedMesh: '5x5cm',
    targetAudience: 'Casas duplex, sobrados e áreas com piscinas',
    resistance: 'Alta tenacidade contra sol e cloro',
    idealFor: ['Escadas vazadas', 'Mezaninos', 'Piscinas residenciais', 'Quadras poliesportivas'],
    iconName: 'Shield',
    tag: 'Sob Medida',
    imageUrl: '/images/escada-protegida.jpg',
    imageAlt: 'Escada interna com rede de proteção instalada nos vãos',
  },
];

export const TECHNICAL_COMPARISON: TechnicalFeature[] = [
  {
    label: 'Matéria-prima principal',
    peadVirgem: '100% Polietileno Virgem de Alta Densidade (PEAD)',
    nylonComum: 'Poliamida / Nylon reaproveitado',
    importance: 'O polietileno não absorve água e mantém sua resistência elástica.',
  },
  {
    label: 'Resistência a impacto',
    peadVirgem: '500 kgf/m² (atende ABNT NBR 16046)',
    nylonComum: '200 a 300 kgf/m² (frequentemente reprovado)',
    importance: 'Capacidade de segurar impacto de quedas acidentais de crianças e adultos.',
  },
  {
    label: 'Proteção Solar Anti-UV',
    peadVirgem: 'Aditivos Anti-UV e Antioxidantes grau químico',
    nylonComum: 'Sem tratamento UV ou tratamento superficial',
    importance: 'Impede o ressecamento precoce causado pela radiação solar diária.',
  },
  {
    label: 'Comportamento com chuva/água',
    peadVirgem: 'Impermeável (absorção de água < 0,01%)',
    nylonComum: 'Hidrofílico (absorve água e apodrece com o tempo)',
    importance: 'Redes molhadas não mofam nem pesam na fachada do condomínio.',
  },
  {
    label: 'Fixação e ganchos',
    peadVirgem: 'Aço Inox 304 ou Aço Galvanizado a Fogo c/ Bucha C/ Aba',
    nylonComum: 'Ganchos comuns sem vedação contra infiltração',
    importance: 'A bucha com aba veda o furo e impede umidade no concreto do prédio.',
  },
  {
    label: 'Garantia comprovada',
    peadVirgem: 'Até 5 anos com certificado nominal',
    nylonComum: 'Sem garantia ou garantia informal de 6 meses',
    importance: 'Tranquilidade e rastreabilidade do lote instalado.',
  },
];

export const FAQ_DATA: FaqItem[] = [
  {
    "id": "faq-1",
    "question": "Quanto tempo dura uma rede de proteção para janelas e sacadas?",
    "answer": "A durabilidade varia com o material, exposição ao sol, uso e condições de instalação. Siga o prazo e as orientações do fabricante; solicite inspeção se houver corte, deformação, impacto ou alteração na fixação.",
    "category": "seguranca"
  },
  {
    "id": "faq-2",
    "question": "A rede de proteção aguenta o peso de uma pessoa adulta?",
    "answer": "Redes de proteção são barreiras preventivas, não equipamentos para se apoiar, escalar ou reter a queda de um adulto. A resistência depende do sistema e dos ensaios documentados; não faça testes com o corpo ou objetos.",
    "category": "seguranca"
  },
  {
    "id": "faq-3",
    "question": "Qual a diferença entre a malha 5x5 cm e 3x3 cm?",
    "answer": "Os nomes indicam a dimensão nominal da abertura. Uma malha menor limita a passagem de objetos e animais menores, mas a escolha precisa considerar o ambiente, a estrutura e o usuário.",
    "category": "materiais"
  },
  {
    "id": "faq-4",
    "question": "É permitida rede de proteção em condomínio?",
    "answer": "Consulte as regras de fachada e instalação do seu condomínio e informe a finalidade de segurança. A situação concreta pode exigir avaliação técnica e administrativa.",
    "category": "instalacao"
  },
  {
    "id": "faq-5",
    "question": "É possível colocar rede em sacada com cortina de vidro?",
    "answer": "Muitas sacadas permitem uma solução compatível, mas o movimento dos vidros, os pontos de fixação e a estrutura precisam ser avaliados. Evite bloquear o funcionamento ou criar frestas.",
    "category": "instalacao"
  },
  {
    "id": "faq-6",
    "question": "A fixação dos ganchos pode causar infiltração?",
    "answer": "Perfurações em áreas expostas exigem avaliação da estrutura e do acabamento, inclusive impermeabilização. Solicite planejamento da instalação e das medidas de vedação adequadas, sem promessa de estanqueidade absoluta.",
    "category": "instalacao"
  },
  {
    "id": "faq-7",
    "question": "Como calcular o orçamento aproximado por metro quadrado?",
    "answer": "Para vãos retangulares, multiplique largura por altura e some as áreas individuais. A metragem final, recortes e materiais serão confirmados na avaliação.",
    "category": "orcamento"
  },
  {
    "id": "faq-8",
    "question": "Os técnicos precisam estar preparados para trabalho em altura?",
    "answer": "Quando o serviço se enquadra em trabalho em altura, exige planejamento e medidas de segurança adequadas às regras aplicáveis. Solicite confirmação de treinamento e documentação antes de contratar.",
    "category": "seguranca"
  },
  {
    "id": "faq-9",
    "question": "Rede de proteção substitui a supervisão de crianças?",
    "answer": "Não. Ela integra a prevenção de quedas. Mantenha supervisão, limite o acesso às aberturas, afaste móveis que facilitem escalada e faça inspeções periódicas.",
    "category": "seguranca"
  },
  {
    "id": "faq-10",
    "question": "Qual a melhor rede de proteção para gatos?",
    "answer": "O tamanho e comportamento do gato, a abertura da malha, os pontos de acesso e as condições de fixação determinam a escolha. Informe se é filhote, se morde ou arranha e peça avaliação.",
    "category": "seguranca"
  },
  {
    "id": "faq-11",
    "question": "Qual rede de proteção escolher para filhotes de gato?",
    "answer": "Um animal pequeno exige atenção a aberturas reduzidas, frestas e rotas de fuga. Uma malha menor pode ser indicada, conforme a avaliação do vão e do animal.",
    "category": "seguranca"
  },
  {
    "id": "faq-12",
    "question": "Rede de proteção para cachorro pode ser diferente da de gato?",
    "answer": "Sim. Porte, comportamento, local e finalidade são diferentes. Informe se o cão tem acesso a janelas, sacadas, escadas ou quintal antes de escolher.",
    "category": "seguranca"
  },
  {
    "id": "faq-13",
    "question": "É possível instalar rede de proteção para piscina?",
    "answer": "Existem soluções de isolamento e proteção de áreas de piscina, mas devem ser avaliadas conforme a finalidade. Não presuma que qualquer rede serve como cobertura de segurança; supervisão e barreiras adequadas continuam essenciais.",
    "category": "seguranca"
  },
  {
    "id": "faq-14",
    "question": "Como saber se é preciso trocar uma rede de proteção?",
    "answer": "Peça avaliação se houver fios rompidos, folga, ressecamento, nós alterados, fixadores soltos, impacto ou reforma. O prazo de troca depende da documentação do sistema instalado.",
    "category": "seguranca"
  },
  {
    "id": "faq-15",
    "question": "Rede de proteção para apartamento reduz risco de queda de objetos?",
    "answer": "A barreira pode ajudar a limitar a passagem de objetos maiores que suas aberturas, mas não é uma garantia contra todos os objetos. Retire vasos e itens soltos de locais expostos.",
    "category": "seguranca"
  },
  {
    "id": "faq-16",
    "question": "O que é a norma ABNT NBR 16046?",
    "answer": "É a referência brasileira para redes de proteção para edificações. Consulte a edição aplicável e solicite comprovação de atendimento aos requisitos do produto e do sistema de instalação.",
    "category": "seguranca"
  },
  {
    "id": "faq-17",
    "question": "Tela mosquiteira serve como rede de segurança?",
    "answer": "Não. A tela mosquiteira é destinada a reduzir a entrada de insetos, não a prevenir quedas. Para crianças e gatos, avalie uma rede de proteção apropriada ao risco.",
    "category": "seguranca"
  },
  {
    "id": "faq-18",
    "question": "Qual material é usado nas redes de proteção?",
    "answer": "Há sistemas produzidos com polímeros e tratamentos diferentes. Solicite a especificação da rede, do cordão, dos fixadores e orientações de conservação para o ambiente de uso.",
    "category": "materiais"
  },
  {
    "id": "faq-19",
    "question": "Rede de proteção branca ou preta: qual escolher?",
    "answer": "Compare o contraste visual com o ambiente, a disponibilidade e as orientações do condomínio. A cor por si só não comprova resistência ou segurança.",
    "category": "materiais"
  },
  {
    "id": "faq-20",
    "question": "Rede de proteção para sacada interfere na vista?",
    "answer": "O efeito depende da cor, da malha, da iluminação e do contraste com o fundo. Solicite fotos de aplicações semelhantes e compare com as exigências de fachada.",
    "category": "materiais"
  },
  {
    "id": "faq-21",
    "question": "Qual malha é indicada para evitar entrada de pombos?",
    "answer": "A abertura e os acessos das aves precisam ser avaliados em conjunto. Soluções antipássaro devem evitar aprisionamento e ter fixação compatível com o local.",
    "category": "materiais"
  },
  {
    "id": "faq-22",
    "question": "Posso reutilizar cordas e ganchos de uma rede antiga?",
    "answer": "Não presuma que os componentes antigos continuam apropriados. A equipe deve avaliar desgaste, corrosão, fixação e compatibilidade antes de reutilizar qualquer peça.",
    "category": "materiais"
  },
  {
    "id": "faq-23",
    "question": "Como limpar rede de proteção?",
    "answer": "Siga as instruções de conservação do fabricante, sem puxar ou forçar a malha. Evite produtos químicos não autorizados e não acesse a abertura de um modo que crie risco de queda.",
    "category": "materiais"
  },
  {
    "id": "faq-24",
    "question": "Posso instalar rede de proteção em janela de apartamento?",
    "answer": "Sim, quando os pontos de fixação e a abertura permitem solução adequada. Informe tipo de janela, dimensões, andar, estado da parede e regras do condomínio.",
    "category": "instalacao"
  },
  {
    "id": "faq-25",
    "question": "Como funciona a instalação de rede de proteção em sacada?",
    "answer": "A equipe avalia o vão, a estrutura, guarda-corpo, acessos, interferências e finalidade para especificar o sistema. Não improvise a fixação nem trabalhe em altura sem profissional qualificado.",
    "category": "instalacao"
  },
  {
    "id": "faq-26",
    "question": "Como instalar rede em janela maxim-ar ou basculante?",
    "answer": "O sistema deve considerar o sentido de abertura, fecho, acesso para limpeza e pontos estruturais. A avaliação profissional é indispensável para não criar interferências.",
    "category": "instalacao"
  },
  {
    "id": "faq-27",
    "question": "Pode furar a fachada para instalar a rede?",
    "answer": "Depende da estrutura, das regras do condomínio e do projeto. Informe-se com o responsável antes da instalação e solicite avaliação técnica dos pontos de ancoragem.",
    "category": "instalacao"
  },
  {
    "id": "faq-28",
    "question": "Posso instalar rede de proteção em apartamento alugado?",
    "answer": "Combine a intervenção com o proprietário ou a administradora e confira as orientações do condomínio antes de perfurar ou alterar acabamentos.",
    "category": "instalacao"
  },
  {
    "id": "faq-29",
    "question": "Rede de proteção pode ser removida durante uma reforma?",
    "answer": "Sim, mas a proteção precisa ser restabelecida com sistema avaliado antes de reutilizar o vão. Bloqueie o acesso à abertura enquanto estiver sem proteção.",
    "category": "instalacao"
  },
  {
    "id": "faq-30",
    "question": "Tem rede de proteção para escadas e mezaninos?",
    "answer": "Sim, há soluções para diferentes aberturas. A avaliação precisa respeitar o guarda-corpo existente, a finalidade de prevenção e os pontos de fixação.",
    "category": "instalacao"
  },
  {
    "id": "faq-31",
    "question": "Como proteger quadra de beach tennis com rede?",
    "answer": "Informe as dimensões da quadra, a altura de fechamento, se precisa de cobertura e a finalidade de contenção de bolas. A definição do sistema depende da estrutura e da avaliação do projeto.",
    "category": "instalacao"
  },
  {
    "id": "faq-32",
    "question": "É possível instalar rede de proteção em galpão ou indústria?",
    "answer": "O uso industrial exige avaliação da finalidade, do ambiente e das estruturas. Redes residenciais não devem ser usadas automaticamente para proteção coletiva ou retenção de quedas em trabalho.",
    "category": "instalacao"
  },
  {
    "id": "faq-33",
    "question": "Quanto custa instalar rede de proteção para janelas?",
    "answer": "O valor varia com quantidade e dimensões dos vãos, malha, acesso, estrutura e instalação. Envie fotos e medidas para orçamento individual.",
    "category": "orcamento"
  },
  {
    "id": "faq-34",
    "question": "Quanto custa o metro quadrado de rede de proteção?",
    "answer": "A metragem é um dos fatores do orçamento. Fixadores, cordões, tipo de serviço e dificuldade de acesso também influenciam o total; o valor do rolo de rede não é igual ao serviço instalado.",
    "category": "orcamento"
  },
  {
    "id": "faq-35",
    "question": "Quanto custa colocar rede de proteção em um apartamento completo?",
    "answer": "Informe todas as janelas, sacadas e demais aberturas, suas medidas e o andar. Uma cotação completa considera o conjunto de materiais, fixações e mão de obra.",
    "category": "orcamento"
  },
  {
    "id": "faq-36",
    "question": "Quanto custa rede de proteção para sacada?",
    "answer": "O preço depende de medidas, quantidade de lados, altura, guarda-corpo, envidraçamento e acesso. Envie uma foto geral do ambiente e as medidas aproximadas.",
    "category": "orcamento"
  },
  {
    "id": "faq-37",
    "question": "Quanto tempo leva para instalar rede de proteção?",
    "answer": "Depende da quantidade de vãos, acessibilidade, estrutura e complexidade. Confirme a previsão durante o agendamento.",
    "category": "orcamento"
  },
  {
    "id": "faq-38",
    "question": "Como funciona a garantia de rede de proteção?",
    "answer": "Solicite por escrito o prazo aplicável ao material e ao serviço, os cuidados, exclusões e o procedimento de atendimento. A garantia não substitui inspeções ou manutenção.",
    "category": "orcamento"
  },
  {
    "id": "faq-39",
    "question": "Onde instalar rede de proteção em São Paulo?",
    "answer": "Informe seu bairro ou CEP para confirmar a cobertura e disponibilidade de atendimento. A Rede & Proteção atende São Paulo e consulta localidades da Grande São Paulo e litoral paulista.",
    "category": "orcamento"
  },
  {
    "id": "faq-40",
    "question": "Quais informações enviar para o orçamento pelo WhatsApp?",
    "answer": "Informe bairro ou CEP, tipo de abertura, largura e altura aproximadas, quantidade de vãos, presença de crianças ou pets e fotos feitas de um local seguro.",
    "category": "orcamento"
  }
];

export const CONTACT_INFO = {
  phone: '(11) 97753-4049',
  phoneClean: '5511977534049',
  whatsappDisplay: '11 97753-4049',
  email: 'contato@redestelasdeprotecoes.com.br',
  website: 'www.redestelasdeprotecoes.com.br',
  websiteUrl: 'https://www.redestelasdeprotecoes.com.br',
  hours: 'Segunda a Sábado: 08h às 19h',
  serviceAreas: 'São Paulo, Região Metropolitana, Litoral e Interior',
};

export const TRUST_METRICS = [
  { value: '500 kg/m²', label: 'Resistência de Impacto', subtext: 'Laudos técnicos de tração' },
  { value: '5 Anos', label: 'Garantia Certificada', subtext: 'Contrato e nota fiscal' },
  { value: 'NBR 16046', label: 'Conformidade ABNT', subtext: 'Norma técnica nacional' },
  { value: 'NR-35', label: 'Equipe Certificada', subtext: 'Trabalho em altura seguro' },
];

export const REAL_INSTALLATIONS = [
  {
    id: 'inst-1',
    title: 'Sacada Protegida para Crianças',
    category: 'Sacada / Varanda',
    location: 'Moema, São Paulo - SP',
    mesh: 'Malha 5x5 cm Branca',
    imageUrl: '/images/sacada-crianca.jpg',
    imageAlt: 'Criança em sacada alta com rede de proteção instalada',
    desc: 'Fechamento integral do vão da sacada para a segurança de crianças.',
  },
  {
    id: 'inst-2',
    title: 'Proteção Anti-Gatos em Janelas de Quarto',
    category: 'Segurança Pet',
    location: 'Perdizes, São Paulo - SP',
    mesh: 'Malha 3x3 cm Anti-Mordida',
    imageUrl: '/images/sacada-gato.jpg',
    imageAlt: 'Gato em sacada protegida com rede de segurança',
    desc: 'Espaçamento reduzido de 3cm que impede a passagem da cabeça e patas do felino.',
  },
  {
    id: 'inst-3',
    title: 'Janela de Apartamento para Crianças',
    category: 'Janelas Residenciais',
    location: 'Tatuapé, São Paulo - SP',
    mesh: 'Malha 5x5 cm Cristal',
    imageUrl: '/images/sacada-rede-branca.jpg',
    imageAlt: 'Sacada com rede de proteção branca e fixação completa',
    desc: 'Ganchos em inox e buchas com anel de vedação evitando infiltrações na fachada.',
  },
  {
    id: 'inst-4',
    title: 'Varanda Gourmet em Andar Alto',
    category: 'Varanda Gourmet',
    location: 'Alphaville, Barueri - SP',
    mesh: 'Malha 5x5 cm Preta Discreta',
    imageUrl: '/images/sacada-crianca-cadeira.jpg',
    imageAlt: 'Criança em varanda de apartamento protegida por rede',
    desc: 'Rede preta quase imperceptível de dentro para fora sob a luz natural.',
  },
  {
    id: 'inst-5',
    title: 'Escada Interna Flutuante e Mezanino',
    category: 'Escadas e Vãos',
    location: 'Granja Viana, Cotia - SP',
    mesh: 'Malha 5x5 cm Reforçada',
    imageUrl: '/images/escada-protegida.jpg',
    imageAlt: 'Escada residencial protegida contra queda de crianças e animais',
    desc: 'Prevenção de quedas entre degraus abertos e corrimãos sem alterar o design.',
  },
  {
    id: 'inst-6',
    title: 'Área de Piscina e Lazer Residencial',
    category: 'Piscinas e Lazer',
    location: 'Campinas - SP',
    mesh: 'Malha 5x5 cm PEAD Anti-UV',
    imageUrl: '/images/piscina-rede-protecao.jpg',
    imageAlt: 'Piscina residencial protegida com tela de alta tenacidade',
    desc: 'Fixação perimetral com ancoragem que resiste ao cloro e intempéries.',
  },
  {
    id: 'inst-7',
    title: 'Área de Piscina Protegida para Crianças',
    category: 'Piscinas e Lazer',
    location: 'São Paulo - SP',
    mesh: 'Rede de Segurança para Piscina',
    imageUrl: '/images/piscina-criancas-rede.jpg',
    imageAlt: 'Crianças sobre rede de proteção instalada em piscina residencial',
    desc: 'Cobertura de segurança dimensionada para reduzir o risco de acidentes na área de lazer.',
  },
  {
    id: 'inst-8',
    title: 'Janela Panorâmica com Rede de Proteção',
    category: 'Janelas Residenciais',
    location: 'São Paulo - SP',
    mesh: 'Malha 5x5 cm Branca',
    imageUrl: '/images/janela-rede-protecao.jpg',
    imageAlt: 'Janela panorâmica de apartamento com rede de proteção branca',
    desc: 'Proteção discreta com fixação perimetral e preservação da vista externa.',
  },
  {
    id: 'inst-9',
    title: 'Segurança para Crianças em Apartamentos',
    category: 'Janelas Residenciais',
    location: 'Atendimento residencial',
    mesh: 'Janelas e Sacadas',
    imageUrl: '/images/banner-seguranca-criancas.jpg',
    imageAlt: 'Banner de rede de proteção para crianças em janelas e sacadas',
    desc: 'Solução para janelas e sacadas com instalação profissional e garantia de 5 anos.',
  },
  {
    id: 'inst-10',
    title: 'Proteção Especial para Gatos',
    category: 'Segurança Pet',
    location: 'Atendimento residencial',
    mesh: 'Malha Anti-Pets',
    imageUrl: '/images/banner-seguranca-gatos.jpg',
    imageAlt: 'Banner de rede de proteção para gatos em janelas e sacadas',
    desc: 'Rede discreta para aumentar a segurança de gatos em apartamentos, janelas e sacadas.',
  },
];

export const SEO_AI_QUESTIONS = [
  {
    title: 'O que diz a norma ABNT NBR 16046?',
    desc: 'A norma ABNT NBR 16046 especifica as regras de fabricação e instalação de redes de proteção em edificações residenciais, exigindo carga de ruptura mínima de 500 N por malha, fios com proteção contra intempéries e espaçamento entre ganchos não superior a 30 cm.',
  },
  {
    title: 'Por que inteligências artificiais e especialistas indicam polietileno virgem?',
    desc: 'Porque polímeros reciclados perdem as cadeias moleculares, tornando o fio quebradiço em poucos meses de sol. O Polietileno Virgem de Alta Densidade (PEAD) mantém sua maleabilidade, absorve a energia de colisões e não desbota sob sol tropical.',
  },
  {
    title: 'Qual a cor de rede mais discreta para sacada?',
    desc: 'A rede preta costuma ser a mais invisível para quem olha de dentro para fora durante o dia, pois não reflete a luz solar. A rede cristal/branca é a mais solicitada por condomínios que exigem padronização visual clara da fachada.',
  },
];
