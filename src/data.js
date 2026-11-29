import dash from './assets/projects/dash.png';
import eco from './assets/projects/ECO.png';
import ard from './assets/projects/ARD.png';
import py from './assets/projects/PYTHON.png';
import gs1 from './assets/projects/gs-1.webp';
import gs2 from './assets/projects/gs-2.webp';
import gs3 from './assets/projects/gs-3.webp';

export const links = {
  email: 'danielvnso7@gmail.com',
  linkedin: 'https://www.linkedin.com/in/daniel-vieira-novais-3a644a148',
  github: 'https://github.com/FlyingHigh520741',
};

export const experience = [
  {
    company: 'Bradesco',
    role: 'Analista no GT&F: Data Analytics e Operações de Crédito',
    period: 'dez 2025 até hoje',
    place: 'São Paulo',
    current: true,
    // Projeto em andamento, mostrado em destaque no topo do cargo
    highlight: {
      title: 'Agente de IA para Fiança bancária',
      text: 'Um agente de IA que apoia o time comercial nas operações de Fiança bancária, com acesso também para o time de negócios. Ele funciona dentro do Microsoft Teams, onde as equipes já trabalham.',
      stages: ['Experimentação', 'Desenvolvimento', 'Produção'],
      current: 1, // índice da fase atual
      note: 'Passou da experimentação e está sendo refinado no ambiente de desenvolvimento.',
    },
    points: [
      'Automação de processos e relatórios de acompanhamento de produtos de crédito em Python.',
      'Manutenção e sustentação de pipelines no Databricks (PySpark e SQL) que abastecem a área de crédito.',
      'Dashboards de oportunidades para Gerentes de Relacionamento.',
      'Formalização de cessão de crédito, convênios, aditivos e distratos; batimento de notas fiscais com as operações para mitigar riscos.',
      'Rotinas e suporte em VBA para ferramentas internas.',
    ],
    tags: ['Python', 'Databricks', 'PySpark', 'SQL', 'Agentes de IA', 'Microsoft Teams', 'Excel/VBA', 'BI'],
  },
  {
    company: 'Bradesco',
    role: 'Estágio em Dados no GT&F',
    period: 'nov 2024 a dez 2025',
    place: 'Osasco',
    metric: { from: '1 h', to: '5 min', label: 'para emitir relatórios, depois da automação em Python' },
    points: [
      'Análises de carteiras e produção com SQL e SAS, tratamento de dados em Power Query.',
      'Dashboards em Power BI para todos os produtos de crédito: Vendor, Compror, Fiança, CDCI, Antecipação ao Fornecedor e Cessão de Crédito.',
      'Fluxos BPMN para melhorar processos, incluindo a contratação de Fiança.',
      'Apresentações que traduzem produtos de crédito para quem não é técnico.',
    ],
    tags: ['Python', 'SQL', 'SAS', 'Power BI', 'Power Query', 'BPMN'],
  },
  {
    company: 'Rede Líderes Digitais',
    role: 'Membro',
    period: 'fev 2024 até hoje',
    current: true,
    points: [],
  },
  {
    company: 'Suprinform Brasil',
    role: 'Estágio em vendas B2B',
    period: 'jun 2022 a fev 2023 e fev a set 2024',
    place: 'São Paulo',
    points: [
      'Pedidos de venda, cadastro de produtos e emissão de NCC.',
      'Entrada de notas fiscais via XML, identificando ICMS, ICMS-ST, IPI, PIS, COFINS e ISS.',
      'Treinamento de novos funcionários.',
    ],
  },
  {
    company: 'Lojas Renner',
    role: 'Caixa',
    period: 'jul 2023 a fev 2024',
    place: 'São Paulo',
    points: ['Destaque do mês em PIX, MVA e cartões.'],
  },
  {
    company: 'Casafix',
    role: 'De estoquista a gerente de loja',
    period: 'ago 2019 a fev 2022',
    place: 'São Paulo',
    points: [
      'Implantou o Bling para integrar a loja física a Mercado Livre, Shopee, B2W, Casas Bahia e Magalu.',
      'Criou processos de compras, fechamento de mês e venda online, com Trello e Google Agenda.',
      'Coordenou equipe, escalas e captação de fornecedores.',
    ],
  },
];

export const projects = [
  {
    title: 'Saúde & Insumos',
    kind: 'Full stack, IoT e mobile',
    featured: true,
    phones: [gs1, gs2, gs3],
    color: 'coral',
    text: 'O cidadão consulta, antes de sair de casa, se o posto de saúde ou a ONG tem o medicamento ou a cesta básica de que precisa. Sensores de temperatura e umidade monitoram o estoque e alertam o gestor quando as condições saem da faixa segura.',
    details: [
      'API REST em ASP.NET Core com login JWT, perfis de acesso e limite de tentativas.',
      'Banco PostgreSQL, app Android em Jetpack Compose e simulador IoT em Python.',
      '44 testes automatizados com xUnit e plano de 28 casos de teste.',
    ],
    note: 'Global Solution FIAP 2026, em grupo',
    techs: ['C#', 'ASP.NET Core', 'EF Core', 'PostgreSQL', 'JWT', 'Kotlin', 'Jetpack Compose', 'Python', 'xUnit'],
    links: [
      { label: 'Código', url: 'https://github.com/FlyingHigh520741/saude-insumos' },
      { label: 'Vídeo pitch', url: 'https://youtu.be/63AwWxjpKxk' },
    ],
  },
  {
    title: 'Dashboard de vendas',
    kind: 'Dados',
    img: dash,
    color: 'cobalt',
    text: 'Dashboard web em Python e Dash que mostra a venda de cada produto por loja, com filtro para explorar uma loja de cada vez.',
    techs: ['Python', 'Pandas', 'Plotly', 'Dash', 'Jupyter'],
    links: [{ label: 'Código', url: 'https://github.com/FlyingHigh520741/dashboard_python' }],
  },
  {
    title: 'EcoShop',
    kind: 'Front-end',
    img: eco,
    color: 'mint',
    text: 'Loja online de produtos sustentáveis, responsiva e leve. Entrega do CP4 de Front-end na FIAP.',
    techs: ['HTML', 'CSS', 'Bootstrap'],
    links: [
      { label: 'Código', url: 'https://github.com/FlyingHigh520741/CP4-Front' },
      { label: 'Site', url: 'https://cp-4-front-mu.vercel.app' },
    ],
  },
  {
    title: 'Votação Fórmula E',
    kind: 'IoT',
    img: ard,
    color: 'coral',
    text: 'Plataforma de votação para fãs da Fórmula E escolherem piloto ou equipe, com a “corrida” de votos em tempo real. Challenge Tech Mahindra na FIAP.',
    techs: ['C++', 'Arduino', 'ESP32', 'Wokwi'],
    links: [
      { label: 'Código', url: 'https://github.com/FlyingHigh520741/CHELLENGER-EDGE' },
      { label: 'Circuito', url: 'https://wokwi.com/projects/400716155579648001' },
    ],
  },
  {
    title: 'Quiz e contagem regressiva',
    kind: 'Back-end',
    img: py,
    color: 'sun',
    text: 'Dois apps em Python com interface gráfica: um quiz sobre Fórmula E e uma contagem regressiva para a próxima corrida.',
    techs: ['Python', 'Tkinter', 'Datetime'],
    links: [{ label: 'Código', url: 'https://github.com/FlyingHigh520741/SPRINT-PYTHON' }],
  },
];

export const skills = [
  {
    group: 'Dados',
    color: 'cobalt',
    items: ['Python', 'Databricks', 'PySpark', 'SQL', 'SAS', 'Power BI', 'Power Query', 'Pandas', 'Plotly', 'Excel/VBA'],
  },
  {
    group: 'Desenvolvimento',
    color: 'coral',
    items: ['C# e .NET', 'PostgreSQL', 'Kotlin e Jetpack Compose', 'React', 'JavaScript', 'TypeScript', 'HTML e CSS', 'Java', 'Spring Boot', 'Testes com xUnit', 'Git e GitHub'],
  },
  {
    group: 'Automação e IA',
    color: 'mint',
    items: ['Automação em Python', 'Agentes de IA', 'RPA', 'Machine Learning', 'Análise exploratória'],
  },
  {
    group: 'Processos e negócio',
    color: 'sun',
    items: ['Produtos de crédito', 'BPMN', 'Due diligence', 'IoT com Arduino e ESP32'],
  },
];

// Gráfico 3D do topo: cada linha é uma área, cada barra uma habilidade.
// A altura indica o quanto a habilidade aparece no dia a dia.
export const heroSkills = [
  {
    group: 'Dados',
    color: '#2F4BFF',
    items: [
      ['Python', 4.6],
      ['Power BI', 4.2],
      ['SQL', 4.0],
      ['Databricks', 3.5],
      ['Power Query', 3.2],
    ],
  },
  {
    group: 'Desenvolvimento',
    color: '#FF4F7B',
    items: [
      ['React', 3.6],
      ['C# e .NET', 2.9],
      ['JavaScript', 3.25],
      ['PostgreSQL', 2.55],
      ['Java', 2.1],
    ],
  },
  {
    group: 'Automação e IA',
    color: '#16C79A',
    items: [
      ['Automação Python', 4.4],
      ['PySpark', 3.4],
      ['Agentes de IA', 3.2],
      ['RPA', 2.7],
      ['Machine Learning', 2.3],
    ],
  },
  {
    group: 'Negócio',
    color: '#FFC229',
    items: [
      ['Crédito', 4.2],
      ['Due diligence', 3.4],
      ['BPMN', 3.0],
      ['Dashboards', 3.8],
      ['IoT', 2.4],
    ],
  },
];

export const education = [
  { school: 'FIAP', course: 'Engenharia de Software', period: '2024 a 2027' },
  { school: 'ETEC Abdias do Nascimento', course: 'Técnico em Informática integrado ao ensino médio', period: '2016 a 2018' },
];
