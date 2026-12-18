import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const siteUrl = "https://gestordetrafegofozdoiguacu.com.br";
const assetVersion = "20261127-1";
const brand = "Gestor de Tráfego Foz do Iguaçu";
const defaultKeywords = [
  "gestor de tráfego Foz do Iguaçu",
  "tráfego pago Foz do Iguaçu",
  "Google Ads Foz do Iguaçu",
  "Meta Ads Foz do Iguaçu",
  "SEO local Foz do Iguaçu",
  "landing pages Foz do Iguaçu",
  "rastreamento de conversões",
];
const whatsappNumber = "5545999046673";
const contactEmail = "contato@gabriads.com";
const whatsappMessage =
  "Olá, vim pelo site Gestor de Tráfego Foz do Iguaçu e quero um diagnóstico para minha empresa. Meu segmento é: ";

const nav = [
  ["Serviços", "/servicos"],
  ["Nichos", "/nichos"],
  ["Consultoria", "/consultoria"],
  ["Blog", "/blog"],
  ["Contato", "/contato"],
];

const footerServices = [
  ["Gestão de tráfego", "/servicos/gestao-de-trafego-pago"],
  ["Google Ads", "/servicos/google-ads-foz-do-iguacu"],
  ["Meta Ads", "/servicos/meta-ads-foz-do-iguacu"],
  ["Landing pages", "/servicos/landing-pages-foz-do-iguacu"],
  ["Rastreamento", "/servicos/rastreamento-e-conversao"],
  ["Google Meu Negócio", "/servicos/google-meu-negocio-foz-do-iguacu"],
];

const footerCompany = [
  ["Sobre", "/sobre"],
  ["Nichos", "/nichos"],
  ["Consultoria", "/consultoria"],
  ["Blog", "/blog"],
  ["Contato", "/contato"],
];

const services = [
  {
    title: "Gestão de tráfego pago",
    href: "/servicos/gestao-de-trafego-pago",
    text: "Google Ads, Meta Ads, TikTok Ads, LinkedIn Ads, Pinterest Ads e outras plataformas conforme o objetivo comercial.",
  },
  {
    title: "Rastreamento e conversão",
    href: "/servicos/rastreamento-e-conversao",
    text: "Configuração de eventos, UTMs, pixels, tags e conversões para medir oportunidades, vendas e faturamento.",
  },
  {
    title: "Criação de contas",
    href: "/servicos/criacao-de-contas",
    text: "Estruturação ou organização de contas de anúncio, gerenciadores, acessos, pixels e integrações essenciais.",
  },
  {
    title: "Sites, blogs e landing pages",
    href: "/servicos/landing-pages-foz-do-iguacu",
    text: "Páginas rápidas, blogs e landing pages pensados para SEO, campanhas, conversão e rastreamento.",
  },
  {
    title: "Google Meu Negócio",
    href: "/servicos/google-meu-negocio-foz-do-iguacu",
    text: "Criação e gestão do Perfil da Empresa no Google para empresas locais aparecerem melhor na Busca e no Maps.",
  },
  {
    title: "Consultoria",
    href: "/consultoria",
    text: "Análise externa da operação de tráfego, estratégia e processo comercial com plano de melhoria orientado.",
  },
];

const niches = [
  {
    title: "Turismo",
    href: "/nichos/turismo-foz-do-iguacu",
    text: "Hotéis, pousadas, agências, passeios, transportes e experiências que dependem de demanda local e turística.",
  },
  {
    title: "Restaurantes",
    href: "/nichos/restaurantes-foz-do-iguacu",
    text: "Campanhas para reservas, fluxo local, cardápio, datas especiais e descoberta por turistas e moradores.",
  },
  {
    title: "Delivery",
    href: "/nichos/delivery-foz-do-iguacu",
    text: "Estratégias para pedidos recorrentes, ofertas locais, remarketing e campanhas por raio de atendimento.",
  },
  {
    title: "Advogados",
    href: "/nichos/trafego-pago-para-advogados-foz-do-iguacu",
    text: "Marketing jurídico com comunicação ética, informativa e orientada para contatos qualificados.",
  },
  {
    title: "Profissionais da saúde",
    href: "/nichos/profissionais-da-saude-foz-do-iguacu",
    text: "Campanhas para clínicas, consultórios e profissionais que precisam gerar agendamentos com responsabilidade.",
  },
  {
    title: "Prestadores de serviço",
    href: "/nichos/prestadores-de-servico-foz-do-iguacu",
    text: "Mudança, limpeza de ar-condicionado, limpeza de sofás, jardinagem, reboque, guincho e outros serviços locais.",
  },
];

const posts = [
  {
    slug: "/blog/frequencia-no-meta-ads",
    category: "canais",
    title: "Frequência no Meta Ads: o que significa e como analisar",
    description: "A frequência no Meta Ads mostra a média de vezes que a mesma pessoa viu seu anúncio num período. Entenda por que ela sobe rápido em Foz.",
    h1: "Frequência no Meta Ads: quantas vezes a mesma pessoa vê o seu anúncio, e por que isso pesa numa cidade como Foz",
    bodyHtml: "<p>A frequência no Meta Ads mostra quantas vezes, em média, o seu anúncio apareceu para a mesma pessoa num período. Se o gerenciador aponta uma frequência de 2,8 nos últimos 30 dias, isso quer dizer que o anúncio apareceu em média duas vezes e quase três para um mesmo usuário, lembrando que para algumas pessoas ele aparece um pouco mais e para outras um pouco menos. Não existe um número ideal único, mas quem faz <a href=\"/servicos/meta-ads-foz-do-iguacu\">anúncios no Instagram e no Facebook em Foz do Iguaçu</a> precisa entender a lógica dessa métrica para avaliar se a campanha está saturando o público local.</p>\n<p>O número sozinho não diz nada se você não observar a janela de tempo. Uma frequência de três vezes em 30 dias não é muito, mas imagina aparecer três vezes em sete dias para a mesma pessoa, aí já é bastante coisa.</p>\n<h2>Qual é a frequência ideal no Meta Ads?</h2>\n<p>Para uma campanha que roda o tempo todo buscando clientes novos, a minha referência para começar a observar o cansaço é por volta de três em 30 dias. Acima disso já começa a ficar muita coisa, enquanto uma frequência de um ou dois indica que está tudo bem, porque a Meta está sempre buscando novas pessoas. Veja também como funcionam as <a href=\"/blog/meta-ads-advantage-plus-2026\">campanhas Advantage+ da Meta</a>.</p>\n<p>Em outros cenários, a leitura muda. Numa campanha de Black Friday para um público amplo, eu já vi a frequência bater oito no mês e isso ser normal para esse tipo de campanha. Parece bastante, mas não é, porque a gente não lembra dos anúncios que viu todo dia. No remarketing, a frequência alta é a intenção, já que a campanha mostra o anúncio de novo para quem já teve contato com o seu negócio.</p>\n<h2>Quando a frequência alta é o objetivo?</h2>\n<p>Na véspera de um evento de uma cliente, eu pausei um remarketing que ia mal e montei uma campanha só para a lista de contatos interessados naquele evento. Pensei em usar o objetivo de alcance, mas percebi que a necessidade era a frequência, porque o evento era no dia seguinte e nós precisávamos aparecer muitas vezes em pouco tempo.</p>\n<p>Deixei a campanha no objetivo de alcance porque, na tela que eu usava, o controle de frequência aparecia ali. Limitei a três exibições por dia e coloquei o orçamento total para aqueles poucos dias. Como a lista sozinha era pequena, eu somei outro público para que o volume de entrega não ficasse muito baixo.</p>\n<h2>Por que a frequência sobe rápido em Foz do Iguaçu?</h2>\n<p>Nós operamos num mercado local pequeno, e isso muda o planejamento para quem avalia o <a href=\"/blog/google-ads-ou-meta-ads-foz-do-iguacu\">Google Ads ou Meta Ads em Foz do Iguaçu</a>. Numa clínica que anuncia aqui na região, a frequência estava em 2,8 em 30 dias. Eu avisei que logo teríamos aparecido para todo mundo, e se não trocássemos o anúncio, aquelas pessoas não iriam mais dar atenção para a gente e a conversão iria baixar. Numa cidade grande é diferente: num anúncio que rodava em São Paulo sem cansar, o motivo era que é muita gente, então é difícil aparecer para todo mundo.</p>\n<p>Um público pequeno rodando com muito dinheiro também empurra essa repetição. Eu seguro o orçamento no público que já conhece a marca, porque não vale a pena colocar um orçamento tão grande no público quente e fazer a frequência ir lá para cima, um raciocínio útil para quem se pergunta se <a href=\"https://gabriads.com/dobrar-investimento-em-anuncios/\" target=\"_blank\" rel=\"noopener noreferrer\">investir o dobro traz o dobro de clientes</a>. Outro jeito de repetir o mesmo anúncio sem querer é manter duas campanhas ativas com os mesmos criativos, uma prática que eu não recomendo, porque o mesmo anúncio fica aparecendo várias vezes para as mesmas pessoas.</p>\n<h2>O que fazer quando a frequência sobe?</h2>\n<p>Uma saída é trazer anúncio novo com regularidade. Pelo menos uma vez por mês, nós temos que tentar trazer um ou dois criativos novos para a conta, aumentando o investimento aos poucos junto com eles. Para os negócios locais, também existe a saída de ampliar a região de cobertura, montando uma oferta pensada para quem vem de fora para atingir um mercado totalmente novo.</p>\n<p>Se a campanha já roda há alguns dias e não traz resultado, eu leio a frequência ao lado do custo por mil impressões (CPM) e da taxa de cliques (CTR), uma das siglas que explico em <a href=\"https://gabriads.com/cpc-cpa-ctr-o-que-significam/\" target=\"_blank\" rel=\"noopener noreferrer\">o que significam CPC, CPA e CTR</a>. Um CPM muito caro, na minha leitura, quer dizer que o seu público está muito pequeno ou o seu criativo está ruim.</p>\n<h2>Devo trocar um anúncio que está dando certo?</h2>\n<p>Mesmo cuidando desse número, não troque um anúncio bom só por medo de cansar o público. Nós temos a impressão de que todo mundo já viu a campanha, mas sempre tem um pessoal novo aparecendo, não é todo mundo que vê.</p>\n<p>Se o anúncio deu certo por uma ou duas semanas, dificilmente ele vai parar de dar certo do nada. Testar criativos novos é para quando o resultado cai por 15 dias ou um mês seguidos, e aí olhar a frequência ajuda a ver se o problema pode ser cansaço.</p>\n<p>Em resumo: a frequência só faz sentido com o período e o objetivo ao lado. Num público local pequeno ela sobe rápido, então acompanhe o número, traga anúncio novo com regularidade, cuide do orçamento no público que já conhece você e, se fizer sentido, amplie a região. Quando a ideia é lembrar muito em pouco tempo, como na véspera de um evento, frequência alta é o objetivo, com limite.</p>\n<p>Se você anuncia em Foz do Iguaçu e região e quer que eu olhe a frequência das suas campanhas numa conversa, é só <a href=\"/contato\">falar comigo</a>.</p>",
    faq: [["O que significa frequência no Meta Ads?", "A frequência indica quantas vezes, em média, o seu anúncio apareceu para a mesma pessoa num período. O número deve ser lido sempre junto com a janela de tempo para fazer sentido."], ["Qual é a frequência ideal no Meta Ads?", "Não existe um número único para todas as campanhas. Para anúncios buscando clientes novos, uma frequência perto de três em 30 dias já serve de alerta, mas em ações de remarketing o número alto costuma ser a intenção."], ["O que fazer quando a frequência do anúncio fica alta?", "Uma saída é trazer anúncio novo com regularidade, pelo menos um ou dois criativos novos por mês, aumentando o investimento aos poucos junto com eles. Em negócios locais, também vale avaliar a ampliação da região com ofertas para quem vem de fora."]],
  },
  {
    slug: "/blog/botao-reservar-google-escolher-link",
    category: "conversao",
    title: "Botão Reservar no Google: como escolher o seu link",
    description: "O Google mudou o Perfil da Empresa e agora o dono do negócio escolhe quais links de reserva aparecem e qual fica no topo.",
    h1: "O botão de reservar do seu restaurante ou clínica no Google leva para outro site? Agora você escolhe o link",
    bodyHtml: "<p>O botão de reservar ou de agendar do seu perfil no Google pode levar o cliente para o site de um parceiro, às vezes um sistema que a empresa nem usa mais. Em 23 de novembro de 2026, segundo o Search Engine Roundtable, o Google adicionou ao Perfil da Empresa uma opção que deixa o dono escolher quais links de reserva e de agendamento de parceiros aparecem no perfil. Se você tem negócio em Foz do Iguaçu e já viu o botão Reservar do Google levar para outro site, é essa a mudança que interessa. Neste texto eu vou focar apenas nessa novidade sobre reservas, então se você precisar otimizar a sua conta de forma completa, recomendo ler antes o meu <a href=\"/blog/perfil-da-empresa-google-2026-negocios-locais\">guia do Perfil da Empresa no Google em 2026</a>.</p>\n<h2>O que o Google mudou no botão de reserva?</h2>\n<p>Segundo o portal <a href=\"https://www.seroundtable.com/google-business-profiles-appt-book-dinner-reserve-42605.html\" target=\"_blank\" rel=\"noopener noreferrer\">Search Engine Roundtable</a>, o Google liberou controles para a própria empresa gerenciar os links de agendamento e reserva de restaurante de parceiros. Uma representante do Google confirmou a mudança, avisando que agora você escolhe quais links de reserva aparecem no Google. O anúncio citou salão, clínica, estúdio fitness, serviço local e restaurante. Se a opção ainda não aparecer no seu perfil, confira de novo nos próximos dias.</p>\n<h2>Como esconder o link de um parceiro?</h2>\n<p>Segundo a <a href=\"https://support.google.com/business/answer/6218037?hl=pt-BR\" target=\"_blank\" rel=\"noopener noreferrer\">ajuda oficial do Google</a>, parceiros como sistemas de agendamento e plataformas de reserva podem colocar links no seu perfil automaticamente. A novidade é que agora o dono pode esconder esses links. Se o seu perfil exibe um sistema antigo, dá para esconder o link de agendamento do Google (tirá-lo da vista do cliente) seguindo estes passos:</p>\n<ol><li>No seu Perfil da Empresa, entre na seção \"Reserva\".</li><li>Desative a chave ao lado do provedor.</li><li>Clique em \"Confirmar\".</li></ol>\n<p>O link não é apagado, ele apenas fica escondido, e dá para voltar atrás reativando a chave. Na Pesquisa Google, o caminho começa selecionando \"Reserva\", mas no Google Maps você vai por \"Editar perfil\" e depois seleciona o tipo de transação.</p>\n<h2>Como deixar o seu link em primeiro?</h2>\n<p>O sistema permite incluir até dez links por categoria (agendar, reservar, pedir comida ou comprar). Para adicionar o seu, abra o tipo de transação, clique em \"Adicionar link\", cole o endereço da sua <a href=\"https://gabriads.com/landing-page-ou-site/\" target=\"_blank\" rel=\"noopener noreferrer\">landing page ou site</a> e clique em \"Salvar\".</p>\n<p>Se você tiver mais de um link, dá para escolher um como preferencial:</p>\n<ol><li>Entre no tipo de transação (por exemplo, \"Reserva\").</li><li>Clique em \"Escolher link preferido\".</li><li>Selecione o seu link e clique em \"Salvar\".</li></ol>\n<p>Ele passa a aparecer no topo com a marca \"Preferido pela empresa\". Os links que a própria empresa adicionou podem ser editados ou removidos.</p>\n<h2>Como funciona para restaurante com delivery?</h2>\n<p>Cerca de um mês antes, o Google já tinha liberado controles para pedidos de comida (entrega e retirada). O caminho é outro:</p>\n<ol><li>Entre em \"Entrega de comida\" e selecione o provedor.</li><li>Clique em \"Mostrar provedor aos clientes\".</li><li>Desative \"Exibir para retirada\" e/ou \"Exibir para entrega\".</li><li>Clique em \"Salvar\" e depois em \"Confirmar\".</li></ol>\n<h2>Vale para hotel e pousada?</h2>\n<p>As fontes da notícia não falam de hotel nem de pousada, então confira antes de contar com a mudança.</p>\n<p>Numa reunião comercial com a dona de uma pousada do Paraná, eu escolhi datas no perfil dela no Google e o clique levou direto para uma plataforma de reservas. Apareceu até uma segunda plataforma que ela nem usava. A minha conclusão na hora foi que o pessoal vem do Google, clica ali e vai para o site da plataforma. Ela me contava que a plataforma dava ao hóspede descontos que dependiam do cadastro dele, e o hóspede que chamava no WhatsApp pedia um print do preço de lá. Ela igualava o valor e acabava perdendo dinheiro. Como eu disse a ela na hora: \"você recebe menos\". Eu sugeri pôr um botão de WhatsApp no perfil, e ela contou que fechava as reservas por lá.</p>\n<p>O ponto de atenção é que o que eu vi parece ser o quadro de preços de hospedagem do Google, e as fontes não dizem que essa chave nova mexe nele. Para quem tem hospedagem, recomendo abrir \"Reserva\" no perfil e ver se o parceiro está lá. Se não estiver, esta mudança não resolve o seu caso. Falo mais sobre esse nicho na página sobre <a href=\"/nichos/turismo-hoteis-restaurantes-foz-do-iguacu\">marketing para turismo, hotéis e restaurantes em Foz do Iguaçu</a>.</p>\n<h2>Devo desligar a plataforma que me traz clientes?</h2>\n<p>Na mesma reunião, a dona da pousada queria sair da plataforma, mas dizia que ela trazia muita gente. Eu disse que provavelmente não tinha como sair, porque ela é uma fonte muito importante de hóspedes. Esconder o parceiro serve para um link de reserva no Perfil da Empresa que não funciona mais ou de um parceiro com quem você não trabalha mais. Se o parceiro traz cliente, o caminho é manter e marcar o seu link como \"Preferido pela empresa\". E lembre que escolher o link não resolve o problema de preço diferente, pois se o parceiro mostra um valor menor que o seu, o cliente vai comparar. Para quem quer trazer reserva direta além do perfil, falo disso no post de <a href=\"/blog/trafego-pago-para-hoteis-turismo-restaurantes-foz\">tráfego pago para hotéis, turismo e restaurantes em Foz</a>.</p>\n<h2>Quando revisar esses links em Foz do Iguaçu?</h2>\n<p>A representante do Google recomendou revisar a seção de reservas antes das festas de fim de ano, para cada link levar a uma disponibilidade certa. Em Foz, isso também vale para antes do meio do ano. Numa reunião com uma agência de turismo receptivo da cidade, nós falamos de julho como época de alta, com muita gente vindo para Foz.</p>\n<h2>O que fazer agora?</h2>\n<p>Abra hoje a seção \"Reserva\" do seu perfil e veja para onde cada botão leva. Esconda o parceiro que não funciona mais, ponha o seu link e marque-o como preferido, e mantenha ativo quem traz cliente. Se tem hospedagem, confira se o parceiro aparece mesmo nessa seção antes de contar com a mudança. Se quiser fazer essa revisão junto com alguém, conheça a <a href=\"/servicos/google-meu-negocio-foz-do-iguacu\">gestão do Google Meu Negócio em Foz do Iguaçu</a> ou é só <a href=\"/contato\">falar com a GabriAds</a>.</p>",
    faq: [["O que o Google mudou no botão de reserva?", "Em 23 de novembro de 2026, segundo o Search Engine Roundtable, o Google adicionou controles para a empresa gerenciar os links de agendamento e reserva de parceiros no Perfil da Empresa. Com eles, o dono do negócio escolhe quais links aparecem no seu perfil. Se a opção ainda não aparecer, confira de novo nos próximos dias."], ["Como tirar link de agendamento do Google?", "No seu Perfil da Empresa, entre na seção \"Reserva\", desative a chave ao lado do provedor que você quer esconder e clique em \"Confirmar\". O link fica oculto, não é apagado, e você pode reativá-lo depois se precisar."], ["Como colocar meu site como preferido pela empresa no Google?", "No tipo de transação do seu perfil, clique em \"Adicionar link\", cole o seu endereço e salve. Depois, vá em \"Escolher link preferido\", selecione o seu link e salve. Ele passa a aparecer no topo com a marca \"Preferido pela empresa\"."], ["A mudança no botão de reserva vale para hotel e pousada?", "As fontes não falam de hotel nem de pousada, e não dizem que a chave nova mexe no quadro de preços de hospedagem do Google. Abra \"Reserva\" no seu perfil e veja se o parceiro está lá. Se não estiver, esta mudança não resolve o seu caso."]],
  },
  {
    slug: "/blog/trocar-de-agencia-dono-do-instagram",
    category: "contratacao",
    title: "Trocar de agência em Foz: de quem é o seu Instagram?",
    description: "Agência com acesso ao Instagram não é necessariamente dona dele. Antes de trocar de agência, veja de quem são a página, o Instagram e a conta de anúncios.",
    h1: "Vai trocar de agência em Foz do Iguaçu? Confira antes quem é o dono do Instagram e da conta de anúncios",
    bodyHtml: "<p>Quando uma empresa aqui de Foz do Iguaçu e região decide trocar a equipe que cuida do marketing e começa a ver <a href=\"/blog/como-escolher-gestor-de-trafego-em-foz-do-iguacu\">como escolher um gestor de tráfego em Foz do Iguaçu</a>, a primeira preocupação costuma ser o contrato e o orçamento. O problema é que muita gente esquece o básico antes de fazer a mudança. A página do Facebook, o perfil do Instagram e a conta de anúncios são coisas diferentes, e você precisa ter certeza de quem é o dono de cada uma delas, e quem tem acesso, antes de trocar o pessoal. Uma agência com acesso ao Instagram não é necessariamente a dona da estrutura, e confundir isso pode travar o começo do trabalho.</p>\n<p>Em novembro de 2026 eu fiz uma reunião de início de trabalho com uma empresa de serviços de outra cidade, que estava trocando de agência aos poucos. A minha primeira intenção na chamada era pegar os acessos, porque com os acessos eu já consigo fazer as coisas. Só que ninguém que estava na reunião tinha acesso ao portfólio principal da empresa pelo próprio Facebook. Apenas uma pessoa tinha o login do Instagram, e nós passamos quase o tempo todo tentando descobrir quem tinha acesso a quê. A reunião terminou sem eu conseguir entrar nas contas, e deixamos para resolver quando a dona da empresa pudesse estar presente.</p>\n<h2>O que é o portfólio empresarial e por que ele importa?</h2>\n<p>A página do Facebook, o Instagram e a conta por onde rodam os <a href=\"/servicos/meta-ads-foz-do-iguacu\">anúncios no Instagram e no Facebook</a> são ativos separados, que ficam dentro de um portfólio empresarial da Meta (o gerenciador de negócios, ou Business Suite). A gente consegue conectar só a página e o Instagram em um outro portfólio, mas o que importa no começo é saber qual portfólio é o dono desses dois. Esse é o principal, porque é nele que conseguimos conectar outras contas e já pegar todos os ativos.</p>\n<h2>Ter acesso significa ser o dono da conta de anúncios?</h2>\n<p>Não, e foi exatamente isso que complicou a leitura da situação na reunião que eu comentei. Na tela de acesso da página, a agência que já cuidava dos anúncios aparecia como parceira, e não como dona do portfólio. Isso significa que eles tinham um acesso de parceiro no gerenciador de negócios, o que não quer dizer nada de errado por si só, mas levanta uma dúvida sobre de quem é a conta de anúncios. A conta de anúncios pode estar com a agência, e eles só puxam essa parceria para acessar os ativos da empresa. Nesse caso, estariam usando os ativos da empresa na conta de anúncios deles. Não dá para cravar que isso estava acontecendo; precisaríamos entrar no portfólio principal para ter certeza, mas é o tipo de detalhe que você precisa conferir quando decidir trocar de agência de marketing.</p>\n<h2>Quem realmente está na sua lista de acessos?</h2>\n<p>Quando olhamos a lista de quem podia mexer na página dessa empresa, vimos que o acesso total estava com uma pessoa que ninguém na reunião sabia quem era. A dona da empresa, por outro lado, tinha apenas acesso parcial, e com ele não aparecia o botão para adicionar pessoas novas. Achei que podia ser por causa disso. Além disso, a página ainda estava ligada a um portfólio antigo que eles não usavam mais.</p>\n<p>Em outro cliente que atendi, havia um gestor de tráfego que ainda estava na conta, e eu mesmo avisei que não consigo remover, só o dono da conta consegue fazer isso.</p>\n<p>Bagunça acumulada também atrapalha. Naquela mesma reunião, no perfil do Facebook de um funcionário, havia portfólios antigos de outros negócios, que ele tinha emprestado o perfil para criar. Eles não puderam ser excluídos (suspeitei de pagamento em aberto), e o limite de portfólios daquele perfil impediu criar um novo.</p>\n<h2>Por que a verificação de segurança depende do celular do dono?</h2>\n<p>O Facebook fica pedindo verificação para qualquer coisa que você vai fazer. Naquela reunião, os códigos de verificação iam direto para o celular da dona, que não estava presente, e ninguém tinha o código reserva que a pessoa salva quando ativa a verificação em duas etapas. Quando tentamos pelo Facebook dela, a Meta pediu reconhecimento facial ou chave de acesso, e não tinha como passar por isso pela tela compartilhada da reunião. Sem passar dessa verificação, eu conseguiria no máximo o acesso à página, não à gestão dos anúncios.</p>\n<h2>Como fazer a transição de agência do jeito certo?</h2>\n<p>Se você vai mudar quem cuida do seu tráfego, o melhor é que a operação antiga e a nova não se confundam. O ideal é eu entrar como administrador, numa conta separada, e não ficar usando a senha do dono, para o pessoal da outra agência não misturar nada. Quando monto do zero, o caminho é o mesmo: o cliente me convida para o portfólio da empresa, escolhe os ativos que eu vou gerenciar, e a conta de anúncios é criada dentro do próprio portfólio do cliente. É assim que costumo <a href=\"/servicos/criacao-de-contas\">organizar contas de anúncio e acessos</a>. No perfil da empresa no Google o raciocínio é parecido: eu entro como gerente, não proprietário, porque senão você perde a propriedade do perfil.</p>\n<p>E aqui vai um contraponto: não acho que vale a pena criar um Facebook ou Instagram do zero se você já tem tudo rodando. Mudar o dono da conta às pressas também não é a saída. Na minha experiência com o Google, trocar o proprietário faz a conta passar por revisão de novo. E certas coisas não se transferem: em outro caso, a conta de anúncios antiga não pôde ir para a estrutura nova, e foi preciso abrir outra. Resolva as permissões da estrutura atual, veja <a href=\"https://gabriads.com/quanto-custa-um-gestor-de-trafego/\" target=\"_blank\" rel=\"noopener noreferrer\">o que olhar no contrato antes de assinar com um gestor</a> e tente seguir com o que já tem histórico.</p>\n<p>Antes de assinar com um novo gestor de tráfego em Foz do Iguaçu ou avisar a equipe atual da saída, confira qual portfólio é dono da página e do Instagram, de quem é a conta de anúncios e quem aparece na lista de acesso de cada um, com que permissão. Garanta que você, como dono da empresa, consegue entrar, com o celular da verificação em mãos. Se você vai fazer essa troca, pode <a href=\"/contato\">falar comigo</a> e eu faço essa conferência das suas contas junto com você numa chamada, antes de você trocar a sua agência.</p>",
    faq: [["Quem é o dono da conta de anúncios quando uma agência gerencia o tráfego?", "A conta de anúncios pode estar no portfólio da própria agência, que usa um acesso de parceiro para chegar aos ativos da sua empresa, ou pode estar no seu próprio portfólio empresarial. Só entrando no portfólio principal dá para ter certeza."], ["O que acontece com meu Instagram se eu trocar de agência de marketing?", "Depende de qual portfólio é dono da página e do Instagram e de quem aparece na lista de acesso de cada um. Por isso vale conferir isso antes da troca. O que já funciona não precisa ser recriado do zero."], ["Preciso passar a minha senha para o novo gestor de tráfego?", "O ideal é o novo gestor entrar como administrador, e não ficar usando a senha do dono. Na troca, isso é feito numa conta separada, para não misturar com a operação da agência antiga."]],
  },
  {
    slug: "/blog/marketing-neuropsicologia-foz-do-iguacu",
    category: "nichos",
    title: "Marketing neuropsicologia Foz do Iguaçu: autismo no Google",
    description: "Teste de autismo e avaliação neuropsicológica são o mesmo serviço. Como usar os dois nomes no Google Ads de uma clínica em Foz do Iguaçu.",
    h1: "Clínica de neuropsicologia em Foz do Iguaçu: o paciente pesquisa \"teste de autismo\", não \"avaliação neuropsicológica\"",
    bodyHtml: "<p>O serviço tem um nome técnico, mas quem vai pagar por ele pesquisa de um jeito diferente. Uma clínica aqui da cidade faz avaliação neuropsicológica, e o pai ou a mãe que desconfia de autismo no filho vai ao Google e digita \"teste de autismo\". É exatamente o mesmo serviço, só que com dois nomes. Para quem faz <a href=\"/nichos/profissionais-da-saude-foz-do-iguacu\">anúncios para profissionais da saúde em Foz do Iguaçu</a>, entender essa diferença muda as palavras-chave, o anúncio e a página.</p>\n<h2>Teste de autismo e avaliação neuropsicológica são serviços diferentes?</h2>\n<p>Não, e a pergunta surgiu numa campanha real. Revendo as pesquisas que acionavam o anúncio de uma clínica de psicologia de Foz do Iguaçu, o time viu que a maior parte falava de \"teste de autismo\", de autismo em criança e de TDAH. O serviço anunciado era a avaliação neuropsicológica. Alguém do time sugeriu separar as coisas. A ideia era criar uma campanha só de \"teste de autismo\", que sairia mais barata, e depois oferecer a avaliação neuropsicológica durante o atendimento.</p>\n<p>Numa reunião com o time em novembro de 2026, eu expliquei que não. O teste de autismo é a avaliação neuropsicológica. Teste de autismo é o nome informal, mas o processo para identificar o autismo é a avaliação, o conjunto de testes que diz o que a pessoa tem. Não existem dois produtos diferentes para vender, existe um serviço que o paciente chama de um jeito e a clínica de outro. Num <a href=\"/servicos/google-ads-foz-do-iguacu\">Google Ads em Foz do Iguaçu</a> para a área da saúde, o nome informal entra junto do técnico quando quer dizer o mesmo serviço.</p>\n<h2>O que colocar nas palavras-chave?</h2>\n<p>O nome que o paciente usa precisa ir para as palavras-chave. Na conta dessa clínica, as palavras de teste já estavam na campanha desde o começo de novembro, junto de \"avaliação neuropsicológica\": \"teste para autismo\", \"teste para identificar autismo\" e \"teste neuropsicológico\". A própria recomendação do Google Ads para a conta apontava os mesmos nomes informais, como \"teste para autismo\" e \"teste para TDAH\".</p>\n<p>Uma pesquisa específica me chamou a atenção: alguém procurou por autismo junto da palavra \"particular\", e eu marquei como boa. A palavra \"particular\" sugere alguém que já pensa em pagar pelo atendimento.</p>\n<p>Ao mesmo tempo, as pesquisas com o nome da cidade ficaram. Na revisão das exclusões, eu mandei manter \"psicologia em Foz do Iguaçu\" e \"clínicas de psicologia em Foz do Iguaçu\". Quem pesquisa com o nome da cidade está procurando onde ser atendido.</p>\n<p>Isso não significa abrir a campanha para qualquer palavra. Nessa mesma conta, quando a correspondência foi aberta para ampla para tentar ganhar volume, chegou também muito contato desqualificado. Para essas palavras de teste, eu preferi não usar a ampla: é muito amplo. Entender <a href=\"https://gabriads.com/o-que-e-palavra-chave/\" target=\"_blank\" rel=\"noopener noreferrer\">o que é palavra-chave e os tipos de correspondência</a> evita desperdiçar orçamento com o público errado.</p>\n<h2>O anúncio e o site precisam falar de autismo?</h2>\n<p>Sim. Depois de mexer nas palavras, a decisão seguinte foi conferir se os anúncios e a página diziam \"autismo\" com todas as letras. Para anunciar avaliação neuropsicológica no Google Ads, a linguagem do anúncio tem que bater com a da pesquisa. Os anúncios da clínica já tinham títulos como \"avaliação para autismo\", \"avaliação de transtornos\" e \"Identifique neurodivergências\", o que eu achei bom.</p>\n<p>O que ficou para rever foi a página de destino. Quem pesquisa por \"teste de autismo\" precisa encontrar essa palavra escrita assim que clica no link, e não apenas o termo técnico da psicologia. É assim que pensamos uma <a href=\"/blog/landing-page-para-negocios-locais-em-foz-do-iguacu\">página para quem chega do anúncio</a>.</p>\n<h2>Quando o nome informal atrai o público errado?</h2>\n<p>Quando ele não quer dizer o mesmo serviço da clínica. Quem pesquisa sintoma quer entender o que sente, não marcar avaliação, e já expliquei <a href=\"https://gabriads.com/marketing-digital-para-psicologos/\" target=\"_blank\" rel=\"noopener noreferrer\">por que quem pesquisa sintoma ainda não quer marcar consulta</a>.</p>\n<p>Na conta dessa clínica, \"tratamento para autismo\" foi apontada como pesquisa que não era de avaliação. É de quem procura outra coisa.</p>\n<h2>Por que a Performance Max é mais restrita para clínica de saúde?</h2>\n<p>Na minha leitura do que aconteceu na conta, porque ela aparece para a pessoa sem a pessoa pesquisar. A clínica testou uma campanha Performance Max, pensada para aparecer no patrocinado do mapa. Nessa conta, o Google barrou algumas peças por política de saúde em publicidade personalizada. A campanha de pesquisa, que responde a quem buscou, passou.</p>\n<p>Depois de cerca de duas semanas sem nenhum contato na Performance Max, eu voltei para a campanha de pesquisa. Se você vai criar um anúncio para clínica de neuropsicologia, precisa conferir a política do Google e a regra do seu conselho profissional antes de escrever qualquer texto.</p>\n<h2>O que perguntar antes de escolher as palavras do anúncio?</h2>\n<p>Pergunte como o paciente chama o que você faz. Se o nome que ele usa quer dizer o mesmo serviço que o seu, esse nome entra nas palavras-chave, no texto do anúncio e na página, junto do nome técnico. Se quer dizer outra coisa, como o tratamento ou o sintoma, fica de fora. Se quiser, posso olhar com você as pesquisas que estão trazendo o anúncio da sua clínica hoje: é só <a href=\"/contato\">me chamar pela página de contato</a>.</p>",
    faq: [["Teste de autismo e avaliação neuropsicológica são a mesma coisa?", "Sim. Teste de autismo é o nome informal; o processo para identificar o autismo é a avaliação neuropsicológica, o conjunto de testes que diz o que a pessoa tem. Não são dois produtos, é um serviço que o paciente chama de um jeito e a clínica de outro."], ["Quais palavras-chave usar para anunciar avaliação neuropsicológica no Google Ads?", "O nome técnico junto do nome que o paciente usa, como \"teste para autismo\", \"teste para identificar autismo\" e \"teste neuropsicológico\". Pesquisas com o nome da cidade, como \"clínicas de psicologia em Foz do Iguaçu\", foram mantidas porque são de quem procura onde ser atendido. Para as palavras de teste, a correspondência ampla foi evitada."], ["A página da clínica precisa falar de autismo?", "Sim. Quem pesquisou \"teste de autismo\" precisa encontrar essa palavra assim que chega à página, e não apenas o termo técnico. Os títulos dos anúncios também devem dizer \"autismo\" com todas as letras."], ["Por que a Performance Max é mais restrita para anúncios de saúde?", "Na minha leitura, porque esse tipo de campanha aparece para a pessoa sem ela pesquisar. No que eu vi na conta citada no post, o Google barrou peças por política de saúde em publicidade personalizada, enquanto a campanha de pesquisa passou. Depois de cerca de duas semanas sem nenhum contato, eu voltei para a campanha de pesquisa."]],
  },
  {
    slug: "/blog/2026-12-04-clinica-foz-anunciar-no-google-para-o-paraguai",
    category: "nichos",
    title: "Como clínica em Foz do Iguaçu pode anunciar para o Paraguai",
    description: "Caso de um consultório de Foz do Iguaçu que criou campanha no Google para quem está do lado paraguaio: local, idioma, anúncio e a dúvida que ficou.",
    h1: "Clínica em Foz do Iguaçu: como anunciar no Google para quem mora no Paraguai",
    bodyHtml: "<p>Se você tem clínica ou consultório de saúde aqui na fronteira e pensa em atender pacientes que moram do outro lado da ponte, este texto mostra como anunciar para o Paraguai a partir de Foz do Iguaçu no Google Ads, pensando em quem mora no país vizinho e procura atendimento do lado brasileiro. A resposta curta é que dá, com uma campanha que mostra o anúncio para quem está na região do lado paraguaio, e não para quem só se interessa por ela, idiomas escolhidos pensando em quem tem o celular em espanhol e um anúncio que fala de Foz sem disfarçar. Um detalhe importante logo de início: não estamos falando de pessoas que pesquisam passagem, ônibus ou passeio para o Paraguai. Essas são outras buscas e outro assunto. O foco aqui é quem reside na região vizinha e precisa do seu serviço de saúde.</p>\n<p>Para mostrar como essa configuração é feita na prática, vou detalhar um caso de outubro de 2026. A nossa equipe criou uma campanha no Google Ads separada, focada apenas no lado paraguaio, para um consultório de ortopedia de Foz do Iguaçu que já tinha uma campanha local ativa e funcionando. Quando trabalhamos com <a href=\"/nichos/profissionais-da-saude-foz-do-iguacu\">anúncios para profissionais da saúde em Foz do Iguaçu</a>, a configuração exige atenção aos detalhes para não gastar com um público que dificilmente vai cruzar a ponte para uma consulta.</p>\n<h2>Dá para anunciar só para quem está do outro lado da fronteira?</h2>\n<p>Sim, a ferramenta permite mostrar os anúncios para quem está naquela região. O ponto principal dessa configuração está em uma opção de localização: a segmentação apenas por presença.</p>\n<p>Na configuração de local, havia a opção de presença ou interesse. Para a campanha desse consultório, eu pedi para desativar essa opção e manter apenas presença, porque, senão, ia começar a vir gente de fora dessa região. A ideia é que o anúncio apareça para quem está na área escolhida. Nós conferimos no mapa quais áreas essa seleção pegava, e vimos que ela incluía um trecho do lado brasileiro, perto da ponte. Considerei isso aceitável. Esse tipo de conferência no mapa faz parte do trabalho de <a href=\"/servicos/google-ads-foz-do-iguacu\">Google Ads em Foz do Iguaçu</a>.</p>\n<h2>Em que idioma anunciar?</h2>\n<p>Nesse caso, a campanha ficou com português, espanhol e inglês.</p>\n<p>Na hora de selecionar os idiomas para a campanha, pensei primeiro em deixar apenas o português, como uma forma de filtrar as buscas. Porém, lembrei que tem brasileiro com o celular configurado em espanhol, além das pessoas do lado paraguaio que pesquisam em espanhol. Por conta disso, deixei português, espanhol e inglês ativos na campanha.</p>\n<p>Chegamos a considerar o guarani, mas acabei tirando da lista depois que um colega concordou que não ia ter. A ideia por trás dessa decisão é que o idioma do aparelho não diz quem a pessoa é.</p>\n<h2>O anúncio precisa esconder que o atendimento é em Foz?</h2>\n<p>Nesse caso, não precisou. Nos textos da campanha do consultório, os títulos continuaram citando Foz do Iguaçu abertamente, acompanhados dos tratamentos do ortopedista, como joelho, ombro e cotovelo, avaliação e reabilitação.</p>\n<p>Eu avaliei que não precisava esconder a cidade porque quem pesquisa do lado paraguaio já sabe que o consultório fica em Foz. A pessoa está procurando justamente alguém daqui para o atendimento. O anúncio não foi reescrito para parecer que a clínica ficava do outro lado da fronteira, mantendo a clareza sobre onde a consulta acontece.</p>\n<h2>Como medir os contatos e o que esperar no começo?</h2>\n<p>Como acontece com toda campanha nova, o volume começou pequeno. A estratégia inicial foi usar palavras em correspondência exata, o que entrega uma quantidade menor de buscas. Na primeira semana, a campanha registrou poucas impressões e poucos cliques, o que nos levou a ampliar a correspondência das palavras, mantendo as exatas ainda ativas na estrutura.</p>\n<p>Isso mostra que campanha voltada para o outro lado da fronteira também pede paciência no começo.</p>\n<p>Nas semanas seguintes, apareceram conversões pelo botão de WhatsApp da clínica. O fluxo foi irregular, com alguns dias registrando contatos e outros sem nenhum. Pelo que deu para ver, o relatório do Google Ads já mostrava as conversões separadas por campanha, indicando se cada contato tinha vindo da campanha do Paraguai ou da de Foz.</p>\n<h2>O que pode dar errado ao separar a campanha?</h2>\n<p>Depois que essa campanha nova para o Paraguai foi ativada, a campanha de Foz que ficava na mesma conta, e que até então funcionava, piorou. O custo por contato subiu e o volume de contatos caiu.</p>\n<p>Eu levantei a dúvida com o nosso time: será que teria sido melhor apenas adicionar as cidades paraguaias à campanha de Foz que já estava no ar, em vez de criar uma campanha nova? Eu não sei a causa dessa piora. No mesmo período, ocorreram mudanças no site da clínica e nas ações de conversão, fatores que também mexem no resultado. Somado a isso, o volume de pesquisa nas cidades do lado paraguaio é limitado, e o período observado foi curto.</p>\n<p>Fica a lição honesta sobre o teste: separar campanha é uma decisão que tem custo, e nós não conseguimos provar que o problema foi causado pela divisão.</p>\n<h2>O que este caso prova e qual é o próximo passo?</h2>\n<p>Esse caso não prova que anunciar para o país vizinho traz paciente que atravessa a ponte, nem que compensa o investimento. É uma clínica e um período curto. O que o caso mostra é como a configuração foi feita e que, pelo que deu para ver, o relatório indica de qual campanha vem cada contato.</p>\n<p>Anunciar para quem mora do outro lado da fronteira é possível, e a configuração é simples: selecionar o local apenas por presença, configurar os idiomas pensando em quem usa o celular em espanhol, e exibir um anúncio que fala da nossa cidade sem tentar disfarçar a localização. A recomendação é testar pequeno, acompanhar no relatório os contatos de cada campanha e, antes de criar outra campanha, pesar se não basta ampliar o local da que já funciona, sabendo que isso também mexe nela.</p>\n<p>Se você ainda pesquisa onde colocar a sua verba, vale a leitura sobre <a href=\"/blog/google-ads-ou-meta-ads-foz-do-iguacu\">Google Ads ou Meta Ads em Foz</a>. E se quiser conversar sobre o caso da sua clínica, <a href=\"/contato\">fique à vontade para falar com a GabriAds</a>.</p>",
    faq: [["Dá para anunciar no Google só para quem está no Paraguai?", "Sim. No caso do consultório, a campanha foi configurada com a localização apenas por presença, para o anúncio aparecer para quem está na área escolhida, e não para quem só demonstrou interesse por ela de outro lugar. Ao conferir no mapa, a seleção incluía um trecho do lado brasileiro perto da ponte, o que foi considerado aceitável."], ["Em qual idioma configurar o anúncio para quem mora no Paraguai?", "No caso relatado, a campanha ficou com português, espanhol e inglês, e o guarani foi retirado. A razão é que tem brasileiro com o celular em espanhol e gente do lado paraguaio que pesquisa em espanhol. O idioma do celular não diz quem a pessoa é."], ["Preciso esconder que a minha clínica fica em Foz do Iguaçu?", "No caso do consultório, não foi preciso. A avaliação foi que quem pesquisa do lado paraguaio já sabe que o atendimento é em Foz e procura alguém daqui, então os títulos continuaram citando a cidade e os tratamentos."], ["Separar a campanha para o Paraguai afeta a campanha que já roda em Foz?", "No caso relatado, a campanha de Foz piorou depois que a do Paraguai começou, mas não dá para provar que a causa foi a separação, porque no mesmo período mudaram o site e as ações de conversão. Ficou a dúvida se teria sido melhor só adicionar as cidades paraguaias à campanha que já funcionava. Separar campanha é uma decisão que tem custo."]],
  },
  {
    slug: "/blog/o-que-e-pixel-do-facebook",
    category: "conversao",
    title: "O que é pixel do Facebook (Meta) e para que serve",
    description: "O pixel do Facebook é um código que avisa a plataforma sobre as ações do visitante no site. O texto detalha o que a ferramenta mede e o que muda sem ela.",
    h1: "O que é pixel do Facebook (pixel da Meta) e por que o anúncio fica mais difícil de vender sem ele",
    bodyHtml: "<p>O pixel do Facebook, que a página oficial chama de pixel da Meta, é um código instalado no seu site que funciona como um rastreador. Ele avisa a plataforma sobre o que o visitante fez na sua página. Na minha experiência, anunciar no Facebook e no Instagram para vender sem essa ferramenta torna o trabalho bem mais difícil. Se você tem um negócio em Foz do Iguaçu e região, eu te pergunto: onde a sua venda acontece? Ela pode ocorrer no seu próprio site, numa página de reserva, numa plataforma de ingressos ou até mesmo no WhatsApp, e isso muda o que precisa ser ligado à Meta.</p>\n<h2>O que é o pixel do Facebook e o que ele registra?</h2>\n<p>Segundo a <a href=\"https://www.facebook.com/business/tools/meta-pixel\" target=\"_blank\" rel=\"noopener noreferrer\">página oficial do Pixel da Meta</a>, ele é um trecho de código JavaScript colocado no site para acompanhar a atividade de quem visita a página e otimizar o desempenho dos anúncios. Ele envia à Meta os dados dessas ações. A própria empresa afirma que ele é usado por milhões de empresas no mundo todo.</p>\n<p>Na prática, funciona como um caminho de volta: quando alguém compra, a Meta fica sabendo que aquela pessoa veio de um anúncio que viu. Você pode entender esse processo no material sobre <a href=\"/servicos/rastreamento-e-conversao\">como funciona o rastreamento e a conversão</a>. A Meta possui dezessete eventos padrão já pré-configurados. Entre eles, estão a visualização de conteúdo, a adição ao carrinho e a compra. Além desses, a plataforma permite criar eventos personalizados para ações do seu negócio.</p>\n<h2>O que acontece com o anúncio sem ele?</h2>\n<p>Quando você anuncia sem o pixel, a Meta mostra o anúncio, mas não fica sabendo quem comprou. O gestor também não consegue mostrar ao dono do negócio o que o anúncio trouxe. Num caso recente, um cliente promovia um evento com venda de ingressos numa plataforma própria. Ele já tinha criado sozinho uma campanha de tráfego. Esse tipo de campanha só manda a pessoa para o site de venda e não tem objetivo de venda.</p>\n<p>Preferi segurar a campanha de venda e pedir antes que a plataforma de ingressos fosse ligada ao pixel e à API de Conversões da Meta. Expliquei para ele que, sem essa conexão, ficaria bem mais difícil vender, porque a Meta não teria como saber quem estava comprando os ingressos. Também disse que isso era essencial para qualquer venda por tráfego.</p>\n<p>A Meta recomenda usar o pixel junto com a API de Conversões, que atua como um segundo caminho para enviar a mesma informação. Segundo a Meta, ter os dois funcionando melhora a cobertura dos eventos e a qualidade da correspondência dos dados.</p>\n<h2>E se a venda acontece fora do site ou no WhatsApp?</h2>\n<p>O pixel de site enxerga o que acontece no site. Se você fecha vendas fora dele, seja no WhatsApp ou por telefone, vai precisar de outra ligação. Numa conta que vende por WhatsApp, liguei a Meta por um conjunto de dados de mensagens e pela API. Sobre esse cenário, veja o guia de <a href=\"/blog/como-rastrear-leads-de-trafego-pago\">como rastrear leads de tráfego pago</a>.</p>\n<p>Vale lembrar que a página da Meta não promete venda. Ela fala em melhor desempenho, alcance de públicos e mensuração. Outro ponto é que subir para a Meta uma lista de quem já comprou nem sempre resolve. Pelo que vejo no dia a dia, pode ser que a lista nem dê para usar quando há poucas pessoas nela, porque geralmente é preciso bastante gente, mas mesmo assim vale tentar. Por fim, se você herdou um pixel de outra loja ou de um projeto diferente, pode ficar com o público de outra coisa. Muitas vezes é melhor criar um pixel novo.</p>\n<h2>Como saber se o meu negócio já tem um?</h2>\n<p>Antes de pedir para alguém instalar ou de pagar por esse serviço, confira se o seu site já possui a ferramenta. No caso do evento, antes de pedir qualquer coisa à plataforma, conferi o painel dela, porque às vezes já está feito.</p>\n<p>Você consegue ver se o pixel está recebendo eventos pelo Gerenciador de Eventos da Meta, que também te ajuda a resolver problemas. Se você usa o navegador Chrome, pode testar a instalação da sua página com a extensão Meta Pixel Helper.</p>\n<p>Para configurar do zero, a Meta pede conta empresarial ativa, conta de anúncios e acesso de administrador ao site. Existem quatro formas de instalar: manual, por integração de parceiros, pelo Google Tag Manager ou por ferramenta sem código.</p>\n<h2>O que conferir antes de anunciar para vender?</h2>\n<p>Com o pixel funcionando, a Meta aprende com o que aconteceu de verdade. Antes de colocar dinheiro em <a href=\"/servicos/meta-ads-foz-do-iguacu\">anúncios no Facebook e no Instagram</a> com a intenção de vender, verifique se o código existe e se está recebendo os eventos certos. Se a venda acontece fora do seu site, pergunte quem faz essa ligação. Se quiser conferir como está essa configuração no seu negócio, é só <a href=\"/contato\">falar comigo sobre o seu caso</a>.</p>",
    faq: [["O que é o pixel do Facebook?", "É um trecho de código JavaScript colocado no seu site para acompanhar as ações dos visitantes. Ele avisa a plataforma sobre o que o usuário fez, como visualizar um conteúdo, adicionar um produto ao carrinho ou finalizar uma compra."], ["Para que serve a API de Conversões da Meta?", "A API de Conversões atua como um segundo caminho para enviar os mesmos dados do pixel para a plataforma. A Meta recomenda usar os dois recursos juntos para melhorar a cobertura dos eventos e a qualidade da correspondência de dados."], ["Como saber se o meu negócio já tem o pixel instalado?", "Você pode conferir se a ferramenta está recebendo eventos pelo Gerenciador de Eventos da Meta. Quem utiliza o navegador Chrome também pode testar a instalação com a extensão Meta Pixel Helper."], ["O pixel do Facebook garante aumento nas vendas?", "Não, a ferramenta por si só não promete venda. A Meta fala em melhor desempenho dos anúncios, alcance de públicos e mensuração, mas não promete que as vendas vão acontecer só por instalar o código."]],
  },
  {
    slug: "/blog/tiktok-ads-para-negocios-locais-foz-do-iguacu",
    category: "canais",
    title: "TikTok Ads para Negócios Locais em Foz do Iguaçu: Guia 2026",
    description: "Saiba como usar TikTok Ads para atrair clientes locais em Foz do Iguaçu: formatos, orçamento, segmentação e estratégias práticas para PMEs em 2026",
    h1: "TikTok Ads para negócios locais em Foz do Iguaçu: guia prático 2026",
    intro: "O TikTok Ads se tornou uma alternativa real de mídia paga para pequenas e médias empresas em Foz do Iguaçu, com custos competitivos e segmentação local eficiente.",
    cta: "Quero atrair mais clientes com tráfego pago",
    body: [
      ["p", "O TikTok deixou de ser uma rede social de entretenimento para jovens e se tornou, em 2026, uma plataforma de publicidade relevante para empresas de todos os tamanhos, inclusive negócios locais em cidades como Foz do Iguaçu. Com mais de 100 milhões de usuários ativos no Brasil, o TikTok oferece alcance, segmentação por localização e custos por clique que ainda competem favoravelmente com plataformas mais estabelecidas como o Meta Ads. Para donos de negócio em Foz do Iguaçu, entender como o TikTok Ads funciona e como ele pode ser aplicado ao contexto local é uma vantagem competitiva real enquanto a maioria dos concorrentes ainda não usa o canal."],
      ["h2", "Por Que o TikTok Cresceu Como Canal de Publicidade Local"],
      ["p", "O crescimento do TikTok como ferramenta de publicidade não foi acidental. A plataforma investiu no TikTok for Business criando um Ads Manager completo com opções de segmentação por localização, idade, interesses e comportamento, similar ao que o Meta Ads oferece. Para negócios locais, a segmentação geográfica permite que os anúncios sejam exibidos apenas para usuários em cidades específicas ou em um raio de quilômetros ao redor do endereço do negócio, tornando o gasto com mídia muito mais eficiente do que em canais com alcance nacional indiscriminado."],
      ["p", "O comportamento dos usuários no TikTok também mudou ao longo dos anos. Em 2026, a plataforma não é dominada exclusivamente por adolescentes fazendo vídeos de dança. A base de usuários no Brasil se expandiu para incluir adultos entre 25 e 44 anos, um público com poder de compra e interesse em descobrir produtos e serviços locais. Para um restaurante em Foz do Iguaçu que quer atrair moradores e turistas, ou para uma clínica de estética que quer se destacar entre mulheres da cidade, esse público mais maduro é exatamente o perfil de cliente que se quer atingir com anúncios pagos."],
      ["p", "Outro fator importante é o custo. O TikTok Ads ainda apresenta custos por clique e por impressão menores do que o Meta Ads em muitos segmentos, especialmente para anunciantes locais com orçamentos menores. Isso acontece porque o mercado de anunciantes no TikTok, embora crescendo rapidamente, ainda tem menos concorrência do que no Facebook e Instagram. Para uma pequena empresa em Foz do Iguaçu com orçamento mensal de 500 a 800 reais para mídia paga, o TikTok pode oferecer mais alcance por real investido do que outras plataformas já saturadas."],
      ["h2", "Como Funciona a Segmentação Local no TikTok Ads"],
      ["p", "A segmentação geográfica do TikTok Ads funciona em dois níveis. O primeiro é a segmentação por cidade ou estado, que permite escolher exatamente em quais municípios os anúncios serão exibidos. Para um negócio em Foz do Iguaçu que atende apenas moradores locais, essa opção garante que o orçamento seja usado exclusivamente para alcançar pessoas que podem de fato visitar o estabelecimento ou contratar o serviço. O segundo nível é a segmentação por raio de distância a partir de um endereço específico, funcionando de forma similar ao Local Services Ads do Google."],
      ["p", "Além da segmentação geográfica, o TikTok usa o histórico de comportamento dos usuários para refinar quem vê os anúncios. Um usuário que frequentemente assiste vídeos sobre gastronomia em Foz do Iguaçu tem maior probabilidade de ver um anúncio de restaurante local do que alguém com interesses completamente diferentes. Essa camada de segmentação por interesse e comportamento é o que diferencia o TikTok Ads de mídias tradicionais como panfleto e rádio, onde o alcance é geográfico mas não há filtro por perfil de consumidor."],
      ["p", "Para negócios que atendem turistas, o TikTok oferece uma vantagem particular. Turistas que chegam a Foz do Iguaçu geralmente continuam usando o TikTok durante a viagem, e é possível segmentar usuários que estão temporariamente na cidade, mesmo que o endereço registrado no perfil seja de outro estado. Hotéis, pousadas, restaurantes e agências de turismo em Foz podem criar campanhas para capturar a atenção de visitantes já dentro da cidade, um público com alta intenção de consumo e pouco tempo para tomar decisões."],
      ["h2", "Formatos de Anúncio Disponíveis no TikTok Ads Manager"],
      ["p", "O TikTok Ads oferece diferentes formatos de anúncio, cada um com características e custos distintos. O formato mais comum e acessível para pequenas empresas é o In-Feed Ad, que aparece naturalmente no feed do usuário enquanto ele rola os vídeos, semelhante a como os posts patrocinados aparecem no Instagram. O anúncio dura entre 9 e 60 segundos, tem botão de chamada para ação e pode direcionar o usuário para um site, perfil do TikTok ou formulário de cadastro. É o formato mais indicado para negócios locais iniciando no canal."],
      ["p", "Outro formato relevante é o Spark Ads, que permite impulsionar um vídeo orgânico já publicado no perfil da empresa, transformando conteúdo que performou bem organicamente em anúncio pago. Esse formato é especialmente útil para negócios que já têm presença ativa no TikTok e identificaram vídeos que geram engajamento natural. Em vez de criar um criativo novo do zero, o Spark Ads amplifica o que já funciona, mantendo os comentários, curtidas e compartilhamentos originais no vídeo, o que aumenta a prova social e a credibilidade do anúncio diante de novos espectadores."],
      ["p", "Para negócios com maior orçamento, o TopView Ad é um formato de alto impacto que exibe o vídeo assim que o usuário abre o aplicativo, garantindo atenção total por até 60 segundos antes de qualquer outro conteúdo aparecer. É indicado para campanhas de lançamento, eventos especiais ou promoções de alta temporada. Para um hotel em Foz do Iguaçu anunciando uma promoção de Carnaval ou réveillon, ou para uma agência de turismo divulgando um pacote especial para as Cataratas, esse formato garante visibilidade imediata para um público local e turístico simultâneo."],
      ["h2", "Orçamento Mínimo e Custos Reais para Começar"],
      ["p", "O TikTok Ads tem um orçamento mínimo diário de aproximadamente 20 reais por conjunto de anúncios, o que equivale a cerca de 600 reais mensais em investimento contínuo. Na prática, para negócios locais em Foz do Iguaçu testando o canal pela primeira vez, é recomendável começar com 800 a 1.500 reais mensais durante os primeiros dois ou três meses. Esse valor é suficiente para o algoritmo aprender qual público responde melhor aos anúncios e gerar dados confiáveis para otimização antes de decisões de escala."],
      ["p", "Os custos médios no TikTok Ads para negócios locais no Brasil em 2026 variam por objetivo de campanha. Para campanhas de alcance, o CPM (custo por mil impressões) fica entre 5 e 15 reais dependendo do público e da concorrência no segmento. Para campanhas de tráfego, o CPC (custo por clique) fica entre 0,50 e 2 reais para a maioria dos segmentos de serviços locais. Para campanhas de geração de leads, o custo por lead varia entre 10 e 60 reais, dependendo do segmento, da qualidade do criativo e da competição no público segmentado."],
      ["p", "É importante entender que esses custos tendem a subir à medida que mais anunciantes locais entram na plataforma. Negócios que começarem a anunciar no TikTok Ads agora têm a vantagem de construir uma base de dados de audiência, os chamados custom audiences, enquanto os custos ainda são competitivos. Quando a concorrência local aumentar no futuro, quem já tiver dados históricos e audiências de remarketing consolidadas terá vantagem de custo e eficiência sobre quem estiver começando do zero, exatamente como aconteceu com o Meta Ads entre 2015 e 2020."],
      ["h2", "Segmentos em Foz do Iguaçu que Mais se Beneficiam do TikTok Ads"],
      ["p", "Nem todo segmento tem o mesmo retorno com TikTok Ads. Para negócios em Foz do Iguaçu, os segmentos que mais se beneficiam são aqueles com apelo visual, ciclo de decisão curto e público presente na plataforma. Restaurantes e bares se destacam por poderem mostrar pratos, ambiente e experiência em vídeos curtos que geram desejo imediato. Um vídeo de 15 segundos mostrando um prato sendo preparado ou a vista do salão de um restaurante pode gerar muito mais impacto do que uma foto estática em outro canal."],
      ["p", "O setor de turismo e hospedagem é outro grande beneficiário. Hotéis, pousadas e agências de turismo em Foz do Iguaçu têm acesso a uma audiência que consome conteúdo sobre viagens de forma constante no TikTok. Vídeos mostrando os quartos, a piscina, a Cataratas do Iguaçu ao fundo ou depoimentos de hóspedes são formatos que performam bem organicamente e ainda melhor como anúncios direcionados para pessoas interessadas em turismo que planejam ou já estão em Foz do Iguaçu. A combinação de conteúdo aspiracional com segmentação local é especialmente poderosa para esse setor."],
      ["p", "Profissionais de estética, saúde e bem-estar também têm bons resultados com TikTok Ads em Foz do Iguaçu. Clínicas de estética, salões, academias e nutricionistas encontram na plataforma um público que consome conteúdo de transformação e resultado, justamente o tipo de conteúdo que esses negócios podem produzir com facilidade, mostrando antes e depois, rotinas e depoimentos. Para esses profissionais, o TikTok pode ser um canal complementar ao Instagram com custos de alcance menores e uma audiência parcialmente diferente, ampliando o volume de contatos gerados mensalmente."],
      ["h2", "TikTok Ads Versus Meta Ads: Comparação para Negócios Locais"],
      ["table", [
        ["Critério", "TikTok Ads", "Meta Ads"],
        ["Formato dominante", "Vídeo curto (9-60s)", "Imagem, carrossel, vídeo"],
        ["Faixa etária no BR", "18-35 anos", "25-45 anos"],
        ["CPM médio local", "R$ 5-15", "R$ 15-35"],
        ["CPC médio (tráfego)", "R$ 0,50-2,00", "R$ 1,00-4,00"],
        ["Concorrência local", "Ainda baixa", "Alta"],
        ["Melhor para", "Descoberta e engajamento", "Conversão e remarketing"],
        ["Integração WhatsApp", "Não nativa", "Nativa (Click to WhatsApp)"]
      ]],
      ["p", "A tabela acima mostra as principais diferenças entre os dois canais para negócios locais. A escolha entre TikTok Ads e Meta Ads não precisa ser exclusiva. Para negócios em Foz do Iguaçu com orçamento disponível, o ideal é usar os dois canais de forma complementar: TikTok Ads para alcançar novos públicos com conteúdo visual atrativo, e Meta Ads para converter esses contatos com campanhas de remarketing via WhatsApp e Instagram. Negócios com orçamento mais limitado devem priorizar o canal onde o público-alvo é mais ativo e onde a concorrência local ainda é menor."],
      ["h2", "Erros Comuns ao Começar com TikTok Ads"],
      ["p", "O erro mais frequente de negócios que começam no TikTok Ads é usar criativos produzidos para outros canais, como fotos de alta qualidade ou vídeos institucionais verticalizados às pressas. O TikTok tem uma linguagem própria: conteúdo que parece autêntico, dinâmico e nativo da plataforma performa muito melhor do que anúncios claramente publicitários. Vídeos filmados com celular, com texto na tela, ritmo acelerado e call to action direto tendem a ter taxas de engajamento muito mais altas do que produções elaboradas que fogem do estilo do feed orgânico."],
      ["p", "Outro erro comum é não configurar corretamente o Pixel do TikTok no site antes de lançar campanhas. O Pixel é o código de rastreamento que permite ao TikTok Ads Manager saber quais usuários visitaram o site após ver o anúncio, quais preencheram um formulário e quais completaram uma compra. Sem o Pixel instalado, o algoritmo não tem dados para otimizar as campanhas e o anunciante perde informações valiosas sobre o retorno real do investimento. A instalação do Pixel deve ser a primeira etapa técnica antes de qualquer anúncio ir ao ar."],
      ["p", "Um terceiro erro é definir o público de forma excessivamente restrita logo no início. Anunciantes iniciantes frequentemente tentam segmentar de forma muito específica para economizar orçamento, mas isso priva o algoritmo de dados suficientes para encontrar os usuários com maior probabilidade de converter. A recomendação para negócios locais em Foz do Iguaçu é começar com uma segmentação mais ampla dentro da cidade, deixar o algoritmo trabalhar por pelo menos duas semanas, e só depois refinar o público com base nos dados coletados sobre quem interagiu com os anúncios e tomou ações no site."],
      ["h2", "Como Medir os Resultados das Campanhas no TikTok Ads"],
      ["p", "O TikTok Ads Manager oferece um painel de relatórios com métricas detalhadas sobre a performance de cada campanha, conjunto de anúncios e criativo individual. As métricas mais importantes para negócios locais acompanharem são: alcance (quantas pessoas únicas viram o anúncio), impressões (quantas vezes o anúncio foi exibido), taxa de cliques ou CTR, custo por clique, taxa de reprodução do vídeo (quantas pessoas assistiram 25%, 50%, 75% e 100% do vídeo) e conversões, ou seja, ações completadas no site ou formulário vinculado à campanha."],
      ["p", "Para campanhas com objetivo de geração de leads, a métrica mais importante é o custo por lead: quanto custou em média para cada potencial cliente deixar os dados de contato. Para negócios de serviço em Foz do Iguaçu como clínicas, escritórios e prestadores, um custo por lead abaixo de 30 reais geralmente indica uma campanha eficiente, enquanto valores acima de 60 reais indicam necessidade de revisão do criativo, do público ou da oferta apresentada no anúncio. Esses parâmetros variam por segmento e devem ser comparados com o ticket médio do serviço para calcular o retorno real."],
      ["p", "Uma prática importante é criar relatórios semanais simples para acompanhar a evolução das métricas ao longo do tempo. Campanhas no TikTok Ads geralmente têm uma fase de aprendizado nas primeiras semanas, com custo por resultado mais alto e instável, que se estabiliza após a plataforma acumular dados suficientes sobre o público. Interromper uma campanha prematuramente durante essa fase é um erro comum que impede de avaliar o real potencial do canal para o negócio. O mínimo recomendado é manter uma campanha ativa por quatro semanas antes de qualquer conclusão definitiva."],
      ["h2", "Próximos Passos para Implementar TikTok Ads em Seu Negócio"],
      ["p", "Para quem nunca anunciou no TikTok, o primeiro passo é criar uma conta no TikTok for Business acessando business.tiktok.com e registrando um perfil comercial. Em seguida, é necessário criar o Pixel do TikTok e instalá-lo no site da empresa antes de qualquer campanha. Esse processo técnico pode ser feito pelo desenvolvedor do site ou por meio de integrações disponíveis nas principais plataformas como WordPress, Shopify e Wix. Só depois dessas configurações básicas é que faz sentido criar a primeira campanha e começar a investir orçamento."],
      ["p", "O segundo passo é produzir pelo menos três a cinco vídeos criativos distintos para testar qual linguagem, formato e mensagem ressoa melhor com o público local. Não é necessário equipamento caro: um celular com boa câmera e iluminação básica é suficiente para criar conteúdo no estilo nativo do TikTok. Mostrar o produto, o serviço sendo executado, o espaço físico do negócio ou depoimentos reais de clientes satisfeitos são pontos de partida eficientes. O objetivo inicial é coletar dados sobre o que funciona, não criar o anúncio perfeito desde o primeiro dia."],
      ["p", "Por fim, é recomendável integrar o TikTok Ads dentro de uma estratégia de tráfego pago mais ampla, conectando os resultados com o Google Analytics 4 para entender como os visitantes oriundos do TikTok se comportam no site, quais páginas visitam, quanto tempo ficam e se completam alguma conversão. Essa visão integrada permite entender o papel do TikTok na jornada de compra do cliente e ajustar os investimentos nos diferentes canais de forma mais estratégica. Para negócios em Foz do Iguaçu que já utilizam Google Ads ou Meta Ads, adicionar o TikTok Ads ao mix é uma forma concreta de expandir o alcance e diversificar as fontes de geração de clientes."],
    ],
  },
  {
      slug: "/blog/perfil-da-empresa-google-2026-negocios-locais",
      category: "canais",
      title: "Perfil da Empresa no Google em 2026: Guia para Negócios Locais",
      description: "Veja as principais atualizações do Perfil da Empresa no Google em 2026, com IA, WhatsApp e novos sinais de ranking para negócios em Foz do Iguaçu",
      h1: "Perfil da Empresa no Google em 2026: guia para negócios locais",
      intro: "As atualizações do Perfil da Empresa no Google mudam como negócios locais aparecem na Busca, no Maps e nos contatos por WhatsApp.",
      cta: "Falar com um especialista em tráfego local",
      body: [
        ["p", "Se você tem um negócio em Foz do Iguaçu e ainda não otimizou seu Perfil da Empresa no Google, ou se faz tempo que não acessa esse canal, 2026 é o ano em que essa negligência pode custar clientes reais. O Google atualizou significativamente o que antes era chamado de Google Meu Negócio, adicionando inteligência artificial, integração com WhatsApp, agendamento de posts, novos sinais de ranqueamento local e conexão direta com o Google Analytics. Essas mudanças transformam o perfil de um simples cartão de visitas digital em uma ferramenta ativa de captação de clientes. Este guia explica o que mudou, por que importa e o que donos de negócios locais devem fazer agora para se posicionar melhor nas buscas do Google e no Google Maps em 2026."],
        ["h2", "O Que É o Perfil da Empresa no Google e Por Que Ele Importa"],
        ["p", "O Perfil da Empresa no Google, anteriormente conhecido como Google Meu Negócio, é o cadastro gratuito que permite que empresas apareçam nos resultados do Google quando alguém pesquisa por um produto ou serviço próximo. Quando um morador de Foz do Iguaçu busca por restaurante perto de mim, eletricista em Foz do Iguaçu ou hotel no centro de Foz, os resultados que aparecem em destaque antes dos links orgânicos normais são os perfis das empresas cadastradas e otimizadas. Estar presente nesse espaço é um dos caminhos mais diretos para atrair clientes sem investir em anúncios pagos."],
        ["p", "Diferente do site da empresa, que precisa de visitas espontâneas ou anúncios para ser encontrado, o Perfil da Empresa aparece de forma proeminente quando alguém já está buscando pelo tipo de negócio que você oferece. Isso significa que as pessoas que chegam até o seu perfil já têm intenção de compra ou de contato. Por isso, a qualidade das informações exibidas no perfil, as fotos, as avaliações, os horários e os serviços listados têm impacto direto na decisão de o cliente entrar em contato com você ou escolher um concorrente."],
        ["p", "Em 2026, o Google tornou o Perfil da Empresa ainda mais relevante ao integrar seus dados com os resultados de busca por IA, os chamados AI Overviews, e ao adicionar novos recursos de comunicação e publicação. Negócios com perfis bem preenchidos, ativos e atualizados estão sendo favorecidos pelo algoritmo de busca local, enquanto perfis incompletos ou abandonados perdem visibilidade gradualmente mesmo que o negócio tenha anos de mercado e boa reputação offline."],
        ["h2", "As Principais Atualizações do Perfil da Empresa no Google em 2026"],
        ["p", "Em 2026, o Google implementou um conjunto de atualizações que mudaram como o perfil funciona tanto para empresas quanto para clientes que pesquisam. A mais visível é a integração com inteligência artificial para responder automaticamente perguntas feitas pelos usuários no perfil, com base nos dados do próprio negócio. Outra mudança importante é a possibilidade de adicionar o WhatsApp como canal de contato direto, substituindo o recurso de chat anterior que foi descontinuado pela plataforma."],
        ["p", "O Google também lançou agendamento nativo de posts dentro do Perfil da Empresa, permitindo que donos de negócio programem publicações com antecedência sem precisar de ferramentas externas. Para redes com múltiplos locais, chegou a possibilidade de criar um único post e publicá-lo simultaneamente em todas as unidades. Além disso, os sinais que o Google usa para rankear empresas no Maps e nas buscas locais foram atualizados, dando mais peso para engajamento recente, como respostas a avaliações, posts publicados e perguntas respondidas."],
        ["p", "Para negócios em Foz do Iguaçu, todas essas mudanças criam uma oportunidade concreta. Enquanto muitos concorrentes ainda usam o perfil de forma passiva, apenas com o básico preenchido, empresas que adotarem as novas funcionalidades em 2026 têm a chance de ganhar visibilidade relevante nos resultados locais sem nenhum gasto adicional em anúncios. A diferença entre aparecer em primeiro ou em quinto no Maps pode representar dezenas de clientes a mais por mês, dependendo do segmento e do volume de buscas locais."],
        ["h2", "IA Respondendo Perguntas no Seu Perfil Automaticamente"],
        ["p", "Um dos recursos mais significativos lançados em 2026 é o uso de inteligência artificial para responder perguntas feitas por usuários diretamente no Perfil da Empresa. Quando um potencial cliente faz uma pergunta como aceitam cartão de crédito ou têm estacionamento, a IA do Google pode gerar uma resposta automática baseada no conteúdo do perfil, no site da empresa e nas avaliações existentes. O dono do negócio recebe uma notificação e pode aprovar, editar ou rejeitar a resposta gerada antes que ela seja publicada."],
        ["p", "Esse recurso tem implicações práticas importantes. Por um lado, agiliza a comunicação e garante que perguntas não fiquem sem resposta por longos períodos, o que prejudica a experiência do usuário e o ranqueamento do perfil. Por outro, exige atenção do dono do negócio para revisar as respostas geradas pela IA, que podem estar desatualizadas ou imprecisas caso as informações do perfil não estejam corretas e bem detalhadas. Uma resposta errada publicada automaticamente pode criar confusão para o cliente antes mesmo de ele entrar em contato."],
        ["p", "Para aproveitar bem esse recurso, o primeiro passo é garantir que o perfil tenha todas as informações básicas corretas e detalhadas: horários de funcionamento, serviços oferecidos, formas de pagamento, endereço e telefone. Quanto mais completo estiver o perfil, mais precisa será a IA ao gerar respostas. Estabelecimentos em Foz do Iguaçu com atributos de turismo, como aceitar reserva online, ter cardápio em espanhol ou oferecer translado para o aeroporto, devem garantir que essas informações estejam preenchidas corretamente para que a IA possa transmiti-las automaticamente."],
        ["h2", "Integração com WhatsApp: Como Funciona e Como Ativar"],
        ["p", "Em 2026, o Google lançou a integração do Perfil da Empresa com o WhatsApp, permitindo que empresas adicionem um número de WhatsApp como canal de contato visível diretamente na listagem do Maps e nas buscas. Quando o cliente clica no botão de WhatsApp no perfil, é redirecionado diretamente para uma conversa com o número cadastrado, sem precisar copiar o número e abrir o aplicativo manualmente. Essa redução de atrito no processo de contato tende a aumentar o volume de mensagens recebidas pelo negócio."],
        ["p", "Para ativar a integração, basta acessar o painel do Perfil da Empresa no Google, navegar até a seção de informações de contato e adicionar o número de WhatsApp da empresa. O Google pode solicitar verificação do número durante o processo. É recomendável usar um número de WhatsApp Business, que permite configurar respostas automáticas, horários de atendimento e mensagens de ausência, tornando a comunicação mais profissional e eficiente mesmo fora do horário comercial."],
        ["p", "Para negócios em Foz do Iguaçu que já usam o WhatsApp como principal canal de atendimento, como restaurantes recebendo reservas, pousadas confirmando disponibilidade ou prestadores de serviço agendando visitas, essa integração é especialmente relevante. Ela facilita o primeiro contato do cliente que encontrou o negócio no Google e quer tirar uma dúvida rápida ou fazer uma reserva sem precisar ligar, comportamento cada vez mais comum entre consumidores que preferem comunicação por mensagem de texto."],
        ["h2", "Agendamento de Posts e Manutenção Ativa do Perfil"],
        ["p", "O agendamento nativo de posts é outro recurso novo do Perfil da Empresa em 2026 que facilita a manutenção de um perfil ativo sem depender de ferramentas de terceiros. Antes, publicar posts no perfil precisava ser feito em tempo real, o que tornava difícil manter regularidade para donos de negócio com rotinas intensas. Com o agendamento, é possível dedicar um tempo fixo por semana para planejar e programar publicações de promoções, eventos, novidades e comunicados, garantindo consistência sem esforço diário."],
        ["p", "Posts publicados com regularidade têm impacto direto no ranqueamento do perfil. O Google trata um perfil ativo, com publicações recentes e interações frequentes, de forma mais favorável em relação a perfis estáticos. Em 2026, o algoritmo local passou a valorizar ainda mais sinais de atividade recente, o que significa que uma empresa que publicou um post há dois dias tende a ter vantagem de ranqueamento sobre uma concorrente que não publica nada há meses, mesmo que a segunda tenha mais avaliações acumuladas no histórico."],
        ["p", "Tipos de posts que funcionam bem no perfil incluem: ofertas com data de validade, que criam urgência e mostram que o perfil está ativo; anúncios de novidades, como novo produto, serviço ou horário estendido; eventos especiais, como jantares temáticos para restaurantes ou promoções para datas comemorativas em Foz do Iguaçu; e atualizações operacionais, como mudanças de horário em feriados ou durante alta temporada turística. Qualquer conteúdo relevante para o cliente local é válido e contribui para manter o perfil vivo."],
        ["h2", "Novos Sinais de Ranqueamento Local em 2026"],
        ["p", "O algoritmo que define a ordem em que empresas aparecem no Google Maps e nas buscas locais é atualizado continuamente, e em 2026 houve mudanças relevantes nos fatores que ele avalia. O Google passou a dar mais peso para sinais de popularidade recente em vez de apenas popularidade histórica. Isso significa que um negócio com muitas avaliações antigas e pouca atividade recente pode perder posição para um concorrente mais novo, mas com perfil mais ativo, mais avaliações recentes e mais interações nos últimos trinta dias."],
        ["p", "Entre os sinais que ganharam mais relevância em 2026 estão: a taxa de resposta às avaliações, indicando o quanto o dono do negócio está engajado com os clientes; a frequência de publicações no perfil; a taxa de cliques no perfil a partir dos resultados de busca; e o número de interações recentes via WhatsApp ou formulário de contato. Esses sinais comportamentais indicam para o algoritmo que o negócio está ativo, relevante e bem gerenciado, o que aumenta a confiança do Google em recomendá-lo para usuários locais."],
        ["p", "A completude do perfil também ganhou mais peso. Em 2026, o Google expandiu a lista de atributos disponíveis para diferentes categorias de negócio. Restaurantes podem indicar se têm cardápio vegetariano, área externa, música ao vivo ou aceita reserva pelo Google. Hotéis podem especificar serviços de concierge, café da manhã incluído, piscina ou translado para as Cataratas. Preencher esses atributos específicos da categoria é um diferencial que influencia o ranqueamento e aumenta a probabilidade de o perfil aparecer em buscas com filtros aplicados."],
        ["h2", "Comparativo: Perfil Básico Versus Perfil Otimizado"],
        ["table", [
          ["Critério", "Perfil Básico", "Perfil Otimizado 2026"],
          ["Informações de contato", "Telefone e endereço", "Telefone, endereço, WhatsApp integrado, site"],
          ["Fotos", "1 a 3 fotos antigas", "10+ fotos atualizadas, logo e imagem de capa"],
          ["Posts", "Nenhum ou esporádicos", "Agendados semanalmente"],
          ["Avaliações", "Sem resposta", "Respondidas em menos de 48 horas"],
          ["Perguntas e respostas", "Sem resposta", "IA configurada e respostas revisadas"],
          ["Serviços listados", "Apenas categoria geral", "Serviços detalhados com descrição e preço"],
          ["Atributos", "Não preenchidos", "Todos os atributos relevantes preenchidos"],
          ["Resultado esperado", "Aparece raramente ou em posição baixa", "Aparece nas primeiras posições do Map Pack"]
        ]],
        ["p", "A tabela acima ilustra a diferença prática entre um perfil mínimo e um perfil otimizado segundo os padrões do Google em 2026. Para negócios em Foz do Iguaçu que dependem de visibilidade local para gerar clientes, a distância entre essas duas configurações pode representar a diferença entre ser encontrado ou ser ignorado nas buscas mais relevantes do dia a dia. O custo de otimizar o perfil é zero em dinheiro, mas exige tempo e consistência na manutenção."],
        ["h2", "AI Overviews e o Impacto nas Buscas Locais"],
        ["p", "Os AI Overviews, resumos de busca gerados por inteligência artificial que aparecem no topo da página do Google, chegaram às pesquisas locais em 2026. Quando alguém busca por qual é o melhor hotel em Foz do Iguaçu ou onde comer frutos do mar perto das Cataratas, o Google pode exibir um resumo gerado por IA antes dos resultados tradicionais. Esse resumo é construído a partir dos dados dos Perfis da Empresa, das avaliações dos clientes e do conteúdo dos sites das empresas."],
        ["p", "Para aparecer nos AI Overviews de buscas locais, o Perfil da Empresa precisa ter dados precisos, avaliações positivas e conteúdo detalhado sobre os serviços. O Google prioriza perfis com alta confiabilidade e completude de informações ao construir esses resumos de IA. Negócios com muitas avaliações recentes, com respostas do proprietário e com descrições claras dos serviços têm mais chance de serem mencionados nesses resumos, aumentando sua visibilidade mesmo para usuários que não chegam a clicar no perfil completo."],
        ["p", "Um aspecto importante é que os AI Overviews podem aparecer tanto em buscas genéricas quanto em buscas com intenção de compra imediata, como preciso de um eletricista agora em Foz do Iguaçu. Para negócios de serviço local, estar presente nesses resumos pode significar mais ligações e mensagens recebidas sem custo adicional. A estratégia para isso é simples na teoria, mas exige disciplina na execução: manter o perfil completo, ativo e com avaliações recentes respondidas."],
        ["h2", "Como o Perfil da Empresa se Conecta ao Tráfego Pago"],
        ["p", "O Perfil da Empresa no Google e as campanhas de tráfego pago não são estratégias separadas, elas se complementam diretamente. As campanhas de Google Ads para buscas locais, como campanhas de Pesquisa com segmentação geográfica em Foz do Iguaçu, podem exibir o endereço da empresa, o número de telefone e a avaliação do perfil diretamente no anúncio por meio das extensões de local e de chamada. Isso torna o anúncio mais informativo e aumenta a taxa de cliques, especialmente em dispositivos móveis."],
        ["p", "As campanhas de Performance Max do Google Ads usam os dados do Perfil da Empresa para otimizar anúncios no Google Maps. Quando um negócio local ativa os anúncios de Maps, seus anúncios aparecem como destaque no mapa quando usuários pesquisam por serviços próximos à área configurada. Essa integração exige que o Perfil da Empresa esteja verificado e atualizado para funcionar corretamente. Um perfil desatualizado ou com informações incorretas pode comprometer a veiculação dos anúncios locais."],
        ["p", "Em termos de estratégia, o perfil orgânico e o tráfego pago se reforçam mutuamente. Um negócio com bom ranqueamento orgânico no Maps e campanhas pagas ativas ocupa mais espaço visual nos resultados de busca locais, aumentando a probabilidade de o cliente escolhê-lo. Para gestores de tráfego que trabalham com negócios em Foz do Iguaçu, orientar o cliente a manter o Perfil da Empresa otimizado é parte integrante de uma estratégia de tráfego pago eficiente, não um detalhe secundário."],
        ["h2", "Erros Comuns que Negócios em Foz do Iguaçu Cometem no Perfil"],
        ["p", "Um dos erros mais frequentes é manter o horário de funcionamento desatualizado, especialmente durante feriados, alta temporada turística ou períodos de recesso. O Google penaliza perfis com horários inconsistentes porque eles criam experiências negativas para o usuário que vai até o estabelecimento fora do horário real. Em Foz do Iguaçu, onde o fluxo de turistas é elevado em determinadas épocas do ano, ter horários corretos no perfil é ainda mais crítico porque esses visitantes dependem das informações online para planejar suas visitas."],
        ["p", "Outro erro comum é ignorar as avaliações negativas. Quando um cliente insatisfeito deixa uma avaliação ruim e o dono do negócio não responde, o impacto é duplo: o Google interpreta a falta de resposta como baixo engajamento, prejudicando o ranqueamento, e potenciais clientes que leem a avaliação não têm a visão do outro lado da história. Responder a avaliações negativas com educação, reconhecendo o problema e explicando o que foi feito para corrigi-lo, demonstra profissionalismo e pode reverter a percepção negativa de quem está lendo."],
        ["p", "Um terceiro erro é não usar a seção de produtos ou serviços do perfil. Muitos negócios preenchem apenas a categoria geral, como restaurante ou loja de roupas, sem listar os serviços ou produtos específicos que oferecem. Essa seção permite descrever cada serviço com título, descrição e faixa de preço. Para prestadores de serviço em Foz do Iguaçu, como empresas de mudança, limpeza ou instalação, listar os serviços com descrição ajuda o Google a exibir o perfil em buscas mais específicas, ampliando o alcance orgânico sem custo adicional."],
        ["h2", "Passo a Passo para Otimizar o Perfil da Empresa Hoje"],
        ["p", "O primeiro passo é verificar se o perfil está reivindicado e verificado. Um perfil não verificado tem funcionalidades limitadas e pode ser editado por terceiros por engano. Para verificar, acesse o Google e pesquise pelo nome da sua empresa, clique em gerenciar perfil e siga o processo de verificação que pode ser feito por e-mail, SMS ou videochamada dependendo da categoria do negócio. Empresas que ainda têm o perfil no formato antigo do Google Meu Negócio devem migrar para o novo gerenciamento diretamente pelo Google."],
        ["p", "Com o perfil verificado, o próximo passo é revisar e completar todas as informações básicas: nome, endereço, telefone, site, horário de funcionamento por dia da semana, categoria principal e categorias secundárias. Em seguida, acesse a seção de atributos e preencha todos os que se aplicam ao seu negócio, como formas de pagamento, acessibilidade, estacionamento, Wi-Fi ou serviço de entrega. Depois, adicione fotos recentes do estabelecimento, produtos, equipe e ambiente interno e externo. Imagens atualizadas transmitem confiança e aumentam a taxa de cliques no perfil."],
        ["p", "Com o perfil básico em ordem, integre o WhatsApp como canal de contato e publique o primeiro post. Para manter o perfil ativo, estabeleça uma rotina simples de gestão: um post por semana, resposta a todas as avaliações em até 48 horas e revisão mensal das informações de horário e serviços. Essa rotina, que leva em média 30 minutos por semana, é suficiente para manter o perfil competitivo nos resultados locais de Foz do Iguaçu ao longo do ano."],
        ["h2", "Conclusão: Perfil da Empresa no Google é Parte da Estratégia Digital em 2026"],
        ["p", "O Perfil da Empresa no Google deixou de ser um cadastro passivo que você cria uma vez e esquece. Em 2026, ele é uma plataforma ativa de comunicação, captação e ranqueamento que exige manutenção contínua para entregar resultados consistentes. As atualizações lançadas pelo Google neste ano, da IA que responde perguntas à integração com WhatsApp e ao agendamento de posts, transformaram o perfil em uma ferramenta de marketing local com potencial real de gerar clientes sem custo direto com anúncios."],
        ["p", "Para negócios em Foz do Iguaçu, que operam em um mercado com alto fluxo turístico e crescente competitividade digital, investir tempo na otimização do Perfil da Empresa é uma das ações com melhor relação entre esforço e resultado disponíveis atualmente. É um canal que funciona 24 horas por dia, que aparece exatamente no momento em que o cliente está procurando pelo que você oferece e que não cobra por clique ou por impressão. Quando bem configurado e mantido ativo, o perfil atua como um vendedor digital silencioso que trabalha enquanto você foca no seu negócio."],
        ["p", "Se você precisa de apoio para otimizar o seu Perfil da Empresa no Google, ou se quer integrar essa estratégia com campanhas de tráfego pago para multiplicar sua presença nos resultados locais de Foz do Iguaçu, falar com um especialista em gestão de tráfego com experiência no mercado local pode acelerar significativamente esse processo e evitar os erros mais comuns que consomem tempo e oportunidades."],
      ],
    },
  {
      slug: "/blog/google-marketing-live-2026-o-que-mudou-no-google-ads",
      category: "canais",
      title: "Google Marketing Live 2026: O Que Mudou no Google Ads",
      description: "Veja as principais novidades anunciadas no Google Marketing Live 2026 e entenda como as mudanças afetam quem anuncia no Google Ads no Brasil",
      h1: "Google Marketing Live 2026: o que mudou no Google Ads",
      intro: "O Google Marketing Live 2026 trouxe novidades de IA, automação e mensuração que afetam campanhas de Google Ads para negócios locais.",
      cta: "Falar com um especialista em Google Ads",
      body: [
        ["p", "Em maio de 2026, o Google realizou o Google Marketing Live, seu principal evento anual de publicidade digital, e anunciou uma série de mudanças significativas na plataforma Google Ads. O evento, focado em inteligência artificial e automação, apresentou novos recursos que afetam diretamente a forma como campanhas são criadas, gerenciadas e avaliadas. Para pequenas e médias empresas de Foz do Iguaçu que anunciam ou pretendem anunciar no Google, compreender essas mudanças é o ponto de partida para tomar decisões mais bem informadas sobre onde e como investir o orçamento de marketing digital."],
        ["h2", "O Que Foi o Google Marketing Live 2026"],
        ["p", "O Google Marketing Live é o evento anual da Google dedicado a apresentar novidades da plataforma de anúncios para anunciantes, agências e gestores de mídia paga ao redor do mundo. Em 2026, o evento aconteceu em 20 de maio e teve como tema central a integração da inteligência artificial em praticamente todos os aspectos do Google Ads, desde a criação de criativos até a mensuração de resultados. Foi considerado por especialistas como um dos eventos mais impactantes da história recente da plataforma de anúncios do Google."],
        ["p", "Diferente de anos anteriores, onde o foco estava em recursos pontuais como novas formas de segmentação ou formatos de anúncios, o Google Marketing Live 2026 apresentou uma visão sistêmica de como a IA vai transformar a operação de campanhas. O Google chamou esse conjunto de mudanças de inteligência artificial agêntica nos anúncios, indicando que o Gemini, modelo de linguagem da Google, passará a agir de forma mais autônoma dentro das campanhas para otimizar resultados de maneira contínua e adaptativa."],
        ["p", "Para profissionais do mercado de tráfego pago, o evento trouxe tanto oportunidades quanto desafios. As novas ferramentas prometem simplificar tarefas operacionais e ampliar o alcance de campanhas com menos esforço manual. Ao mesmo tempo, a dependência crescente de automação exige que gestores desenvolvam habilidades analíticas e estratégicas mais sofisticadas, já que a execução técnica tende a se tornar cada vez mais automatizada pela própria plataforma, transferindo o diferencial competitivo para a qualidade da estratégia e da análise de dados."],
        ["h2", "IA Max: O Novo Recurso para Campanhas de Pesquisa"],
        ["p", "Uma das novidades mais comentadas do Google Marketing Live 2026 foi o lançamento do IA Max para campanhas de pesquisa. Esse recurso adiciona uma camada de inteligência artificial às campanhas tradicionais de pesquisa do Google Ads, expandindo automaticamente as palavras-chave e os anúncios para consultas relevantes que o anunciante não havia cadastrado originalmente. Na prática, o algoritmo identifica padrões de busca relacionados ao negócio e exibe os anúncios em pesquisas com potencial de conversão, mesmo que essas palavras-chave não estejam na lista configurada pelo gestor."],
        ["p", "O IA Max também inclui controles de marca aprimorados, que permitem ao anunciante definir quais termos de busca ou categorias de concorrentes não devem acionar seus anúncios. Essa funcionalidade foi muito solicitada por anunciantes que reclamavam da falta de transparência nas campanhas automatizadas. Com os novos controles, é possível, por exemplo, impedir que anúncios apareçam para buscas de concorrentes diretos ou para termos que não correspondem ao perfil do cliente ideal do negócio."],
        ["p", "Para negócios locais em Foz do Iguaçu, o IA Max pode ser relevante quando bem configurado. Uma pousada, por exemplo, pode ativar o recurso com palavras-chave relacionadas à hospedagem em Foz e deixar o algoritmo expandir o alcance para buscas complementares sobre turismo e atrações da região. A eficiência desse recurso depende da qualidade das configurações iniciais e do acompanhamento por um profissional que saiba balancear automação e controle para o contexto específico do negócio."],
        ["p", "É importante destacar que o IA Max não substitui a necessidade de uma estratégia de palavras-chave bem definida. Ele atua como uma expansão inteligente, mas os melhores resultados tendem a vir quando há uma base sólida de palavras-chave negativas, grupos de anúncios bem estruturados e criativos adequados ao público local. Ativar o recurso sem essa base pode levar a um aumento de alcance sem o correspondente aumento em conversões qualificadas para o negócio."],
        ["h2", "Geração de Demanda: Campanhas Visuais com Inteligência Artificial"],
        ["p", "Outro destaque do Google Marketing Live 2026 foi a evolução das campanhas de Geração de Demanda, que funcionam em canais visuais como YouTube, Discover e Gmail. Em 2026, o Google aprimorou o uso de IA para criar e testar variações de criativos dentro dessas campanhas de forma automática, reduzindo o esforço manual necessário para produzir anúncios em múltiplos formatos e tamanhos ao mesmo tempo."],
        ["p", "As campanhas de Geração de Demanda foram inicialmente lançadas como substituta das campanhas Discovery. Ao longo dos anos seguintes, o Google foi adicionando integrações com o YouTube Shorts e refinando o algoritmo de entrega. Em 2026, a novidade principal é a possibilidade de usar o Gemini para gerar variações de texto e imagem diretamente dentro do Gerenciador de Anúncios, acelerando o processo de criação de criativos para pequenas empresas que não têm equipe de design dedicada ou orçamento para produção constante."],
        ["p", "Para empresas de Foz do Iguaçu nos setores de turismo, gastronomia e serviços, as campanhas de Geração de Demanda representam uma oportunidade de exibir imagens e vídeos do negócio em canais de alta audiência como o YouTube com orçamentos mais acessíveis do que as campanhas de vídeo tradicionais. A segmentação por interesse e comportamento permite alcançar pessoas que estão na fase de consideração, antes mesmo de pesquisarem ativamente pelo serviço no Google."],
        ["h2", "Mais Controle e Transparência no Performance Max"],
        ["p", "O Performance Max também recebeu atualizações relevantes no Google Marketing Live 2026. A principal delas é a melhoria nos relatórios de canal, que agora mostram com mais clareza quanto do orçamento está sendo investido em cada canal do Google, como YouTube, Pesquisa, Display e Google Maps. Antes, essa informação era fragmentada e difícil de interpretar, gerando frustração em anunciantes que queriam entender o desempenho de cada canal separadamente e tomar decisões baseadas nesses dados."],
        ["p", "Outra melhoria foi a ampliação dos controles de exclusão de público. Agora é possível excluir listas de remarketing de campanhas Performance Max, o que era uma limitação criticada por muitos gestores. Isso permite que uma empresa exclua clientes recentes de suas campanhas de prospecção, evitando gastar verba com quem já converteu. Para negócios locais com base de clientes mapeada, essa funcionalidade pode melhorar a eficiência do orçamento de forma considerável ao focar o investimento em novos clientes potenciais."],
        ["p", "O Google também anunciou maior flexibilidade na criação de grupos de assets dentro do Performance Max. Com isso, anunciantes podem organizar melhor os criativos por segmento de produto, serviço ou público, tornando as campanhas mais estruturadas e facilitando a análise de quais combinações de criativos têm melhor desempenho. Para gestores que trabalham com múltiplos serviços ou produtos, essa organização pode fazer diferença na qualidade dos relatórios e na capacidade de tomar decisões baseadas em dados reais."],
        ["h2", "Criação de Criativos com Gemini Dentro do Google Ads"],
        ["p", "Um dos temas mais discutidos no Google Marketing Live 2026 foi a criação de criativos com IA. O Google expandiu as funcionalidades do Gemini dentro do Google Ads para permitir que anunciantes gerem textos de anúncio, títulos, descrições e imagens diretamente na plataforma, sem precisar sair do Gerenciador de Anúncios. A ferramenta sugere variações baseadas no conteúdo do site do anunciante e nas configurações da campanha, acelerando o processo de criação especialmente para quem não tem equipe criativa dedicada."],
        ["p", "A geração de imagens com IA dentro do Google Ads ainda está em fase de expansão para diferentes mercados e tipos de conta. Em linhas gerais, o anunciante descreve o tipo de imagem desejada e o Gemini gera opções que podem ser usadas nas campanhas de Display, Performance Max e Geração de Demanda. Trata-se de uma funcionalidade que pode reduzir custos de produção de criativos para pequenas empresas, embora a qualidade das imagens deva ser avaliada com cuidado antes de serem publicadas."],
        ["p", "A criação de textos com IA também avançou significativamente. O Gemini analisa a página de destino do anúncio e sugere títulos e descrições otimizados para diferentes intenções de busca. O anunciante pode aceitar, editar ou rejeitar as sugestões. Especialistas recomendam que essas sugestões sejam sempre revisadas por um profissional, pois a ferramenta nem sempre capta nuances locais, termos técnicos do setor ou o tom de voz da marca. Referências culturais e regionais de Foz do Iguaçu, por exemplo, raramente são incorporadas adequadamente sem ajuste manual."],
        ["h2", "Novos Relatórios e Transparência na Plataforma"],
        ["p", "Transparência foi uma das palavras mais repetidas durante o Google Marketing Live 2026. O Google anunciou melhorias nos relatórios de performance para campanhas de pesquisa, incluindo novas métricas relacionadas à qualidade do tráfego gerado, como a proporção de cliques que resultam em engajamento real no site versus cliques que resultam em abandono imediato. Essas métricas complementam o Índice de Qualidade existente e ajudam gestores a identificar problemas na experiência da página de destino que podem estar comprometendo os resultados das campanhas."],
        ["p", "Também foram anunciados relatórios aprimorados para o IA Max, mostrando quais expansões de palavras-chave geradas automaticamente estão trazendo mais conversões. Essa transparência é importante para que gestores possam validar se a expansão automática está alinhada com a estratégia da campanha ou se é necessário adicionar mais palavras-chave negativas para filtrar tráfego irrelevante. No passado, essa visibilidade era limitada, o que tornava difícil avaliar objetivamente a qualidade do tráfego gerado pelo recurso automático."],
        ["p", "No campo de mensuração, o Google reforçou a integração entre Google Ads e Google Analytics 4, facilitando a visualização do caminho completo do usuário desde o clique no anúncio até a conversão final. Para anunciantes que usam múltiplos canais de marketing, como Google Ads e Meta Ads simultaneamente, a integração com o GA4 permite entender melhor a contribuição de cada canal na jornada do cliente, evitando decisões baseadas apenas na última interação registrada antes da conversão."],
        ["h2", "Comparativo das Principais Novidades do Google Marketing Live 2026"],
        ["table", [
          ["Novidade", "Canal afetado", "Impacto para negócios locais"],
          ["IA Max para Pesquisa", "Campanhas de Pesquisa", "Expansão automática de palavras-chave com controle de marca"],
          ["Geração de Demanda com IA", "YouTube, Discover, Gmail", "Criação de criativos visuais com menor custo de produção"],
          ["Relatórios de canal no PMax", "Performance Max", "Visibilidade sobre distribuição de orçamento por canal"],
          ["Exclusão de remarketing no PMax", "Performance Max", "Evitar gastar verba com clientes já convertidos"],
          ["Geração de imagens com Gemini", "Display, PMax, Demand Gen", "Criação de imagens de anúncio dentro da plataforma"],
          ["Relatórios aprimorados de busca", "Pesquisa e IA Max", "Mais visibilidade sobre qualidade do tráfego gerado"],
          ["Integração GA4 aprimorada", "Todos os canais", "Visão completa da jornada do cliente entre canais"]
        ]],
        ["p", "A tabela acima resume as principais mudanças anunciadas e seu impacto direto para anunciantes locais. Vale notar que nem todos os recursos estarão disponíveis imediatamente para todas as contas no Brasil, pois o Google costuma fazer lançamentos graduais por região e tipo de conta. Consultar um gestor de tráfego atualizado é a forma mais eficiente de saber quais recursos já estão disponíveis para a sua conta e quais ainda estão em fase de expansão para o mercado brasileiro."],
        ["h2", "O Que Muda para Negócios Locais em Foz do Iguaçu"],
        ["p", "Para pequenas e médias empresas de Foz do Iguaçu, as mudanças do Google Marketing Live 2026 trazem tanto oportunidades quanto um aumento na complexidade de gestão das campanhas. As ferramentas de IA prometem democratizar recursos antes acessíveis apenas para grandes anunciantes com equipes especializadas. Um restaurante, hotel ou prestador de serviço local pode agora criar criativos, expandir o alcance e medir resultados com menos esforço operacional do que era necessário há poucos anos."],
        ["p", "Por outro lado, o aumento da automação não elimina a necessidade de estratégia. Ferramentas de IA operam dentro dos parâmetros que o anunciante define. Se os objetivos, o público-alvo, o orçamento e as exclusões não forem configurados corretamente, o algoritmo pode otimizar para as metas erradas. Um hotel que configura mal sua campanha pode acabar atraindo cliques de públicos sem potencial de reserva, ou desperdiçando verba com termos de busca não relacionados aos seus serviços reais."],
        ["p", "Outro ponto de atenção é a concorrência local. Em Foz do Iguaçu, negócios do setor de turismo, hotéis, restaurantes e serviços estão cada vez mais presentes no Google Ads. Com a popularização das ferramentas de IA, é esperado que mais anunciantes entrem na plataforma, o que pode elevar os leilões de palavras-chave locais e aumentar o custo por clique em categorias mais competitivas. Estar bem configurado e com campanhas bem estruturadas torna-se ainda mais relevante neste contexto."],
        ["p", "Para negócios que ainda não anunciam no Google, 2026 é um bom momento para começar a explorar a plataforma. As ferramentas de IA facilitam a criação de campanhas iniciais mesmo para quem tem pouca familiaridade com o ambiente do Google Ads. No entanto, contar com orientação profissional ajuda a evitar os erros mais comuns, como configurar campanhas sem palavras-chave negativas, sem conversões rastreadas ou com páginas de destino inadequadas, situações que podem consumir orçamento sem trazer resultados mensuráveis."],
        ["h2", "Como Se Adaptar às Mudanças do Google Ads em 2026"],
        ["p", "O primeiro passo para se adaptar às mudanças do Google Ads em 2026 é garantir que o rastreamento de conversões esteja funcionando corretamente. Sem conversões configuradas, as campanhas automatizadas não têm dados suficientes para otimizar com eficiência. O Google Ads precisa saber quais ações no site são valiosas para o negócio, seja um formulário preenchido, uma ligação, uma compra ou uma mensagem via WhatsApp, para direcionar os anúncios para pessoas com maior propensão a realizar essa ação específica."],
        ["p", "Em seguida, vale revisar a estrutura das campanhas existentes. Com o IA Max expandindo automaticamente o alcance das campanhas de pesquisa, torna-se ainda mais importante ter uma lista robusta de palavras-chave negativas. Sem essa lista, o algoritmo pode expandir os anúncios para buscas irrelevantes, gerando tráfego de baixa qualidade e desperdiçando orçamento. Negócios locais devem excluir termos relacionados a cidades onde não atuam e a públicos que não correspondem ao seu cliente ideal."],
        ["p", "Para quem usa Performance Max, o momento é de revisar os grupos de assets e atualizar os criativos aproveitando os novos relatórios de canal disponíveis. Com esses dados, é possível identificar em quais canais a campanha está tendo melhor desempenho e ajustar a estratégia de acordo. Muitas vezes, o PMax gera bons resultados em pesquisa mas desempenho abaixo do esperado em Display, e com os novos dados disponíveis as decisões sobre orçamento passam a ser mais embasadas e menos intuitivas."],
        ["h2", "O Papel do Gestor de Tráfego Neste Novo Cenário"],
        ["p", "Com a crescente automação das plataformas de anúncios, é natural que donos de negócio se perguntem se ainda faz sentido contratar um gestor de tráfego. A resposta é sim, mas o papel do gestor evoluiu ao longo dos anos. Antes, grande parte do trabalho era operacional: criar anúncios, ajustar lances manualmente, monitorar palavras-chave individualmente. Com a IA assumindo parte dessas tarefas, o gestor passou a ter um papel mais estratégico, focado em análise de dados e ajuste das configurações que definem como o algoritmo vai otimizar."],
        ["p", "Um bom gestor de tráfego em 2026 precisa entender como funciona cada novo recurso de IA, quais são seus limites e quando é necessário intervir manualmente. O IA Max, por exemplo, pode gerar tráfego de qualidade quando bem configurado, mas pode também consumir orçamento em buscas irrelevantes se as exclusões não forem gerenciadas com atenção. Essa distinção exige conhecimento técnico atualizado e capacidade de interpretar relatórios de forma crítica, sem aceitar passivamente o que a plataforma apresenta como resultado."],
        ["p", "Para pequenas e médias empresas de Foz do Iguaçu, trabalhar com um gestor de tráfego local tem a vantagem adicional do conhecimento do mercado regional. Um profissional que entende a sazonalidade do turismo em Foz, os comportamentos de busca específicos da região e as particularidades de cada setor local tende a configurar campanhas mais alinhadas com a realidade do negócio do que uma ferramenta automatizada de propósito geral, que não conhece as especificidades do contexto local."],
        ["p", "É importante que donos de negócio mantenham uma comunicação ativa com seu gestor de tráfego sobre as novidades da plataforma. Mudanças como as anunciadas no Google Marketing Live 2026 precisam ser avaliadas no contexto de cada negócio. Nem toda novidade precisa ser adotada imediatamente, e algumas mudanças afetam tipos específicos de campanha que podem não ser relevantes para todos os anunciantes. Um gestor atualizado vai filtrar o que é aplicável para o seu caso e priorizar as mudanças com maior potencial de impacto positivo."],
        ["h2", "Conclusão: IA como Centro do Google Ads em 2026"],
        ["p", "O Google Marketing Live 2026 consolidou uma tendência que vinha se desenhando nos últimos anos: a inteligência artificial é o novo centro de gravidade do Google Ads. Recursos como IA Max, geração de criativos com Gemini, campanhas de Geração de Demanda aprimoradas e novos relatórios de transparência indicam que a plataforma está evoluindo para oferecer mais automação, mais alcance e mais dados ao mesmo tempo. Para anunciantes bem preparados, isso representa uma oportunidade de ampliar o alcance das campanhas com eficiência. Para quem não está atento às mudanças, o risco é de continuar investindo em estratégias que deixaram de ser prioritárias pelo próprio Google."],
        ["p", "Em Foz do Iguaçu, o momento é de atualização constante e, quando necessário, de buscar orientação profissional para adequar as campanhas ao novo contexto da plataforma. Se você tem dúvidas sobre como as novidades do Google Ads de 2026 se aplicam ao seu negócio, ou se ainda não anuncia no Google e quer entender por onde começar, fale com um especialista em gestão de tráfego pago que conheça a plataforma atualizada e compreenda as particularidades do mercado local de Foz do Iguaçu e região."],
      ],
    },
  {
      slug: "/blog/performance-max-2026-novidades-negocios-locais",
      category: "canais",
      title: "Performance Max em 2026 para Negócios Locais",
      description: "Conheça as principais atualizações do Performance Max em 2026 e veja como negócios em Foz do Iguaçu podem usar os novos controles para anunciar melhor no Google",
      h1: "Performance Max em 2026: novidades e como usar para negócios locais",
      intro: "As campanhas Performance Max ganharam mais relatórios, controles e recursos de IA, mas ainda exigem estratégia para negócios locais.",
      cta: "Falar com um especialista em Google Ads",
      body: [
        ["p", "O Performance Max é o tipo de campanha mais automatizado do Google Ads, e em 2026 ele ganhou um conjunto expressivo de atualizações que muda bastante a forma como anunciantes e gestores de tráfego trabalham com ele. Durante anos, uma das maiores críticas ao Performance Max era a falta de transparência: você investia verba, o algoritmo distribuía entre vários canais do Google, mas era difícil saber exatamente o que estava funcionando e o que estava consumindo orçamento sem retorno. Em 2026, o Google respondeu a essas críticas com novas ferramentas de relatório, controle de público, exclusões de marca e visibilidade de orçamento que colocam mais poder nas mãos de quem anuncia. Para donos de negócios em Foz do Iguaçu que investem ou pretendem investir em Google Ads, entender essas mudanças é essencial para aproveitar melhor cada real investido em anúncios."],
        ["h2", "O Que é o Performance Max e Por Que Ele Importa"],
        ["p", "O Performance Max, também chamado de PMax, é uma modalidade de campanha do Google Ads que exibe anúncios em todos os canais do ecossistema Google de forma simultânea: Pesquisa, Display, YouTube, Discover, Gmail e Google Maps. Em vez de criar campanhas separadas para cada canal, você configura uma única campanha, fornece criativos, textos, imagens e vídeos, e o algoritmo do Google decide onde, quando e para quem exibir seus anúncios para maximizar as conversões dentro do orçamento definido."],
        ["p", "Para negócios locais em Foz do Iguaçu, isso significa alcançar potenciais clientes em diferentes momentos da jornada de compra: quando estão pesquisando no Google, assistindo a vídeos no YouTube, navegando em sites parceiros ou usando o Google Maps para encontrar estabelecimentos próximos. A promessa é eficiência: um único setup de campanha cobrindo múltiplos pontos de contato com o cliente, sem precisar gerenciar cada canal separadamente."],
        ["p", "A desvantagem histórica era a falta de controle. Anunciantes reclamavam que o PMax era uma caixa preta, difícil de entender e otimizar. As atualizações de 2026 foram diretamente ao encontro dessas queixas, trazendo transparência e controles que tornam o Performance Max muito mais viável para negócios que não têm orçamentos grandes o suficiente para desperdiçar em canais que não funcionam para o seu segmento específico."],
        ["h2", "Novidades de Relatório e Transparência no PMax 2026"],
        ["p", "Uma das mudanças mais aguardadas do Performance Max em 2026 é o relatório por canal. Agora é possível ver quanto do orçamento foi investido em cada canal do Google, como Pesquisa, Display, YouTube, Discover, Gmail e Maps, além de qual foi a performance de cada um em termos de cliques, impressões e conversões. Antes, essa informação era agregada e impossível de desagregar, o que dificultava decisões de otimização informadas."],
        ["p", "Outro avanço importante é o relatório por grupo de assets com detalhamento por tema criativo. Isso significa que você consegue ver quais combinações de imagem, texto e vídeo estão gerando mais conversões, e quais estão consumindo verba sem entregar resultado. Para negócios locais, isso permite identificar rapidamente se um tipo de criativo, como fotos do ambiente versus fotos de produto, funciona melhor para o público da cidade."],
        ["p", "O Google também adicionou dados demográficos ao Performance Max em 2026. Agora é possível ver a distribuição de gastos e conversões por faixa etária e gênero dentro do relatório de audiência da campanha. Essa informação era disponível há anos no Search e Display, mas estava ausente no PMax, o que gerava frustrações para anunciantes que precisavam entender o perfil do consumidor que respondia melhor aos seus anúncios. Com esses dados em mãos, é possível ajustar criativos e mensagens para falar mais diretamente com o público que mais converte."],
        ["h2", "Novos Controles de Orçamento e Projeção de Gastos"],
        ["p", "Em 2026, o Performance Max ganhou um painel de controle de orçamento integrado diretamente na campanha. Esse painel mostra a projeção de gasto até o final do mês com base no ritmo atual, o que permite ao anunciante entender com antecedência se o orçamento vai durar ou se há risco de estourar o limite mensal antes do previsto. Para negócios com caixa controlado, essa visibilidade é fundamental para planejar o investimento com mais segurança."],
        ["p", "A ferramenta também permite simular o impacto de ajustes de orçamento diário na projeção mensal. Se você aumentar R$ 20 por dia, o painel calcula o efeito esperado no total de gastos ao final do mês e nas conversões projetadas. Isso transforma uma decisão que antes era intuitiva em uma análise baseada em dados reais da campanha, reduzindo o risco de surpresas no extrato do cartão de crédito vinculado à conta de anúncios."],
        ["p", "Para gestores de tráfego que administram várias contas ao mesmo tempo, essa funcionalidade economiza tempo de monitoramento e facilita conversas com clientes sobre investimento. Em vez de puxar planilhas manualmente para estimar o gasto até o fim do mês, os dados ficam centralizados e atualizados em tempo real dentro da própria interface do Google Ads."],
        ["h2", "Controles de Público e Exclusão de Clientes"],
        ["p", "Uma das limitações mais sentidas do Performance Max antes de 2026 era a impossibilidade de excluir listas de clientes das campanhas. Isso significava que anunciantes gastavam orçamento reimpactando pessoas que já eram clientes, quando o objetivo era trazer clientes novos. Com as atualizações de 2026, o Google adicionou a opção de excluir listas de clientes específicas do Performance Max, permitindo que o algoritmo foque o orçamento em prospecção de novos consumidores."],
        ["p", "Para um hotel em Foz do Iguaçu, por exemplo, isso significa poder excluir a lista de hóspedes recentes da campanha de aquisição e investir o orçamento para alcançar turistas que ainda não conhecem o estabelecimento. Para um restaurante, permite separar clientes frequentes de novos visitantes, destinando campanhas e criativos diferentes para cada grupo. Essa segmentação mais precisa melhora a eficiência do gasto e evita que o algoritmo desperdice impressões em públicos que já foram convertidos."],
        ["p", "Outra novidade relevante é a opção de sinalizar ao algoritmo que o objetivo da campanha é aquisição de novos clientes. Quando essa opção está ativa, o Performance Max calibra sua distribuição de orçamento para priorizar usuários que não fazem parte das listas de clientes existentes. Isso alinha melhor a automação do Google com os objetivos reais de crescimento do negócio, especialmente para empresas que já têm uma base de clientes estabelecida e precisam ampliar seu alcance."],
        ["h2", "Controles de Marca e Segurança do Anunciante"],
        ["p", "Em 2026, o Performance Max também recebeu melhorias nos controles de marca. Agora é possível excluir termos de marca da campanha para evitar que o PMax sobreponha campanhas de Search dedicadas à busca pelo nome da empresa. Antes, era comum o Performance Max disputar o mesmo inventário de pesquisa das campanhas de marca, o que podia elevar o custo desnecessariamente quando o usuário já estava buscando especificamente pela empresa."],
        ["p", "Os controles de segurança de marca também foram ampliados. Anunciantes podem definir parâmetros para evitar que anúncios apareçam em conteúdo fora do perfil da marca, excluir categorias de conteúdo sensível e controlar com mais precisão os contextos em que os anúncios do Performance Max são exibidos na Rede de Display e no YouTube. Para empresas com posicionamento de marca bem definido, esses controles são importantes para manter a coerência da comunicação em todos os canais."],
        ["p", "Para negócios em nichos regulados, como advocacia e saúde, onde existe restrição sobre o tipo de conteúdo com o qual os anúncios podem aparecer associados, esses controles de segurança de marca têm um valor adicional. Eles permitem restringir a veiculação a contextos mais controlados, reduzindo o risco de associação com conteúdo inadequado para o perfil do negócio ou que possa causar constrangimento para o anunciante perante seus clientes."],
        ["h2", "Performance Max vs Campanhas Tradicionais de Search"],
        ["table", [
          ["Critério", "Performance Max", "Campanha de Search"],
          ["Canais de exibição", "Pesquisa, Display, YouTube, Gmail, Maps, Discover", "Apenas Pesquisa Google"],
          ["Segmentação", "Automática por algoritmo com sinais de audiência", "Palavras-chave definidas pelo anunciante"],
          ["Controle de criativo", "Assets testados automaticamente", "Anúncios configurados manualmente"],
          ["Relatório por canal", "Disponível desde 2026", "Relatório detalhado por palavra-chave"],
          ["Exclusão de palavras-chave", "Limitada, no nível de conta", "Completa, no nível de campanha e grupo"],
          ["Ideal para", "Negócios com múltiplos objetivos e canais", "Negócios com intenção de busca clara"],
          ["Orçamento mínimo prático", "A partir de R$ 50/dia", "A partir de R$ 30/dia"]
        ]],
        ["p", "A escolha entre Performance Max e campanhas tradicionais de Search não precisa ser exclusiva. Em muitos casos, a estratégia mais eficiente combina uma campanha de Search para capturar intenção ativa, buscas específicas por serviços e produtos, com um Performance Max para ampliar o alcance nos demais canais e reimpactar usuários que já demonstraram interesse. Essa estrutura híbrida é usada por gestores de tráfego experientes para maximizar a cobertura sem abrir mão do controle sobre termos de busca de alta intenção."],
        ["h2", "Como Usar o Performance Max para Negócios Locais em Foz do Iguaçu"],
        ["p", "Para negócios locais em Foz do Iguaçu, o Performance Max pode ser uma ferramenta poderosa quando configurado com os objetivos e sinais corretos. O primeiro passo é definir claramente o objetivo de conversão da campanha: pode ser uma ligação telefônica, um formulário preenchido, uma mensagem no WhatsApp via rastreamento de clique ou uma visita ao estabelecimento registrada pelo Google Maps. Quanto mais preciso o objetivo configurado, mais eficiente será a otimização do algoritmo."],
        ["p", "O segundo passo é alimentar a campanha com sinais de audiência de qualidade. Isso significa fazer o upload de uma lista de clientes existentes, configurar o rastreamento correto no site e criar audiências de remarketing para usuários que já visitaram páginas específicas. Esses sinais ajudam o algoritmo a entender o perfil do cliente ideal do negócio e a encontrar pessoas com comportamento semelhante dentro da área geográfica configurada em Foz do Iguaçu e região."],
        ["p", "O terceiro elemento crítico são os criativos. O Performance Max testa automaticamente combinações de imagens, vídeos e textos, mas a qualidade do que você fornece define o teto de performance da campanha. Para negócios locais, imagens reais do estabelecimento, dos produtos e dos clientes satisfeitos tendem a funcionar melhor do que imagens genéricas de banco de fotos. Um vídeo simples, mesmo feito com celular, pode superar uma imagem estática bem produzida no YouTube e no Discover."],
        ["h2", "Erros Comuns no Performance Max que Donos de Negócio Devem Evitar"],
        ["p", "O erro mais comum de quem usa Performance Max pela primeira vez é não configurar as conversões corretamente antes de lançar a campanha. Se o Google Ads não está rastreando as ações que realmente importam para o negócio, seja um clique no número de telefone, um formulário enviado ou uma abertura de chat no WhatsApp, o algoritmo vai otimizar para métricas sem valor comercial, como visualizações de página ou tempo no site, e o orçamento será desperdiçado."],
        ["p", "Outro erro frequente é definir um orçamento muito baixo e esperar resultados rápidos. O Performance Max precisa de um período de aprendizado para calibrar sua distribuição de anúncios. Com orçamentos abaixo de R$ 30 por dia, esse período se estende muito e os resultados na fase inicial podem ser decepcionantes. Isso leva muitos anunciantes a desativar a campanha antes de ela atingir o volume mínimo de dados necessário para otimizar de forma eficiente."],
        ["p", "Um terceiro erro é ignorar os relatórios de assets e grupos de ativos. O Performance Max gera diagnósticos sobre o desempenho de cada elemento criativo, indicando quais estão com baixa, média ou alta performance. Anunciantes que não revisam esses relatórios perdem a oportunidade de substituir criativos que não funcionam por novos testes, deixando a campanha estagnada em uma combinação de ativos que poderiam ser muito melhores com ajustes simples no material visual ou nos textos dos anúncios."],
        ["h2", "Quanto Investir no Performance Max em Foz do Iguaçu"],
        ["table", [
          ["Porte do negócio", "Orçamento diário sugerido", "Período de aprendizado estimado", "Resultado esperado"],
          ["Pequeno negócio local", "R$ 30 a R$ 60/dia", "14 a 21 dias", "5 a 15 leads por semana"],
          ["Negócio de médio porte", "R$ 60 a R$ 150/dia", "7 a 14 dias", "15 a 40 leads por semana"],
          ["Empresa com múltiplos serviços", "R$ 150 a R$ 400/dia", "5 a 10 dias", "Escala conforme conversões"]
        ]],
        ["p", "Os valores acima são referências práticas baseadas no mercado de anúncios locais no Brasil em 2026, mas o orçamento ideal varia conforme o nicho, a concorrência local e o custo por lead aceitável para o negócio. Um serviço com ticket médio de R$ 500 pode justificar um custo por lead de R$ 40 a R$ 60, enquanto um produto de baixo valor precisa de custo por lead muito menor para que a campanha seja lucrativa. Calcular essa equação antes de definir o orçamento é fundamental para evitar frustração com os resultados."],
        ["h2", "O Papel do Gestor de Tráfego na Era do Performance Max Automatizado"],
        ["p", "Com tantas automações e controles cada vez mais sofisticados no Performance Max, surge uma pergunta recorrente entre donos de negócios: ainda preciso de um gestor de tráfego? A resposta continua sendo sim, e o motivo vai além da configuração técnica. O algoritmo do Google é poderoso, mas ele otimiza para as métricas que você configurou. Se o rastreamento está errado, se os criativos são fracos ou se as conversões configuradas não representam o que realmente importa para o negócio, toda a automação do PMax vai trabalhar na direção errada."],
        ["p", "Um gestor de tráfego qualificado garante que a fundação da campanha esteja correta antes de ligar o algoritmo. Isso inclui configurar o rastreamento de conversões de forma precisa, criar grupos de assets com criativos relevantes para o público local de Foz do Iguaçu, definir as exclusões de marca corretas, fazer o upload das listas de clientes e interpretar os relatórios para identificar oportunidades de melhoria que não são óbvias na superfície dos dados apresentados na interface."],
        ["p", "Além da configuração, o acompanhamento contínuo faz diferença. O Performance Max pode entrar em fases de queda de performance que exigem intervenção estratégica: novos criativos, revisão de objetivos de conversão, ajustes de orçamento ou mudança de estrutura de campanha. Um anunciante sem experiência tende a ignorar esses sinais até que o orçamento já foi consumido de forma ineficiente. Um gestor experiente identifica esses padrões antes e age com ajustes cirúrgicos que preservam a eficiência da campanha."],
        ["h2", "Conclusão: Performance Max em 2026 é Mais Poderoso e Mais Transparente"],
        ["p", "O Performance Max de 2026 não é mais a caixa preta que frustrava anunciantes em anos anteriores. Com relatórios por canal, dados demográficos, exclusão de clientes, controles de marca e visibilidade de orçamento, o Google entregou ferramentas que tornam essa modalidade de campanha muito mais viável e segura para negócios de todos os portes, incluindo pequenas e médias empresas em Foz do Iguaçu que não podem se dar ao luxo de desperdiçar verba de anúncio em canais ineficientes."],
        ["p", "Para aproveitar ao máximo essas novidades, o ponto de partida é garantir que o rastreamento de conversões está funcionando corretamente na sua conta do Google Ads. Sem isso, todas as atualizações de 2026 perdem grande parte do seu valor, porque o algoritmo precisa de dados de conversão reais para tomar decisões de otimização precisas. Um rastreamento bem configurado é o alicerce sobre o qual toda a automação do Performance Max se apoia para gerar resultados consistentes."],
        ["p", "Se você quer usar o Performance Max em Foz do Iguaçu e aproveitar as atualizações de 2026 de forma estratégica, contar com um gestor de tráfego especializado reduz o risco de erros na configuração inicial e acelera o processo de aprendizado do algoritmo. O investimento em gestão profissional tende a se pagar rapidamente quando se compara ao custo de semanas de campanha rodando com configurações incorretas ou criativos inadequados para o público local."],
      ],
    },
  {
    slug: "/blog/meta-ads-advantage-plus-2026",
    category: "canais",
    title: "Meta Ads Advantage+ em 2026: O Que Mudou e Como Usar",
      description: "Entenda como o Meta Ads Advantage+ funciona em 2026, quais são as principais mudanças e como pequenas empresas podem usar essa ferramenta com eficiência",
      cta: "Falar com um especialista em Meta Ads",
      body: [
        ["p", "O Meta Ads passou por uma das maiores transformações dos últimos anos em 2026. A plataforma que você conhecia, onde era possível configurar manualmente cada detalhe da segmentação, dos públicos e dos posicionamentos, está sendo substituída por um modelo orientado por inteligência artificial. O centro dessa mudança tem nome: Advantage+. Se você é dono de uma empresa em Foz do Iguaçu e investe em anúncios no Facebook ou Instagram, entender o que mudou e como adaptar sua estratégia é fundamental para não desperdiçar orçamento."],
        ["h2", "O que é o Meta Ads Advantage+"],
        ["p", "O Advantage+ é o conjunto de ferramentas de automação do Meta Ads que usa inteligência artificial para tomar decisões sobre quem verá seu anúncio, onde exibir e quando mostrar. Em vez de o anunciante definir manualmente cada parâmetro, a plataforma analisa dados de comportamento em tempo real e distribui o orçamento de forma otimizada entre Facebook, Instagram, Stories, Reels e outras posições dentro do ecossistema Meta."],
        ["p", "Antes, um gestor de tráfego configurava manualmente públicos por interesse, faixa etária, localização e comportamento. Hoje, o Advantage+ permite que você defina um público mais amplo e deixa o algoritmo encontrar, dentro desse universo, as pessoas mais propensas a converter. Essa mudança parece simples, mas altera completamente a lógica de como as campanhas são estruturadas e monitoradas."],
        ["p", "Dentro do Advantage+ existem vários módulos: Advantage+ Creative (ajustes automáticos de criativo), Advantage+ Audience (expansão automática de público), Advantage+ Placements (distribuição automática de posicionamentos) e Advantage+ Budget (otimização de orçamento entre conjuntos de anúncios). Em 2026, a Meta passou a ativar esses recursos por padrão em novas campanhas, o que surpreendeu muitos anunciantes que não acompanhavam as atualizações da plataforma."],
        ["h2", "Por Que a Meta Está Apostando em Automação"],
        ["p", "A resposta é direta: os dados mostram que campanhas com automação performam melhor em média. De acordo com a própria Meta, campanhas Advantage+ de vendas entregam em média 22% mais retorno sobre o investimento em comparação com campanhas manuais equivalentes. Esse número foi o que acelerou a decisão da empresa de empurrar todos os anunciantes para essa direção ao longo de 2025 e 2026."],
        ["p", "Outro fator é a quantidade crescente de dados que o algoritmo processa. O sistema Andromeda, motor de classificação de anúncios lançado pela Meta, avalia milhares de variáveis antes de decidir qual anúncio exibir para qual usuário. Com criativo e público bem configurados, o algoritmo consegue encontrar o momento certo, o formato certo e a mensagem certa muito mais rapidamente do que qualquer configuração manual conseguiria."],
        ["p", "Para o anunciante, isso significa uma mudança de papel. O gestor de tráfego deixa de ser quem define cada micro-detalhe e passa a ser quem guia a máquina, fornecendo os criativos certos, os dados de clientes certos e as metas corretas para que o algoritmo trabalhe bem. Quem não fizer essa transição continuará gastando mais orçamento para obter menos resultado do que poderia com a nova estrutura."],
        ["h2", "As Principais Novidades do Advantage+ em 2026"],
        ["p", "Em 2026, a Meta trouxe diversas atualizações relevantes para o Advantage+. Uma das mais significativas foi a possibilidade de adicionar trilhas musicais geradas por inteligência artificial em vídeos de anúncios, o que facilita a produção de conteúdo sem depender de licenciamento de músicas. Outro recurso novo é o AI Dubbing, que realiza dublagem automática de vídeos para diferentes idiomas diretamente na plataforma."],
        ["p", "A geração de imagens por persona também chegou ao Advantage+ em 2026. Isso permite que a Meta crie variações de anúncios adaptadas ao perfil de diferentes públicos automaticamente, sem que o anunciante precise produzir dezenas de versões do mesmo criativo. Para empresas com orçamentos menores, esse recurso representa uma vantagem competitiva real em relação a campanhas inteiramente manuais."],
        ["p", "Outra mudança importante foi a depreciação progressiva das campanhas Advantage+ Shopping Campaign e Advantage+ App Campaign no formato antigo. A Meta está consolidando tudo em um fluxo único de criação de campanha, mais automatizado e simplificado. Isso obriga anunciantes e gestores a revisarem suas estratégias e estruturas de conta para manter a performance que tinham antes das mudanças."],
        ["p", "Por fim, a Meta AI, assistente de inteligência artificial da plataforma, está sendo expandida para ajudar anunciantes diretamente no Gerenciador de Anúncios. Ela pode sugerir otimizações, identificar anomalias de performance e orientar decisões de orçamento com base nos dados históricos da conta. Para donos de negócios que gerenciam seus próprios anúncios, isso representa um suporte prático e acessível."],
        ["h2", "Como o Advantage+ Impacta Negócios Locais em Foz do Iguaçu"],
        ["p", "Para empresas locais em Foz do Iguaçu, o Advantage+ traz oportunidades reais, mas também exige atenção. O maior benefício é que o algoritmo consegue encontrar pessoas dentro da região que têm maior probabilidade de se interessar pelo seu produto ou serviço, mesmo sem uma segmentação manual detalhada. Isso é especialmente útil para negócios de turismo, gastronomia, saúde e prestação de serviços."],
        ["p", "A segmentação geográfica continua sendo configurada manualmente. Você ainda define que quer anunciar apenas para Foz do Iguaçu, municípios vizinhos ou para turistas que estão na região. O Advantage+ atua dentro dessa área geográfica para encontrar as pessoas certas dentro do universo que você delimitou. Isso significa que o controle local permanece com o anunciante e o algoritmo trabalha dentro dos limites definidos."],
        ["p", "Um restaurante em Foz do Iguaçu, por exemplo, pode usar o Advantage+ para alcançar turistas que chegaram à cidade nos últimos dias, com anúncios diferentes dos que são exibidos para moradores locais. Esse nível de otimização era muito mais difícil de alcançar com configurações manuais e agora é entregue de forma automática pelo algoritmo quando a campanha é estruturada corretamente com dados e criativos adequados."],
        ["h2", "Criativo: O Novo Fator de Segmentação"],
        ["p", "Com públicos cada vez mais amplos e automáticos, o criativo tornou-se o principal mecanismo de segmentação dentro do Meta Ads. Em termos práticos: se você quer atrair pais com filhos pequenos para sua clínica pediátrica em Foz do Iguaçu, seu anúncio precisa falar diretamente com esse público usando imagens, linguagem e situações que eles reconhecem. O algoritmo identifica quem reage àquele criativo e amplia o alcance para pessoas com perfil semelhante."],
        ["p", "Isso significa que investir em criativos bem pensados e variados é agora mais importante do que nunca. Uma campanha Advantage+ com cinco criativos diferentes testa automaticamente quais geram mais engajamento e conversão, e concentra o orçamento nos que performam melhor. Com um único criativo, você perde essa vantagem de otimização automática e limita a capacidade de aprendizado do algoritmo."],
        ["p", "Para negócios locais, os criativos que melhor funcionam tendem a ser os que mostram o ambiente real, as pessoas reais e os resultados concretos. Um vídeo de 15 segundos mostrando a fachada do restaurante, o prato sendo servido e clientes satisfeitos tende a superar imagens genéricas de banco de imagens. A autenticidade comunica mais do que a perfeição estética no contexto do algoritmo atual da Meta."],
        ["p", "O Advantage+ Creative pode modificar automaticamente brilho, contraste, proporção de imagem e até adicionar elementos visuais nos seus criativos para adaptá-los a diferentes posicionamentos. Esse recurso é ativado por padrão em novas campanhas. É importante que o gestor de tráfego revise essas configurações para garantir que as modificações automáticas estejam alinhadas com a identidade visual do seu negócio."],
        ["h2", "Orçamento: Quanto Investir no Advantage+ em 2026"],
        ["p", "Uma das dúvidas mais comuns entre donos de negócios em Foz do Iguaçu é quanto investir no Meta Ads para ter resultado. Não existe uma resposta única, pois o orçamento ideal depende do seu nicho, do custo por aquisição esperado e dos objetivos da campanha. No entanto, existem referências práticas que ajudam a calibrar o investimento inicial e evitar desperdício nos primeiros dias de campanha."],
        ["p", "Para campanhas de conversão no Brasil em 2026, o orçamento mínimo viável para que o algoritmo tenha dados suficientes para aprender começa em torno de R$ 30 a R$ 50 por dia por conjunto de anúncios. Abaixo desse valor, o algoritmo permanece em fase de aprendizado por muito tempo e não consegue otimizar adequadamente. Isso não significa que você precisa de um orçamento alto, mas de um orçamento consistente ao longo do tempo."],
        ["p", "Uma estratégia comum para pequenas empresas é começar com R$ 50 por dia em uma única campanha Advantage+, testar por 7 a 14 dias, analisar os resultados e depois escalar o investimento gradualmente nos criativos e públicos que geraram o melhor custo por lead ou por venda. Aumentar o orçamento de forma abrupta pode reiniciar a fase de aprendizado da campanha, então o crescimento gradual é mais eficiente."],
        ["table", [["Objetivo da campanha", "Orçamento mínimo diário", "Duração recomendada de teste"], ["Geração de leads", "R$ 30 a R$ 50", "7 a 14 dias"], ["Vendas e conversões", "R$ 50 a R$ 100", "7 a 14 dias"], ["Reconhecimento de marca", "R$ 15 a R$ 30", "14 a 21 dias"], ["Mensagens no WhatsApp", "R$ 20 a R$ 40", "7 a 14 dias"]]],
        ["h2", "Métricas Que Importam no Advantage+"],
        ["p", "Com a automação do Advantage+, algumas métricas que eram muito acompanhadas em campanhas manuais perderam importância, enquanto outras ganharam protagonismo. O CPM (custo por mil impressões) e o CTR (taxa de cliques) continuam sendo indicadores relevantes, mas a métrica mais importante agora é o resultado final: custo por lead, custo por venda ou custo por mensagem recebida, dependendo do objetivo do negócio."],
        ["p", "O ROAS, ou retorno sobre o investimento em anúncios, é a métrica central para campanhas de vendas. Um ROAS de 3x significa que para cada R$ 1 investido, você gerou R$ 3 em faturamento. Para serviços locais onde as conversões acontecem por telefone ou WhatsApp, o CPL (custo por lead) é mais relevante. Definir qual dessas métricas é a sua norte antes de lançar a campanha evita decisões baseadas em dados incompletos."],
        ["p", "Outra métrica relevante no Advantage+ é o tempo de aprendizado da campanha. A Meta indica que uma campanha precisa de cerca de 50 conversões por conjunto de anúncios em 7 dias para sair da fase de aprendizado. Se o seu orçamento não permite esse volume, considere otimizar para um evento de funil mais alto, como visualização de página ou clique, antes de otimizar para a conversão final do seu objetivo de negócio."],
        ["h2", "Advantage+ vs Campanhas Manuais: Quando Usar Cada Um"],
        ["table", [["Critério", "Advantage+", "Campanha manual"], ["Segmentação", "Automática e expandida pela IA", "Definida manualmente pelo anunciante"], ["Configuração inicial", "Simplificada e mais rápida", "Mais detalhada e demorada"], ["Gestão de criativos", "Testados e otimizados automaticamente", "Requerem testes manuais periódicos"], ["Controle sobre quem vê", "Menor, guiado pelo algoritmo", "Maior, definido pelo gestor"], ["Resultado médio", "22% mais ROAS segundo a Meta", "Depende da expertise do gestor"], ["Indicado para", "A maioria dos negócios locais", "Nichos com restrições específicas"]]],
        ["p", "Apesar de a Meta estar direcionando todos os anunciantes para o Advantage+, as campanhas manuais ainda têm seu espaço em situações específicas. Para anunciantes com produtos ou serviços muito nicho, públicos muito específicos ou restrições de segmentação por conta do setor, como saúde e advocacia que possuem limitações de segmentação por interesse, a configuração manual ainda pode oferecer mais controle sobre quem visualiza os anúncios."],
        ["p", "Para a maioria dos negócios locais em Foz do Iguaçu, o Advantage+ bem configurado tende a entregar resultados superiores ao que uma campanha manual entregaria com o mesmo orçamento. Isso porque o algoritmo tem acesso a dados de comportamento que nenhum anunciante consegue replicar manualmente. O segredo está em fornecer os insumos certos: criativos de qualidade, dados de clientes e metas claras e bem configuradas."],
        ["h2", "O Papel do Gestor de Tráfego Nesse Novo Cenário"],
        ["p", "Com tanta automação, é natural surgir a dúvida: ainda preciso de um gestor de tráfego? A resposta é sim, e o papel desse profissional ficou ainda mais estratégico. Quem gerencia anúncios profissionalmente precisa entender quais configurações do Advantage+ ativar, quais desativar, como interpretar os dados e quando intervir na campanha para corrigir rumos antes que o orçamento seja desperdiçado em resultados abaixo do esperado."],
        ["p", "Um gestor de tráfego experiente sabe, por exemplo, que ativar todas as opções de automação do Advantage+ sem critério pode resultar em anúncios que fogem da identidade visual da marca ou que alcançam públicos fora da área de atuação do negócio. Configurar os limites corretos, monitorar as métricas semanalmente e ajustar os criativos conforme os dados é um trabalho que exige conhecimento técnico e experiência prática."],
        ["p", "Para donos de negócios em Foz do Iguaçu que querem aproveitar o potencial do Meta Ads em 2026 sem precisar aprender cada detalhe técnico da plataforma, contar com um gestor de tráfego local é uma escolha que pode economizar tempo e dinheiro. Um profissional que conhece o mercado regional entende as sazonalidades do turismo, os hábitos do consumidor local e como posicionar cada negócio de forma mais competitiva na plataforma."],
        ["h2", "Conclusão: O Advantage+ Como Aliado do Seu Negócio"],
        ["p", "O Meta Ads Advantage+ representa uma mudança real e permanente na forma como anúncios são criados e gerenciados no Facebook e Instagram. Ignorar essa evolução significa competir com ferramentas desatualizadas enquanto seus concorrentes aproveitam o potencial da automação por inteligência artificial. Para negócios em Foz do Iguaçu, essa é uma oportunidade de alcançar mais clientes com mais eficiência dentro do ecossistema de mídia paga da Meta."],
        ["p", "O caminho para extrair o máximo do Advantage+ passa por três pilares: criativos de qualidade que representam o seu negócio com autenticidade, dados de clientes que alimentam o algoritmo com informações precisas sobre quem você quer alcançar, e métricas bem definidas que orientam as decisões de otimização. Esses três elementos, combinados com uma estratégia clara, são o que diferencia campanhas lucrativas de campanhas que apenas consomem orçamento sem retorno proporcional."],
        ["p", "Se você ainda não revisou sua estratégia de anúncios no Meta Ads para 2026, este é o momento. As mudanças já estão em vigor, e quanto antes você adaptar suas campanhas à nova lógica do Advantage+, mais rápido o algoritmo vai aprender e otimizar seus resultados. Um gestor de tráfego especializado pode conduzir essa transição de forma segura, mantendo a performance durante o período de adaptação às novas configurações."],
      ],
    },
  {
      slug: "/blog/como-aparecer-no-google-maps-em-foz-do-iguacu",
      category: "canais",
      title: "Como aparecer no Google Maps em Foz do Iguaçu",
      description: "Veja o que influencia sua presença no Google Maps em Foz do Iguaçu: perfil completo, categorias, avaliações, fotos, site e consistência.",
      h1: "Como aparecer no Google Maps em Foz do Iguaçu",
      intro: "Aparecer no Google Maps é essencial para muitas empresas locais, mas não depende de um único ajuste. O resultado vem da combinação entre perfil completo, relevância, localização, reputação e consistência.",
      bodyHtml: `<p>Quando alguém pesquisa por um serviço local, o Google Maps pode ser um dos primeiros pontos de decisão. O usuário vê distância, nota, fotos, horários, rotas, telefone e avaliações. Para negócios em Foz do Iguaçu, isso pode impactar ligações, visitas presenciais, reservas e mensagens no WhatsApp.</p>
  <p>Não existe botão mágico para aparecer em primeiro. Também não faz sentido prometer posição fixa no Maps. O trabalho correto é melhorar os sinais que ajudam o usuário e o Google a entenderem sua empresa. O <a href="https://developers.google.com/search/docs/fundamentals/seo-starter-guide?hl=pt-br" target="_blank" rel="noopener noreferrer">Guia de SEO para iniciantes do Google Search Central</a> reforça que SEO local começa com informações precisas e conteúdo útil.</p>
  <h2>Fatores práticos que influenciam sua presença</h2>
  <div class="table-wrap"><table><thead><tr><th>Fator</th><th>O que melhorar</th></tr></thead><tbody>
  <tr><td>Categoria</td><td>Escolher categoria principal coerente com o serviço central.</td></tr>
  <tr><td>Informações</td><td>Manter nome, telefone, endereço, site e horário corretos.</td></tr>
  <tr><td>Fotos</td><td>Publicar imagens reais e atualizadas regularmente.</td></tr>
  <tr><td>Avaliações</td><td>Incentivar avaliações verdadeiras e responder com profissionalismo.</td></tr>
  <tr><td>Serviços</td><td>Descrever o que a empresa faz com clareza.</td></tr>
  <tr><td>Site</td><td>Ter páginas relevantes conectadas ao perfil.</td></tr>
  <tr><td>Consistência</td><td>Evitar divergência de dados entre site, redes e perfil.</td></tr>
  </tbody></table></div>
  <h2>O papel das avaliações</h2>
  <p>Avaliações não devem ser compradas nem manipuladas. O caminho correto é pedir feedback real para clientes reais, facilitar o processo e responder com atenção. Responder avaliações mostra que a empresa está ativa e se importa com a experiência do cliente. Leia: <a href="/blog/como-responder-avaliacoes-no-google-meu-negocio">como responder avaliações no Google Meu Negócio</a>.</p>
  <h2>O papel do site</h2>
  <p>O Google Meu Negócio ajuda muito, mas o site dá profundidade. Uma página de serviço bem feita pode explicar melhor a oferta, responder dúvidas, mostrar diferenciais e captar contatos com rastreamento. Para negócios locais, perfil e site devem se complementar. Conheça nosso serviço de <a href="/servicos/landing-pages-foz-do-iguacu">criação de sites e landing pages em Foz do Iguaçu</a>.</p>
  <h2>Conclusão</h2>
  <p>Aparecer melhor no Google Maps em Foz do Iguaçu exige consistência. O perfil precisa estar completo, atualizado e conectado a uma presença digital confiável. O foco não deve ser só posição; deve ser gerar mais contatos úteis a partir das buscas locais. Para dar o primeiro passo, veja nosso serviço de <a href="/servicos/google-meu-negocio-foz-do-iguacu#criacao">criação de Google Meu Negócio</a> ou de <a href="/servicos/google-meu-negocio-foz-do-iguacu">gestão contínua do perfil</a>.</p>`,
    },
  {
      slug: "/blog/como-escolher-gestor-de-trafego-em-foz-do-iguacu",
      category: "contratacao",
      title: "Como escolher um gestor de tráfego em Foz do Iguaçu",
      description: "Veja como escolher um gestor de tráfego em Foz do Iguaçu com critérios práticos: diagnóstico, métricas, rastreamento, transparência e qualidade dos leads.",
      h1: "Como escolher um gestor de tráfego em Foz do Iguaçu",
      intro: "Escolher um gestor de tráfego em Foz do Iguaçu não deve ser uma decisão baseada apenas em preço, promessa de resultado rápido ou indicação informal. O profissional certo precisa entender mídia paga, mas também oferta, funil, WhatsApp, rastreamento e qualidade dos leads.",
      cta: "Solicitar diagnóstico gratuito",
      bodyHtml: `<p>Escolher um gestor de tráfego em Foz do Iguaçu exige mais do que comparar mensalidades. Em muitos negócios locais, o problema não está apenas no anúncio. O gargalo pode estar na página, no atendimento, na proposta, na demora para responder no WhatsApp, na falta de rastreamento ou na ausência de uma oferta clara.</p>
  <p>Um bom gestor não deve começar prometendo resultado. Ele deve começar fazendo perguntas. Antes de falar em verba, campanha e canal, precisa entender o que a empresa vende, qual margem existe, quem é o cliente ideal, como o atendimento funciona e o que acontece depois que o lead chama.</p>
  <h2>O que avaliar antes de contratar</h2>
  <div class="table-wrap"><table><thead><tr><th>Critério</th><th>O que observar</th></tr></thead><tbody>
  <tr><td>Diagnóstico inicial</td><td>O profissional entende seu negócio antes de sugerir campanha?</td></tr>
  <tr><td>Clareza de métricas</td><td>Ele fala de CPL, taxa de conversão, qualidade do lead e custo por oportunidade real?</td></tr>
  <tr><td>Rastreamento</td><td>Existe plano para medir WhatsApp, formulário, ligação e origem dos contatos?</td></tr>
  <tr><td>Estratégia de canal</td><td>Ele explica quando usar <a href="/servicos/google-ads-foz-do-iguacu">Google Ads</a>, <a href="/servicos/meta-ads-foz-do-iguacu">Meta Ads</a> ou ambos?</td></tr>
  <tr><td>Transparência</td><td>Você terá acesso aos dados e entenderá o que está sendo feito?</td></tr>
  <tr><td>Visão comercial</td><td>Ele considera atendimento, follow-up e conversão em venda?</td></tr>
  </tbody></table></div>
  <h2>Perguntas que você deve fazer antes de fechar</h2>
  <p>Pergunte se as campanhas ficarão em uma conta da sua empresa, como serão apresentados os relatórios, quais conversões serão medidas, qual será o plano dos primeiros 30 dias e o que será considerado sucesso. Também vale perguntar o que ele faria se os leads viessem baratos, mas ruins. A resposta mostra se o profissional olha apenas volume ou se entende qualidade.</p>
  <p>Outra pergunta importante é: "o que precisa estar pronto antes de anunciar?". Se a resposta for apenas "verba", cuidado. Uma campanha local eficiente depende de <a href="/servicos/landing-pages-foz-do-iguacu">página ou destino adequado</a>, mensagem clara, canais de contato funcionando e capacidade de atendimento.</p>
  <h2>Sinais de alerta</h2>
  <p>Desconfie de promessas de primeiro lugar, vendas garantidas, leads ilimitados ou resultados sem conhecer sua empresa. Também é arriscado contratar alguém que fala só em alcance, curtidas e cliques, sem falar de conversão, <a href="/servicos/rastreamento-e-conversao">rastreamento</a> e processo comercial.</p>
  <p>O melhor gestor de tráfego é o que consegue transformar verba de mídia em aprendizado, oportunidades qualificadas e decisões melhores. Para empresas em Foz do Iguaçu, isso significa entender a realidade local, concorrência regional, comportamento de WhatsApp e diferença entre lead curioso e lead com real intenção de compra. O <a href="https://developers.google.com/search/docs/fundamentals/creating-helpful-content?hl=pt-br" target="_blank" rel="noopener noreferrer">guia do Google sobre conteúdo útil</a> reforça que profissionais sérios focam em entregar valor real, não métricas de vaidade.</p>
  <h2>Conclusão</h2>
  <p>Se você quer contratar com menos risco, escolha alguém que explique o plano com clareza, questione suas premissas, meça o que importa e tenha coragem de dizer quando o problema não está no anúncio. Tráfego pago bom não é só campanha bonita; é sistema de aquisição funcionando.</p>`,
    },
  {
      slug: "/blog/como-rastrear-leads-de-trafego-pago",
      category: "conversao",
      title: "Como rastrear leads de tráfego pago",
      description: "Entenda como rastrear leads de tráfego pago com UTMs, eventos, WhatsApp, formulários e análise de qualidade para saber quais campanhas geram venda.",
      h1: "Como rastrear leads de tráfego pago e saber quais campanhas vendem",
      intro: "Gerar leads é importante, mas saber de onde vieram os melhores contatos é o que permite escalar com segurança. Sem rastreamento, a empresa toma decisão no escuro e pode cortar campanhas boas ou manter campanhas ruins.",
      cta: "Solicitar análise de rastreamento",
      bodyHtml: `<p>Rastrear leads de tráfego pago é o que separa gestão baseada em dados de gestão baseada em sensação. Em negócios locais, é comum o empresário dizer que "veio bastante WhatsApp", mas não saber qual campanha trouxe os contatos, quais leads tinham intenção real e quais viraram orçamento ou venda.</p>
  <p>O rastreamento não precisa começar complexo. O primeiro passo é organizar a origem dos contatos. Depois, é preciso conectar essa origem com qualidade comercial. Um lead barato que nunca responde pode ser pior do que um lead mais caro que fecha contrato.</p>
  <h2>O que são UTMs e por que usar</h2>
  <p>UTMs são parâmetros adicionados aos links para identificar origem, mídia, campanha e conteúdo do clique. Elas ajudam a entender se o contato veio do <a href="/servicos/google-ads-foz-do-iguacu">Google Ads</a>, <a href="/servicos/meta-ads-foz-do-iguacu">Meta Ads</a>, blog, landing page, anúncio específico ou campanha sazonal.</p>
  <div class="table-wrap"><table><thead><tr><th>Parâmetro</th><th>Exemplo de uso</th></tr></thead><tbody>
  <tr><td>utm_source</td><td>google, meta, instagram, site</td></tr>
  <tr><td>utm_medium</td><td>cpc, social, organic, referral</td></tr>
  <tr><td>utm_campaign</td><td>advogado_foz, turismo_ferias, landing_page</td></tr>
  <tr><td>utm_content</td><td>criativo_01, botao_whatsapp, anuncio_dor</td></tr>
  </tbody></table></div>
  <p>O Google disponibiliza um <a href="https://ga-dev-tools.google/campaign-url-builder/" target="_blank" rel="noopener noreferrer">construtor gratuito de URLs com UTMs</a> que facilita a criação desses links sem errar a sintaxe.</p>
  <h2>Eventos importantes para medir</h2>
  <p>O mínimo recomendado é medir clique no WhatsApp, envio de formulário, clique em telefone, clique em rota quando aplicável e visitas às páginas mais importantes. Para campanhas mais maduras, também faz sentido medir etapas posteriores, como lead qualificado, orçamento enviado, reunião marcada e venda realizada. Nosso serviço de <a href="/servicos/rastreamento-e-conversao">rastreamento e conversão</a> cobre toda essa estrutura.</p>
  <h2>WhatsApp precisa de processo</h2>
  <p>O WhatsApp é ótimo para conversão, mas ruim para análise quando não existe organização. Se todos os leads entram misturados, a empresa perde a origem. O ideal é usar links com mensagem personalizada por campanha, UTMs e algum tipo de registro em CRM, planilha ou sistema de atendimento.</p>
  <h2>Qualidade do lead importa mais que volume</h2>
  <p>A leitura correta não é apenas "qual campanha gerou mais leads?". A pergunta melhor é: "qual campanha gerou mais oportunidades com chance real de venda?". Para responder, é preciso classificar os contatos por qualidade, segmento, urgência, localização, orçamento e aderência à oferta.</p>
  <h2>Conclusão</h2>
  <p>Sem rastreamento, você otimiza para clique. Com rastreamento, você otimiza para oportunidade. Essa diferença muda tudo, porque permite investir mais no que gera negócio e cortar desperdícios com mais segurança. Entenda mais sobre <a href="/blog/como-escolher-gestor-de-trafego-em-foz-do-iguacu">como escolher um gestor de tráfego em Foz do Iguaçu</a> que saiba trabalhar com dados.</p>`,
    },
  {
      slug: "/blog/como-responder-avaliacoes-no-google-meu-negocio",
      category: "conversao",
      title: "Como responder avaliações no Google Meu Negócio",
      description: "Veja como responder avaliações positivas e negativas no Google Meu Negócio com profissionalismo, cuidado e foco em reputação local.",
      h1: "Como responder avaliações no Google Meu Negócio sem prejudicar sua marca",
      intro: "Responder avaliações é uma parte importante da gestão do Google Meu Negócio. Uma boa resposta mostra atenção, profissionalismo e cuidado com a experiência do cliente.",
      bodyHtml: `<p>Avaliações influenciam confiança. Quando uma pessoa encontra sua empresa no Google, ela não olha apenas a nota. Ela também observa comentários, fotos, quantidade de avaliações e como a empresa responde. Uma resposta bem feita pode reforçar credibilidade. Uma resposta mal feita pode aumentar o problema.</p>
  <p>Responder avaliações não significa discutir, se defender a qualquer custo ou usar mensagens copiadas. Significa reconhecer a experiência do cliente, agradecer, orientar e mostrar postura profissional. A <a href="https://support.google.com/business/answer/3474050?hl=pt-BR" target="_blank" rel="noopener noreferrer">Central de Ajuda do Google</a> orienta sobre boas práticas ao responder avaliações no Perfil da Empresa.</p>
  <h2>Como responder avaliações positivas</h2>
  <p>Agradeça de forma natural, mencione o serviço quando fizer sentido e reforce que a empresa fica à disposição. Evite respostas idênticas em todos os comentários. Personalização simples já melhora a percepção.</p>
  <p>Exemplo de resposta: "Obrigado pela avaliação, [nome]. Ficamos felizes em saber que sua experiência foi positiva. Seguimos à disposição sempre que precisar."</p>
  <h2>Como responder avaliações negativas</h2>
  <p>A resposta deve ser calma, objetiva e profissional. Evite confronto público. Reconheça o relato, peça mais detalhes se necessário e direcione para um canal de atendimento. Mesmo quando a crítica parecer injusta, a resposta será lida por futuros clientes.</p>
  <p>Exemplo de resposta: "Olá, [nome]. Sentimos muito que sua experiência não tenha sido como esperado. Queremos entender melhor o ocorrido e buscar a melhor solução possível. Por favor, entre em contato pelo nosso canal oficial para avaliarmos o caso com atenção."</p>
  <h2>O que evitar</h2>
  <div class="table-wrap"><table><thead><tr><th>Erro</th><th>Por que prejudica</th></tr></thead><tbody>
  <tr><td>Discutir publicamente</td><td>Passa imagem defensiva e pouco profissional.</td></tr>
  <tr><td>Copiar a mesma resposta</td><td>Parece automático e sem cuidado.</td></tr>
  <tr><td>Expor dados do cliente</td><td>Pode gerar problemas de privacidade.</td></tr>
  <tr><td>Ignorar críticas</td><td>Dá sensação de abandono e descuido.</td></tr>
  <tr><td>Prometer o que não será feito</td><td>Aumenta frustração e risco reputacional.</td></tr>
  </tbody></table></div>
  <h2>Avaliações devem virar aprendizado</h2>
  <p>Além de responder, a empresa deve analisar padrões. Se várias pessoas reclamam de demora, atendimento ou informação desencontrada, isso indica gargalo real. Reputação não é apenas marketing; é reflexo da operação. Uma boa <a href="/servicos/google-meu-negocio-foz-do-iguacu">gestão do Google Meu Negócio</a> inclui esse acompanhamento sistemático.</p>
  <h2>Conclusão</h2>
  <p>Responder avaliações no Google Meu Negócio é uma oportunidade de mostrar maturidade. A empresa que responde bem transmite confiança, reduz insegurança de novos clientes e melhora a percepção da marca local. Se você ainda não tem o perfil configurado, veja como <a href="/servicos/google-meu-negocio-foz-do-iguacu#criacao">criar o Google Meu Negócio em Foz do Iguaçu</a>.</p>`,
    },
  {
      slug: "/blog/erros-que-fazem-leads-do-whatsapp-nao-virarem-clientes",
      category: "conversao",
      title: "7 erros que fazem leads do WhatsApp não virarem clientes",
      description: "Veja 7 erros que fazem leads do WhatsApp não virarem clientes e como melhorar resposta, qualificação, follow-up e rastreamento comercial.",
      h1: "7 erros que fazem leads do WhatsApp não virarem clientes",
      intro: "Muitas empresas culpam os anúncios quando os leads não fecham, mas parte do problema acontece depois do clique. O WhatsApp pode converter muito bem, desde que exista velocidade, clareza, qualificação e follow-up.",
      cta: "Analisar meu funil de WhatsApp",
      bodyHtml: `<p>Nem todo problema de tráfego pago está na campanha. Em muitos casos, o anúncio gera contatos, mas o atendimento perde oportunidades por falta de processo. Isso é comum em negócios locais, profissionais liberais, clínicas, escritórios e prestadores de serviço.</p>
  <p>O WhatsApp é um canal de alta intenção, mas também é um ambiente cheio de distração. O lead chama várias empresas, compara respostas e tende a avançar com quem responde rápido, entende a demanda e conduz a conversa com objetividade.</p>
  <h2>1. Demorar para responder</h2>
  <p>Velocidade não garante venda, mas demora mata oportunidade. Quando o lead chama pelo WhatsApp, ele normalmente está em momento de pesquisa ou decisão. Se a empresa responde horas depois, pode encontrar o cliente já atendido por outro concorrente.</p>
  <h2>2. Não qualificar o contato</h2>
  <p>Atender todo mundo da mesma forma reduz conversão. É preciso descobrir o que a pessoa precisa, onde está, qual urgência, se já pesquisou antes e qual solução faz sentido. Sem qualificação, o atendimento vira troca de mensagens soltas.</p>
  <h2>3. Mandar mensagem genérica</h2>
  <p>Respostas muito prontas passam sensação de descaso. O ideal é ter estrutura, mas personalizar a conversa. Um bom atendimento combina velocidade com contexto: chama pelo nome, confirma a necessidade e direciona o próximo passo.</p>
  <h2>4. Não registrar origem</h2>
  <p>Se a empresa não sabe de onde veio o contato, não sabe qual campanha funcionou. O mínimo é registrar se o lead veio de <a href="/servicos/google-ads-foz-do-iguacu">Google Ads</a>, <a href="/servicos/meta-ads-foz-do-iguacu">Meta Ads</a>, site, Google Meu Negócio, indicação ou orgânico. Sem isso, a otimização fica fraca. Entenda mais sobre <a href="/blog/como-rastrear-leads-de-trafego-pago">como rastrear leads de tráfego pago</a>.</p>
  <h2>5. Depender só de áudio</h2>
  <p>Áudio pode ajudar, mas não deve ser a base do atendimento. Muitas pessoas não conseguem ouvir na hora, e informações importantes se perdem. Mensagens curtas, objetivas e com próximos passos claros costumam funcionar melhor.</p>
  <h2>6. Não ter follow-up</h2>
  <p>Nem todo cliente fecha na primeira conversa. Sem follow-up, oportunidades mornas são abandonadas. A empresa precisa ter uma rotina simples para retomar contato, tirar dúvidas e oferecer o próximo passo sem ser invasiva.</p>
  <h2>7. Medir apenas quantidade</h2>
  <p>Ter muitos leads não significa ter bons leads. O que importa é quantos contatos tinham perfil, quantos receberam proposta, quantos avançaram e quantos viraram venda. Essa leitura evita cortar campanhas boas por análise superficial.</p>
  <h2>Checklist rápido de melhoria</h2>
  <div class="table-wrap"><table><thead><tr><th>Etapa</th><th>Pergunta de controle</th></tr></thead><tbody>
  <tr><td>Resposta</td><td>O lead recebe retorno em poucos minutos?</td></tr>
  <tr><td>Qualificação</td><td>A equipe sabe quais perguntas fazer?</td></tr>
  <tr><td>Registro</td><td>A origem do lead fica anotada?</td></tr>
  <tr><td>Próximo passo</td><td>A conversa termina com ação clara?</td></tr>
  <tr><td>Follow-up</td><td>Existe retomada organizada?</td></tr>
  <tr><td>Análise</td><td>A qualidade do lead é avaliada?</td></tr>
  </tbody></table></div>
  <h2>Conclusão</h2>
  <p>Antes de culpar o tráfego, olhe o atendimento. Uma campanha mediana com atendimento bom pode performar melhor do que uma campanha boa com atendimento desorganizado. O WhatsApp precisa ser tratado como parte do funil, não como uma caixa de entrada solta.</p>`,
    },
  {
      slug: "/blog/google-ads-ou-meta-ads-foz-do-iguacu",
      category: "canais",
      title: "Google Ads ou Meta Ads: o que funciona melhor em Foz do Iguaçu?",
      description: "Compare Google Ads e Meta Ads para empresas em Foz do Iguaçu e entenda quando usar cada canal para gerar leads, demanda e vendas.",
      h1: "Google Ads ou Meta Ads: o que funciona melhor em Foz do Iguaçu?",
      intro: "A melhor plataforma depende da intenção do cliente, do tipo de oferta, do orçamento e do momento da empresa. Google Ads e Meta Ads podem funcionar muito bem, mas resolvem problemas diferentes.",
      cta: "Descobrir melhor canal para meu negócio",
      bodyHtml: `<p>A dúvida entre <a href="/servicos/google-ads-foz-do-iguacu">Google Ads</a> e <a href="/servicos/meta-ads-foz-do-iguacu">Meta Ads</a> é comum, mas a resposta certa raramente é "um é melhor que o outro". O Google costuma funcionar melhor quando o cliente já está pesquisando uma solução. A Meta costuma funcionar melhor quando a empresa precisa gerar demanda, educar o público ou aparecer antes da busca ativa.</p>
  <p>Em Foz do Iguaçu, isso varia bastante por segmento. Um turista procurando restaurante, passeio, hotel ou transporte pode usar Google e Maps com intenção imediata. Já um serviço de maior consideração, como consultoria, estética, educação, advocacia informativa ou infoproduto, pode precisar de Meta Ads para gerar desejo e relacionamento.</p>
  <h2>Quando priorizar Google Ads</h2>
  <p>Google Ads tende a fazer sentido quando existe demanda ativa. Se a pessoa pesquisa "advogado trabalhista em Foz do Iguaçu", "clínica odontológica perto de mim", "hotel em Foz do Iguaçu" ou "gestor de tráfego em Foz do Iguaçu", ela já demonstrou intenção. Esse canal costuma ser forte para serviços com urgência, comparação direta e busca local.</p>
  <h2>Quando priorizar Meta Ads</h2>
  <p>Meta Ads costuma ser melhor para gerar atenção e desejo. A pessoa pode não estar pesquisando agora, mas pode se interessar ao ver uma oferta clara, prova social, antes e depois, conteúdo educativo ou oportunidade específica. Esse canal é muito útil para remarketing, campanhas de conteúdo, geração de demanda para negócios locais, turismo, eventos, gastronomia, estética e ofertas com apelo visual.</p>
  <h2>Comparativo prático</h2>
  <div class="table-wrap"><table><thead><tr><th>Critério</th><th>Google Ads</th><th>Meta Ads</th></tr></thead><tbody>
  <tr><td>Intenção</td><td>Alta quando há busca ativa</td><td>Média ou baixa, depende do criativo e oferta</td></tr>
  <tr><td>Velocidade de aprendizado</td><td>Boa quando há volume de buscas</td><td>Boa quando há verba para testar criativos</td></tr>
  <tr><td>Melhor uso</td><td>Capturar demanda existente</td><td>Criar demanda e fazer remarketing</td></tr>
  <tr><td>Risco comum</td><td>Pagar por palavra ampla ou irrelevante</td><td>Gerar lead curioso sem intenção real</td></tr>
  <tr><td>Métrica crítica</td><td>Termos de busca e conversões</td><td>Criativo, público, mensagem e qualidade do lead</td></tr>
  </tbody></table></div>
  <p>O <a href="https://ads.google.com/intl/pt-BR_br/home/resources/google-ads-vs-facebook-ads/" target="_blank" rel="noopener noreferrer">Google também disponibiliza comparativos entre suas plataformas de anúncios</a> que podem ajudar na decisão dependendo do objetivo comercial.</p>
  <h2>O melhor cenário</h2>
  <p>Em muitos casos, a melhor estratégia não é escolher um canal, mas organizar o papel de cada um. Google Ads captura quem já procura. Meta Ads aquece, educa, faz remarketing e reforça autoridade. O <a href="/servicos/landing-pages-foz-do-iguacu">site, a landing page</a>, o WhatsApp e o <a href="/servicos/rastreamento-e-conversao">rastreamento</a> conectam tudo.</p>
  <h2>Conclusão</h2>
  <p>Se o orçamento é limitado, comece pelo canal mais próximo da intenção de compra. Se já existe demanda ativa, Google Ads pode ser prioridade. Se o mercado precisa ser educado ou a oferta depende de desejo, Meta Ads pode entrar primeiro. O importante é não decidir por preferência pessoal, e sim por intenção, margem e rastreamento. Entenda mais: <a href="/blog/quanto-custa-trafego-pago-em-foz-do-iguacu">quanto custa contratar tráfego pago em Foz do Iguaçu</a>.</p>`,
    },
  {
      slug: "/blog/google-meu-negocio-ou-site-o-que-priorizar",
      category: "canais",
      title: "Google Meu Negócio ou site: o que priorizar primeiro?",
      description: "Entenda quando priorizar Google Meu Negócio, quando investir em site e como os dois canais se complementam para gerar leads locais.",
      h1: "Google Meu Negócio ou site: o que priorizar primeiro?",
      intro: "Para empresas locais, a resposta ideal quase nunca é escolher um e ignorar o outro. Google Meu Negócio e site têm papéis diferentes na jornada do cliente e funcionam melhor quando estão conectados.",
      bodyHtml: `<p>O Google Meu Negócio é ótimo para presença local rápida. Ele ajuda a empresa a aparecer na Busca e no Maps com telefone, horário, rota, fotos e avaliações. Já o site é melhor para explicar serviços em profundidade, criar conteúdo, captar leads, rodar campanhas e medir comportamento.</p>
  <p>Se a empresa está começando e ainda não tem nenhuma presença local, o <a href="https://business.google.com/" target="_blank" rel="noopener noreferrer">Perfil da Empresa no Google</a> pode ser o primeiro passo. Mas se o objetivo é crescer com SEO, anúncios e conversão, o site se torna indispensável.</p>
  <h2>Quando priorizar Google Meu Negócio</h2>
  <p>Priorize o Google Meu Negócio quando a empresa atende localmente, recebe visitas, depende de rotas, precisa aparecer no Maps ou ainda não tem uma presença básica no Google. Restaurantes, clínicas, lojas, prestadores de serviço, turismo e negócios com atendimento regional costumam se beneficiar bastante. Veja como começar: <a href="/blog/google-meu-negocio-para-empresas-locais-em-foz-do-iguacu">Google Meu Negócio para empresas locais em Foz do Iguaçu</a>.</p>
  <h2>Quando priorizar site</h2>
  <p>Priorize o site quando a empresa precisa explicar serviços complexos, gerar autoridade, criar blog, rodar <a href="/servicos/google-ads-foz-do-iguacu">Google Ads</a>, medir conversões ou apresentar diferenciais com mais profundidade. O site também é essencial quando o negócio quer depender menos de plataformas externas. O Google reforça que <a href="https://developers.google.com/search/docs/fundamentals/creating-helpful-content?hl=pt-br" target="_blank" rel="noopener noreferrer">ter conteúdo útil e de qualidade</a> é o principal fator para crescer no orgânico.</p>
  <h2>Comparativo prático</h2>
  <div class="table-wrap"><table><thead><tr><th>Critério</th><th>Google Meu Negócio</th><th>Site</th></tr></thead><tbody>
  <tr><td>Velocidade inicial</td><td>Alta</td><td>Média</td></tr>
  <tr><td>Profundidade de informação</td><td>Limitada</td><td>Alta</td></tr>
  <tr><td>SEO local</td><td>Muito importante</td><td>Muito importante</td></tr>
  <tr><td>Controle de layout</td><td>Baixo</td><td>Alto</td></tr>
  <tr><td>Rastreamento de campanha</td><td>Limitado</td><td>Mais completo</td></tr>
  <tr><td>Conteúdo educativo</td><td>Limitado</td><td>Forte</td></tr>
  <tr><td>Conversão personalizada</td><td>Média</td><td>Alta</td></tr>
  </tbody></table></div>
  <h2>O melhor caminho</h2>
  <p>Para a maioria das empresas, o melhor caminho é configurar bem o Perfil da Empresa e usar o site como base principal de conteúdo e conversão. O perfil gera confiança e visibilidade local. O site explica, filtra, convence e mede melhor. Veja nossos serviços: <a href="/servicos/google-meu-negocio-foz-do-iguacu#criacao">criação de Google Meu Negócio</a> e <a href="/servicos/landing-pages-foz-do-iguacu">sites e landing pages para negócios locais</a>.</p>
  <h2>Conclusão</h2>
  <p>Se você quer o mínimo para ser encontrado, comece pelo Google Meu Negócio. Se quer construir aquisição previsível, combine Google Meu Negócio, site, SEO, anúncios e <a href="/servicos/rastreamento-e-conversao">rastreamento</a>. Um canal fortalece o outro.</p>`,
    },
  {
      slug: "/blog/google-meu-negocio-para-empresas-locais-em-foz-do-iguacu",
      category: "canais",
      title: "Google Meu Negócio para empresas locais em Foz",
      description: "Entenda como empresas locais em Foz do Iguaçu podem usar o Google Meu Negócio para aparecer na Busca, no Maps e gerar mais contatos.",
      h1: "Google Meu Negócio para empresas locais em Foz do Iguaçu: por onde começar",
      intro: "O Google Meu Negócio — hoje chamado Perfil da Empresa no Google — é uma base importante para negócios locais que querem ser encontrados na Busca Google e no Maps. Mas criar o perfil é só o primeiro passo.",
      bodyHtml: `<p>Empresas locais dependem de confiança e facilidade de contato. Quando alguém procura por um serviço em Foz do Iguaçu, é comum comparar opções no Google, olhar avaliações, conferir fotos, abrir rota e chamar no WhatsApp. O <a href="https://business.google.com/" target="_blank" rel="noopener noreferrer">Perfil da Empresa no Google</a> ajuda a concentrar essas informações em um lugar visível.</p>
  <p>O erro é tratar o perfil como um cadastro simples. Ele funciona como uma vitrine local. Se as informações estão incompletas, as fotos são fracas ou o horário está errado, o cliente pode escolher outro concorrente sem nem entrar no seu site.</p>
  <h2>O que não pode faltar no perfil</h2>
  <div class="table-wrap"><table><thead><tr><th>Elemento</th><th>Por que é importante</th></tr></thead><tbody>
  <tr><td>Categoria correta</td><td>Ajuda o Google e o usuário a entenderem o tipo de negócio.</td></tr>
  <tr><td>Telefone e WhatsApp</td><td>Reduz fricção para o contato.</td></tr>
  <tr><td>Horário atualizado</td><td>Evita frustração e perda de oportunidade.</td></tr>
  <tr><td>Fotos reais</td><td>Aumenta percepção de confiança.</td></tr>
  <tr><td>Serviços descritos</td><td>Mostra o que a empresa oferece antes do contato.</td></tr>
  <tr><td>Avaliações respondidas</td><td>Demonstra atenção e profissionalismo.</td></tr>
  <tr><td>Link para site</td><td>Permite apresentar informações completas e medir melhor os leads.</td></tr>
  </tbody></table></div>
  <p>A <a href="https://support.google.com/business/answer/7091?hl=pt-BR" target="_blank" rel="noopener noreferrer">Central de Ajuda do Google para Perfil da Empresa</a> explica cada um desses elementos e como configurá-los corretamente.</p>
  <h2>Criação não é gestão</h2>
  <p>Criar o perfil é organizar a base. Gerir o perfil é manter essa base viva. Empresas que dependem de busca local devem revisar dados, publicar fotos, responder avaliações e acompanhar insights de desempenho. Isso evita que o perfil fique desatualizado e perca força comercial. Conheça nosso serviço de <a href="/servicos/google-meu-negocio-foz-do-iguacu">gestão de Google Meu Negócio em Foz do Iguaçu</a>.</p>
  <h2>Google Meu Negócio e tráfego pago</h2>
  <p>O perfil também conversa com anúncios. Uma empresa que investe em <a href="/servicos/google-ads-foz-do-iguacu">Google Ads</a>, mas tem perfil ruim no Maps, pode perder confiança. O usuário pode clicar no anúncio, pesquisar a empresa, ver poucas avaliações ou informações inconsistentes e desistir. Veja como os dois se complementam em: <a href="/blog/google-meu-negocio-ou-site-o-que-priorizar">Google Meu Negócio ou site: o que priorizar primeiro?</a></p>
  <h2>Conclusão</h2>
  <p>Se sua empresa atende em Foz do Iguaçu, o Google Meu Negócio precisa ser tratado como parte do funil de aquisição. Ele não substitui site, campanha ou atendimento, mas ajuda a transformar buscas locais em contatos mais confiáveis. O próximo passo é <a href="/servicos/google-meu-negocio-foz-do-iguacu#criacao">criar o seu Perfil da Empresa no Google</a> com a estrutura certa.</p>`,
    },
  {
      slug: "/blog/landing-page-para-negocios-locais-em-foz-do-iguacu",
      category: "conversao",
      title: "Landing page para negócios locais em Foz do Iguaçu",
      description: "Veja o que uma landing page para negócios locais em Foz do Iguaçu precisa ter para converter cliques em leads pelo WhatsApp, formulário ou ligação.",
      h1: "Landing page para negócios locais em Foz do Iguaçu: o que precisa ter",
      intro: "Uma landing page local não precisa ser complexa, mas precisa ser clara. Ela deve explicar a oferta, gerar confiança, facilitar o contato e medir o que acontece depois do clique.",
      cta: "Analisar minha página",
      bodyHtml: `<p>Uma boa landing page para negócios locais tem uma função simples: transformar visita em contato qualificado. Ela não precisa ter dezenas de seções, animações pesadas ou textos genéricos. Precisa responder rapidamente se a empresa atende a necessidade do visitante, por que é confiável e qual é o próximo passo.</p>
  <p>Em campanhas locais, especialmente com <a href="/servicos/gestao-de-trafego-pago">tráfego pago</a>, mandar todo mundo para a home pode reduzir conversão. A home costuma falar de várias coisas ao mesmo tempo. A landing page direciona a atenção para uma oferta, um serviço, um público ou uma região.</p>
  <h2>Estrutura recomendada</h2>
  <div class="table-wrap"><table><thead><tr><th>Seção</th><th>Função</th></tr></thead><tbody>
  <tr><td>Hero com promessa clara</td><td>Mostrar serviço, localidade e benefício principal.</td></tr>
  <tr><td>CTA visível</td><td>Facilitar WhatsApp, formulário ou ligação.</td></tr>
  <tr><td>Problemas que a empresa resolve</td><td>Conectar com a dor real do usuário.</td></tr>
  <tr><td>Serviços ou diferenciais</td><td>Explicar o que está incluso e por que escolher a empresa.</td></tr>
  <tr><td>Prova de confiança</td><td>Mostrar avaliações, fotos, cases, credenciais ou experiência.</td></tr>
  <tr><td>FAQ</td><td>Reduzir objeções antes do contato.</td></tr>
  <tr><td>Rastreamento</td><td>Medir cliques, formulários, ligações e origem dos leads.</td></tr>
  </tbody></table></div>
  <h2>Erros comuns</h2>
  <p>O erro mais comum é criar uma página bonita, mas sem foco. Outro problema é esconder o botão de contato, usar textos vagos, não adaptar para celular e não medir conversões. Também é ruim usar fotos genéricas demais quando o negócio depende de confiança local. Veja as <a href="https://developers.google.com/search/docs/fundamentals/creating-helpful-content?hl=pt-br" target="_blank" rel="noopener noreferrer">diretrizes do Google sobre conteúdo útil</a> para entender o que realmente importa numa página.</p>
  <h2>O papel do mobile</h2>
  <p>Grande parte dos acessos locais acontece pelo celular. Por isso, a landing page precisa carregar rápido, ter botões fáceis de clicar, texto legível e WhatsApp bem posicionado. O Google considera a experiência mobile como fator de ranqueamento — veja mais no <a href="https://developers.google.com/search/docs/appearance/page-experience?hl=pt-br" target="_blank" rel="noopener noreferrer">guia de experiência da página do Google Search Central</a>. Se a pessoa precisa dar zoom ou procurar o contato, a página já perdeu eficiência.</p>
  <h2>Landing page e atendimento precisam conversar</h2>
  <p>A página pode prometer diagnóstico, orçamento, reserva, avaliação ou conversa inicial. Mas o atendimento precisa continuar essa promessa. Se o CTA diz "solicitar orçamento" e o WhatsApp responde com mensagem confusa, a conversão cai. Leia também: <a href="/blog/erros-que-fazem-leads-do-whatsapp-nao-virarem-clientes">7 erros que fazem leads do WhatsApp não virarem clientes</a>.</p>
  <h2>Conclusão</h2>
  <p>Uma landing page local eficiente é direta, rápida, confiável e mensurável. Ela não deve ser avaliada apenas pelo design, mas pela capacidade de gerar contatos melhores e permitir decisões de otimização. Conheça nosso serviço de <a href="/servicos/landing-pages-foz-do-iguacu">criação de landing pages em Foz do Iguaçu</a>.</p>`,
    },
  {
      slug: "/blog/quanto-custa-trafego-pago-em-foz-do-iguacu",
      category: "investimento",
      title: "Quanto custa contratar tráfego pago em Foz do Iguaçu?",
      description: "Entenda quanto custa contratar tráfego pago em Foz do Iguaçu, separando verba de mídia, gestão, setup, rastreamento e expectativa de retorno.",
      h1: "Quanto custa contratar tráfego pago em Foz do Iguaçu?",
      intro: "O custo de tráfego pago não é apenas a mensalidade da gestão. Para avaliar se vale a pena, é preciso separar verba de anúncios, serviço de gestão, estrutura inicial, página, rastreamento e capacidade de conversão comercial.",
      cta: "Pedir análise de investimento",
      bodyHtml: `<p>A pergunta "quanto custa tráfego pago?" é legítima, mas incompleta. O investimento total depende do objetivo, segmento, concorrência, ticket médio, margem, maturidade da empresa e estrutura atual. Uma campanha para gerar reservas em turismo não tem a mesma lógica de uma campanha para advocacia, estética, comércio local ou serviço B2B.</p>
  <p>O primeiro ponto é separar verba de mídia e honorário de gestão. A verba de mídia é o dinheiro pago às plataformas, como <a href="/servicos/google-ads-foz-do-iguacu">Google Ads</a> ou <a href="/servicos/meta-ads-foz-do-iguacu">Meta Ads</a>. A gestão é o trabalho de planejamento, criação, acompanhamento, otimização, análise e comunicação.</p>
  <h2>Verba de mídia não é o mesmo que gestão</h2>
  <div class="table-wrap"><table><thead><tr><th>Custo</th><th>O que significa</th></tr></thead><tbody>
  <tr><td>Verba de mídia</td><td>Valor investido diretamente nos anúncios (pago ao Google ou Meta).</td></tr>
  <tr><td>Gestão</td><td>Serviço profissional para planejar, configurar e otimizar campanhas.</td></tr>
  <tr><td>Setup</td><td>Organização inicial de contas, tags, eventos, públicos, criativos e estrutura.</td></tr>
  <tr><td>Página ou landing page</td><td>Destino criado para aumentar conversão dos cliques.</td></tr>
  <tr><td>Rastreamento</td><td>Configuração para medir leads e origem dos contatos.</td></tr>
  </tbody></table></div>
  <h2>Existe investimento mínimo?</h2>
  <p>Existe um investimento mínimo prático, mesmo que não exista uma regra universal. Se a verba for muito baixa, a campanha pode não gerar dados suficientes para aprender. O problema não é apenas "aparecer pouco", mas não ter volume para identificar palavras, públicos, anúncios e canais que funcionam.</p>
  <p>Para empresas locais, o ideal é começar com um orçamento que permita testar com consistência, medir leads e ajustar a rota. Investir pouco demais pode parecer seguro, mas às vezes só gera dados fracos e conclusões erradas.</p>
  <h2>Como saber se vale a pena?</h2>
  <p>A conta deve considerar margem e conversão, não apenas CPL. Um lead de R$ 40 pode ser caro se nunca fecha. Um lead de R$ 120 pode ser barato se vira contrato de alto valor. Por isso, a análise precisa conectar anúncio, lead, atendimento, proposta e venda. Leia mais em <a href="/blog/como-rastrear-leads-de-trafego-pago">como rastrear leads de tráfego pago</a> para entender como montar essa conta.</p>
  <h2>Conclusão</h2>
  <p>Contratar tráfego pago em Foz do Iguaçu pode valer muito a pena, mas só quando existe clareza de objetivo, estrutura mínima e acompanhamento de dados. O menor preço nem sempre é o menor risco. O melhor investimento é aquele que permite aprender, otimizar e vender com previsibilidade. Se quiser entender melhor o processo, consulte nossa <a href="/consultoria">consultoria estratégica</a>.</p>`,
    },
  {
      slug: "/blog/seo-local-para-negocios-em-foz-do-iguacu",
      category: "canais",
      title: "SEO local para negócios em Foz do Iguaçu",
      description: "Guia prático de SEO local para negócios em Foz do Iguaçu: site, Google Meu Negócio, conteúdo, avaliações, Maps e rastreamento.",
      h1: "SEO local para negócios em Foz do Iguaçu: guia prático para gerar mais contatos",
      intro: "SEO local é o conjunto de ações que ajuda uma empresa a ser encontrada por pessoas que pesquisam por soluções em uma região específica. Para negócios em Foz do Iguaçu, isso envolve site, Google Meu Negócio, conteúdo, avaliações, rastreamento e experiência de contato.",
      bodyHtml: `<p>SEO local não é apenas colocar o nome da cidade no título da página. É construir uma presença digital coerente para que o usuário encontre sua empresa, entenda o que você faz, confie na sua marca e consiga entrar em contato sem dificuldade.</p>
  <p>Em Foz do Iguaçu, a lógica local é forte para restaurantes, turismo, hotéis, clínicas, escritórios, prestadores de serviço, profissionais liberais e negócios que atendem por região. Quem pesquisa localmente costuma ter intenção prática: quer comparar opções, pedir orçamento, ligar, abrir rota ou chamar no WhatsApp. O <a href="https://developers.google.com/search/docs/fundamentals/seo-starter-guide?hl=pt-br" target="_blank" rel="noopener noreferrer">Guia de SEO para iniciantes do Google Search Central</a> é a referência oficial para entender o que o Google valoriza nas buscas.</p>
  <h2>Os pilares do SEO local</h2>
  <div class="table-wrap"><table><thead><tr><th>Pilar</th><th>O que fazer</th></tr></thead><tbody>
  <tr><td>Site</td><td>Criar páginas claras para serviços, nichos e localização.</td></tr>
  <tr><td>Google Meu Negócio</td><td>Manter perfil completo, atualizado e com fotos reais.</td></tr>
  <tr><td>Conteúdo</td><td>Responder dúvidas reais do público local com profundidade.</td></tr>
  <tr><td>Avaliações</td><td>Estimular feedbacks verdadeiros e responder com cuidado.</td></tr>
  <tr><td>Consistência</td><td>Usar dados coerentes em site, redes, mapas e diretórios.</td></tr>
  <tr><td>Rastreamento</td><td>Medir contatos, origem dos leads e qualidade comercial.</td></tr>
  </tbody></table></div>
  <h2>Conteúdo local precisa ser útil</h2>
  <p>Não adianta criar várias páginas repetindo "em Foz do Iguaçu" sem agregar valor. O conteúdo precisa ajudar o usuário a decidir. Isso significa explicar custos, processos, critérios de escolha, erros comuns, prazos, dúvidas frequentes e diferenças entre soluções. O Google reforça em seu guia de <a href="https://developers.google.com/search/docs/fundamentals/creating-helpful-content?hl=pt-br" target="_blank" rel="noopener noreferrer">como criar conteúdo útil</a> que páginas criadas para enganar mecanismos de busca são penalizadas — o foco deve ser sempre o usuário.</p>
  <h2>Google Meu Negócio e site trabalham juntos</h2>
  <p>O <a href="/servicos/google-meu-negocio-foz-do-iguacu">Perfil da Empresa no Google</a> ajuda na descoberta e na confiança local. O site aprofunda a decisão. Quando os dois estão bem configurados, a empresa melhora a experiência do usuário e cria mais caminhos para conversão. Leia mais: <a href="/blog/google-meu-negocio-ou-site-o-que-priorizar">Google Meu Negócio ou site: o que priorizar primeiro?</a></p>
  <h2>SEO local e tráfego pago</h2>
  <p>SEO local é construção. Tráfego pago é aceleração. O ideal é usar os dois quando possível. Enquanto o SEO constrói presença e autoridade, os anúncios geram demanda mais previsível e ajudam a testar mensagens, ofertas e páginas. Entenda mais: <a href="/blog/google-ads-ou-meta-ads-foz-do-iguacu">Google Ads ou Meta Ads: o que funciona melhor em Foz do Iguaçu?</a></p>
  <h2>Como saber se o SEO local está funcionando</h2>
  <p>Acompanhe acessos orgânicos, posições aproximadas, cliques para WhatsApp, ligações, formulários, rotas, termos de busca e qualidade dos contatos. O objetivo não é apenas ter mais visitas, mas gerar mais oportunidades úteis. Nosso serviço de <a href="/servicos/rastreamento-e-conversao">rastreamento e conversão</a> ajuda a conectar SEO com resultados comerciais.</p>
  <h2>Conclusão</h2>
  <p>SEO local bem feito conecta conteúdo, presença no Maps, site, reputação e dados. Para empresas em Foz do Iguaçu, isso pode reduzir dependência exclusiva de anúncios e melhorar a previsibilidade na geração de leads. Se você quer um diagnóstico gratuito do seu SEO e presença digital, entre em contato com nosso <a href="/consultoria">serviço de consultoria</a>.</p>`,
    },
  {
      slug: "/blog/trafego-pago-para-advogados-em-foz-do-iguacu",
      category: "nichos",
      title: "Tráfego pago para advogados em Foz do Iguaçu",
      description: "Entenda como advogados em Foz do Iguaçu podem usar tráfego pago com abordagem informativa, ética, rastreamento e foco em autoridade.",
      h1: "Tráfego pago para advogados em Foz do Iguaçu: como fazer com ética",
      intro: "O tráfego pago para advogados exige cuidado. A comunicação precisa ser informativa, sóbria e alinhada às regras profissionais, evitando promessa de resultado, captação agressiva e linguagem mercantilista.",
      cta: "Solicitar diagnóstico jurídico",
      bodyHtml: `<p>Advogados podem usar marketing digital, mas precisam fazer isso com mais critério do que muitos outros segmentos. A estratégia não deve se apoiar em promessa, urgência artificial ou abordagem sensacionalista. O caminho mais seguro é produzir comunicação informativa, clara e orientada a dúvidas reais do público.</p>
  <p>Em Foz do Iguaçu, a concorrência jurídica também passa pela confiança local. O potencial cliente quer entender se o advogado atua no tema, se comunica com clareza e se passa segurança. O tráfego pago pode acelerar essa descoberta, desde que a mensagem respeite os limites éticos da profissão. O <a href="https://www.oab.org.br/legislacaooab/integra.asp?tipo=CodEtProvDA&num=&ano=" target="_blank" rel="noopener noreferrer">Código de Ética e Disciplina da OAB</a> define os limites da publicidade para advogados e deve ser a referência central de qualquer estratégia de marketing jurídico.</p>
  <h2>O que evitar</h2>
  <p>Evite prometer causa ganha, usar termos como "garantido", explorar dor de forma exagerada, oferecer consulta como promoção, comparar-se de forma agressiva com outros profissionais ou usar linguagem de venda incompatível com a advocacia.</p>
  <p>Também é preciso cuidado com anúncios que parecem captar clientes de forma direta e apelativa. A abordagem deve ser educativa: explicar direitos, processos, documentos, prazos e caminhos possíveis, sempre sem transformar o anúncio em promessa.</p>
  <h2>Estratégias mais seguras</h2>
  <div class="table-wrap"><table><thead><tr><th>Estratégia</th><th>Como aplicar</th></tr></thead><tbody>
  <tr><td>Conteúdo informativo</td><td>Criar artigos e páginas que respondem dúvidas frequentes sobre a área de atuação.</td></tr>
  <tr><td>Google Ads com intenção</td><td>Trabalhar termos relacionados à área de atuação com cuidado na copy do anúncio.</td></tr>
  <tr><td>Landing pages sóbrias</td><td>Explicar atuação, experiência, contato e próximos passos sem promessa.</td></tr>
  <tr><td>Rastreamento</td><td>Medir contatos sem expor dados sensíveis dos clientes.</td></tr>
  <tr><td>WhatsApp profissional</td><td>Atendimento objetivo, discreto e com orientação inicial adequada.</td></tr>
  </tbody></table></div>
  <h2>O papel do SEO e do conteúdo</h2>
  <p>Para advocacia, SEO pode ser uma base forte porque permite construir autoridade com conteúdo educativo. Posts sobre dúvidas frequentes atraem pessoas em fase de pesquisa e ajudam a reduzir dependência exclusiva de anúncios. O tráfego pago pode impulsionar páginas relevantes, mas o conteúdo precisa ser sério e bem escrito. Leia: <a href="/blog/seo-local-para-negocios-em-foz-do-iguacu">SEO local para negócios em Foz do Iguaçu</a>.</p>
  <h2>Conclusão</h2>
  <p>Tráfego pago para advogados funciona melhor quando é tratado como estratégia de autoridade e orientação, não como venda agressiva. O objetivo é ser encontrado por quem precisa de informação jurídica e conduzir o contato com profissionalismo. Entenda mais sobre <a href="/blog/como-escolher-gestor-de-trafego-em-foz-do-iguacu">como escolher um gestor de tráfego</a> que entenda as particularidades da advocacia.</p>`,
    },
  {
      slug: "/blog/trafego-pago-para-hoteis-turismo-restaurantes-foz",
      category: "nichos",
      title: "Tráfego pago para hotéis, turismo e restaurantes em Foz do Iguaçu",
      description: "Veja estratégias de tráfego pago para hotéis, turismo e restaurantes em Foz do Iguaçu, considerando sazonalidade, Google Maps, reservas e WhatsApp.",
      h1: "Tráfego pago para hotéis, turismo e restaurantes em Foz do Iguaçu",
      intro: "Foz do Iguaçu tem forte demanda turística, mas isso não significa que todo anúncio vai funcionar. Hotéis, restaurantes e empresas de turismo precisam considerar sazonalidade, intenção de busca, localização, reputação e velocidade de atendimento.",
      cta: "Avaliar campanha para turismo",
      bodyHtml: `<p>Turismo é um dos mercados mais importantes de Foz do Iguaçu, mas também é altamente competitivo. O visitante compara preço, localização, avaliações, fotos, distância, facilidade de reserva e resposta no WhatsApp. Por isso, a estratégia de tráfego pago precisa conectar anúncios, <a href="/servicos/google-meu-negocio-foz-do-iguacu">Google Maps</a>, site, perfil da empresa, reputação e atendimento.</p>
  <p>Campanhas para turismo não devem ser planejadas apenas por canal. É preciso entender o momento da viagem. Há pessoas pesquisando meses antes, pessoas montando roteiro na semana e turistas que já estão na cidade decidindo onde comer, comprar ou visitar.</p>
  <h2>Estratégias por segmento</h2>
  <div class="table-wrap"><table><thead><tr><th>Segmento</th><th>Estratégia recomendada</th></tr></thead><tbody>
  <tr><td>Hotéis e pousadas</td><td>Campanhas por intenção de busca, remarketing e páginas com diferenciais claros.</td></tr>
  <tr><td>Restaurantes</td><td>Google Maps, campanhas locais, fotos fortes, avaliações e ofertas por momento do dia.</td></tr>
  <tr><td>Passeios turísticos</td><td>Google Ads para busca ativa e Meta Ads para inspirar roteiro.</td></tr>
  <tr><td>Transporte e receptivo</td><td>Anúncios com urgência, rota, confiança e atendimento rápido.</td></tr>
  <tr><td>Comércio turístico</td><td>Campanhas por localização, sazonalidade e públicos em visita à cidade.</td></tr>
  </tbody></table></div>
  <h2>Google Ads no turismo</h2>
  <p><a href="/servicos/google-ads-foz-do-iguacu">Google Ads</a> costuma funcionar bem quando o turista já sabe o que quer. Pesquisas por hotel, restaurante, passeio, transfer ou ingresso indicam intenção mais próxima da compra. O desafio é separar buscas informativas de buscas com potencial real de reserva.</p>
  <h2>Meta Ads no turismo</h2>
  <p><a href="/servicos/meta-ads-foz-do-iguacu">Meta Ads</a> é forte para desejo e descoberta. Fotos, vídeos curtos, experiências, pratos, ambientes e depoimentos podem despertar interesse antes da busca. Também funciona bem para remarketing de quem visitou o site ou interagiu com o perfil.</p>
  <h2>Google Meu Negócio e Maps são decisivos</h2>
  <p>No turismo local, o Perfil da Empresa no Google pode influenciar muito a decisão. Fotos ruins, horário errado ou avaliações sem resposta podem prejudicar a conversão mesmo quando o anúncio está bom. Por isso, mídia paga e presença local precisam andar juntas. Veja: <a href="/servicos/google-meu-negocio-foz-do-iguacu">gestão de Google Meu Negócio em Foz do Iguaçu</a>. Segundo dados do <a href="https://www.visitbrasil.com/estatisticas/" target="_blank" rel="noopener noreferrer">Ministério do Turismo</a>, Foz do Iguaçu é um dos destinos mais visitados do Brasil, o que aumenta ainda mais a competição pela atenção online.</p>
  <h2>Conclusão</h2>
  <p>Hotéis, turismo e restaurantes em Foz do Iguaçu precisam de campanhas que respeitem intenção, sazonalidade e comportamento de decisão. O canal importa, mas o conjunto importa mais: anúncio, fotos, reputação, página, atendimento e rastreamento. Entenda como o <a href="/blog/como-rastrear-leads-de-trafego-pago">rastreamento de leads</a> ajuda a entender quais canais funcionam melhor para o seu tipo de negócio.</p>`,
    },
];

const pages = [
  {
    slug: "/",
    type: "home",
    title: "Gestor de Tráfego em Foz do Iguaçu | Google Ads e Meta Ads",
    description:
      "Precisa de um gestor de tráfego em Foz do Iguaçu? Crie campanhas no Google Ads, Meta Ads e outras plataformas com foco em leads, vendas e conversão.",
    h1: "Gestor de tráfego em Foz do Iguaçu para empresas que querem gerar leads com mais previsibilidade",
    intro:
      "Se sua empresa em Foz do Iguaçu precisa de mais clientes, o problema não é simplesmente fazer anúncio. O que gera resultado é ter estratégia clara, campanhas bem segmentadas, página ou WhatsApp preparados para converter e rastreamento correto.",
    sections: [
      ["Tráfego pago para negócios de Foz do Iguaçu que precisam vender, agendar ou receber contatos todos os dias", "Foz do Iguaçu combina turismo, serviços, comércio, negócios locais e uma posição estratégica na tríplice fronteira. A campanha certa precisa considerar localização, intenção de busca, sazonalidade, público regional e comportamento de quem pesquisa antes de contratar."],
      ["O erro que faz muitas empresas perderem dinheiro com anúncios", "A maioria das campanhas ruins não falha porque Google ou Instagram não funcionam. Elas falham porque foram montadas sem clareza de oferta, sem rastreamento, sem uma página convincente e sem análise da qualidade do lead."],
      ["Como estruturamos campanhas para gerar leads qualificados", "O trabalho segue uma lógica prática: diagnóstico, estrutura, rastreamento, otimização e relatório. Sem isso, tráfego pago vira aposta."],
    ],
    faq: [
      ["Quanto custa contratar um gestor de tráfego em Foz do Iguaçu?", "O custo depende do escopo, quantidade de campanhas, canais, necessidade de landing page e nível de acompanhamento. Também é preciso considerar a verba de mídia paga diretamente às plataformas."],
      ["Vocês atendem empresas de Foz do Iguaçu remotamente?", "Sim. O atendimento pode ser remoto, com reuniões online, acompanhamento por WhatsApp e relatórios objetivos."],
      ["Google Ads ou Instagram Ads: qual é melhor?", "Depende da intenção. Google Ads costuma funcionar melhor quando já existe busca ativa; Meta Ads é forte para gerar demanda, remarketing e iniciar conversas."],
      ["Em quanto tempo começo a receber leads?", "Campanhas podem gerar contatos nos primeiros dias, mas otimização real exige dados. As primeiras semanas validam palavras-chave, públicos, criativos, página e qualidade dos leads."],
      ["Vocês garantem resultado?", "Não. Resultado depende de oferta, atendimento, preço, reputação, concorrência e mercado. O compromisso é estruturar, medir e otimizar com base em dados."],
    ],
  },
  {
    slug: "/sobre",
    title: "Sobre o Projeto | Gestão de Tráfego para Foz do Iguaçu",
    description:
      "Conheça o projeto Gestor de Tráfego Foz do Iguaçu, especializado em Google Ads, Meta Ads, leads, vendas e conversão.",
    h1: "Sobre o projeto Gestor de Tráfego Foz do Iguaçu",
    intro:
      "O Gestor de Tráfego Foz do Iguaçu foi criado para ajudar empresas da cidade e região a anunciarem com clareza, rastreamento e foco em conversão.",
    sections: [
      ["Por que criar um site específico para Foz do Iguaçu?", "Porque buscas locais têm intenção forte. Quem pesquisa por gestor de tráfego em Foz do Iguaçu normalmente quer encontrar alguém que ajude sua empresa a atrair mais clientes."],
      ["Nossa forma de trabalhar", "Antes de investir mais dinheiro em mídia, é preciso entender se a oferta está clara, se a campanha está bem segmentada, se a página convence e se o WhatsApp está preparado para vender."],
      ["Para quem fazemos sentido", "Atendemos negócios locais, profissionais liberais, advogados, clínicas, prestadores de serviço, turismo, hotelaria, restaurantes e projetos digitais."],
    ],
  },
  {
    slug: "/servicos",
    title: "Serviços de Tráfego Pago, Rastreamento e Sites em Foz do Iguaçu",
    description:
      "Conheça serviços de gestão de tráfego pago, rastreamento, criação de contas, sites, blogs, landing pages e consultoria.",
    h1: "Serviços para empresas que querem vender mais com mídia paga, sites e dados",
    intro:
      "A estratégia de crescimento não depende apenas de subir anúncios. Em muitos negócios, o resultado vem da combinação entre gestão de tráfego, estrutura correta de contas, rastreamento confiável, páginas preparadas para conversão e análise comercial.",
    sections: [
      ["Gestão, estrutura e orientação", "Os serviços podem funcionar juntos ou separadamente, conforme o momento da empresa. Para algumas operações, a prioridade é gestão completa de tráfego. Para outras, o primeiro passo é arrumar contas, tags, site, landing page ou estratégia."],
      ["Como escolhemos o caminho certo", "Antes de recomendar uma solução, olhamos para oferta, canais, orçamento, maturidade da operação, processo comercial, site atual e capacidade de atendimento. Assim evitamos vender gestão quando o problema real está na estrutura ou vender página quando o gargalo está na campanha."],
    ],
    cards: services,
  },
  {
    slug: "/servicos/gestao-de-trafego-pago",
    title: "Gestão de Tráfego Pago em Google Ads e Meta Ads",
    description:
      "Gestão de tráfego pago para Google Ads, Meta Ads, TikTok Ads, LinkedIn Ads, Pinterest Ads e outras plataformas com foco em performance.",
    h1: "Gestão de tráfego pago para empresas que precisam de acompanhamento completo",
    intro:
      "A gestão de tráfego é o serviço em que colocamos a mão na massa: planejamos campanhas, configuramos canais, acompanhamos indicadores, fazemos ajustes e conduzimos a evolução da operação com base em dados.",
    sections: [
      ["Plataformas atendidas", "Trabalhamos com Google Ads, Meta Ads e outras plataformas como TikTok Ads, LinkedIn Ads e Pinterest Ads quando elas fazem sentido para o público, ticket, oferta e jornada de compra."],
      ["O que entra na gestão", "Planejamento de campanhas, estruturação de públicos e palavras-chave, orientação de criativos, ajustes de orçamento, análise de termos, otimização por conversão e leitura de qualidade das oportunidades."],
      ["Para quem faz sentido", "É indicada para empresas que querem acompanhamento contínuo e não querem depender apenas de orientações soltas. Na gestão, a operação é acompanhada de perto e ajustada conforme os dados aparecem."],
    ],
  },
  {
    slug: "/servicos/criacao-de-contas",
    title: "Criação e Organização de Contas de Anúncio",
    description:
      "Serviço de criação e organização de contas de anúncio, gerenciadores, pixels, acessos e integrações para tráfego pago.",
    h1: "Criação e organização de contas para anunciar com estrutura correta",
    intro:
      "Muitas empresas começam a anunciar com contas improvisadas, acessos confusos ou pixels instalados de forma incompleta. Isso cria risco operacional e dificulta medir resultados.",
    sections: [
      ["O que pode ser configurado", "Contas de anúncio, gerenciadores, permissões de acesso, pixels, tags, conversões, integrações básicas, UTMs e organização mínima para que a operação seja mais segura."],
      ["Quando contratar", "Esse serviço faz sentido para empresas que vão começar a anunciar, trocaram de fornecedor, perderam acesso, têm contas bagunçadas ou precisam preparar a base antes da gestão."],
      ["Por que isso importa", "Uma conta mal configurada pode comprometer mensuração, segurança, aprendizado das campanhas e continuidade da operação. A estrutura correta evita retrabalho."],
    ],
  },
  {
    slug: "/servicos/google-meu-negocio-foz-do-iguacu",
    title: "Google Meu Negócio em Foz do Iguaçu",
    description:
      "Criação e gestão do Perfil da Empresa no Google para empresas locais aparecerem melhor na Busca Google e no Maps.",
    h1: "Google Meu Negócio em Foz do Iguaçu",
    intro:
      "O Google Meu Negócio, hoje chamado oficialmente de Perfil da Empresa no Google, é uma das principais vitrines digitais para negócios locais.",
    introHtml:
      "O Google Meu Negócio, hoje chamado oficialmente de <strong>Perfil da Empresa no Google</strong>, é uma das principais vitrines digitais para negócios locais. Ele aparece quando alguém pesquisa por serviços, clínicas, restaurantes, escritórios ou profissionais próximos. Para empresas em Foz do Iguaçu, isso é ainda mais relevante: turismo, atendimento por região, rotas pelo Maps e contatos rápidos pelo WhatsApp dependem de um perfil bem estruturado.<br><br>Um perfil mal configurado ou abandonado passa uma imagem pouco profissional e perde a confiança de quem está comparando opções.",
    kicker: "Serviço de presença local no Google",
    sections: [
      ["O que oferecemos", "Unimos criação e gestão do Perfil da Empresa no Google em uma frente única: primeiro organizamos a base para que sua empresa seja encontrada com clareza, depois mantemos o perfil vivo, atualizado e conectado ao restante da estratégia digital."],
      ["Criação do Google Meu Negócio", "Para empresas que ainda não têm perfil ou perderam o acesso. Configuramos nome comercial, categorias, endereço ou área de atendimento, telefone, site, WhatsApp, horário, descrição, serviços e fotos iniciais."],
      ["Gestão do Google Meu Negócio", "Para empresas que já têm perfil e querem mantê-lo gerando contatos. A gestão inclui atualização de informações, serviços, fotos, postagens, avaliações, perguntas e respostas, insights e integração com mídia paga."],
      ["O que não prometemos", "Não prometemos primeiro lugar no Google Maps nem aumento imediato de contatos sem analisar concorrência, categoria, localização, avaliações, demanda e qualidade do perfil. A proposta é estruturar e manter o perfil de forma profissional."],
    ],
    faq: [
      ["Google Meu Negócio ainda existe?", "O nome atual do produto é Perfil da Empresa no Google, mas o termo Google Meu Negócio ainda é amplamente usado no Brasil."],
      ["Criar o perfil é gratuito?", "O Google permite criar o perfil sem custo. O serviço cobrado aqui é pela configuração estratégica, organização das informações e preparação do perfil."],
      ["Minha empresa não tem loja física. Posso criar mesmo assim?", "Em muitos casos, sim. Prestadores de serviço que atendem em área de cobertura podem ter perfil, desde que sigam as diretrizes do Google."],
      ["A gestão ajuda no SEO local?", "Ajuda na organização da presença local e melhora a experiência de quem encontra a empresa. Para resultados mais completos, deve ser combinada com site bem estruturado, conteúdo útil e boa reputação online."],
      ["A gestão substitui anúncios no Google?", "Não. A gestão fortalece a presença orgânica local. Em muitos casos, Google Meu Negócio, site e Google Ads funcionam melhor juntos do que separados."],
    ],
  },
  {
    slug: "/nichos",
    title: "Nichos Atendidos em Tráfego Pago | Foz do Iguaçu",
    description:
      "Veja os principais nichos atendidos em tráfego pago: turismo, restaurantes, delivery, advogados, saúde e prestadores de serviço.",
    h1: "Nichos que atendemos com estratégias de tráfego pago e conversão",
    intro:
      "Cada segmento tem uma jornada de compra diferente. Por isso, uma campanha para turismo não deve ser pensada da mesma forma que uma campanha para advocacia, saúde, delivery ou serviços locais.",
    sections: [
      ["Estratégia por realidade de mercado", "A escolha de canais, criativos, páginas, orçamento e métricas muda conforme o nicho. Alguns negócios dependem de busca ativa; outros precisam gerar desejo, recorrência, reservas, pedidos ou agendamentos."],
      ["Clique no seu nicho para aprofundar", "Abaixo estão as principais especialidades atendidas. Cada página explica oportunidades, cuidados e estratégias possíveis para aquele tipo de negócio."],
    ],
    cards: niches,
  },
  {
    slug: "/nichos/turismo-foz-do-iguacu",
    title: "Tráfego Pago para Turismo em Foz do Iguaçu",
    description:
      "Estratégias de tráfego pago para turismo em Foz do Iguaçu, incluindo passeios, hotéis, transporte, experiências e reservas.",
    h1: "Tráfego pago para turismo em Foz do Iguaçu",
    intro:
      "Negócios de turismo precisam aparecer em diferentes momentos: antes da viagem, durante o planejamento, quando o visitante já está na cidade e quando compara opções de passeio, transporte ou hospedagem.",
    sections: [
      ["Oportunidades no turismo", "Campanhas para passeios, hotéis, pousadas, transporte turístico, experiências locais, agências, atrativos e serviços relacionados à viagem."],
      ["Canais possíveis", "Google Ads ajuda a capturar intenção direta. Meta Ads, TikTok Ads e remarketing podem inspirar, reimpactar e estimular decisão. O canal depende da oferta e do momento do visitante."],
      ["Medição da jornada", "A decisão pode passar por anúncio, site, WhatsApp, ligação e plataforma de reserva. Por isso, rastreamento e UTMs ajudam a entender quais canais influenciam a venda."],
    ],
  },
  {
    slug: "/nichos/restaurantes-foz-do-iguacu",
    title: "Tráfego Pago para Restaurantes em Foz do Iguaçu",
    description:
      "Campanhas de tráfego pago para restaurantes em Foz do Iguaçu com foco em fluxo, reservas, cardápio, WhatsApp e turistas.",
    h1: "Tráfego pago para restaurantes em Foz do Iguaçu",
    intro:
      "Restaurantes em Foz do Iguaçu podem anunciar para moradores, turistas, datas especiais, horários de maior intenção e pessoas procurando onde comer na cidade.",
    sections: [
      ["Estratégias possíveis", "Campanhas por localização, busca local, criativos de pratos, divulgação de cardápio, reservas, datas comemorativas e remarketing para quem já interagiu."],
      ["Turistas e moradores", "A mensagem muda conforme o público. Turistas valorizam localização, experiência e facilidade. Moradores podem responder melhor a recorrência, ofertas e diferenciais do restaurante."],
      ["Métricas importantes", "Além de cliques, vale observar chamadas, rotas, reservas, mensagens, visitas ao cardápio e impacto em dias e horários estratégicos."],
    ],
  },
  {
    slug: "/nichos/delivery-foz-do-iguacu",
    title: "Tráfego Pago para Delivery em Foz do Iguaçu",
    description:
      "Estratégias de tráfego pago para delivery em Foz do Iguaçu com foco em pedidos, recorrência, ofertas locais e remarketing.",
    h1: "Tráfego pago para delivery em Foz do Iguaçu",
    intro:
      "Delivery depende de velocidade, raio de atendimento, oferta clara e recorrência. A campanha precisa estimular pedido, mas também ajudar o negócio a entender quais ações geram clientes que voltam.",
    sections: [
      ["Campanhas por raio e horário", "Anúncios podem priorizar bairros, horários de maior demanda, combos, ofertas de primeira compra e públicos que já compraram ou interagiram."],
      ["Pedido direto ou plataforma", "A estratégia muda se o objetivo é levar para WhatsApp, site próprio, aplicativo ou marketplace. Cada caminho precisa de rastreamento e mensagem adequada."],
      ["Recorrência importa", "Nem todo resultado deve ser medido só no primeiro pedido. Delivery forte acompanha recompra, ticket médio, custo por pedido e frequência."],
    ],
  },
  {
    slug: "/nichos/profissionais-da-saude-foz-do-iguacu",
    title: "Tráfego Pago para Profissionais da Saúde em Foz do Iguaçu",
    description:
      "Campanhas para profissionais da saúde em Foz do Iguaçu com comunicação responsável, agendamentos e rastreamento.",
    h1: "Tráfego pago para profissionais da saúde em Foz do Iguaçu",
    intro:
      "Clínicas, consultórios e profissionais da saúde precisam de uma comunicação clara, responsável e compatível com as regras do setor. O foco é facilitar agendamentos e informar sem prometer resultados indevidos.",
    sections: [
      ["Possíveis objetivos", "Agendamentos, apresentação de especialidades, divulgação de serviços permitidos, campanhas locais, remarketing e páginas informativas."],
      ["Cuidados de comunicação", "A campanha deve evitar promessas, sensacionalismo e linguagem inadequada. A confiança vem de clareza, autoridade e orientação responsável."],
      ["Estrutura de conversão", "Página objetiva, formulário simples, WhatsApp preparado e rastreamento de origem ajudam a entender quais campanhas geram contatos com perfil adequado."],
    ],
  },
  {
    slug: "/nichos/prestadores-de-servico-foz-do-iguacu",
    title: "Tráfego Pago para Prestadores de Serviço em Foz do Iguaçu",
    description:
      "Tráfego pago para mudança, limpeza de ar-condicionado, limpeza de sofá, jardinagem, reboque, guincho e serviços locais.",
    h1: "Tráfego pago para prestadores de serviço em Foz do Iguaçu",
    intro:
      "Prestadores de serviço costumam depender de intenção imediata: alguém precisa resolver um problema, comparar opções e falar rápido com quem atende a região.",
    sections: [
      ["Serviços que podem anunciar", "Mudança, limpeza de ar-condicionado, limpeza de sofás, jardinagem, reboque, guincho, manutenção, instalação e outros serviços locais."],
      ["Google Ads e urgência", "Quando existe busca ativa, Google Ads costuma ser forte para capturar pessoas procurando solução agora. A campanha precisa evitar termos ruins e direcionar para contato rápido."],
      ["WhatsApp, ligação e orçamento", "O funil geralmente passa por orçamento. Por isso, velocidade de resposta, perguntas de qualificação e registro da origem do contato fazem diferença."],
    ],
  },
  {
    slug: "/blog",
    title: "Blog sobre Tráfego Pago, SEO Local e Conversão",
    description:
      "Leia conteúdos sobre tráfego pago, Google Ads, Meta Ads, WhatsApp, landing pages, rastreamento e estratégias para negócios locais.",
    h1: "Blog sobre tráfego pago, conversão e crescimento para negócios locais",
    intro:
      "Aqui você encontra conteúdos para entender melhor como escolher canais, avaliar investimento, melhorar páginas, rastrear leads e tomar decisões mais claras antes de contratar ou escalar campanhas.",
    sections: [
      ["Escolha um tema para ler", "Os posts estão organizados para ajudar empresas em diferentes momentos: contratação, investimento, escolha de canal, nichos, WhatsApp, landing pages e rastreamento."],
    ],
    postArchive: true,
  },
  {
    slug: "/servicos/google-ads-foz-do-iguacu",
    title: "Google Ads em Foz do Iguaçu | Campanhas para Gerar Leads",
    description:
      "Campanhas de Google Ads em Foz do Iguaçu para empresas que querem aparecer quando o cliente procura e gerar contatos qualificados pelo WhatsApp.",
    h1: "Google Ads em Foz do Iguaçu para aparecer quando o cliente está procurando",
    intro:
      "O Google Ads é uma das melhores ferramentas para negócios que querem captar pessoas com intenção ativa. Mas aparecer não basta: a campanha precisa escolher palavras certas, bloquear buscas ruins e medir o que acontece depois do clique.",
    sections: [
      ["Quando Google Ads faz sentido", "Google Ads faz mais sentido quando seu público já procura pelo que você oferece, como serviços profissionais, negócios locais, turismo, saúde, advocacia e soluções com demanda de urgência."],
      ["Como estruturamos campanhas de Google Ads", "Separamos termos por intenção, criamos grupos de anúncios específicos, definimos a melhor página de destino e configuramos rastreamento para saber quais palavras geram contato."],
      ["Erros comuns em Google Ads local", "Anunciar para palavras amplas demais, enviar todo tráfego para a home e não configurar conversões impede entender se o investimento gerou contatos reais."],
    ],
  },
  {
    slug: "/servicos/meta-ads-foz-do-iguacu",
    title: "Meta Ads em Foz do Iguaçu | Facebook e Instagram Ads",
    description:
      "Gestão de Meta Ads em Foz do Iguaçu para gerar conversas no WhatsApp, demanda local e leads qualificados pelo Facebook e Instagram.",
    h1: "Meta Ads em Foz do Iguaçu para gerar demanda, conversas e oportunidades",
    intro:
      "Facebook e Instagram Ads são fortes para negócios que precisam ser vistos, lembrados e considerados pelo público certo. Para funcionar, a campanha precisa ir além de impulsionamento.",
    sections: [
      ["Quando Meta Ads faz sentido", "Meta Ads costuma funcionar bem para negócios com apelo visual, ofertas locais, clínicas, restaurantes, turismo, eventos, infoprodutos e campanhas de remarketing."],
      ["O que fazemos na gestão", "Planejamento de campanha, estrutura de públicos, ângulos de copy, orientação de criativos, testes, análise de CPL e leitura da qualidade das conversas."],
      ["Qualidade antes de volume", "Não adianta gerar centenas de mensagens se o público não tem perfil, orçamento ou intenção. O foco é atrair contatos com maior chance de avançar comercialmente."],
    ],
  },
  {
    slug: "/servicos/landing-pages-foz-do-iguacu",
    title: "Landing Page em Foz do Iguaçu | Páginas para Converter Leads",
    description:
      "Criação de landing pages em Foz do Iguaçu para campanhas de Google Ads e Meta Ads com foco em conversão, WhatsApp e rastreamento.",
    h1: "Landing pages em Foz do Iguaçu para transformar cliques em leads",
    intro:
      "Uma campanha de tráfego pago só é tão forte quanto a página para onde ela envia o usuário. Landing page não é detalhe: é parte do funil de vendas.",
    sections: [
      ["O que uma boa landing page precisa ter", "Título direto, prova, benefícios claros, CTA visível, FAQ, rastreamento e experiência mobile rápida."],
      ["Landing page para campanhas locais", "Em buscas locais, a página precisa deixar claro que atende Foz do Iguaçu e região para aumentar relevância e confiança."],
      ["Quando revisar sua página", "Se suas campanhas recebem cliques, mas poucos contatos bons, talvez o problema esteja na clareza da oferta, velocidade, prova ou CTA."],
    ],
  },
  {
    slug: "/servicos/rastreamento-e-conversao",
    title: "Rastreamento de Conversões para Tráfego Pago",
    description:
      "Configure rastreamento de conversões, UTMs e cliques no WhatsApp para entender quais campanhas de tráfego pago geram leads e vendas.",
    h1: "Rastreamento de conversões para saber quais campanhas realmente geram oportunidades",
    intro:
      "Sem rastreamento, tráfego pago vira opinião. Estruturamos UTMs, eventos de clique, formulários, WhatsApp e organização mínima dos dados para tomada de decisão.",
    sections: [
      ["O que pode ser rastreado", "Clique no WhatsApp, envio de formulário, origem da campanha, conversa qualificada e venda quando o cliente registra esses dados."],
      ["O problema de otimizar sem dados", "O anúncio que recebe mais clique pode não ser o que gera melhor lead. Com dados, a pergunta passa a ser quais campanhas geraram conversas com potencial de venda."],
      ["Preparado para GTM", "Os principais botões e formulários do site já usam atributos de rastreabilidade para facilitar a configuração de tags, triggers e eventos."],
    ],
  },
  {
    slug: "/nichos/trafego-pago-para-advogados-foz-do-iguacu",
    title: "Tráfego Pago para Advogados em Foz do Iguaçu",
    description:
      "Gestão de tráfego pago para advogados em Foz do Iguaçu com comunicação ética, campanhas informativas e foco em contatos qualificados.",
    h1: "Tráfego pago para advogados em Foz do Iguaçu com estratégia e cuidado ético",
    intro:
      "Advocacia exige uma comunicação diferente. A estratégia precisa respeitar limites éticos, evitar promessas de resultado e construir autoridade de forma informativa, responsável e profissional.",
    sections: [
      ["Como o tráfego pode ajudar escritórios jurídicos", "O tráfego pago pode fortalecer presença local, direcionar usuários para páginas informativas e facilitar contato para análise inicial, sempre sem promessa de êxito."],
      ["Cuidados importantes", "A campanha deve evitar frases como resultado garantido, melhor advogado ou linguagem sensacionalista. Cada caso depende de análise individual."],
      ["Qualidade e responsabilidade", "Em marketing jurídico, a qualidade do lead e a sobriedade da comunicação importam mais do que volume de mensagens."],
    ],
  },
  {
    slug: "/nichos/turismo-hoteis-restaurantes-foz-do-iguacu",
    title: "Tráfego Pago para Turismo, Hotéis e Restaurantes em Foz do Iguaçu",
    description:
      "Estratégias de tráfego pago para hotéis, restaurantes, turismo e experiências em Foz do Iguaçu com foco em reservas, visitas e WhatsApp.",
    h1: "Tráfego pago para hotéis, turismo e restaurantes em Foz do Iguaçu",
    intro:
      "Foz do Iguaçu é uma cidade fortemente conectada ao turismo, à experiência local e ao consumo de visitantes. Isso cria oportunidades para hotéis, pousadas, restaurantes, agências e passeios.",
    sections: [
      ["Estratégias possíveis", "Campanhas para reservas, remarketing, ofertas locais, passeios, transporte turístico, criativos visuais e busca por intenção."],
      ["Jornada do visitante", "O desafio é aparecer antes da viagem, durante o planejamento, quando o visitante já está na cidade ou quando o morador procura uma opção específica."],
      ["Por que rastrear", "No turismo, a jornada pode passar por Google, Instagram, WhatsApp, ligação e sites de reserva. Sem rastreamento, fica difícil entender quais canais influenciam a decisão."],
    ],
  },
  {
    slug: "/consultoria",
    title: "Consultoria de Tráfego Pago em Foz do Iguaçu",
    description:
      "Consultoria de tráfego pago para empresas que querem orientação estratégica sem contratar uma gestão completa de campanhas.",
    h1: "Consultoria de tráfego pago para orientar sua operação com clareza",
    intro:
      "A consultoria é diferente da gestão de tráfego. Na gestão, fazemos o acompanhamento completo e colocamos a mão na massa. Na consultoria, olhamos de fora para a operação, analisamos campanhas, estratégia e processo comercial, e orientamos o cliente para que ele mesmo implemente as melhorias.",
    sections: [
      ["Consultoria não é gestão de tráfego", "Na gestão, a equipe executa ajustes, configurações, otimizações e acompanhamento recorrente. Na consultoria, o papel é diagnosticar, orientar, priorizar e acompanhar a tomada de decisão, sem assumir a operação diária da conta."],
      ["O que avaliamos", "Campanhas, contas de anúncio, pixels, tags, UTMs, criativos, palavras-chave, públicos, landing pages, site, WhatsApp, oferta, atendimento, funil comercial e indicadores de performance."],
      ["Para quem faz sentido", "Para empresas que já têm alguém operando as campanhas internamente, empresários que querem entender melhor o que está acontecendo, times que precisam de uma segunda visão técnica ou negócios que querem se preparar antes de contratar gestão completa."],
      ["Opções de consultoria", "Temos formatos com dois encontros, quatro encontros e consultoria mensal a partir de oito encontros. A escolha depende da complexidade da operação e do nível de acompanhamento necessário."],
      ["Entrega prática", "O objetivo é sair com prioridades claras, plano de ação e orientação objetiva para melhorar campanhas, rastreamento, páginas e processo comercial."],
    ],
    packages: [
      ["2 encontros", "Diagnóstico rápido, priorização dos principais gargalos e plano inicial de correção."],
      ["4 encontros", "Análise mais profunda, acompanhamento da implementação e revisão dos primeiros ajustes."],
      ["Consultoria mensal", "A partir de 8 encontros para operações que precisam de acompanhamento estratégico recorrente."],
    ],
  },
  {
    slug: "/contato",
    title: "Fale com um Gestor de Tráfego em Foz do Iguaçu",
    description:
      "Entre em contato para diagnóstico de tráfego pago em Foz do Iguaçu. Atendimento pelo WhatsApp para Google Ads, Meta Ads e leads.",
    h1: "Fale com um gestor de tráfego para avaliar seu negócio em Foz do Iguaçu",
    intro:
      "Se você quer gerar mais leads, melhorar suas campanhas ou entender se tráfego pago faz sentido para sua empresa, envie suas informações e solicite um diagnóstico inicial.",
    sections: [
      ["Primeiro diagnóstico", "Vamos entender seu segmento, momento, orçamento e principal gargalo antes de indicar Google Ads, Meta Ads, landing page, rastreamento ou consultoria."],
      ["Canais de contato", `Você também pode falar pelo WhatsApp ${whatsappNumber} ou enviar um email para ${contactEmail}. O formulário abaixo organiza as informações principais e prepara o envio para nosso email de atendimento.`],
    ],
    contact: true,
  },
  {
    slug: "/politica-de-privacidade",
    title: "Política de Privacidade | Gestor de Tráfego Foz do Iguaçu",
    description:
      "Leia a política de privacidade do site Gestor de Tráfego Foz do Iguaçu e entenda como dados de contato, cookies e rastreamento podem ser usados.",
    h1: "Política de Privacidade",
    intro:
      "Esta Política de Privacidade explica como o site Gestor de Tráfego Foz do Iguaçu coleta e utiliza informações enviadas por visitantes interessados em serviços de tráfego pago.",
    sections: [
      ["Dados coletados", "Podemos coletar informações fornecidas voluntariamente em formulários, como nome, WhatsApp, empresa, segmento, cidade, investimento aproximado e principal desafio comercial."],
      ["Finalidade do uso", "Os dados são utilizados para responder solicitações, realizar diagnóstico inicial, entrar em contato, melhorar a experiência do site e mensurar campanhas."],
      ["Compartilhamento", "As informações não são vendidas. Elas podem ser processadas por ferramentas necessárias para operação do site, análise, CRM, hospedagem ou plataformas de anúncios."],
      ["Cookies e rastreamento", "O site pode utilizar cookies, pixels e tecnologias semelhantes para medir visitas, cliques, conversões e desempenho de campanhas."],
      ["Direitos do titular", "O visitante pode solicitar acesso, correção ou exclusão de seus dados entrando em contato pelos canais informados no site."],
      ["Atualizações", "Esta política pode ser atualizada periodicamente. Este texto é uma base operacional e deve ser revisado juridicamente antes da publicação final."],
    ],
    noCta: true,
  },
];

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function pathToFile(slug) {
  return slug === "/" ? "index.html" : join(slug.slice(1), "index.html");
}

function absolute(slug) {
  return `${siteUrl}${slug === "/" ? "" : slug}`;
}

function metaKeywords(page) {
  const localTerms = page.slug
    .split("/")
    .filter(Boolean)
    .flatMap((part) =>
      part
        .split("-")
        .filter((word) => word.length > 2 && !["para", "com", "das", "dos", "que", "como", "por"].includes(word))
        .join(" "),
    )
    .filter(Boolean);

  return [...new Set([...defaultKeywords, page.title, page.h1, ...localTerms])]
    .filter(Boolean)
    .slice(0, 14)
    .join(", ");
}

function whatsappHref(source) {
  const text = encodeURIComponent(`${whatsappMessage}`);
  return `https://wa.me/${whatsappNumber}?text=${text}&utm_source=site&utm_medium=cta&utm_campaign=${encodeURIComponent(source)}`;
}

function breadcrumbJson(page) {
  const parts = page.slug.split("/").filter(Boolean);
  const items = [{ name: "Início", item: siteUrl }];
  let current = "";
  for (const part of parts) {
    current += `/${part}`;
    items.push({ name: label(part), item: absolute(current) });
  }
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.item,
    })),
  };
}

function faqJson(faq) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map(([question, answer]) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };
}

function localBusinessJson() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "Gestor de Tráfego Foz do Iguaçu",
    url: siteUrl,
    areaServed: "Foz do Iguaçu, PR",
    brand,
    serviceType: ["Gestão de tráfego pago", "Google Ads", "Meta Ads", "Landing pages", "Rastreamento de conversões"],
  };
}

function label(slugPart) {
  return slugPart
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ")
    .replace("Foz Do Iguacu", "Foz do Iguaçu")
    .replace("Google Ads Foz Do Iguacu", "Google Ads Foz do Iguaçu")
    .replace("Meta Ads Foz Do Iguacu", "Meta Ads Foz do Iguaçu");
}

function renderBody(body) {
  return body
    .map(([type, content]) => {
      if (type === "p") return `<p>${escapeHtml(content)}</p>`;
      if (type === "h2") return `<h2>${escapeHtml(content)}</h2>`;
      if (type === "table") return renderTable(content);
      return "";
    })
    .join("\n");
}

function renderBlogWhatsAppCta(page, placement) {
  const label = placement === "mid" ? "CTA no meio do artigo" : "CTA final do artigo";
  return `<aside class="blog-whatsapp-cta" data-reveal aria-label="${label}">
  <div>
    <span class="eyebrow plain">Tráfego pago</span>
    <h2>Precisa de ajuda com seu tráfego pago para começar tráfego pago?</h2>
    <p>Chame no WhatsApp e conte em que ponto sua empresa está. Eu ajudo você a entender o próximo passo com mídia paga, página e rastreamento.</p>
  </div>
  <a class="button primary" href="${whatsappHref(`${page.slug}-${placement}`)}" data-whatsapp-link data-gtm="blog_cta_whatsapp" data-event-category="whatsapp" data-event-label="${escapeHtml(`${page.slug}-${placement}`)}">${waSvg()} Falar no WhatsApp</a>
</aside>`;
}

function renderBlogBodyWithCtas(post, page) {
  if (post.body) {
    const insertAfter = Math.max(3, Math.floor(post.body.length * 0.42));
    return post.body
      .flatMap((block, index) => {
        const renderedBlock = renderBody([block]);
        return index === insertAfter ? [renderedBlock, renderBlogWhatsAppCta(page, "mid")] : [renderedBlock];
      })
      .join("\n");
  }

  const bodyHtml = post.bodyHtml || "";
  const paragraphs = [...bodyHtml.matchAll(/<\/p>/g)];
  if (!paragraphs.length) return `${bodyHtml}\n${renderBlogWhatsAppCta(page, "mid")}`;

  const insertion = paragraphs[Math.max(1, Math.floor(paragraphs.length * 0.42))]?.index + "</p>".length;
  return `${bodyHtml.slice(0, insertion)}\n${renderBlogWhatsAppCta(page, "mid")}\n${bodyHtml.slice(insertion)}`;
}

function renderTable(rows) {
  const [head, ...body] = rows;
  return `<div class="table-wrap"><table><thead><tr>${head.map((cell) => `<th>${escapeHtml(cell)}</th>`).join("")}</tr></thead><tbody>${body
    .map((row) => `<tr>${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join("")}</tr>`)
    .join("")}</tbody></table></div>`;
}

function renderBreadcrumb(page) {
  const parts = page.slug.split("/").filter(Boolean);
  const crumbs = [`<a href="/">Início</a>`];
  let current = "";
  for (const part of parts) {
    current += `/${part}`;
    crumbs.push(current === page.slug ? `<span>${label(part)}</span>` : `<a href="${current}">${label(part)}</a>`);
  }
  return `<nav class="breadcrumbs" aria-label="Breadcrumb">${crumbs.join("<span>/</span>")}</nav>`;
}

function arrowSvg(cls) {
  return `<svg class="${cls || ""}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M9 7h8v8"/></svg>`;
}

function waSvg() {
  return `<svg viewBox="0 0 32 32" fill="currentColor"><path d="M16 3a13 13 0 0 0-11 19.7L3.5 29l6.5-1.4A13 13 0 1 0 16 3Zm0 23.6a10.5 10.5 0 0 1-5.4-1.5l-.4-.2-4 .9.9-3.9-.3-.4A10.6 10.6 0 1 1 16 26.6Zm6-7.9c-.3-.2-1.9-1-2.2-1-.3-.1-.5-.2-.8.1-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1a8.6 8.6 0 0 1-2.6-1.6 9.5 9.5 0 0 1-1.8-2.2c-.2-.3 0-.5.1-.7l.5-.6.4-.6c.1-.2 0-.4 0-.6l-1-2.3c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.8s1.2 3.3 1.4 3.5c.2.2 2.5 3.8 6 5.3 2.2.9 3 1 4.1.9.6-.1 1.9-.8 2.2-1.6.3-.8.3-1.4.2-1.6-.1-.1-.3-.2-.6-.3Z"/></svg>`;
}

function renderWaterfallLogo() {
  return `<svg viewBox="0 0 48 48" role="img" focusable="false">
    <path d="M7 14c7-7 13-7 20 0 5 5 9 5 14 0" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M13 19v15M22 18v21M31 20v15M39 18v12" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M10 38c8 4 18 4 28 0" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/>
  </svg>`;
}

function normalizePath(path) {
  return path === "/" ? path : path.replace(/\/+$/, "");
}

function isCurrentPage(href, page) {
  return page && normalizePath(href) === normalizePath(page.slug);
}

function renderNavLink(text, href, page) {
  return isCurrentPage(href, page)
    ? `<span class="nav-current" aria-current="page">${escapeHtml(text)}</span>`
    : `<a href="${href}">${escapeHtml(text)}</a>`;
}

function contactFormHref(page) {
  return isCurrentPage("/contato", page) ? "#formulario" : "/contato/#formulario";
}

function renderHeader(page) {
  return `<header class="site-header" data-header>
  <div class="wrap header-inner">
    <a class="brand" href="/" aria-label="Gestor de Tráfego Foz do Iguaçu">
      <span class="brand-mark" aria-hidden="true">${renderWaterfallLogo()}</span>
      <span class="brand-text"><strong>Gestor de Tráfego</strong><small>Foz do Iguaçu · Performance local</small></span>
    </a>
    <nav class="site-nav" id="site-nav" data-site-nav aria-label="Navegação principal">
      ${nav.map(([text, href]) => renderNavLink(text, href, page)).join("")}
    </nav>
    <div class="header-actions">
      <a class="button primary sm" href="${contactFormHref(page)}" data-gtm="header_diagnostico" data-event-category="cta" data-event-label="header">Diagnóstico gratuito</a>
      <button class="menu-button" type="button" data-menu-button aria-expanded="false" aria-controls="site-nav">
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 6h18M3 12h18M3 18h18"/></svg>
        Menu
      </button>
    </div>
  </div>
</header>`;
}

function renderFooter(page) {
  return `<footer class="footer">
  <div class="wrap">
    <div class="footer-grid">
      <div class="footer-brand">
        <a class="brand" href="/" aria-label="Gestor de Tráfego Foz do Iguaçu">
          <span class="brand-mark" aria-hidden="true">${renderWaterfallLogo()}</span>
          <span class="brand-text"><strong>Gestor de Tráfego</strong><small>Foz do Iguaçu · Performance local</small></span>
        </a>
        <p>Estratégia de mídia paga, landing pages e rastreamento para empresas que querem vender mais, gerar oportunidades e decidir com dados.</p>
        <div class="footer-contact">
          <a href="https://wa.me/${whatsappNumber}" data-whatsapp-link><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.5 15.2L2 22l4.9-1.3A10 10 0 1 0 12 2Z"/></svg>(45) 99904-6673</a>
          <a href="mailto:${contactEmail}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>${contactEmail}</a>
        </div>
      </div>
      <div class="footer-cols">
        <div>
          <h4>Serviços</h4>
          ${footerServices.map(([text, href]) => renderNavLink(text, href, page)).join("")}
        </div>
        <div>
          <h4>Empresa</h4>
          ${footerCompany.map(([text, href]) => renderNavLink(text, href, page)).join("")}
        </div>
      </div>
    </div>
    <div class="footer-bottom">
      <span>© <span id="ano">2026</span> Gestor de Tráfego Foz do Iguaçu · PR</span>
      <span>CNPJ: 57.110.765/0001-00</span>
      <span>Este site pertence à <a href="https://gabriads.com" target="_blank" rel="noopener noreferrer">GabriAds Soluções Digitais</a></span>
      ${isCurrentPage("/politica-de-privacidade", page) ? `<span class="footer-current" aria-current="page">Política de privacidade</span>` : `<a href="/politica-de-privacidade">Política de privacidade</a>`}
    </div>
  </div>
</footer>`;
}

function renderLeadForm(context) {
  context = context || "global";
  return `<form class="lead-form" data-lead-form data-context="${escapeHtml(context)}" data-submit-email="${contactEmail}" action="/api/lead" method="post" novalidate>
  <label>Nome<input name="nome" autocomplete="name" required></label>
  <label>Email<input name="email" type="email" autocomplete="email" required></label>
  <label>WhatsApp<input name="whatsapp" autocomplete="tel" required inputmode="tel"></label>
  <label>Segmento<select name="segmento">
    <option value="">Selecione</option>
    <option>Advocacia</option><option>Saúde</option><option>Turismo</option><option>Restaurante</option><option>Comércio</option><option>Serviço local</option><option>Infoproduto</option><option>Outro</option>
  </select></label>
  <label>Cidade<input name="cidade" value="Foz do Iguaçu"></label>
  <label>Investimento mensal em mídia<select name="investimento" required>
    <option value="">Selecione</option>
    <option>Ainda não invisto</option><option>Até R$ 1.000</option><option>R$ 1.000 a R$ 3.000</option><option>R$ 3.000 a R$ 5.000</option><option>Acima de R$ 5.000</option>
  </select></label>
  <label>Principal desafio<textarea name="desafio" rows="4"></textarea></label>
  <label class="hp-field" aria-hidden="true" tabindex="-1">Site<input name="website" autocomplete="off" tabindex="-1"></label>
  <button class="button primary" type="submit" data-gtm="lead_form_submit" data-event-category="formulario" data-event-label="${escapeHtml(context)}">Enviar diagnóstico</button>
  <p class="form-note" data-form-status>Ao enviar, seus dados chegam no email ${contactEmail}. Se preferir resposta mais rápida, use o botão de WhatsApp.</p>
</form>`;
}

function renderCta(page, labelText) {
  labelText = labelText || "Solicitar diagnóstico gratuito";
  return `<section class="section tight"><div class="wrap">
  <div class="cta-panel" data-reveal>
    <div>
      <span class="eyebrow">Diagnóstico inicial</span>
      <h2>Tráfego pago faz sentido para a sua empresa em Foz do Iguaçu?</h2>
      <p>Vamos analisar seu cenário, entender seu objetivo e indicar o caminho mais simples para gerar leads com mais previsibilidade.</p>
    </div>
    <div class="cta-actions">
      <a class="button primary" href="${contactFormHref(page)}" data-gtm="cta_diagnostico" data-event-category="cta" data-event-label="${escapeHtml(page.slug)}">${escapeHtml(labelText)} ${arrowSvg("arrow")}</a>
      <a class="button ghost" href="${whatsappHref(page.slug)}" data-whatsapp-link data-gtm="cta_whatsapp" data-event-category="whatsapp" data-event-label="${escapeHtml(page.slug)}">Falar no WhatsApp</a>
    </div>
  </div>
</div></section>`;
}

function renderServiceCard(service, i) {
  const index = typeof i === "number" ? String(i + 1).padStart(2, "0") : "";
  return `<a class="service-card" href="${service.href}" data-reveal>
    ${index ? `<span class="sc-index">${index}</span>` : ""}
    <h3>${escapeHtml(service.title)}</h3>
    <p>${escapeHtml(service.text)}</p>
    <span class="sc-go">Ver mais ${arrowSvg()}</span>
  </a>`;
}

const NICHE_ICONS = {
  Turismo: `<path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7Z"/><circle cx="12" cy="9" r="2.5"/>`,
  Restaurantes: `<path d="M5 2v8a3 3 0 0 0 6 0V2M8 2v20M19 2c-2 0-3 2-3 5s1 5 3 5v10"/>`,
  Delivery: `<circle cx="6" cy="18" r="2.5"/><circle cx="17" cy="18" r="2.5"/><path d="M3 6h3l2 9h9l2-6H8"/>`,
  Advogados: `<path d="M12 3v18M5 7h14M7 7l-3 7h6Zm10 0-3 7h6Z"/>`,
  "Profissionais da saúde": `<path d="M12 21s-7-4.5-9.5-9A5 5 0 0 1 12 6a5 5 0 0 1 9.5 6c-2.5 4.5-9.5 9-9.5 9Z"/>`,
  "Prestadores de serviço": `<path d="m14 7 3 3-9 9-3 .5.5-3.5 8.5-9Z"/><path d="m18 6 2-2 2 2-2 2Z"/>`,
};

function renderNiches() {
  return `<div class="niche-row" data-reveal>${niches
    .map(
      (n) => `<a class="niche" href="${n.href}"><span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${NICHE_ICONS[n.title] || ""}</svg></span>${escapeHtml(n.title)}</a>`
    )
    .join("")}</div>`;
}

function renderProcess() {
  const steps = [
    ["Diagnóstico", "Negócio, público, oferta, canais e concorrência. Antes de gastar, entendemos o cenário."],
    ["Estrutura", "Campanhas, criativos, públicos, página e jornada de compra montados com intenção."],
    ["Rastreamento", "Eventos, UTMs, conversões e leitura de origem para saber de onde vem cada lead."],
    ["Otimização", "Ajustes por custo, qualidade, receita e volume — sempre com base em dados reais."],
    ["Relatório", "Leitura objetiva para decisão comercial. Sem métrica de vaidade."],
  ];
  return `<div class="steps">${steps
    .map(
      ([t, x], i) =>
        `<div class="step" data-reveal data-delay="${i * 50}"><span class="step-no">${String(i + 1).padStart(2, "0")}</span><div><h3>${escapeHtml(t)}</h3><p>${escapeHtml(x)}</p></div></div>`
    )
    .join("")}</div>`;
}

function renderFaq(faq) {
  return `<section class="section" id="faq"><div class="wrap" style="max-width:880px">
    <div class="section-head" data-reveal><span class="kicker">FAQ</span><h2>Dúvidas frequentes</h2></div>
    <div class="faq-list" data-reveal>${faq
      .map(
        ([q, a]) =>
          `<details class="faq-item"><summary>${escapeHtml(q)}<span class="faq-sign" aria-hidden="true"></span></summary><div class="faq-answer"><p>${escapeHtml(a)}</p></div></details>`
      )
      .join("")}</div>
  </div></section>`;
}

function renderHome(page) {
  return `<section class="hero">
  <div class="wrap hero-grid">
    <div class="hero-copy">
      <span class="eyebrow" data-reveal>Foz do Iguaçu · Google Ads &amp; Meta Ads</span>
      <h1 data-reveal data-delay="60">${escapeHtml(page.h1)}</h1>
      <p class="hero-sub" data-reveal data-delay="140">${escapeHtml(page.intro)}</p>
      <div class="hero-actions" data-reveal data-delay="200">
        <a class="button primary" href="/contato/#formulario" data-gtm="hero_diagnostico" data-event-category="cta" data-event-label="home">Solicitar diagnóstico gratuito ${arrowSvg("arrow")}</a>
        <a class="button ghost" href="${whatsappHref("home")}" data-whatsapp-link data-gtm="hero_whatsapp" data-event-category="whatsapp" data-event-label="home">${waSvg()} Falar no WhatsApp</a>
      </div>
      <div class="hero-trust" data-reveal data-delay="260">
        <span>Onde anunciamos:</span>
        <span class="platforms">
          <span class="platform-tag"><span class="dot" style="background:#4285f4"></span>Google Ads</span>
          <span class="platform-tag"><span class="dot" style="background:#e1306c"></span>Meta Ads</span>
          <span class="platform-tag"><span class="dot" style="background:#69c9d0"></span>TikTok Ads</span>
          <span class="platform-tag"><span class="dot" style="background:#0a66c2"></span>LinkedIn Ads</span>
        </span>
      </div>
    </div>
    <div class="hero-visual" data-reveal data-delay="160" aria-hidden="true">
      <div class="falls">${Array.from({ length: 18 }).map(() => "<span></span>").join("")}</div>
      <div class="mist"></div>
      <span class="visual-tag top"><span class="live"></span>Campanhas de alta performance</span>
      <span class="visual-tag bottom">Tríplice fronteira</span>
      <div class="visual-headline"><strong>Performance local,<br>medida de ponta a ponta.</strong><span>Do clique ao cliente.</span></div>
    </div>
  </div>
</section>

<section class="section tight"><div class="wrap">
  <div class="stats" data-reveal>
    <div class="stat"><span class="num"><span data-count="40">0</span><span class="unit">+</span></span><span class="label">Clientes atendidos em diferentes segmentos.</span></div>
    <div class="stat"><span class="num"><span class="unit">R$ </span><span data-count="1000000">0</span><span class="unit">+</span></span><span class="label">Gerados em faturamento para clientes.</span></div>
    <div class="stat"><span class="num"><span data-count="4">0</span><span class="unit">+</span></span><span class="label">Anos de experiência no mercado digital.</span></div>
  </div>
</div></section>

<section class="section"><div class="wrap argument">
  <div class="argument-lead" data-reveal>
    <span class="kicker">Por que campanhas falham</span>
    <h2>O problema quase nunca é o Google ou o Instagram.</h2>
    <p>A maioria das campanhas ruins não falha porque a plataforma não funciona. Falha porque foi montada sem oferta clara, sem rastreamento, sem uma página que converte e sem ninguém olhando a qualidade do lead.</p>
  </div>
  <div class="point-list">
    <article class="point" data-reveal data-delay="60"><span class="idx">01</span><div><h3>Negócios locais com intenção de busca</h3><p>Foz do Iguaçu une turismo, serviços e comércio na tríplice fronteira. A campanha certa considera localização, sazonalidade e o comportamento de quem pesquisa antes de contratar.</p></div></article>
    <article class="point" data-reveal data-delay="120"><span class="idx">02</span><div><h3>O erro que faz perder dinheiro</h3><p>Subir anúncio sem estrutura é apostar. Sem rastreamento e sem página preparada, você paga por cliques que nunca viram conversa, orçamento ou venda.</p></div></article>
    <article class="point" data-reveal data-delay="180"><span class="idx">03</span><div><h3>Leads qualificados, não só volume</h3><p>Trabalhamos com uma lógica prática: diagnóstico, estrutura, rastreamento, otimização e relatório. Cada etapa existe para o número bonito virar crescimento real.</p></div></article>
  </div>
</div></section>

<section class="section" id="servicos"><div class="wrap">
  <div class="section-head" data-reveal>
    <span class="kicker">Serviços</span>
    <h2>O que estruturamos para sua empresa</h2>
    <p>Uma operação de tráfego eficiente conecta canal, oferta, página, atendimento e mensuração. Você contrata o conjunto ou só a peça que falta.</p>
  </div>
  <div class="cards">
    ${services.map((s, i) => renderServiceCard(s, i)).join("")}
    <div class="service-card feature-card" data-reveal><span class="sc-index">+</span><h3>Não sabe por onde começar?</h3><p>No diagnóstico a gente identifica se o gargalo está na campanha, na página ou no atendimento.</p><a class="button primary sm" href="/contato/#formulario" data-gtm="services_diagnostico" data-event-category="cta" data-event-label="home">Começar pelo diagnóstico</a></div>
  </div>
</div></section>

<section class="section" id="metodo"><div class="wrap method-grid">
  <div class="section-head" style="margin-bottom:0" data-reveal>
    <span class="kicker">Método</span>
    <h2>Performance precisa de um caminho claro até o faturamento.</h2>
    <p>O objetivo é conectar mídia, página, atendimento, conversão e análise. Se uma etapa quebra, o relatório bonito não vira crescimento.</p>
  </div>
  ${renderProcess()}
</div></section>

<section class="section tight" id="nichos"><div class="wrap">
  <div class="section-head" data-reveal>
    <span class="kicker">Nichos</span>
    <h2>Estratégia por realidade de mercado</h2>
    <p>Cada segmento tem uma jornada diferente. Turismo não se anuncia como advocacia, nem delivery como saúde.</p>
  </div>
  ${renderNiches()}
</div></section>

${renderFaq(page.faq)}
${renderCta(page)}`;
}

function renderProseBlocks(sections) {
  return `<section class="section content-section"><div class="wrap prose-blocks">${sections
    .map(
      ([t, x]) => `<article class="prose-block" data-reveal><h2>${escapeHtml(t)}</h2><p>${escapeHtml(x)}</p></article>`
    )
    .join("")}</div></section>`;
}

function renderPackages(packages) {
  return `<section class="section blog-archive"><div class="wrap">
    <div class="section-head" data-reveal><span class="kicker">Formatos</span><h2>Opções de consultoria</h2></div>
    <div class="cards">${packages
      .map(
        ([t, x]) => `<article class="service-card static-card" data-reveal><h3>${escapeHtml(t)}</h3><p>${escapeHtml(x)}</p></article>`
      )
      .join("")}</div>
  </div></section>`;
}

// A categoria principal dá o rótulo do cartão; alsoCategories põe o post também no filtro de outras.
function postCategories(post) {
  return [post.category, ...(post.alsoCategories || [])];
}

function renderPostArchive() {
  const categories = [
    ["contratacao", "Contratação", "Como escolher gestor e avaliar propostas."],
    ["investimento", "Investimento", "Quanto custa e como pensar verba de mídia."],
    ["canais", "Canais", "Google Ads, Meta Ads e escolha de plataformas."],
    ["nichos", "Nichos", "Advocacia, turismo, restaurantes e negócios locais."],
    ["conversao", "Conversão", "WhatsApp, landing pages, rastreamento e qualidade de lead."],
    ["web-design", "Web Design", "Site, landing page, domínio e a página que recebe o clique."],
    ["seo", "SEO", "SEO, GEO e AEO: ser encontrado no Google e citado pelas IAs."],
  ].filter(([id]) => posts.some((p) => postCategories(p).includes(id))); // categoria sem post não vira botão vazio
  const categoryLabels = Object.fromEntries(categories.map(([id, label]) => [id, label]));
  return `<section class="section post-archive-section"><div class="wrap">
    <div class="category-list" data-blog-filters data-reveal aria-label="Filtrar posts por tema">
      <button class="category-filter is-active" type="button" data-filter-category="all" aria-pressed="true"><strong>Todos</strong>Ver todos os artigos.</button>${categories
      .map(([id, t, x]) => `<button class="category-filter" type="button" data-filter-category="${id}" aria-pressed="false"><strong>${escapeHtml(t)}</strong>${escapeHtml(x)}</button>`)
      .join("")}</div>
    <div class="post-grid" data-post-grid>${posts
      .map(
        (p) => `<a class="post-card" href="${p.slug}" data-post-card data-post-category="${escapeHtml(p.category)}"${p.alsoCategories ? ` data-post-categories="${escapeHtml(postCategories(p).join(" "))}"` : ""} data-reveal><span>${escapeHtml(categoryLabels[p.category] || "Artigo")}</span><strong>${escapeHtml(p.title)}</strong><p>${escapeHtml(p.description)}</p><span class="sc-go">Ler ${arrowSvg()}</span></a>`
      )
      .join("")}</div>
  </div></section>`;
}

function renderRelated(page) {
  const relatedServices = services
    .filter((s) => !isCurrentPage(s.href, page))
    .slice(0, 4)
    .map((s, i) => renderServiceCard(s, i))
    .join("");
  const relatedPosts = posts
    .filter((p) => p.slug !== page.slug)
    .slice(0, 3)
    .map((p) => `<a class="text-link-card" href="${p.slug}">${escapeHtml(p.title)} ${arrowSvg()}</a>`)
    .join("");
  return `<section class="section related"><div class="wrap">
    <div class="section-head" data-reveal><span class="kicker">Continue explorando</span><h2>Links úteis para decidir melhor</h2></div>
    <div class="cards">${relatedServices}</div>
    <div class="link-list">${relatedPosts}</div>
  </div></section>`;
}

function renderGeneric(page) {
  const kicker = page.kicker || (page.slug === "/servicos"
    ? "Serviços de tráfego pago em Foz do Iguaçu"
    : page.slug === "/nichos"
    ? "Nichos atendidos com tráfego pago"
    : page.slug === "/consultoria"
    ? "Consultoria de tráfego pago"
    : page.slug === "/blog"
    ? "Conteúdos sobre mídia paga e conversão"
    : page.slug === "/contato"
    ? "Contato para diagnóstico de tráfego"
    : page.slug.includes("/servicos/")
    ? "Serviço de performance local"
    : page.slug.includes("/nichos/")
    ? "Estratégia por nicho"
    : "Tráfego pago em Foz do Iguaçu");
  return `<main class="page-main">
  <div class="wrap">${renderBreadcrumb(page)}</div>
  <section class="page-hero"><div class="wrap">
    <span class="kicker" data-reveal>${kicker}</span>
    <h1 data-reveal data-delay="60">${escapeHtml(page.h1)}</h1>
    <p class="lede" data-reveal data-delay="120">${page.introHtml || escapeHtml(page.intro)}</p>
    <div class="hero-actions" data-reveal data-delay="180">
      <a class="button primary" href="${contactFormHref(page)}" data-gtm="page_diagnostico" data-event-category="cta" data-event-label="${escapeHtml(page.slug)}">Solicitar diagnóstico gratuito ${arrowSvg("arrow")}</a>
      <a class="button ghost" href="${whatsappHref(page.slug)}" data-whatsapp-link data-gtm="page_whatsapp" data-event-category="whatsapp" data-event-label="${escapeHtml(page.slug)}">Falar no WhatsApp</a>
    </div>
  </div></section>
  ${page.contentHtml ? page.contentHtml : renderProseBlocks(page.sections)}
  ${page.cards ? `<section class="section card-section"><div class="wrap"><div class="cards">${page.cards.map((c, i) => renderServiceCard(c, i)).join("")}</div></div></section>` : ""}
  ${page.packages ? renderPackages(page.packages) : ""}
  ${page.postArchive ? renderPostArchive() : ""}
  ${page.contact ? `<section class="section" id="formulario"><div class="wrap form-section"><div class="section-head" data-reveal style="margin-bottom:0"><span class="kicker">Diagnóstico</span><h2>Envie seus dados</h2><p>O formulário qualifica o contato e facilita a análise inicial antes da conversa.</p></div><div data-reveal>${renderLeadForm(page.slug)}</div></div></section>` : ""}
  ${page.noCta ? "" : `${page.postArchive || page.cards ? "" : renderRelated(page)}${renderCta(page)}`}
</main>`;
}

function renderPost(post) {
  const page = { slug: post.slug, title: post.title, description: post.description, h1: post.h1 || post.title, faq: post.faq };
  const intro = post.intro || post.description;
  const articleBody = renderBlogBodyWithCtas(post, page);
  return layout(
    page,
    `<main class="page-main article">
  <div class="wrap">${renderBreadcrumb(page)}</div>
  <article class="article-body">
    <span class="kicker" data-reveal>Conteúdo sobre tráfego pago</span>
    <h1 data-reveal data-delay="60">${escapeHtml(page.h1)}</h1>
    <p class="lede" data-reveal data-delay="120">${escapeHtml(intro)}</p>
    <div class="prose">${articleBody}</div>
    ${renderBlogWhatsAppCta(page, "end")}
  </article>
  ${post.faq ? `${renderFaq(post.faq)}\n  ` : ""}${renderRelated(page)}
  ${renderCta(page, post.cta)}
</main>`
  );
}

function layout(page, content, jsonLd) {
  jsonLd = jsonLd || [];
  const json = [localBusinessJson(), ...(page.notFound ? [] : [breadcrumbJson(page)]), ...(page.faq ? [faqJson(page.faq)] : []), ...jsonLd];
  const canonicalUrl = absolute(page.slug);
  const keywords = page.keywords || metaKeywords(page);
  return `<!doctype html>
<html lang="pt-BR" data-bg="grafite">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(page.title)}</title>
  <meta name="description" content="${escapeHtml(page.description)}">
  <meta name="keywords" content="${escapeHtml(keywords)}">
  <meta name="robots" content="${page.notFound ? "noindex, follow" : "index, follow, max-image-preview:large"}">
  <meta name="author" content="${escapeHtml(brand)}">
${page.notFound ? "" : `  <link rel="canonical" href="${canonicalUrl}">\n`}  <meta property="og:title" content="${escapeHtml(page.title)}">
  <meta property="og:description" content="${escapeHtml(page.description)}">
  <meta property="og:type" content="website">
${page.notFound ? "" : `  <meta property="og:url" content="${canonicalUrl}">\n`}  <meta property="og:site_name" content="${escapeHtml(brand)}">
  <meta property="og:locale" content="pt_BR">
  <meta name="twitter:card" content="summary">
  <meta name="twitter:title" content="${escapeHtml(page.title)}">
  <meta name="twitter:description" content="${escapeHtml(page.description)}">
  <meta name="theme-color" content="#14171c">
  <link rel="icon" href="/assets/favicon.svg?v=${assetVersion}" type="image/svg+xml">
  <link rel="shortcut icon" href="/assets/favicon.svg?v=${assetVersion}" type="image/svg+xml">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/assets/css/styles.css?v=${assetVersion}">
  <noscript><style>[data-reveal]{opacity:1!important;transform:none!important}.faq-answer{height:auto!important}</style></noscript>
  <script>
    window.dataLayer = window.dataLayer || [];
    window.GABRIADS_WHATSAPP_NUMBER = "${whatsappNumber}";
    window.GABRIADS_WHATSAPP_MESSAGE = "${whatsappMessage}";
  </script>
  <!-- Google Tag Manager -->
  <script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
  new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
  j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
  'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
  })(window,document,'script','dataLayer','GTM-M8WD4959');</script>
  <!-- End Google Tag Manager -->
  ${json.map((item) => `<script type="application/ld+json">${JSON.stringify(item)}</script>`).join("\n  ")}
</head>
<body>
  <!-- Google Tag Manager (noscript) -->
  <noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-M8WD4959"
  height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
  <!-- End Google Tag Manager (noscript) -->
  <a class="skip-link" href="#conteudo">Ir para o conteúdo</a>
  ${renderHeader(page)}
  <div id="conteudo">${content}</div>
  <a class="floating-whatsapp" href="${whatsappHref(page.slug)}" data-whatsapp-link data-gtm="floating_whatsapp" data-event-category="whatsapp" data-event-label="${escapeHtml(page.slug)}" aria-label="Falar no WhatsApp">
    <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false"><path d="M16 4.2A11.6 11.6 0 0 0 6 21.6L4.8 27l5.5-1.4A11.6 11.6 0 1 0 16 4.2Z" fill="currentColor"/><path d="M11.8 10.2c-.3-.7-.6-.7-.9-.7h-.7c-.2 0-.7.1-1 .5-.4.4-1.3 1.3-1.3 3.1s1.4 3.6 1.6 3.9c.2.3 2.7 4.2 6.6 5.7 3.2 1.3 3.9 1 4.6.9.7-.1 2.2-.9 2.5-1.8.3-.9.3-1.7.2-1.8-.1-.2-.4-.3-.8-.5l-2.4-1.2c-.4-.1-.7-.2-.9.2-.3.4-1 1.2-1.2 1.5-.2.2-.5.3-.9.1-.4-.2-1.6-.6-3.1-1.9-1.1-1-1.9-2.3-2.1-2.7-.2-.4 0-.6.2-.8.2-.2.4-.5.6-.7.2-.2.2-.4.4-.7.1-.2.1-.5 0-.7l-1.1-2.4Z" fill="#06210f"/></svg>
    <span class="fw-label">Falar no WhatsApp</span>
  </a>
  ${renderFooter(page)}
  <script src="/assets/js/site.js?v=${assetVersion}" defer></script>
</body>
</html>`;
}

// Servida pelo Worker, com status 404, em todo endereco que nao existe. Fica fora de `pages` e do sitemap.
function renderNotFound() {
  const page = {
    slug: "/404",
    title: "Página não encontrada | Gestor de Tráfego Foz do Iguaçu",
    description: "O endereço que você abriu não existe ou mudou de lugar.",
    h1: "Página não encontrada",
    notFound: true,
  };
  return layout(
    page,
    `<main class="page-main">
  <section class="page-hero"><div class="wrap">
    <span class="kicker" data-reveal>Erro 404</span>
    <h1 data-reveal data-delay="60">${page.h1}</h1>
    <p class="lede" data-reveal data-delay="120">O endereço que você abriu não existe ou mudou de lugar. Volte para o início ou siga por um dos links abaixo.</p>
    <div class="hero-actions" data-reveal data-delay="180">
      <a class="button primary" href="/" data-gtm="404_inicio" data-event-category="navegacao" data-event-label="/404">Ir para o início ${arrowSvg("arrow")}</a>
      <a class="button ghost" href="${whatsappHref(page.slug)}" data-whatsapp-link data-gtm="404_whatsapp" data-event-category="whatsapp" data-event-label="/404">Falar no WhatsApp</a>
    </div>
  </div></section>
  ${renderRelated(page)}
</main>`,
  );
}

function buildPage(page) {
  if (page.type === "home") return layout(page, renderHome(page));
  return layout(page, renderGeneric(page));
}

function writePage(slug, html) {
  const file = pathToFile(slug);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
}

for (const page of pages) writePage(page.slug, buildPage(page));
for (const post of posts) writePage(post.slug, renderPost(post));
writeFileSync("404.html", renderNotFound());

writeFileSync(
  "robots.txt",
  `User-agent: *\nAllow: /\nSitemap: ${siteUrl}/sitemap.xml\n`,
);

const allUrls = [...pages.map((page) => page.slug), ...posts.map((post) => post.slug)];
writeFileSync(
  "sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${allUrls
    .map((slug) => `  <url><loc>${absolute(slug)}</loc></url>`)
    .join("\n")}\n</urlset>\n`,
);

console.log(`Generated ${allUrls.length} pages.`);
