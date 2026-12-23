import type { Copy } from "./en";

export const pt: Copy = {
  jobTitle: "Engenheiro front-end",
  headline: "Eu construo software pensando em quem vai usar.",
  role: "Engenheiro front-end na RD Station, onde facilito o dia a dia de outros devs. Antes, trabalhei em uma plataforma de warehouse, na área de picking e packing de pedidos.",
  description:
    "Victor Moraes, engenheiro front-end. Trabalha com React, TypeScript e developer experience. Conheça os projetos: mapas com dados abertos e um app para famílias.",
  ui: {
    skip: "Pular para o conteúdo",
    mainMenu: "Principal",
    language: "Idioma",
    work: "Projetos",
    about: "Sobre",
    contact: "Contato",
    email: "E-mail",
    seeWork: "Ver meus projetos",
    otherProjects: "Outros projetos:",
    care: "O que importa para mim",
    readStory: "Ler a história",
    readStoryOf: "Ler a história de",
    career: "Onde já trabalhei",
    howIWork: "Como eu trabalho",
    facts: "Um pouco mais sobre mim",
    breadcrumb: "Navegação",
    builtWith: "Feito com:",
    openSite: "Abrir o site",
    seeCode: "Ver o código",
    problem: "O problema",
    decisions: "O que decidi, e por quê",
    results: "Resultados",
    missing: "O que ainda falta",
    next: "Próximo:",
    contactTitle: "Vamos conversar",
    contactText: "Tem um projeto ou uma vaga em mente? Me escreva.",
    contactButton: "Enviar um e-mail",
    newTab: "abre em outra guia",
  },
  values: [
    { title: "Acessibilidade", text: "Teclado, contraste e tamanho do texto entram já na primeira versão." },
    { title: "Velocidade", text: "A página tem que abrir rápido no celular, e eu meço isso." },
    { title: "Developer experience", text: "Testes, documentação e ferramentas que facilitam a vida do próximo dev." },
  ],
  about: {
    title: "Oi, eu sou o Victor.",
    description:
      "Victor Moraes é engenheiro de software na RD Station. Onde já trabalhou, como trabalha e o que faz longe do computador.",
    intro: [
      "Sou engenheiro front-end e moro em São Paulo. Entrei na área de tecnologia em 2020, com um curso de programação, alguns freelas e muitas noites de estudo.",
      "De lá para cá, trabalhei com produtos para times jurídicos, educação, logística e, hoje, para outros devs. O que eu mais gosto não mudou: entender o que atrapalha o dia de alguém e criar algo que ajude de verdade.",
      "Antes de entrar na área, joguei futebol nos Estados Unidos, e jogo até hoje, como goleiro. Também toco baixo, desenho e pratico taekwondo e karatê.",
    ],
    career: [
      {
        title: "Hoje: ferramentas para devs",
        text: "Na RD Station, meus usuários são outros devs. Cuido do portal interno, de ferramentas e da documentação que facilitam o trabalho deles.",
      },
      {
        title: "Antes: logística e warehouse",
        text: "Na Daki, trabalhei por pouco mais de dois anos na plataforma de warehouse, com receiving, picking e packing de pedidos. Eu ia testar direto nos centros de distribuição e nas lojas.",
      },
      {
        title: "No começo: um pouco de tudo",
        text: "Também passei por software jurídico, plataformas de educação e consultoria, da conversa com o cliente ao front, back e deploy.",
      },
    ],
    howIWork: [
      { title: "Penso antes", text: "Analiso o problema antes de sair programando." },
      { title: "Perto de quem usa", text: "Busco o jeito mais simples de resolver o que a pessoa precisa." },
      { title: "Explico com clareza", text: "Conto qual era o problema, o que eu mudei e por quê." },
    ],
    facts: [
      { title: "Idiomas", text: "Português, italiano e inglês." },
      { title: "Formação", text: "Pós-graduação em Front-end Engineering, FIAP." },
      { title: "Fora do Brasil", text: "Um ano estudando engenharia nos Estados Unidos e três meses morando na Itália." },
    ],
  },
  projects: {
    "waar-is-mijn-fiets": {
      name: "Waar Is Mijn Fiets?",
      summary: "Furtos de bicicletas e ciclomotores em Amsterdã, bairro a bairro, com dados abertos da polícia holandesa.",
      imageAlt:
        "Mapa de Amsterdã com cada bairro colorido pelo número de furtos registrados, ao lado de um campo de busca e do total da cidade, 12.413.",
      siteNote: "",
      question: "Quantas bicicletas são furtadas no meu bairro?",
      intro: "Um mapa dos furtos de bicicletas e ciclomotores registrados em Amsterdã, em inglês e holandês.",
      problem: [
        "A polícia publica os furtos de cada bairro, mas em uma tabela enorme, com códigos no lugar dos nomes. Fica difícil responder a uma pergunta simples: e no meu bairro?",
      ],
      decisions: [
        {
          title: "Arquivos estáticos em vez de API",
          text: "Os dados mudam uma vez por mês, e o servidor gratuito já levou 13,5 s para acordar.",
        },
        {
          title: "Sem taxa para áreas muito pequenas",
          text: "Com menos de 200 moradores, a taxa fala mais dos visitantes do que do risco.",
        },
        {
          title: "Links no lugar de um mapa de bicicletários",
          text: "Os dados abertos de bicicletários estavam desatualizados. Um ponto errado poderia enganar alguém.",
        },
      ],
      results: [
        { figure: "70 a 88", text: "Nota de desempenho no Lighthouse da página do mapa, em teste local de celular." },
        { figure: "517", text: "bairros, com números mensais desde 2012." },
      ],
      limits: [
        "Só entram os furtos registrados, e a fonte junta bicicletas e ciclomotores.",
        "Ainda não testei o site com leitor de tela nem em um celular físico.",
      ],
    },
    "vehicle-theft-sao-paulo": {
      name: "Mapa de roubo e furto de veículos, São Paulo",
      summary: "Onde há mais registros de roubo e furto de carros e motos, sem expor nenhum caso.",
      imageAlt:
        "Mapa de São Paulo coberto por hexágonos coloridos pelo número de registros, ao lado de filtros de veículo, tipo de crime e período do dia.",
      question: "Onde e quando os veículos são levados em São Paulo?",
      intro: "Um mapa dos registros de roubo e furto de carros e motos na cidade.",
      siteNote:
        "O servidor de dados dorme quando ninguém visita. No primeiro acesso, o site mostra uma cópia salva do mapa por cerca de um minuto.",
      problem: [
        "Sou apaixonado por moto desde criança, mas toda vez que penso em comprar uma, bate o medo de me roubarem. Fui atrás dos números e fiz o mapa que eu queria ter encontrado.",
        "O estado publica todos os registros em planilhas enormes. O mesmo caso pode aparecer mais de uma vez, e os arquivos trazem detalhes como placa e número da rua.",
      ],
      decisions: [
        {
          title: "Áreas, não endereços",
          text: "Cada registro cai em um hexágono de cerca de 1 km. Hexágonos menores esconderiam 32% dos registros, contra 1,8%.",
        },
        {
          title: "Nunca menos de cinco",
          text: "Todo número abaixo de 5 aparece como \"menos de 5\", para ninguém identificar um caso.",
        },
        {
          title: "Uma tabela ao lado do mapa",
          text: "Tudo o que está no mapa também está em uma tabela, e o mapa funciona pelo teclado.",
        },
      ],
      results: [
        { figure: "100", text: "Nota de acessibilidade no Lighthouse em todas as páginas." },
        { figure: "837", text: "combinações de filtros calculadas antes, para o mapa responder rápido." },
      ],
      limits: [
        "Muitos furtos nunca são registrados, e lugares movimentados têm mais registros. Um número alto não é, sozinho, um risco maior.",
        "Em cerca de 5% dos registros, o estado não divulga o local, e eles não podem entrar no mapa.",
      ],
    },
    seniorease: {
      name: "SeniorEase",
      summary: "A família organiza os remédios de um parente idoso. O celular do idoso só mostra o que fazer agora.",
      imageAlt:
        "Dois celulares. Um mostra ao idoso o remédio para tomar agora, com um botão grande. O outro mostra à família uma dose que ninguém confirmou.",
      question: "Ela tomou o remédio hoje?",
      intro: "Um app web que conecta o celular do idoso à família que cuida dele.",
      siteNote: "O site usa hospedagem gratuita, então o primeiro acesso pode levar cerca de um minuto.",
      problem: [
        "Muitos apps de lembrete esperam que o idoso crie a conta e configure tudo sozinho. Só que, em muitas famílias, outra pessoa já cuida dos remédios, e ela não tem como saber se a dose foi tomada.",
      ],
      decisions: [
        {
          title: "A família configura",
          text: "Alguém da família digita um código de uso único no celular do idoso. Ele não precisa de e-mail, senha nem configuração.",
        },
        {
          title: "Uma dose, um botão",
          text: "Cada dose tem seu botão, com o horário, para não confirmar a errada por engano. E toda confirmação pode ser desfeita.",
        },
        {
          title: "\"Não confirmado\", nunca \"não tomou\"",
          text: "O app não tem como saber o que aconteceu fora da tela, então não finge que sabe.",
        },
      ],
      results: [
        { figure: "100+", text: "testes de ponta a ponta com dois celulares simulados. O site só é atualizado quando eles passam." },
        { figure: "0", text: "contas ou senhas para o idoso lembrar." },
      ],
      limits: [
        "Ainda não há alarme: a família só vê uma dose esquecida quando abre o app.",
        "Nasceu como projeto da minha pós e ainda precisa ser testado com famílias de verdade. Não é um dispositivo médico.",
      ],
    },
  },
};
