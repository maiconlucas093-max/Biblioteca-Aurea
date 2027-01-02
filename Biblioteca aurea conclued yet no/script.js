"use strict";

/* =====================================================
   BIBLIOTECA ÁUREA — CONFIGURAÇÃO PRINCIPAL
   Edite esta seção para personalizar sua biblioteca.
   ===================================================== */

const CONFIG = {
  nome: "Biblioteca Áurea",
  email: "",

  redesSociais: {
    instagram: "",
    pinterest: "",
    youtube: ""
  },

  politicas: {
    privacy: "",
    terms: ""
  },

  categorias: [
    "Desenvolvimento pessoal",
    "Finanças e investimentos",
    "Marketing digital",
    "Empreendedorismo",
    "Produtividade",
    "Saúde e bem-estar",
    "Educação",
    "Literatura",
    "Espiritualidade",
    "Tecnologia"
  ]
};

/*
  CADASTRO DOS E-BOOKS
  --------------------
  Os produtos abaixo são exemplos demonstrativos.
  Substitua-os pelos seus produtos reais.

  imagem:
    Caminho relativo da imagem salva na pasta do projeto
    (ex.: "./capa.jpg", "./capa.png") ou URL pública direta.
    Pode ficar vazia enquanto você cadastra o produto.

  linkAfiliado:
    Cole o SEU link individual de afiliado da Hotmart.
    Deixe vazio até possuir o link verdadeiro.
    Não use o link da página de vendas como se fosse
    automaticamente um link de afiliado.

  precoOriginal e precoAtual:
    Informe números, sem "R$".
    Use null quando o preço não estiver confirmado.

  avaliacao:
    Nota real entre 0 e 5, ou null.
  quantidadeAvaliacoes:
    Quantidade real correspondente à nota.

  Para cadastrar um livro, copie um objeto, altere os
  dados e separe os objetos por vírgula.

  Para remover um livro, remova o objeto inteiro.
*/

const LIVROS = [
  {
    id: 1,
    titulo: "A Arte da Guerra",
    autor: "",
    categoria: "Desenvolvimento pessoal",
    descricao:
      "A Arte da Guerra, de Sun Tzu, é um clássico sobre estratégia, liderança e inteligência. Ensina a vencer desafios, conhecer o adversário e alcançar objetivos com sabedoria, planejamento e sem conflitos desnecessários.",
    imagem: "./A arte da Guerra.png",
    linkAfiliado: "https://go.hotmart.com/O107975038E",
    precoOriginal: 30.80,
    precoAtual: 27.90,
    avaliacao: 4.7,
    quantidadeAvaliacoes: 20,
    destaque: true,
    maisVendido: true,
    novidade: true,
    tags: ["Autoconhecimento", "Hábitos", "Desenvolvimento"],
    beneficios: [
      "Apresente aqui um benefício real do material.",
      "Explique o que o leitor encontrará no conteúdo.",
      "Informe para quem o e-book foi desenvolvido."
    ],
    demonstracao: true
  },
  {
    id: 2,
    titulo: "Empreendedorismo o caminho do sucesso.",
    autor: "Nome do autor",
    categoria: "Empreendedorismo",
    descricao: "Este livro de empreendedorismo é um guia inspirador para quem deseja transformar ideias em oportunidades e construir um negócio de sucesso. Ao longo de suas páginas, o leitor encontrará conhecimentos, estratégias e reflexões sobre planejamento, inovação, liderança, gestão financeira e desenvolvimento pessoal.",
    imagem: "./Empreendedorismo o caminho do sucesso.jpg",
    linkAfiliado: "https://go.hotmart.com/X109336328U",
    precoOriginal: 22.00,
    precoAtual: 39.90,
    avaliacao: 5,
    quantidadeAvaliacoes: 589,
    destaque: true,
    maisVendido: false,
    novidade: false,
    tags: ["Mentalidade", "Objetivos", "Carreira"],
    beneficios: [
      "Inclua uma característica verdadeira do e-book.",
      "Descreva o tema principal da publicação."
    ],
    demonstracao: true
  },
  {
    id: 3,
    titulo: "A arte da produtividade.",
    autor: "Nome do autor",
    categoria: "Produtividade",
    descricao:
      "Como se tornar mais produtivo e ter mais tempo para as coisas que realmente importam pra você. Chega de procrastinar a vida felicidade, esse livro vai te ensinar como se tornar mais produtivo e ter mais tempo pra você e sua família.",
    imagem: "./A arte da produtividade.jpg",
    linkAfiliado: "https://go.hotmart.com/R109336342V",
    precoOriginal: 45,
    precoAtual: 34.90,
    avaliacao: 4,
    quantidadeAvaliacoes: 800,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Organização", "Rotina", "Planejamento"],
    beneficios: [
      "Adicione os benefícios descritos pelo produtor.",
      "Não prometa resultados que o material não garante."
    ],
    demonstracao: true
  },
  {
    id: 4,
    titulo: "10 receitas incríveis na Air Fryer.",
    autor: "Nome do autor",
    categoria: "Saúde e bem-estar",
    descricao:
      " 10 Receitas Incríveis na Air Fryer — Mais Sabor e Praticidade no Seu Dia a Dia! Transforme sua rotina na cozinha com o e-book 10 Receitas Incríveis na Air Fryer! Descubra como preparar receitas deliciosas, práticas e fáceis de fazer, mesmo que você não tenha muita experiência na cozinha. Com este guia digital, você terá novas ideias para variar suas refeições e preparar pratos saborosos sem complicação.",
    imagem: "./10 receitas incríveis na Air Fryer.jpg",
    linkAfiliado: "https://go.hotmart.com/Q109336355N",
    precoOriginal: 15,
    precoAtual: 34.90,
    avaliacao: 4,
    quantidadeAvaliacoes: 1600,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Organização", "Rotina", "Planejamento"],
    beneficios: [
      "Adicione os benefícios descritos pelo produtor.",
      "Não prometa resultados que o material não garante."
    ],
    demonstracao: true
  },
  {
    id: 5,
    titulo: "O Manual do Marketing Eficiente",
    autor: "Nome do autor",
    categoria: "Marketing digital",
    descricao:
      "Neste livro você vai conhecer metódos de marketing, vendas e histórias sobre empreendedorismo que lhe ajudarão a subir de nível. São mais de 100 páginas em uma linguagem simples e direta. Aproveite e boa leitura!",
    imagem: "./O Manual do Marketing eficiente z.jpg",
    linkAfiliado: "https://go.hotmart.com/E107982769G",
    precoOriginal: 55.00,
    precoAtual: 49.90,
    avaliacao: 5,
    quantidadeAvaliacoes: 3.000,
    destaque: false,
    maisVendido: false,
    novidade: false,
    tags: ["Digital", "Aprendizado", "Tecnologia"],
    beneficios: [
      "Cadastre somente informações reais do produto.",
      "Use uma descrição clara e objetiva."
    ],
    demonstracao: true
  },
{
    id: 6,
    titulo: "Curso de Marketing Digital",
    autor: "Nome do autor",
    categoria: "Marketing digital",
    descricao:
      "O marketing digital é essencial para o sucesso empresarial em um mundo cada vez mais conectado. Nosso curso oferece treinamento completo e atualizado sobre marketing digital, incluindo SEO, mídias sociais, anúncios online e muito mais..",
    imagem: "./Curso de Marketing Digital.jpg",
    linkAfiliado: "https://go.hotmart.com/E107983501F",
    precoOriginal: 23.40,
    precoAtual: 17.90,
    avaliacao: 4,
    quantidadeAvaliacoes: 246,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Digital", "Aprendizado", "Tecnologia"],
    beneficios: [
      "Cadastre somente informações reais do produto.",
      "Use uma descrição clara e objetiva."
    ],
    demonstracao: true
  },
  {
    id: 7,
    titulo: "Desenvolver-se",
    autor: "Nome do autor",
    categoria: "Desenvolvimento pessoal",
    descricao:
      "Este E-book é relacionado as principais áreas de Desenvolvimento pessoal como Mentalidade Espiritualidade, Desenvolvimento Físico e Financeiro. O caminho para iniciar uma transformação sendo aplicado cada passo sugerido no E-book o foco e a disciplina de fazer um pouco a cada dia o resultado acontecera.",
    imagem: "./Desenvolver-se.jpg",
    linkAfiliado: "https://go.hotmart.com/J109336159C",
    precoOriginal: 35.80,
    precoAtual: 29.90,
    avaliacao: 5,
    quantidadeAvaliacoes: 1290,
    destaque: false,
    maisVendido: true,
    novidade: false,
    tags: ["Digital", "Aprendizado", "Tecnologia"],
    beneficios: [
      "Cadastre somente informações reais do produto.",
      "Principio básico para se desenvolver-se nas principais áreas da vida."
    ],
    demonstracao: true
  },
  
  {
    id: 8,
    titulo: "Arquétipo, O Cuidador.",
    autor: "Autor: Lucas Maicon dos Santos",
    categoria: "Desenvolvimento pessoal",
    descricao:
      " OCUIDADOR — O poder de cuidar sem se perder O Cuidador é um livro sobre empatia, generosidade, proteção e, principalmente, sobre a importância de aprender a cuidar dos outros sem abandonar a si mesmo. Ao longo desta jornada, você descobrirá como o arquétipo do Cuidador se manifesta nas relações, na família, nas amizades e na vida cotidiana. O livro explora tanto o lado saudável do cuidado — acolher, proteger, apoiar e estar presente — quanto sua sombra: a necessidade de ser indispensável, a dificuldade de dizer “não”, o medo de decepcionar e o excesso de responsabilidade pelos problemas dos outros.",
    imagem: "./Arquétipo, O Cuidador.jpg",
    linkAfiliado: "https://go.hotmart.com/Y107896501H",
    precoOriginal: 32.97,
    precoAtual: 21.45,
    avaliacao: 5,
    quantidadeAvaliacoes: 2700,
    destaque: true,
    maisVendido: true,
    novidade: false,
    tags: ["Digital", "Aprendizado", "lei da atração"],
    beneficios: [
      "Cadastre somente informações reais do produto.",
      "Use uma descrição clara e objetiva."
    ],
    demonstracao: true
  },
   {
    id: 9,
    titulo: "",
    autor: "Nome do autor",
    categoria: "Desenvolvimento pessoal",
    descricao:
      "ARQUÉTIPOS — Por que você busca constantemente aprovação, liberdade, controle, segurança ou reconhecimento? Em “Arquétipos — O Mapa Invisível de Quem Somos”, você será convidado a olhar para dentro e reconhecer os padrões psicológicos que podem estar influenciando sua maneira de pensar, sentir e agir.",
    imagem: "./Arquétipos.jpg",
    linkAfiliado: "https://go.hotmart.com/D107894697G",
    precoOriginal: 24.18,
    precoAtual: 21.45,
    avaliacao: 5,
    quantidadeAvaliacoes: 3000,
    destaque: true,
    maisVendido: true,
    novidade: true,
    tags: ["Digital", "Aprendizado", "Tecnologia"],
    beneficios: [
      "Cadastre somente informações reais do produto.",
      "Use uma descrição clara e objetiva."
    ],
    demonstracao: true
  }, {
    id: 10,
    titulo: "Arquétipos,O Amante",
    autor: "Nome do autor",
    categoria: "Desenvolvimento pessoal",
    descricao:
      "O Amante — A arte de se conectar sem se perder é uma reflexão sobre o desejo humano de amar, pertencer, criar vínculos e experimentar a vida com intensidade. A obra apresenta o arquétipo do Amante como a capacidade de estabelecer conexões profundas não apenas nos relacionamentos românticos, mas também com pessoas, experiências, lugares, projetos e com a própria vida.",
    imagem: "./Arquétipos O Amante.jpg",
    linkAfiliado: "https://go.hotmart.com/W107913791G",
    precoOriginal: 31.80,
    precoAtual: 21.45,
    avaliacao: 5,
    quantidadeAvaliacoes: 0,
    destaque: true,
    maisVendido: false,
    novidade: false,
    tags: ["Digital", "Aprendizado", "Tecnologia"],
    beneficios: [
      "Cadastre somente informações reais do produto.",
      "Use uma descrição clara e objetiva."
    ],
    demonstracao: true
  }, {
    id: 11,
    titulo: "Arquétipos-O Explorador",
    autor: "Nome do autor",
    categoria: "Desenvolvimento pessoal",
    descricao:
      "O Explorador — A necessidade de liberdade, descoberta e novos horizontes Descubra o poder da liberdade, da curiosidade e do autoconhecimento em uma jornada de transformação pessoal. Neste livro, você vai explorar o desejo de mudança, a busca pela própria identidade e a coragem de descobrir novos caminhos Aprenda a diferenciar a verdadeira liberdade da fuga, a encontrar o equilíbrio entre independência e responsabilidade e a construir raízes sem abrir mão dos seus sonhos. Uma leitura inspiradora para quem deseja sair da zona de conforto, explorar novas possibilidades e descobrir que a maior jornada é aquela que nos leva ao encontro de nós mesmos.",
    imagem: "./Arquétipos-O explorador.jpg",
    linkAfiliado: "https://go.hotmart.com/X107895556E",
    precoOriginal: 32.12,
    precoAtual: 21.45,
    avaliacao: 5,
    quantidadeAvaliacoes: 6000,
    destaque: false,
    maisVendido: true,
    novidade: false,
    tags: ["Digital", "Aprendizado", "Tecnologia"],
    beneficios: [
      "Cadastre somente informações reais do produto.",
      "Use uma descrição clara e objetiva."
    ],
    demonstracao: true
  }, {
    id: 12,
    titulo: "Arquétipos-O Governante",
    autor: "Nome do autor",
    categoria: "Desenvolvimento pessoal",
    descricao:
      "Arquétipos e Consciência: O Governante — Poder, Responsabilidade e o Equilíbrio do Controle O livro O Governante: Poder, Responsabilidade e o Equilíbrio do Controle integra a série de estudos psicológicos voltados à psicologia analítica e simbólica. A obra propõe uma profunda imersão no arquétipo do Governante, investigando aquela força interna que habita o ser humano e deseja colocar ordem no caos, estruturar o ambiente, decidir caminhos e proteger o que foi construído. ",
    imagem: "./o Governante.jpg",
    linkAfiliado: "https://go.hotmart.com/A107905011I",
    precoOriginal: null,
    precoAtual: null,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: false,
    tags: ["Digital", "Aprendizado", "Tecnologia"],
    beneficios: [
      "Cadastre somente informações reais do produto.",
      "Use uma descrição clara e objetiva."
    ],
    demonstracao: true
  }, {
    id: 13,
    titulo: "",
    autor: "Nome do autor",
    categoria: "Desenvolvimento pessoal",
    descricao:
      "",
    imagem: "",
    linkAfiliado: "",
    precoOriginal: null,
    precoAtual: null,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: false,
    tags: ["Digital", "Aprendizado", "Tecnologia"],
    beneficios: [
      "Cadastre somente informações reais do produto.",
      "Use uma descrição clara e objetiva."
    ],
    demonstracao: true
  }, {
    id: 14,
    titulo: "",
    autor: "Nome do autor",
    categoria: "Desenvolvimento pessoal",
    descricao:
      "",
    imagem: "",
    linkAfiliado: "",
    precoOriginal: null,
    precoAtual: null,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: false,
    tags: ["Digital", "Aprendizado", "Tecnologia"],
    beneficios: [
      "Cadastre somente informações reais do produto.",
      "Use uma descrição clara e objetiva."
    ],
    demonstracao: true
  }, {
    id: 15,
    titulo: "",
    autor: "Nome do autor",
    categoria: "Desenvolvimento pessoal",
    descricao:
      "",
    imagem: "",
    linkAfiliado: "",
    precoOriginal: null,
    precoAtual: null,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: false,
    tags: ["Digital", "Aprendizado", "Tecnologia"],
    beneficios: [
      "Cadastre somente informações reais do produto.",
      "Use uma descrição clara e objetiva."
    ],
    demonstracao: true
  }, {
    id: 16,
    titulo: "Arquétipos, A Sombra",
    autor: "Lucas Maicon",
    categoria: "Desenvolvimento pessoal",
    descricao:
      "A Sombra — Série Arquétipos, Livro 2 O que existe em você que prefere não admitir? Em A Sombra, você é convidado a olhar para as partes de si mesmo que normalmente permanecem escondidas: emoções, comportamentos, desejos, medos, inseguranças, necessidades e características que, por diferentes razões, aprendemos a rejeitar ou esconder.",
    imagem: "./A sombra.jpg",
    linkAfiliado: "https://go.hotmart.com/Q107895085E",
    precoOriginal: 30.00,
    precoAtual: 21.45,
    avaliacao: 5,
    quantidadeAvaliacoes: 0,
    destaque: true,
    maisVendido: false,
    novidade: false,
    tags: ["Digital", "Aprendizado", "Tecnologia"],
    beneficios: [
      "Cadastre somente informações reais do produto.",
      "Use uma descrição clara e objetiva."
    ],
    demonstracao: true
  }, {
    id: 17,
    titulo: "Arquétipos, O inocente",
    autor: "Nome do autor",
    categoria: "Desenvolvimento pessoal",
    descricao:
      "A coragem de confiar, a beleza da simplicidade e a busca por um mundo melhor. Você já refletiu sobre como a esperança, a confiança e as pequenas coisas podem transformar a maneira como você enxerga a vida? O e-book Arquétipos — O Inocente é um convite a uma jornada ilustrada de autoconhecimento e reflexão sobre os valores que tornam a vida mais leve e significativa. Descubra o simbolismo do arquétipo do Inocente e explore como a esperança, a simplicidade, a confiança e a abertura para aprender podem se manifestar no seu dia a dia.",
    imagem: "./O inocente.jpg",
    linkAfiliado: "https://go.hotmart.com/U108103821M",
    precoOriginal: 25,
    precoAtual: 19,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: false,
    tags: ["Digital", "Aprendizado", "Tecnologia"],
    beneficios: [
      "Cadastre somente informações reais do produto.",
      "Use uma descrição clara e objetiva."
    ],
    demonstracao: true
  }, {
    id: 18,
    titulo: "",
    autor: "Nome do autor",
    categoria: "Desenvolvimento pessoal",
    descricao:
      "",
    imagem: "",
    linkAfiliado: "",
    precoOriginal: null,
    precoAtual: null,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: false,
    tags: ["Digital", "Aprendizado", "Tecnologia"],
    beneficios: [
      "Cadastre somente informações reais do produto.",
      "Use uma descrição clara e objetiva."
    ],
    demonstracao: true
  }, {
    id: 19,
    titulo: "",
    autor: "Nome do autor",
    categoria: "Desenvolvimento pessoal",
    descricao:
      "",
    imagem: "",
    linkAfiliado: "",
    precoOriginal: null,
    precoAtual: null,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: false,
    tags: ["Digital", "Aprendizado", "Tecnologia"],
    beneficios: [
      "Cadastre somente informações reais do produto.",
      "Use uma descrição clara e objetiva."
    ],
    demonstracao: true
  }, {
    id: 20,
    titulo: "",
    autor: "Nome do autor",
    categoria: "Desenvolvimento pessoal",
    descricao:
      "",
    imagem: "",
    linkAfiliado: "",
    precoOriginal: null,
    precoAtual: null,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: false,
    tags: ["Digital", "Aprendizado", "Tecnologia"],
    beneficios: [
      "Cadastre somente informações reais do produto.",
      "Use uma descrição clara e objetiva."
    ],
    demonstracao: true
  }, {
    id: 21,
    titulo: "",
    autor: "Nome do autor",
    categoria: "Desenvolvimento pessoal",
    descricao:
      "",
    imagem: "",
    linkAfiliado: "",
    precoOriginal: null,
    precoAtual: null,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: false,
    tags: ["Digital", "Aprendizado", "Tecnologia"],
    beneficios: [
      "Cadastre somente informações reais do produto.",
      "Use uma descrição clara e objetiva."
    ],
    demonstracao: true
  }, {
    id: 22,
    titulo: "",
    autor: "Nome do autor",
    categoria: "Desenvolvimento pessoal",
    descricao:
      "",
    imagem: "",
    linkAfiliado: "",
    precoOriginal: null,
    precoAtual: null,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: false,
    tags: ["Digital", "Aprendizado", "Tecnologia"],
    beneficios: [
      "Cadastre somente informações reais do produto.",
      "Use uma descrição clara e objetiva."
    ],
    demonstracao: true
  },
  {
    id: 23,
    titulo: "Dinheiro Sob Controle",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Finanças e investimentos",
    descricao: "Um guia prático para organizar suas finanças, controlar gastos e construir uma relação mais saudável e consciente com o dinheiro.",
    imagem: "./Dinheiro Sob Controle.jpg",
    linkAfiliado: "https://go.hotmart.com/D109336303D",
    precoOriginal: null,
    precoAtual: 39.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Finanças", "Orçamento", "Investimentos"],
    beneficios: [
      "Aprenda a organizar receitas e despesas.",
      "Descubra como planejar melhor o uso do seu dinheiro."
    ],
    demonstracao: false
  },
  {
    id: 24,
    titulo: "Marketing Digital na Prática",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Marketing digital",
    descricao: "Estratégias práticas de marketing digital para divulgar produtos e serviços, atrair clientes e fortalecer sua presença online.",
    imagem: "./Marketing Digital na Prática.jpg",
    linkAfiliado: "https://go.hotmart.com/E109336316B",
    precoOriginal: null,
    precoAtual: 34.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Marketing", "Vendas", "Redes sociais"],
    beneficios: [
      "Conheça estratégias aplicáveis no dia a dia.",
      "Aprenda a divulgar seu trabalho na internet."
    ],
    demonstracao: false
  },
  {
    id: 25,
    titulo: "Aprender a Aprender",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Educação",
    descricao: "Técnicas e hábitos para estudar melhor, memorizar com mais facilidade e desenvolver o aprendizado contínuo.",
    imagem: "./Aprender a Aprender.jpg",
    linkAfiliado: "https://go.hotmart.com/Y109336369U",
    precoOriginal: null,
    precoAtual: 34.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Estudos", "Memória", "Aprendizado"],
    beneficios: [
      "Melhore sua forma de estudar e reter conteúdo.",
      "Crie hábitos de aprendizado mais eficientes."
    ],
    demonstracao: false
  },
  {
    id: 26,
    titulo: "Contos da Alma Brasileira",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Literatura",
    descricao: "Contos que celebram a cultura, as emoções e a identidade do povo brasileiro em histórias envolventes.",
    imagem: "./Contos da Alma Brasileira.jpg",
    linkAfiliado: "https://go.hotmart.com/P109336377N",
    precoOriginal: null,
    precoAtual: 24.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Contos", "Cultura brasileira", "Ficção"],
    beneficios: [
      "Histórias curtas para ler e refletir.",
      "Uma homenagem à alma e à cultura do Brasil."
    ],
    demonstracao: false
  },
  {
    id: 27,
    titulo: "Arquétipos",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Espiritualidade",
    descricao: "Uma introdução aos arquétipos e ao que eles revelam sobre personalidade, comportamento e autoconhecimento.",
    imagem: "./Arquétipos.jpg",
    linkAfiliado: "https://go.hotmart.com/C109336395R",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Arquétipos", "Autoconhecimento", "Espiritualidade"],
    beneficios: [
      "Entenda os principais arquétipos.",
      "Use esse conhecimento para se conhecer melhor."
    ],
    demonstracao: false
  },
  {
    id: 28,
    titulo: "Inteligência Artificial para Todos",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Tecnologia",
    descricao: "Uma introdução acessível à inteligência artificial, seus usos no cotidiano e como aproveitar essa tecnologia.",
    imagem: "./Inteligência Artificial para Todos.jpg",
    linkAfiliado: "https://go.hotmart.com/T109336411D",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Inteligência artificial", "Tecnologia", "Inovação"],
    beneficios: [
      "Entenda a inteligência artificial sem complicação.",
      "Descubra aplicações práticas para o dia a dia."
    ],
    demonstracao: false
  },
  {
    id: 29,
    titulo: "Hábitos Atômicos na Prática",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Desenvolvimento pessoal",
    descricao: "Pequenas mudanças diárias para criar bons hábitos, abandonar os maus e transformar sua rotina.",
    imagem: "./Hábitos Atômicos na Prática.jpg",
    linkAfiliado: "https://go.hotmart.com/E109336436X",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Hábitos", "Rotina", "Desenvolvimento pessoal"],
    beneficios: ["Crie hábitos que se sustentam.", "Avance um pouco todos os dias."],
    demonstracao: false
  },
  {
    id: 30,
    titulo: "Como Sair das Dívidas",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Finanças e investimentos",
    descricao: "Um plano prático para renegociar dívidas, organizar o orçamento e recuperar sua tranquilidade financeira.",
    imagem: "./Como Sair das Dívidas.jpg",
    linkAfiliado: "https://go.hotmart.com/H109336447L",
    precoOriginal: null,
    precoAtual: 34.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Dívidas", "Orçamento", "Finanças"],
    beneficios: ["Organize e priorize suas dívidas.", "Monte um plano realista de pagamento."],
    demonstracao: false
  },
  {
    id: 31,
    titulo: "Vendas pelo WhatsApp",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Marketing digital",
    descricao: "Estratégias e mensagens práticas para vender mais usando o WhatsApp no seu negócio.",
    imagem: "./Vendas pelo WhatsApp.jpg",
    linkAfiliado: "https://go.hotmart.com/L109336457V",
    precoOriginal: null,
    precoAtual: 34.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["WhatsApp", "Vendas", "Marketing"],
    beneficios: ["Atenda e venda pelo celular.", "Use mensagens que convertem."],
    demonstracao: false
  },
  {
    id: 32,
    titulo: "Do MEI à Empresa",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Empreendedorismo",
    descricao: "O caminho para crescer do MEI a uma empresa estruturada, com gestão e planejamento.",
    imagem: "./Do MEI à Empresa.jpg",
    linkAfiliado: "https://go.hotmart.com/V109336465U",
    precoOriginal: null,
    precoAtual: 39.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["MEI", "Empresa", "Gestão"],
    beneficios: ["Planeje o crescimento do negócio.", "Organize finanças e processos."],
    demonstracao: false
  },
  {
    id: 33,
    titulo: "Foco Total",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Produtividade",
    descricao: "Técnicas para eliminar distrações, priorizar tarefas e produzir mais em menos tempo.",
    imagem: "./Foco Total.jpg",
    linkAfiliado: "https://go.hotmart.com/H109336491X",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Foco", "Produtividade", "Organização"],
    beneficios: ["Reduza distrações do dia a dia.", "Priorize o que realmente importa."],
    demonstracao: false
  },
  {
    id: 34,
    titulo: "Alimentação Saudável e Barata",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Saúde e bem-estar",
    descricao: "Como comer bem gastando pouco, com escolhas simples, nutritivas e acessíveis.",
    imagem: "./Alimentação Saudável e Barata.jpg",
    linkAfiliado: "https://go.hotmart.com/W109336503G",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Alimentação", "Saúde", "Economia"],
    beneficios: ["Monte refeições saudáveis e baratas.", "Planeje as compras da semana."],
    demonstracao: false
  },
  {
    id: 35,
    titulo: "Memorização para Concursos",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Educação",
    descricao: "Métodos de memorização e revisão para fixar o conteúdo e ir bem nas provas de concurso.",
    imagem: "./Memorização para Concursos.jpg",
    linkAfiliado: "https://go.hotmart.com/P109336519B",
    precoOriginal: null,
    precoAtual: 34.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Concursos", "Memória", "Estudos"],
    beneficios: ["Fixe o conteúdo por mais tempo.", "Revise com método e constância."],
    demonstracao: false
  },
  {
    id: 36,
    titulo: "Poesias da Alma",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Literatura",
    descricao: "Poemas sobre sentimentos, fé e esperança para tocar o coração e inspirar o dia.",
    imagem: "./Poesias da Alma.jpg",
    linkAfiliado: "https://go.hotmart.com/U109336546R",
    precoOriginal: null,
    precoAtual: 24.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Poesia", "Literatura", "Inspiração"],
    beneficios: ["Poemas curtos para refletir.", "Leitura leve para todos os dias."],
    demonstracao: false
  },
  {
    id: 37,
    titulo: "Tarô para Iniciantes",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Espiritualidade",
    descricao: "Uma introdução acolhedora ao tarô: cartas, significados e primeiras leituras.",
    imagem: "./Tarô para Iniciantes.jpg",
    linkAfiliado: "https://go.hotmart.com/I109336563D",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Tarô", "Espiritualidade", "Autoconhecimento"],
    beneficios: ["Conheça as cartas e seus símbolos.", "Faça suas primeiras leituras."],
    demonstracao: false
  },
  {
    id: 38,
    titulo: "Renda com o Celular",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Tecnologia",
    descricao: "Ideias e caminhos práticos para gerar renda usando apenas o celular e a internet.",
    imagem: "./Renda com o Celular.jpg",
    linkAfiliado: "https://go.hotmart.com/S109336574L",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Renda extra", "Celular", "Internet"],
    beneficios: ["Descubra formas de renda pelo celular.", "Comece com o que você já tem."],
    demonstracao: false
  },
  {
    id: 39,
    titulo: "Inteligência Emocional na Prática",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Desenvolvimento pessoal",
    descricao: "Aprenda a reconhecer, compreender e gerenciar suas emoções para viver e se relacionar melhor.",
    imagem: "./Inteligência Emocional na Prática.jpg",
    linkAfiliado: "https://go.hotmart.com/U109336774C",
    precoOriginal: null,
    precoAtual: 34.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Emoções", "Autoconhecimento", "Relacionamentos"],
    beneficios: ["Gerencie emoções no dia a dia.", "Melhore seus relacionamentos."],
    demonstracao: false
  },
  {
    id: 40,
    titulo: "Investindo com Pouco Dinheiro",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Finanças e investimentos",
    descricao: "Como começar a investir com valores pequenos, com segurança e constância, mesmo ganhando pouco.",
    imagem: "./Investindo com Pouco Dinheiro.jpg",
    linkAfiliado: "https://go.hotmart.com/V109336791F",
    precoOriginal: null,
    precoAtual: 39.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Investimentos", "Finanças", "Renda"],
    beneficios: ["Comece a investir com pouco.", "Entenda os primeiros passos com segurança."],
    demonstracao: false
  },
  {
    id: 41,
    titulo: "Instagram que Vende",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Marketing digital",
    descricao: "Estratégias de conteúdo e posicionamento para transformar seguidores em clientes no Instagram.",
    imagem: "./Instagram que Vende.jpg",
    linkAfiliado: "https://go.hotmart.com/G109336810E",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Instagram", "Vendas", "Marketing"],
    beneficios: ["Crie conteúdo que atrai clientes.", "Venda com constância nas redes."],
    demonstracao: false
  },
  {
    id: 42,
    titulo: "Loja Virtual do Zero",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Empreendedorismo",
    descricao: "O passo a passo para criar sua loja virtual, escolher produtos e fazer as primeiras vendas online.",
    imagem: "./Loja Virtual do Zero.jpg",
    linkAfiliado: "https://go.hotmart.com/E109336816F",
    precoOriginal: null,
    precoAtual: 34.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Loja virtual", "E-commerce", "Vendas online"],
    beneficios: ["Monte sua loja do zero.", "Faça suas primeiras vendas online."],
    demonstracao: false
  },
  {
    id: 43,
    titulo: "Organize sua Vida em 30 Dias",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Produtividade",
    descricao: "Um plano de 30 dias para organizar casa, rotina, finanças e compromissos sem sobrecarga.",
    imagem: "./Organize sua Vida em 30 Dias.jpg",
    linkAfiliado: "https://go.hotmart.com/H109336826Y",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Organização", "Rotina", "Produtividade"],
    beneficios: ["Organize uma área por vez.", "Crie uma rotina mais leve."],
    demonstracao: false
  },
  {
    id: 44,
    titulo: "Sono e Energia",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Saúde e bem-estar",
    descricao: "Hábitos simples para dormir melhor, acordar descansado e ter mais energia durante o dia.",
    imagem: "./Sono e Energia.jpg",
    linkAfiliado: "https://go.hotmart.com/T109336846V",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Sono", "Energia", "Saúde"],
    beneficios: ["Melhore a qualidade do sono.", "Acorde com mais disposição."],
    demonstracao: false
  },
  {
    id: 45,
    titulo: "Redação Nota Mil",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Educação",
    descricao: "Estrutura, repertório e estratégias para escrever redações nota mil no ENEM e em concursos.",
    imagem: "./Redação Nota Mil.jpg",
    linkAfiliado: "https://go.hotmart.com/G109336858V",
    precoOriginal: null,
    precoAtual: 34.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Redação", "ENEM", "Escrita"],
    beneficios: ["Monte a estrutura ideal do texto.", "Use repertório com segurança."],
    demonstracao: false
  },
  {
    id: 46,
    titulo: "Crônicas do Cotidiano",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Literatura",
    descricao: "Crônicas leves e reflexivas sobre os pequenos momentos e personagens do dia a dia.",
    imagem: "./Crônicas do Cotidiano.jpg",
    linkAfiliado: "https://go.hotmart.com/C109336873L",
    precoOriginal: null,
    precoAtual: 24.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Crônicas", "Literatura", "Cotidiano"],
    beneficios: ["Textos curtos para relaxar.", "Um novo olhar sobre o dia a dia."],
    demonstracao: false
  },
  {
    id: 47,
    titulo: "Numerologia e Propósito",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Espiritualidade",
    descricao: "Descubra o significado dos números na sua vida e como eles apontam para o seu propósito.",
    imagem: "./Numerologia e Propósito.jpg",
    linkAfiliado: "https://go.hotmart.com/Q109336883S",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Numerologia", "Propósito", "Espiritualidade"],
    beneficios: ["Calcule seus números pessoais.", "Reflita sobre seu propósito."],
    demonstracao: false
  },
  {
    id: 48,
    titulo: "Segurança Digital para a Família",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Tecnologia",
    descricao: "Como proteger senhas, celulares e dados da família contra golpes e ameaças na internet.",
    imagem: "./Segurança Digital para a Família.jpg",
    linkAfiliado: "https://go.hotmart.com/V109336893U",
    precoOriginal: null,
    precoAtual: 39.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Segurança digital", "Família", "Internet"],
    beneficios: ["Evite golpes e fraudes online.", "Proteja os dados da família."],
    demonstracao: false
  },
  {
    id: 49,
    titulo: "Comunicação que Conecta",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Desenvolvimento pessoal",
    descricao: "Técnicas para se expressar com clareza, ouvir melhor e criar conexões verdadeiras com as pessoas.",
    imagem: "./Comunicação que Conecta.jpg",
    linkAfiliado: "https://go.hotmart.com/D109337134Y",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Comunicação", "Relacionamentos", "Escuta"],
    beneficios: ["Fale com clareza e confiança.", "Ouça e conecte-se melhor."],
    demonstracao: false
  },
  {
    id: 50,
    titulo: "Cartão de Crédito sem Medo",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Finanças e investimentos",
    descricao: "Como usar o cartão de crédito a seu favor, sem cair em juros, dívidas e armadilhas.",
    imagem: "./Cartão de Crédito sem Medo.jpg",
    linkAfiliado: "https://go.hotmart.com/G109337139E",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Cartão de crédito", "Finanças", "Juros"],
    beneficios: ["Evite juros e dívidas no cartão.", "Use benefícios com consciência."],
    demonstracao: false
  },
  {
    id: 51,
    titulo: "TikTok que Vende",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Marketing digital",
    descricao: "Estratégias de vídeos curtos para crescer no TikTok e transformar audiência em vendas.",
    imagem: "./TikTok que Vende.jpg",
    linkAfiliado: "https://go.hotmart.com/E109337158B",
    precoOriginal: null,
    precoAtual: 39.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["TikTok", "Vídeos", "Vendas"],
    beneficios: ["Crie vídeos que prendem atenção.", "Converta audiência em clientes."],
    demonstracao: false
  },
  {
    id: 52,
    titulo: "Precificação Lucrativa",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Empreendedorismo",
    descricao: "Aprenda a calcular custos, margem e preço de venda para lucrar sem perder clientes.",
    imagem: "./Precificação Lucrativa.jpg",
    linkAfiliado: "https://go.hotmart.com/J109337163R",
    precoOriginal: null,
    precoAtual: 34.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Precificação", "Lucro", "Negócios"],
    beneficios: ["Calcule o preço certo.", "Proteja sua margem de lucro."],
    demonstracao: false
  },
  {
    id: 53,
    titulo: "Rotina de Sucesso",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Produtividade",
    descricao: "Como montar uma rotina diária equilibrada que sustenta seus objetivos sem esgotamento.",
    imagem: "./Rotina de Sucesso.jpg",
    linkAfiliado: "https://go.hotmart.com/L109337171L",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Rotina", "Produtividade", "Hábitos"],
    beneficios: ["Estruture seu dia com leveza.", "Avance nos seus objetivos."],
    demonstracao: false
  },
  {
    id: 54,
    titulo: "Exercício em Casa",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Saúde e bem-estar",
    descricao: "Treinos simples e eficazes para se exercitar em casa, sem equipamentos caros.",
    imagem: "./Exercício em Casa.jpg",
    linkAfiliado: "https://go.hotmart.com/P109337178Y",
    precoOriginal: null,
    precoAtual: 34.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Exercício", "Treino em casa", "Saúde"],
    beneficios: ["Treine sem sair de casa.", "Ganhe força e disposição."],
    demonstracao: false
  },
  {
    id: 55,
    titulo: "Inglês para Iniciantes",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Educação",
    descricao: "Os primeiros passos no inglês: vocabulário, frases úteis e prática para começar a falar.",
    imagem: "./Inglês para Iniciantes.jpg",
    linkAfiliado: "https://go.hotmart.com/W109337184R",
    precoOriginal: null,
    precoAtual: 34.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Inglês", "Idiomas", "Estudos"],
    beneficios: ["Aprenda frases do dia a dia.", "Comece a falar sem medo."],
    demonstracao: false
  },
  {
    id: 56,
    titulo: "Histórias de Superação",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Literatura",
    descricao: "Histórias inspiradoras de pessoas que enfrentaram dificuldades e recomeçaram com coragem.",
    imagem: "./Histórias de Superação.jpg",
    linkAfiliado: "https://go.hotmart.com/U109337196G",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Superação", "Inspiração", "Histórias"],
    beneficios: ["Inspire-se com recomeços reais.", "Encontre força para continuar."],
    demonstracao: false
  },
  {
    id: 57,
    titulo: "Cristais e Energia",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Espiritualidade",
    descricao: "Conheça os principais cristais, seus significados e usos para equilíbrio e bem-estar.",
    imagem: "./Cristais e Energia.jpg",
    linkAfiliado: "https://go.hotmart.com/D109337207A",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Cristais", "Energia", "Espiritualidade"],
    beneficios: ["Conheça os cristais essenciais.", "Use-os com intenção e cuidado."],
    demonstracao: false
  },
  {
    id: 58,
    titulo: "Planilhas que Trabalham por Você",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Tecnologia",
    descricao: "Fórmulas e automações práticas em planilhas para organizar dados e economizar tempo.",
    imagem: "./Planilhas que Trabalham por Você.jpg",
    linkAfiliado: "https://go.hotmart.com/F109337220Q",
    precoOriginal: null,
    precoAtual: 34.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Planilhas", "Automação", "Organização"],
    beneficios: ["Automatize tarefas repetitivas.", "Organize dados com facilidade."],
    demonstracao: false
  },
  {
    id: 59,
    titulo: "Autoestima de Verdade",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Desenvolvimento pessoal",
    descricao: "Um caminho prático para se valorizar, silenciar a autocrítica e construir confiança todos os dias.",
    imagem: "./Autoestima de Verdade.jpg",
    linkAfiliado: "https://go.hotmart.com/F109337542R",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Autoestima", "Confiança", "Autoconhecimento"],
    beneficios: ["Fortaleça sua confiança.", "Trate-se com mais gentileza."],
    demonstracao: false
  },
  {
    id: 60,
    titulo: "Aposentadoria sem Medo",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Finanças e investimentos",
    descricao: "Planeje hoje a renda do futuro com passos simples de poupança e investimento de longo prazo.",
    imagem: "./Aposentadoria sem Medo.jpg",
    linkAfiliado: "https://go.hotmart.com/F109337561P",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Aposentadoria", "Investimentos", "Futuro"],
    beneficios: ["Planeje sua renda futura.", "Invista com constância e calma."],
    demonstracao: false
  },
  {
    id: 61,
    titulo: "Copywriting que Vende",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Marketing digital",
    descricao: "Escreva textos que despertam desejo e conduzem o leitor à compra, sem soar forçado.",
    imagem: "./Copywriting que Vende.jpg",
    linkAfiliado: "https://go.hotmart.com/F109337571A",
    precoOriginal: null,
    precoAtual: 34.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Copywriting", "Textos", "Vendas"],
    beneficios: ["Escreva ofertas irresistíveis.", "Converta leitores em clientes."],
    demonstracao: false
  },
  {
    id: 62,
    titulo: "Atendimento que Fideliza",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Empreendedorismo",
    descricao: "Como atender tão bem que o cliente volta, indica e vira fã do seu negócio.",
    imagem: "./Atendimento que Fideliza.jpg",
    linkAfiliado: "https://go.hotmart.com/J109337578L",
    precoOriginal: null,
    precoAtual: 34.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Atendimento", "Clientes", "Fidelização"],
    beneficios: ["Encante em cada atendimento.", "Transforme clientes em fãs."],
    demonstracao: false
  },
  {
    id: 63,
    titulo: "Semana Produtiva",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Produtividade",
    descricao: "Um método simples para planejar a semana, priorizar tarefas e terminar o que importa.",
    imagem: "./Semana Produtiva.jpg",
    linkAfiliado: "https://go.hotmart.com/S109337586J",
    precoOriginal: null,
    precoAtual: 34.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Planejamento", "Semana", "Produtividade"],
    beneficios: ["Planeje a semana em minutos.", "Foque nas tarefas certas."],
    demonstracao: false
  },
  {
    id: 64,
    titulo: "Saúde Mental no Dia a Dia",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Saúde e bem-estar",
    descricao: "Cuidados simples e diários para reduzir o estresse e cuidar da mente com leveza.",
    imagem: "./Saúde Mental no Dia a Dia.jpg",
    linkAfiliado: "https://go.hotmart.com/S109337598M",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Saúde mental", "Estresse", "Bem-estar"],
    beneficios: ["Reduza o estresse diário.", "Cuide da mente com constância."],
    demonstracao: false
  },
  {
    id: 65,
    titulo: "Matemática sem Trauma",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Educação",
    descricao: "Reaprenda matemática do básico ao essencial, com exemplos claros e sem medo de errar.",
    imagem: "./Matemática sem Trauma.jpg",
    linkAfiliado: "https://go.hotmart.com/E109337612V",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Matemática", "Estudos", "Base"],
    beneficios: ["Entenda o básico de verdade.", "Perca o medo dos números."],
    demonstracao: false
  },
  {
    id: 66,
    titulo: "Fábulas para Adultos",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Literatura",
    descricao: "Fábulas curtas e profundas sobre escolhas, caráter e as lições escondidas no cotidiano.",
    imagem: "./Fábulas para Adultos.jpg",
    linkAfiliado: "https://go.hotmart.com/D109337624M",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Fábulas", "Reflexão", "Literatura"],
    beneficios: ["Histórias curtas com lições.", "Reflexões para a vida adulta."],
    demonstracao: false
  },
  {
    id: 67,
    titulo: "Sonhos e Intuição",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Espiritualidade",
    descricao: "Aprenda a registrar, interpretar sonhos e ouvir sua intuição com mais clareza.",
    imagem: "./Sonhos e Intuição.jpg",
    linkAfiliado: "https://go.hotmart.com/P109337640X",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Sonhos", "Intuição", "Espiritualidade"],
    beneficios: ["Interprete seus sonhos.", "Confie mais na sua intuição."],
    demonstracao: false
  },
  {
    id: 68,
    titulo: "Fotos e Vídeos com o Celular",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Tecnologia",
    descricao: "Técnicas de luz, enquadramento e edição para fotos e vídeos profissionais usando só o celular.",
    imagem: "./Fotos e Vídeos com o Celular.jpg",
    linkAfiliado: "https://go.hotmart.com/Y109337647U",
    precoOriginal: null,
    precoAtual: 34.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Fotografia", "Vídeo", "Celular"],
    beneficios: ["Fotografe melhor com o celular.", "Edite vídeos com facilidade."],
    demonstracao: false
  },
  {
    id: 69,
    titulo: "Disciplina sem Sofrimento",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Desenvolvimento pessoal",
    descricao: "Construa disciplina com leveza: sistemas simples, ambiente favorável e constância sem punição.",
    imagem: "./Disciplina sem Sofrimento.jpg",
    linkAfiliado: "https://go.hotmart.com/W109338163Q",
    precoOriginal: null,
    precoAtual: 34.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Disciplina", "Hábitos", "Constância"],
    beneficios: ["Mantenha constância sem sofrimento.", "Crie sistemas que facilitam o dia."],
    demonstracao: false
  },
  {
    id: 70,
    titulo: "Renda Passiva Realista",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Finanças e investimentos",
    descricao: "O que é renda passiva de verdade e como construí-la aos poucos, sem promessas milagrosas.",
    imagem: "./Renda Passiva Realista.jpg",
    linkAfiliado: "https://go.hotmart.com/A109338172Q",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Renda passiva", "Investimentos", "Finanças"],
    beneficios: ["Entenda fontes reais de renda.", "Construa renda com paciência."],
    demonstracao: false
  },
  {
    id: 71,
    titulo: "E-mail Marketing que Funciona",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Marketing digital",
    descricao: "Construa sua lista e escreva e-mails que as pessoas abrem, leem e compram.",
    imagem: "./E-mail Marketing que Funciona.jpg",
    linkAfiliado: "https://go.hotmart.com/M109338189R",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["E-mail marketing", "Lista", "Vendas"],
    beneficios: ["Monte uma lista de contatos.", "Escreva e-mails que vendem."],
    demonstracao: false
  },
  {
    id: 72,
    titulo: "Franquias e Negócios Locais",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Empreendedorismo",
    descricao: "Como avaliar franquias e negócios locais, custos, riscos e potencial antes de investir.",
    imagem: "./Franquias e Negócios Locais.jpg",
    linkAfiliado: "https://go.hotmart.com/L109338201M",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Franquias", "Negócios locais", "Investimento"],
    beneficios: ["Avalie custos e riscos.", "Escolha o negócio certo."],
    demonstracao: false
  },
  {
    id: 73,
    titulo: "Gestão do Tempo para Mães e Pais",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Produtividade",
    descricao: "Organização realista para quem cuida de filhos: rotina, prioridades e tempo para si.",
    imagem: "./Gestão do Tempo para Mães e Pais.jpg",
    linkAfiliado: "https://go.hotmart.com/G109338218M",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Tempo", "Família", "Rotina"],
    beneficios: ["Organize a rotina da família.", "Encontre tempo para você."],
    demonstracao: false
  },
  {
    id: 74,
    titulo: "Alimentação e Energia",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Saúde e bem-estar",
    descricao: "Como montar refeições que sustentam sua energia ao longo do dia, sem complicação.",
    imagem: "./Alimentação e Energia.jpg",
    linkAfiliado: "https://go.hotmart.com/Q109338247B",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Alimentação", "Energia", "Saúde"],
    beneficios: ["Coma para ter mais disposição.", "Evite quedas de energia."],
    demonstracao: false
  },
  {
    id: 75,
    titulo: "História do Brasil em Capítulos",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Educação",
    descricao: "Uma viagem clara e envolvente pelos principais capítulos da história do Brasil.",
    imagem: "./História do Brasil em Capítulos.jpg",
    linkAfiliado: "https://go.hotmart.com/B109338267D",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["História", "Brasil", "Cultura"],
    beneficios: ["Entenda o Brasil de hoje.", "Aprenda história sem decorar."],
    demonstracao: false
  },
  {
    id: 76,
    titulo: "Contos de Mistério",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Literatura",
    descricao: "Contos curtos de suspense e mistério, com reviravoltas que prendem até a última linha.",
    imagem: "./Contos de Mistério.jpg",
    linkAfiliado: "https://go.hotmart.com/B109338282G",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Mistério", "Suspense", "Contos"],
    beneficios: ["Histórias que prendem atenção.", "Reviravoltas surpreendentes."],
    demonstracao: false
  },
  {
    id: 77,
    titulo: "Chakras e Equilíbrio",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Espiritualidade",
    descricao: "Conheça os sete chakras e práticas simples para equilibrar corpo, mente e energia.",
    imagem: "./Chakras e Equilíbrio.jpg",
    linkAfiliado: "https://go.hotmart.com/W109338293V",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Chakras", "Equilíbrio", "Energia"],
    beneficios: ["Conheça os sete chakras.", "Práticas de equilíbrio diário."],
    demonstracao: false
  },
  {
    id: 78,
    titulo: "Word e Documentos Profissionais",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Tecnologia",
    descricao: "Formatação, estilos e recursos do Word para criar documentos profissionais e bem organizados.",
    imagem: "./Word e Documentos Profissionais.jpg",
    linkAfiliado: "https://go.hotmart.com/U109338307G",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Word", "Documentos", "Trabalho"],
    beneficios: ["Formate documentos profissionais.", "Trabalhe com mais rapidez."],
    demonstracao: false
  },
  {
    id: 79,
    titulo: "Coragem para Começar",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Desenvolvimento pessoal",
    descricao: "Como vencer o medo do primeiro passo e tirar seus planos do papel, mesmo sem se sentir pronto.",
    imagem: "./Coragem para Começar.jpg",
    linkAfiliado: "https://go.hotmart.com/T109338716H",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Coragem", "Começo", "Medo"],
    beneficios: ["Dê o primeiro passo hoje.", "Avance apesar do medo."],
    demonstracao: false
  },
  {
    id: 80,
    titulo: "Orçamento Familiar Inteligente",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Finanças e investimentos",
    descricao: "Organize as contas da casa em família, corte desperdícios e planeje metas juntos.",
    imagem: "./Orçamento Familiar Inteligente.jpg",
    linkAfiliado: "https://go.hotmart.com/O109338732J",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Orçamento", "Família", "Finanças"],
    beneficios: ["Organize as contas da casa.", "Planeje metas em família."],
    demonstracao: false
  },
  {
    id: 81,
    titulo: "YouTube do Zero",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Marketing digital",
    descricao: "Crie seu canal, grave os primeiros vídeos e construa audiência no YouTube passo a passo.",
    imagem: "./YouTube do Zero.jpg",
    linkAfiliado: "https://go.hotmart.com/Y109338756W",
    precoOriginal: null,
    precoAtual: 34.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["YouTube", "Vídeos", "Canal"],
    beneficios: ["Crie seu canal do zero.", "Publique com constância."],
    demonstracao: false
  },
  {
    id: 82,
    titulo: "Vendas Presenciais",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Empreendedorismo",
    descricao: "Técnicas de abordagem, apresentação e fechamento para vender mais cara a cara.",
    imagem: "./Vendas Presenciais.jpg",
    linkAfiliado: "https://go.hotmart.com/W109338782K",
    precoOriginal: null,
    precoAtual: 34.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Vendas", "Abordagem", "Fechamento"],
    beneficios: ["Aborde clientes com confiança.", "Feche mais vendas presenciais."],
    demonstracao: false
  },
  {
    id: 83,
    titulo: "Minimalismo Prático",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Produtividade",
    descricao: "Menos coisas, menos tarefas, mais vida: um minimalismo simples e possível para o dia a dia.",
    imagem: "./Minimalismo Prático.jpg",
    linkAfiliado: "https://go.hotmart.com/Q109338814K",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Minimalismo", "Organização", "Leveza"],
    beneficios: ["Desapegue do excesso.", "Simplifique sua rotina."],
    demonstracao: false
  },
  {
    id: 84,
    titulo: "Caminhada e Saúde",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Saúde e bem-estar",
    descricao: "Como transformar a caminhada em hábito e colher benefícios para corpo e mente.",
    imagem: "./Caminhada e Saúde.jpg",
    linkAfiliado: "https://go.hotmart.com/O109338841H",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Caminhada", "Saúde", "Hábito"],
    beneficios: ["Caminhe com regularidade.", "Melhore corpo e mente."],
    demonstracao: false
  },
  {
    id: 85,
    titulo: "Geografia do Brasil",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Educação",
    descricao: "Regiões, climas, relevo e população do Brasil explicados de forma clara e interessante.",
    imagem: "./Geografia do Brasil.jpg",
    linkAfiliado: "https://go.hotmart.com/L109338871V",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Geografia", "Brasil", "Regiões"],
    beneficios: ["Conheça as regiões do país.", "Entenda clima e relevo."],
    demonstracao: false
  },
  {
    id: 86,
    titulo: "Romances Curtos",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Literatura",
    descricao: "Histórias de amor curtas e envolventes, perfeitas para ler em uma sentada.",
    imagem: "./Romances Curtos.jpg",
    linkAfiliado: "https://go.hotmart.com/H109338892R",
    precoOriginal: null,
    precoAtual: 24.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Romance", "Amor", "Histórias"],
    beneficios: ["Histórias leves e emocionantes.", "Leitura rápida e prazerosa."],
    demonstracao: false
  },
  {
    id: 87,
    titulo: "Meditação para Iniciantes",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Espiritualidade",
    descricao: "Primeiros passos na meditação: respiração, presença e calma em poucos minutos por dia.",
    imagem: "./Meditação para Iniciantes.jpg",
    linkAfiliado: "https://go.hotmart.com/A109338913C",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Meditação", "Respiração", "Calma"],
    beneficios: ["Comece a meditar sem complicação.", "Encontre calma no dia a dia."],
    demonstracao: false
  },
  {
    id: 88,
    titulo: "Aplicativos que Facilitam a Vida",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Tecnologia",
    descricao: "Apps úteis para organizar tarefas, finanças, estudos e saúde direto do celular.",
    imagem: "./Aplicativos que Facilitam a Vida.jpg",
    linkAfiliado: "https://go.hotmart.com/K109338945Y",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Aplicativos", "Celular", "Organização"],
    beneficios: ["Organize a vida pelo celular.", "Economize tempo todos os dias."],
    demonstracao: false
  },
  {
    id: 89,
    titulo: "Gratidão e Presença",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Desenvolvimento pessoal",
    descricao: "Práticas diárias de gratidão e atenção plena para viver o presente com mais leveza.",
    imagem: "./Gratidão e Presença.jpg",
    linkAfiliado: "https://go.hotmart.com/V109340203V",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Gratidão", "Presença", "Atenção plena"],
    beneficios: ["Cultive gratidão todos os dias.", "Esteja mais presente na vida."],
    demonstracao: false
  },
  {
    id: 90,
    titulo: "Impostos sem Pânico",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Finanças e investimentos",
    descricao: "Entenda os principais impostos do dia a dia e organize suas obrigações sem medo.",
    imagem: "./Impostos sem Pânico.jpg",
    linkAfiliado: "https://go.hotmart.com/E109340230U",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Impostos", "Organização", "Finanças"],
    beneficios: ["Entenda o que você paga.", "Organize prazos e documentos."],
    demonstracao: false
  },
  {
    id: 91,
    titulo: "Pinterest que Vende",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Marketing digital",
    descricao: "Use o Pinterest para atrair tráfego constante e vender produtos todos os dias.",
    imagem: "./Pinterest que Vende.jpg",
    linkAfiliado: "https://go.hotmart.com/B109340263S",
    precoOriginal: null,
    precoAtual: 34.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Pinterest", "Tráfego", "Vendas"],
    beneficios: ["Atraia visitas todos os dias.", "Crie pins que convertem."],
    demonstracao: false
  },
  {
    id: 92,
    titulo: "Delivery Lucrativo",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Empreendedorismo",
    descricao: "Monte ou melhore seu delivery: cardápio, precificação, operação e divulgação.",
    imagem: "./Delivery Lucrativo.jpg",
    linkAfiliado: "https://go.hotmart.com/N109340287M",
    precoOriginal: null,
    precoAtual: 34.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Delivery", "Comida", "Negócios"],
    beneficios: ["Organize a operação do delivery.", "Venda com margem saudável."],
    demonstracao: false
  },
  {
    id: 93,
    titulo: "Casa Organizada",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Produtividade",
    descricao: "Métodos simples para manter a casa em ordem sem passar o dia arrumando.",
    imagem: "./Casa Organizada.jpg",
    linkAfiliado: "https://go.hotmart.com/A109340305V",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Casa", "Organização", "Rotina"],
    beneficios: ["Mantenha a casa em ordem.", "Crie rotinas leves de limpeza."],
    demonstracao: false
  },
  {
    id: 94,
    titulo: "Postura e Alongamento",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Saúde e bem-estar",
    descricao: "Alongamentos e ajustes de postura para aliviar dores e cuidar do corpo no dia a dia.",
    imagem: "./Postura e Alongamento.jpg",
    linkAfiliado: "https://go.hotmart.com/F109340336J",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Postura", "Alongamento", "Saúde"],
    beneficios: ["Alivie tensões e dores.", "Melhore sua postura diária."],
    demonstracao: false
  },
  {
    id: 95,
    titulo: "Ciências para Curiosos",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Educação",
    descricao: "Curiosidades e explicações simples sobre o universo, a natureza e o corpo humano.",
    imagem: "./Ciências para Curiosos.jpg",
    linkAfiliado: "https://go.hotmart.com/P109340365G",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Ciência", "Curiosidades", "Natureza"],
    beneficios: ["Entenda o mundo ao redor.", "Aprenda de forma divertida."],
    demonstracao: false
  },
  {
    id: 96,
    titulo: "Lendas do Brasil",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Literatura",
    descricao: "As lendas mais conhecidas do folclore brasileiro recontadas de forma envolvente.",
    imagem: "./Lendas do Brasil.jpg",
    linkAfiliado: "https://go.hotmart.com/B109340390K",
    precoOriginal: null,
    precoAtual: 24.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Lendas", "Folclore", "Brasil"],
    beneficios: ["Conheça o folclore brasileiro.", "Histórias para todas as idades."],
    demonstracao: false
  },
  {
    id: 97,
    titulo: "Astrologia para Iniciantes",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Espiritualidade",
    descricao: "Signos, casas e planetas explicados para você ler seu mapa astral com confiança.",
    imagem: "./Astrologia para Iniciantes.jpg",
    linkAfiliado: "https://go.hotmart.com/I109340420W",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Astrologia", "Signos", "Mapa astral"],
    beneficios: ["Entenda seu mapa astral.", "Conheça signos e planetas."],
    demonstracao: false
  },
  {
    id: 98,
    titulo: "Computador sem Medo",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Tecnologia",
    descricao: "Informática básica para perder o medo do computador e resolver tarefas do dia a dia.",
    imagem: "./Computador sem Medo.jpg",
    linkAfiliado: "https://go.hotmart.com/L109340460P",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Informática", "Computador", "Básico"],
    beneficios: ["Use o computador com confiança.", "Resolva tarefas do dia a dia."],
    demonstracao: false
  },
  {
    id: 99,
    titulo: "Falar em Público sem Travar",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Desenvolvimento pessoal",
    descricao: "Técnicas de preparo, respiração e presença para apresentar com confiança diante de qualquer plateia.",
    imagem: "./Falar em Público sem Travar.jpg",
    linkAfiliado: "https://go.hotmart.com/C109344338D",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Oratória", "Apresentação", "Confiança"],
    beneficios: ["Apresente sem travar.", "Controle o nervosismo."],
    demonstracao: false
  },
  {
    id: 100,
    titulo: "Consórcio Vale a Pena",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Finanças e investimentos",
    descricao: "Como o consórcio funciona, custos, prazos e quando ele realmente compensa para você.",
    imagem: "./Consórcio Vale a Pena.jpg",
    linkAfiliado: "https://go.hotmart.com/V109344377P",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Consórcio", "Finanças", "Planejamento"],
    beneficios: ["Entenda custos e prazos.", "Decida com clareza."],
    demonstracao: false
  },
  {
    id: 101,
    titulo: "Afiliados do Zero",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Marketing digital",
    descricao: "Primeiros passos para vender como afiliado: escolha de produtos, divulgação e primeiras comissões.",
    imagem: "./Afiliados do Zero.jpg",
    linkAfiliado: "https://go.hotmart.com/J109344428F",
    precoOriginal: null,
    precoAtual: 34.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Afiliados", "Vendas", "Marketing"],
    beneficios: ["Comece do zero absoluto.", "Faça suas primeiras comissões."],
    demonstracao: false
  },
  {
    id: 102,
    titulo: "Salão de Beleza Lucrativo",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Empreendedorismo",
    descricao: "Gestão, precificação e fidelização para transformar seu salão em um negócio lucrativo.",
    imagem: "./Salão de Beleza Lucrativo.jpg",
    linkAfiliado: "https://go.hotmart.com/Y109344460H",
    precoOriginal: null,
    precoAtual: 34.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Salão", "Beleza", "Gestão"],
    beneficios: ["Organize agenda e finanças.", "Fidelize suas clientes."],
    demonstracao: false
  },
  {
    id: 103,
    titulo: "Agenda que Funciona",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Produtividade",
    descricao: "Um método simples para planejar compromissos e tarefas sem viver apagando incêndios.",
    imagem: "./Agenda que Funciona.jpg",
    linkAfiliado: "https://go.hotmart.com/O109344503E",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Agenda", "Planejamento", "Rotina"],
    beneficios: ["Planeje dias realistas.", "Cumpra o que você agenda."],
    demonstracao: false
  },
  {
    id: 104,
    titulo: "Hidrate-se e Viva Melhor",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Saúde e bem-estar",
    descricao: "Por que a hidratação muda sua energia, pele e concentração, e como criar o hábito.",
    imagem: "./Hidrate-se e Viva Melhor.jpg",
    linkAfiliado: "https://go.hotmart.com/O109344543M",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Hidratação", "Água", "Saúde"],
    beneficios: ["Beba água com regularidade.", "Sinta mais energia no dia."],
    demonstracao: false
  },
  {
    id: 105,
    titulo: "Inglês para Viagem",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Educação",
    descricao: "Frases e vocabulário essenciais para viajar com segurança: aeroporto, hotel, restaurantes e passeios.",
    imagem: "./Inglês para Viagem.jpg",
    linkAfiliado: "https://go.hotmart.com/W109344576V",
    precoOriginal: null,
    precoAtual: 34.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Inglês", "Viagem", "Frases"],
    beneficios: ["Viaje sem medo de falar.", "Frases prontas para cada situação."],
    demonstracao: false
  },
  {
    id: 106,
    titulo: "Poemas de Amor e Saudade",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Literatura",
    descricao: "Poemas sensíveis sobre amor, ausência e a saudade que mora nas pequenas lembranças.",
    imagem: "./Poemas de Amor e Saudade.jpg",
    linkAfiliado: "https://go.hotmart.com/S109344619A",
    precoOriginal: null,
    precoAtual: 24.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Poemas", "Amor", "Saudade"],
    beneficios: ["Poemas para emocionar.", "Leitura curta e profunda."],
    demonstracao: false
  },
  {
    id: 107,
    titulo: "Reiki e Energia Vital",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Espiritualidade",
    descricao: "Fundamentos do reiki e práticas de harmonização da energia vital para bem-estar.",
    imagem: "./Reiki e Energia Vital.jpg",
    linkAfiliado: "https://go.hotmart.com/J109344666W",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Reiki", "Energia", "Harmonização"],
    beneficios: ["Conheça os fundamentos do reiki.", "Práticas de equilíbrio energético."],
    demonstracao: false
  },
  {
    id: 108,
    titulo: "Robótica e Programação para Iniciantes",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Tecnologia",
    descricao: "Primeiros passos em lógica, programação e robótica de forma simples e divertida.",
    imagem: "./Robótica e Programação para Iniciantes.jpg",
    linkAfiliado: "https://go.hotmart.com/D109344715X",
    precoOriginal: null,
    precoAtual: 34.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Robótica", "Programação", "Lógica"],
    beneficios: ["Aprenda lógica brincando.", "Dê os primeiros passos em código."],
    demonstracao: false
  },
  {
    id: 109,
    titulo: "Liderança no Dia a Dia",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Desenvolvimento pessoal",
    descricao: "Atitudes práticas para liderar pessoas com clareza, respeito e exemplo no cotidiano.",
    imagem: "./Liderança no Dia a Dia.jpg",
    linkAfiliado: "https://go.hotmart.com/N109346000G",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Liderança", "Equipe", "Gestão de pessoas"],
    beneficios: ["Lidere pelo exemplo.", "Comunique com clareza."],
    demonstracao: false
  },
  {
    id: 110,
    titulo: "Financiamento sem Armadilha",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Finanças e investimentos",
    descricao: "Compare taxas, prazos e custo total antes de financiar casa, carro ou qualquer bem.",
    imagem: "./Financiamento sem Armadilha.jpg",
    linkAfiliado: "https://go.hotmart.com/U109346057X",
    precoOriginal: null,
    precoAtual: 34.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Financiamento", "Juros", "Finanças"],
    beneficios: ["Compare o custo total.", "Evite armadilhas contratuais."],
    demonstracao: false
  },
  {
    id: 111,
    titulo: "Lançamento Digital",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Marketing digital",
    descricao: "Estratégia completa para lançar produtos digitais: audiência, oferta, conteúdo e vendas.",
    imagem: "./Lançamento Digital.jpg",
    linkAfiliado: "https://go.hotmart.com/Q109346103I",
    precoOriginal: null,
    precoAtual: 39.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Lançamento", "Marketing", "Produtos digitais"],
    beneficios: ["Planeje seu lançamento.", "Venda com estratégia."],
    demonstracao: false
  },
  {
    id: 112,
    titulo: "Barbearia Lucrativa",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Empreendedorismo",
    descricao: "Gestão, precificação e fidelização para sua barbearia lucrar todos os meses.",
    imagem: "./Barbearia Lucrativa.jpg",
    linkAfiliado: "https://go.hotmart.com/J109346147E",
    precoOriginal: null,
    precoAtual: 34.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Barbearia", "Gestão", "Clientes"],
    beneficios: ["Organize agenda e caixa.", "Fidelize seus clientes."],
    demonstracao: false
  },
  {
    id: 113,
    titulo: "Detox Digital",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Produtividade",
    descricao: "Reduza o tempo de tela, recupere foco e use a tecnologia a seu favor.",
    imagem: "./Detox Digital.jpg",
    linkAfiliado: "https://go.hotmart.com/X109346174R",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Celular", "Foco", "Hábitos"],
    beneficios: ["Diminua distrações digitais.", "Recupere seu tempo e foco."],
    demonstracao: false
  },
  {
    id: 114,
    titulo: "Yoga para Todos",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Saúde e bem-estar",
    descricao: "Posturas e respirações de yoga para iniciantes, para corpo e mente em equilíbrio.",
    imagem: "./Yoga para Todos.jpg",
    linkAfiliado: "https://go.hotmart.com/O109346211J",
    precoOriginal: null,
    precoAtual: 34.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Yoga", "Respiração", "Equilíbrio"],
    beneficios: ["Pratique em casa com segurança.", "Ganhe flexibilidade e calma."],
    demonstracao: false
  },
  {
    id: 115,
    titulo: "Literatura Brasileira Essencial",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Educação",
    descricao: "Autores, obras e movimentos fundamentais da literatura brasileira explicados com clareza.",
    imagem: "./Literatura Brasileira Essencial.jpg",
    linkAfiliado: "https://go.hotmart.com/H109346262O",
    precoOriginal: null,
    precoAtual: 34.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Literatura", "Brasil", "Autores"],
    beneficios: ["Conheça os grandes autores.", "Entenda os movimentos literários."],
    demonstracao: false
  },
  {
    id: 116,
    titulo: "Contos de Terror Leve",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Literatura",
    descricao: "Histórias de arrepiar na medida certa: suspense, mistério e finais surpreendentes.",
    imagem: "./Contos de Terror Leve.jpg",
    linkAfiliado: "https://go.hotmart.com/P109346331P",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Terror", "Suspense", "Contos"],
    beneficios: ["Arrepios sem exagero.", "Histórias curtas e envolventes."],
    demonstracao: false
  },
  {
    id: 117,
    titulo: "Feng Shui para o Lar",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Espiritualidade",
    descricao: "Harmonize os ambientes da sua casa com princípios simples de feng shui.",
    imagem: "./Feng Shui para o Lar.jpg",
    linkAfiliado: "https://go.hotmart.com/W109346365X",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Feng shui", "Casa", "Harmonia"],
    beneficios: ["Harmonize cada ambiente.", "Sinta a casa mais leve."],
    demonstracao: false
  },
  {
    id: 118,
    titulo: "Edição de Vídeo no Celular",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Tecnologia",
    descricao: "Cortes, legendas, áudio e efeitos para editar vídeos profissionais direto do celular.",
    imagem: "./Edição de Vídeo no Celular.jpg",
    linkAfiliado: "https://go.hotmart.com/Q109346392V",
    precoOriginal: null,
    precoAtual: 34.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Vídeo", "Edição", "Celular"],
    beneficios: ["Edite vídeos com qualidade.", "Publique com mais rapidez."],
    demonstracao: false
  },
  {
    id: 119,
    titulo: "Resiliência na Prática",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Desenvolvimento pessoal",
    descricao: "Como atravessar dificuldades, aprender com os tropeços e seguir em frente com força.",
    imagem: "./Resiliência na Prática.jpg",
    linkAfiliado: "https://go.hotmart.com/I109347344F",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Resiliência", "Superação", "Força"],
    beneficios: ["Enfrente fases difíceis.", "Recomece com mais confiança."],
    demonstracao: false
  },
  {
    id: 120,
    titulo: "Ouro e Prata para Iniciantes",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Finanças e investimentos",
    descricao: "Como funcionam ouro e prata como investimento e proteção de patrimônio.",
    imagem: "./Ouro e Prata para Iniciantes.jpg",
    linkAfiliado: "https://go.hotmart.com/N109347375R",
    precoOriginal: null,
    precoAtual: 34.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Ouro", "Prata", "Investimentos"],
    beneficios: ["Entenda metais preciosos.", "Proteja parte do patrimônio."],
    demonstracao: false
  },
  {
    id: 121,
    titulo: "Tráfego Pago sem Desperdício",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Marketing digital",
    descricao: "Anúncios online com estratégia: segmentação, testes e orçamento sob controle.",
    imagem: "./Tráfego Pago sem Desperdício.jpg",
    linkAfiliado: "https://go.hotmart.com/I109347405J",
    precoOriginal: null,
    precoAtual: 39.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Tráfego pago", "Anúncios", "Marketing"],
    beneficios: ["Anuncie sem desperdiçar verba.", "Teste e otimize campanhas."],
    demonstracao: false
  },
  {
    id: 122,
    titulo: "Oficina Mecânica Lucrativa",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Empreendedorismo",
    descricao: "Gestão, precificação e fidelização para sua oficina mecânica lucrar com constância.",
    imagem: "./Oficina Mecânica Lucrativa.jpg",
    linkAfiliado: "https://go.hotmart.com/R109347435P",
    precoOriginal: null,
    precoAtual: 34.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Oficina", "Mecânica", "Gestão"],
    beneficios: ["Organize serviços e caixa.", "Fidelize seus clientes."],
    demonstracao: false
  },
  {
    id: 123,
    titulo: "Escritório em Casa",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Produtividade",
    descricao: "Monte um espaço de trabalho em casa produtivo, confortável e sem distrações.",
    imagem: "./Escritório em Casa.jpg",
    linkAfiliado: "https://go.hotmart.com/I109347467W",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Home office", "Trabalho", "Organização"],
    beneficios: ["Trabalhe melhor em casa.", "Separe vida pessoal e trabalho."],
    demonstracao: false
  },
  {
    id: 124,
    titulo: "Corrida para Iniciantes",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Saúde e bem-estar",
    descricao: "Do primeiro trote aos 5 km: treino, respiração e cuidados para começar a correr.",
    imagem: "./Corrida para Iniciantes.jpg",
    linkAfiliado: "https://go.hotmart.com/E109347505S",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Corrida", "Treino", "Saúde"],
    beneficios: ["Comece a correr com segurança.", "Evolua semana a semana."],
    demonstracao: false
  },
  {
    id: 125,
    titulo: "Filosofia para o Dia a Dia",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Educação",
    descricao: "Ideias dos grandes filósofos aplicadas às decisões e perguntas da vida cotidiana.",
    imagem: "./Filosofia para o Dia a Dia.jpg",
    linkAfiliado: "https://go.hotmart.com/A109347535B",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Filosofia", "Reflexão", "Vida"],
    beneficios: ["Pense com mais profundidade.", "Decida com mais sabedoria."],
    demonstracao: false
  },
  {
    id: 126,
    titulo: "Contos de Ficção Científica",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Literatura",
    descricao: "Histórias de futuros possíveis, tecnologia e humanidade em contos envolventes.",
    imagem: "./Contos de Ficção Científica.jpg",
    linkAfiliado: "https://go.hotmart.com/Q109347577C",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Ficção científica", "Futuro", "Contos"],
    beneficios: ["Viagens a futuros imaginados.", "Histórias curtas e instigantes."],
    demonstracao: false
  },
  {
    id: 127,
    titulo: "Runas e Símbolos",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Espiritualidade",
    descricao: "História e significados das runas e de símbolos ancestrais de proteção e sabedoria.",
    imagem: "./Runas e Símbolos.jpg",
    linkAfiliado: "https://go.hotmart.com/I109347623Q",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Runas", "Símbolos", "Ancestralidade"],
    beneficios: ["Conheça as runas antigas.", "Entenda símbolos e significados."],
    demonstracao: false
  },
  {
    id: 128,
    titulo: "Planilha de Orçamento Passo a Passo",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Tecnologia",
    descricao: "Monte sua planilha de orçamento do zero e acompanhe receitas e despesas com clareza.",
    imagem: "./Planilha de Orçamento Passo a Passo.jpg",
    linkAfiliado: "https://go.hotmart.com/F109347663I",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Planilha", "Orçamento", "Finanças"],
    beneficios: ["Controle receitas e despesas.", "Veja seu dinheiro com clareza."],
    demonstracao: false
  },
  {
    id: 129,
    titulo: "Inteligência Social",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Desenvolvimento pessoal",
    descricao: "Entenda pessoas, construa relações saudáveis e se comunique com empatia e clareza.",
    imagem: "./Inteligência Social.jpg",
    linkAfiliado: "https://go.hotmart.com/V109349193G",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Relações", "Empatia", "Comunicação"],
    beneficios: ["Relacione-se melhor.", "Entenda emoções e sinais."],
    demonstracao: false
  },
  {
    id: 130,
    titulo: "Fundos Imobiliários na Prática",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Finanças e investimentos",
    descricao: "Como investir em fundos imobiliários, receber rendimentos e montar sua carteira.",
    imagem: "./Fundos Imobiliários na Prática.jpg",
    linkAfiliado: "https://go.hotmart.com/L109349224T",
    precoOriginal: null,
    precoAtual: 39.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["FIIs", "Investimentos", "Renda"],
    beneficios: ["Comece nos fundos imobiliários.", "Receba rendimentos mensais."],
    demonstracao: false
  },
  {
    id: 131,
    titulo: "SEO para Pequenos Negócios",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Marketing digital",
    descricao: "Apareça no Google sem gastar com anúncios: SEO local e de conteúdo para pequenos negócios.",
    imagem: "./SEO para Pequenos Negócios.jpg",
    linkAfiliado: "https://go.hotmart.com/Y109349273D",
    precoOriginal: null,
    precoAtual: 34.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["SEO", "Google", "Negócios locais"],
    beneficios: ["Seja encontrado no Google.", "Atraia clientes da sua região."],
    demonstracao: false
  },
  {
    id: 132,
    titulo: "Padaria e Confeitaria Lucrativa",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Empreendedorismo",
    descricao: "Custos, precificação, produção e vendas para padarias e confeitarias lucrarem.",
    imagem: "./Padaria e Confeitaria Lucrativa.jpg",
    linkAfiliado: "https://go.hotmart.com/S109349299L",
    precoOriginal: null,
    precoAtual: 34.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Padaria", "Confeitaria", "Gestão"],
    beneficios: ["Controle custos e produção.", "Venda com margem saudável."],
    demonstracao: false
  },
  {
    id: 133,
    titulo: "Estudos em Casa",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Produtividade",
    descricao: "Rotina, ambiente e técnicas para estudar em casa com foco e constância.",
    imagem: "./Estudos em Casa.jpg",
    linkAfiliado: "https://go.hotmart.com/F109349324V",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Estudos", "Foco", "Rotina"],
    beneficios: ["Estude com constância.", "Monte seu canto de estudos."],
    demonstracao: false
  },
  {
    id: 134,
    titulo: "Musculação em Casa",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Saúde e bem-estar",
    descricao: "Treinos de força em casa com o peso do corpo e poucos equipamentos.",
    imagem: "./Musculação em Casa.jpg",
    linkAfiliado: "https://go.hotmart.com/K109349348Y",
    precoOriginal: null,
    precoAtual: 34.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Musculação", "Treino em casa", "Força"],
    beneficios: ["Ganhe força em casa.", "Treine com segurança."],
    demonstracao: false
  },
  {
    id: 135,
    titulo: "Arte para Todos",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Educação",
    descricao: "Um passeio acessível pela história da arte e pelas obras que mudaram o mundo.",
    imagem: "./Arte para Todos.jpg",
    linkAfiliado: "https://go.hotmart.com/N109349388T",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Arte", "História", "Cultura"],
    beneficios: ["Entenda grandes obras.", "Aprecie arte com novos olhos."],
    demonstracao: false
  },
  {
    id: 136,
    titulo: "Aventuras no Sertão",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Literatura",
    descricao: "Histórias de coragem, paisagens e personagens inesquecíveis do sertão brasileiro.",
    imagem: "./Aventuras no Sertão.jpg",
    linkAfiliado: "https://go.hotmart.com/S109349435X",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Sertão", "Aventura", "Brasil"],
    beneficios: ["Aventuras cheias de coragem.", "Um retrato do sertão."],
    demonstracao: false
  },
  {
    id: 137,
    titulo: "Oráculos e Cartas",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Espiritualidade",
    descricao: "Conheça diferentes oráculos e cartas e como usá-los para reflexão e autoconhecimento.",
    imagem: "./Oráculos e Cartas.jpg",
    linkAfiliado: "https://go.hotmart.com/D109349472J",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Oráculos", "Cartas", "Autoconhecimento"],
    beneficios: ["Conheça os principais oráculos.", "Reflita com as cartas."],
    demonstracao: false
  },
  {
    id: 138,
    titulo: "Segurança no Celular",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Tecnologia",
    descricao: "Proteja seu celular contra golpes, roubos de dados e aplicativos maliciosos.",
    imagem: "./Segurança no Celular.jpg",
    linkAfiliado: "https://go.hotmart.com/H109349512H",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Celular", "Segurança", "Golpes"],
    beneficios: ["Evite golpes pelo celular.", "Proteja seus dados e contas."],
    demonstracao: false
  },
  {
    id: 139,
    titulo: "Perdão e Recomeço",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Desenvolvimento pessoal",
    descricao: "Como perdoar a si e aos outros, soltar o passado e recomeçar com leveza.",
    imagem: "./Perdão e Recomeço.jpg",
    linkAfiliado: "https://go.hotmart.com/A109350724F",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Perdão", "Recomeço", "Cura"],
    beneficios: ["Solte mágoas antigas.", "Recomece com leveza."],
    demonstracao: false
  },
  {
    id: 140,
    titulo: "Previdência Privada sem Confusão",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Finanças e investimentos",
    descricao: "PGBL, VGBL, taxas e tributação explicados para você escolher sua previdência.",
    imagem: "./Previdência Privada sem Confusão.jpg",
    linkAfiliado: "https://go.hotmart.com/P109350762L",
    precoOriginal: null,
    precoAtual: 34.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Previdência", "Aposentadoria", "Investimentos"],
    beneficios: ["Entenda PGBL e VGBL.", "Evite taxas abusivas."],
    demonstracao: false
  },
  {
    id: 141,
    titulo: "Comunidade que Vende",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Marketing digital",
    descricao: "Crie e gerencie uma comunidade engajada que compra, indica e fortalece sua marca.",
    imagem: "./Comunidade que Vende.jpg",
    linkAfiliado: "https://go.hotmart.com/H109350819J",
    precoOriginal: null,
    precoAtual: 34.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Comunidade", "Engajamento", "Marketing"],
    beneficios: ["Engaje seus seguidores.", "Venda para sua comunidade."],
    demonstracao: false
  },
  {
    id: 142,
    titulo: "Marmitas Lucrativas",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Empreendedorismo",
    descricao: "Cardápio, custos, produção e vendas para lucrar com marmitas saudáveis e caseiras.",
    imagem: "./Marmitas Lucrativas.jpg",
    linkAfiliado: "https://go.hotmart.com/A109350852D",
    precoOriginal: null,
    precoAtual: 34.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Marmitas", "Comida", "Negócios"],
    beneficios: ["Monte um cardápio lucrativo.", "Organize produção e entregas."],
    demonstracao: false
  },
  {
    id: 143,
    titulo: "Foco nos Estudos",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Produtividade",
    descricao: "Técnicas de concentração e revisão para estudar melhor em menos tempo.",
    imagem: "./Foco nos Estudos.jpg",
    linkAfiliado: "https://go.hotmart.com/O109350893Q",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Estudos", "Concentração", "Revisão"],
    beneficios: ["Concentre-se de verdade.", "Revise com método."],
    demonstracao: false
  },
  {
    id: 144,
    titulo: "Dança e Movimento",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Saúde e bem-estar",
    descricao: "Movimente o corpo com alegria: dança, ritmo e bem-estar para todas as idades.",
    imagem: "./Dança e Movimento.jpg",
    linkAfiliado: "https://go.hotmart.com/M109350931S",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Dança", "Movimento", "Alegria"],
    beneficios: ["Mexa o corpo com prazer.", "Melhore humor e disposição."],
    demonstracao: false
  },
  {
    id: 145,
    titulo: "Música para Iniciantes",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Educação",
    descricao: "Ritmo, notas e primeiros acordes para começar sua jornada musical sem medo.",
    imagem: "./Música para Iniciantes.jpg",
    linkAfiliado: "https://go.hotmart.com/N109350969Q",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Música", "Ritmo", "Instrumentos"],
    beneficios: ["Entenda notas e ritmo.", "Toque suas primeiras músicas."],
    demonstracao: false
  },
  {
    id: 146,
    titulo: "Contos do Mar",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Literatura",
    descricao: "Histórias de pescadores, viagens e mistérios embaladas pelas ondas do mar.",
    imagem: "./Contos do Mar.jpg",
    linkAfiliado: "https://go.hotmart.com/Y109351019I",
    precoOriginal: null,
    precoAtual: 24.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Mar", "Contos", "Aventura"],
    beneficios: ["Histórias com cheiro de mar.", "Leitura leve e envolvente."],
    demonstracao: false
  },
  {
    id: 147,
    titulo: "Anjos e Proteção",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Espiritualidade",
    descricao: "Conheça os anjos, suas mensagens e práticas de proteção e conexão espiritual.",
    imagem: "./Anjos e Proteção.jpg",
    linkAfiliado: "https://go.hotmart.com/V109351050K",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Anjos", "Proteção", "Fé"],
    beneficios: ["Conheça os anjos guardiões.", "Fortaleça sua proteção espiritual."],
    demonstracao: false
  },
  {
    id: 148,
    titulo: "Nuvem e Backup sem Medo",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Tecnologia",
    descricao: "Guarde fotos e arquivos na nuvem com segurança e nunca mais perca seus dados.",
    imagem: "./Nuvem e Backup sem Medo.jpg",
    linkAfiliado: "https://go.hotmart.com/R109351077H",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["Nuvem", "Backup", "Arquivos"],
    beneficios: ["Proteja fotos e documentos.", "Acesse arquivos de qualquer lugar."],
    demonstracao: false
  },
  {
    id: 149,
    titulo: "Paciência e Calma",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Desenvolvimento pessoal",
    descricao: "Práticas simples para desenvolver paciência, serenidade e equilíbrio diante dos desafios do dia a dia.",
    imagem: "./Paciência e Calma.jpg",
    linkAfiliado: "https://go.hotmart.com/M109352111T",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["paciência", "calma", "equilíbrio"],
    beneficios: ["Mais serenidade no cotidiano", "Estratégias para lidar com a ansiedade"],
    demonstracao: false
  },
  {
    id: 150,
    titulo: "Cripto sem Ilusão",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Finanças e investimentos",
    descricao: "Um olhar realista sobre criptomoedas, seus riscos, oportunidades e cuidados essenciais para iniciantes.",
    imagem: "./Cripto sem Ilusão.jpg",
    linkAfiliado: "https://go.hotmart.com/J109352145E",
    precoOriginal: null,
    precoAtual: 34.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["criptomoedas", "investimentos", "riscos"],
    beneficios: ["Entenda o mercado cripto sem promessas milagrosas", "Cuidados para proteger seu dinheiro"],
    demonstracao: false
  },
  {
    id: 151,
    titulo: "Facebook que Vende",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Marketing digital",
    descricao: "Estratégias práticas para usar o Facebook na divulgação de produtos e na conquista de clientes.",
    imagem: "./Facebook que Vende.jpg",
    linkAfiliado: "https://go.hotmart.com/U109352188K",
    precoOriginal: null,
    precoAtual: 34.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["facebook", "marketing", "vendas"],
    beneficios: ["Conteúdo que gera engajamento", "Técnicas para transformar seguidores em clientes"],
    demonstracao: false
  },
  {
    id: 152,
    titulo: "Pet Shop Lucrativo",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Empreendedorismo",
    descricao: "Orientações para montar e administrar um pet shop com bons serviços, clientes fiéis e lucro consistente.",
    imagem: "./Pet Shop Lucrativo.jpg",
    linkAfiliado: "https://go.hotmart.com/V109352221R",
    precoOriginal: null,
    precoAtual: 34.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["pet shop", "negócios", "empreendedorismo"],
    beneficios: ["Estrutura e serviços mais rentáveis", "Fidelização de tutores e pets"],
    demonstracao: false
  },
  {
    id: 153,
    titulo: "Revisão Semanal",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Produtividade",
    descricao: "Um método simples de revisão semanal para organizar tarefas, prioridades e metas com clareza.",
    imagem: "./Revisão Semanal.jpg",
    linkAfiliado: "https://go.hotmart.com/K109352258G",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["organização", "planejamento", "produtividade"],
    beneficios: ["Semana planejada em poucos minutos", "Menos esquecimentos e retrabalho"],
    demonstracao: false
  },
  {
    id: 154,
    titulo: "Receitas Saudáveis de Panela",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Saúde e bem-estar",
    descricao: "Receitas práticas e nutritivas feitas na panela para refeições saborosas no dia a dia.",
    imagem: "./Receitas Saudáveis de Panela.jpg",
    linkAfiliado: "https://go.hotmart.com/T109352293W",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["receitas", "alimentação saudável", "panela"],
    beneficios: ["Pratos nutritivos e econômicos", "Preparo simples para a rotina"],
    demonstracao: false
  },
  {
    id: 155,
    titulo: "Espanhol para Iniciantes",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Educação",
    descricao: "Os primeiros passos no espanhol com vocabulário, frases úteis e prática para conversação básica.",
    imagem: "./Espanhol para Iniciantes.jpg",
    linkAfiliado: "https://go.hotmart.com/V109352338V",
    precoOriginal: null,
    precoAtual: 34.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["espanhol", "idiomas", "iniciantes"],
    beneficios: ["Frases essenciais para o dia a dia", "Base sólida para continuar aprendendo"],
    demonstracao: false
  },
  {
    id: 156,
    titulo: "Crônicas de Viagem",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Literatura",
    descricao: "Crônicas envolventes sobre lugares, encontros e descobertas que transformam quem viaja.",
    imagem: "./Crônicas de Viagem.jpg",
    linkAfiliado: "https://go.hotmart.com/S109352376H",
    precoOriginal: null,
    precoAtual: 24.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["crônicas", "viagem", "literatura"],
    beneficios: ["Leitura leve e inspiradora", "Histórias de lugares e pessoas"],
    demonstracao: false
  },
  {
    id: 157,
    titulo: "Pedras e Proteção",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Espiritualidade",
    descricao: "Conheça pedras e cristais associados à proteção, ao equilíbrio e ao bem-estar energético.",
    imagem: "./Pedras e Proteção.jpg",
    linkAfiliado: "https://go.hotmart.com/Q109352426J",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["pedras", "cristais", "proteção"],
    beneficios: ["Guia das principais pedras protetoras", "Usos e cuidados no dia a dia"],
    demonstracao: false
  },
  {
    id: 158,
    titulo: "Impressora e Documentos em Casa",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Tecnologia",
    descricao: "Aprenda a usar a impressora doméstica e organizar documentos com praticidade e segurança.",
    imagem: "./Impressora e Documentos em Casa.jpg",
    linkAfiliado: "https://go.hotmart.com/W109352476I",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["impressora", "documentos", "tecnologia"],
    beneficios: ["Impressões sem complicação", "Documentos organizados e seguros"],
    demonstracao: false
  },
  {
    id: 159,
    titulo: "Criatividade Desbloqueada",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Desenvolvimento pessoal",
    descricao: "Exercícios e práticas para destravar ideias, vencer bloqueios e criar com mais liberdade.",
    imagem: "./Criatividade Desbloqueada.jpg",
    linkAfiliado: "https://go.hotmart.com/X109353453O",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["criatividade", "ideias", "inspiração"],
    beneficios: ["Desbloqueie seu processo criativo", "Gere ideias com mais facilidade"],
    demonstracao: false
  },
  {
    id: 160,
    titulo: "Tesouro Direto na Prática",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Finanças e investimentos",
    descricao: "Como investir no Tesouro Direto com segurança, entendendo títulos, prazos e rentabilidade.",
    imagem: "./Tesouro Direto na Prática.jpg",
    linkAfiliado: "https://go.hotmart.com/S109353482O",
    precoOriginal: null,
    precoAtual: 34.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["tesouro direto", "investimentos", "renda fixa"],
    beneficios: ["Escolha o título ideal para seu objetivo", "Invista com segurança e constância"],
    demonstracao: false
  },
  {
    id: 161,
    titulo: "WhatsApp Business que Vende",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Marketing digital",
    descricao: "Catálogo, mensagens rápidas e atendimento profissional para vender mais pelo WhatsApp Business.",
    imagem: "./WhatsApp Business que Vende.jpg",
    linkAfiliado: "https://go.hotmart.com/H109353523C",
    precoOriginal: null,
    precoAtual: 34.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["whatsapp business", "vendas", "atendimento"],
    beneficios: ["Organize catálogo e pedidos", "Atenda com rapidez e profissionalismo"],
    demonstracao: false
  },
  {
    id: 162,
    titulo: "Loja de Roupas Lucrativa",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Empreendedorismo",
    descricao: "Compra, precificação, vitrine e vendas para sua loja de roupas lucrar todos os meses.",
    imagem: "./Loja de Roupas Lucrativa.jpg",
    linkAfiliado: "https://go.hotmart.com/S109353566X",
    precoOriginal: null,
    precoAtual: 34.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["loja de roupas", "moda", "vendas"],
    beneficios: ["Compre peças que giram", "Precifique com margem saudável"],
    demonstracao: false
  },
  {
    id: 163,
    titulo: "Manhã Produtiva",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Produtividade",
    descricao: "Uma rotina matinal simples para começar o dia com energia, foco e clareza.",
    imagem: "./Manhã Produtiva.jpg",
    linkAfiliado: "https://go.hotmart.com/W109353596G",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["manhã", "rotina", "produtividade"],
    beneficios: ["Comece o dia com disposição", "Priorize o que importa logo cedo"],
    demonstracao: false
  },
  {
    id: 164,
    titulo: "Chás e Bem-Estar",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Saúde e bem-estar",
    descricao: "Chás e infusões para relaxar, digestão e bem-estar, com preparo e cuidados essenciais.",
    imagem: "./Chás e Bem-Estar.jpg",
    linkAfiliado: "https://go.hotmart.com/T109353635H",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["chás", "bem-estar", "relaxamento"],
    beneficios: ["Escolha o chá para cada momento", "Preparo correto e seguro"],
    demonstracao: false
  },
  {
    id: 165,
    titulo: "Francês para Iniciantes",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Educação",
    descricao: "Primeiros passos no francês com vocabulário, pronúncia e frases úteis do dia a dia.",
    imagem: "./Francês para Iniciantes.jpg",
    linkAfiliado: "https://go.hotmart.com/Q109353673B",
    precoOriginal: null,
    precoAtual: 34.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["francês", "idiomas", "iniciantes"],
    beneficios: ["Frases essenciais para conversar", "Base para continuar aprendendo"],
    demonstracao: false
  },
  {
    id: 166,
    titulo: "Contos da Cidade",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Literatura",
    descricao: "Histórias urbanas sobre encontros, sonhos e a vida que pulsa nas ruas da cidade.",
    imagem: "./Contos da Cidade.jpg",
    linkAfiliado: "https://go.hotmart.com/N109353704L",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["contos", "cidade", "literatura"],
    beneficios: ["Histórias curtas e envolventes", "Personagens que ficam na memória"],
    demonstracao: false
  },
  {
    id: 167,
    titulo: "Incensos e Aromas",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Espiritualidade",
    descricao: "Aromas, incensos e defumações para harmonizar ambientes e renovar as energias do lar.",
    imagem: "./Incensos e Aromas.jpg",
    linkAfiliado: "https://go.hotmart.com/V109353733Q",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["incensos", "aromas", "harmonia"],
    beneficios: ["Escolha aromas para cada intenção", "Ambientes mais leves e acolhedores"],
    demonstracao: false
  },
  {
    id: 168,
    titulo: "Inteligência Artificial no Trabalho",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Tecnologia",
    descricao: "Use ferramentas de inteligência artificial para produzir mais, organizar tarefas e ganhar tempo.",
    imagem: "./Inteligência Artificial no Trabalho.jpg",
    linkAfiliado: "https://go.hotmart.com/Q109353763T",
    precoOriginal: null,
    precoAtual: 34.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["inteligência artificial", "trabalho", "produtividade"],
    beneficios: ["Automatize tarefas repetitivas", "Trabalhe com mais rapidez e qualidade"],
    demonstracao: false
  },
  {
    id: 169,
    titulo: "Humor e Leveza",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Desenvolvimento pessoal",
    descricao: "Como usar o bom humor para enfrentar a rotina com leveza, resiliência e boas relações.",
    imagem: "./Humor e Leveza.jpg",
    linkAfiliado: "https://go.hotmart.com/N109354486Y",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["humor", "leveza", "bem-estar"],
    beneficios: ["Dias mais leves e positivos", "Relações mais agradáveis"],
    demonstracao: false
  },
  {
    id: 170,
    titulo: "Dólar para Iniciantes",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Finanças e investimentos",
    descricao: "Entenda a moeda americana, a cotação e as formas seguras de comprar e guardar dólares.",
    imagem: "./Dólar para Iniciantes.jpg",
    linkAfiliado: "https://go.hotmart.com/Q109354514R",
    precoOriginal: null,
    precoAtual: 34.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["dólar", "câmbio", "investimentos"],
    beneficios: ["Compre dólares sem pagar caro", "Proteja parte do seu patrimônio"],
    demonstracao: false
  },
  {
    id: 171,
    titulo: "Google Meu Negócio que Vende",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Marketing digital",
    descricao: "Apareça nas buscas e no mapa da sua cidade com um perfil completo que atrai clientes.",
    imagem: "./Google Meu Negócio que Vende.jpg",
    linkAfiliado: "https://go.hotmart.com/L109354543S",
    precoOriginal: null,
    precoAtual: 34.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["google", "negócio local", "marketing"],
    beneficios: ["Mais visibilidade nas buscas", "Avaliações que geram confiança"],
    demonstracao: false
  },
  {
    id: 172,
    titulo: "Loja de Variedades Lucrativa",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Empreendedorismo",
    descricao: "Mix de produtos, fornecedores e precificação para sua loja de variedades lucrar sempre.",
    imagem: "./Loja de Variedades Lucrativa.jpg",
    linkAfiliado: "https://go.hotmart.com/D109354580X",
    precoOriginal: null,
    precoAtual: 34.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["loja de variedades", "comércio", "vendas"],
    beneficios: ["Produtos de giro rápido", "Margem saudável em cada venda"],
    demonstracao: false
  },
  {
    id: 173,
    titulo: "Noite Tranquila",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Produtividade",
    descricao: "Rituais noturnos simples para encerrar o dia, descansar bem e acordar renovado.",
    imagem: "./Noite Tranquila.jpg",
    linkAfiliado: "https://go.hotmart.com/A109354601P",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["noite", "descanso", "rotina"],
    beneficios: ["Sono mais profundo", "Manhãs com mais energia"],
    demonstracao: false
  },
  {
    id: 174,
    titulo: "Receitas de Air Fryer Saudáveis 2",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Saúde e bem-estar",
    descricao: "Novas receitas saudáveis e práticas na air fryer para variar o cardápio sem sair da dieta.",
    imagem: "./Receitas de Air Fryer Saudáveis 2.jpg",
    linkAfiliado: "https://go.hotmart.com/I109354632Y",
    precoOriginal: null,
    precoAtual: 34.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["air fryer", "receitas saudáveis", "alimentação"],
    beneficios: ["Pratos leves e saborosos", "Preparo rápido e sem fritura"],
    demonstracao: false
  },
  {
    id: 175,
    titulo: "Italiano para Iniciantes",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Educação",
    descricao: "Primeiros passos no italiano com vocabulário, pronúncia e frases úteis para viajar e conversar.",
    imagem: "./Italiano para Iniciantes.jpg",
    linkAfiliado: "https://go.hotmart.com/G109354670G",
    precoOriginal: null,
    precoAtual: 34.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["italiano", "idiomas", "iniciantes"],
    beneficios: ["Frases essenciais do dia a dia", "Base para continuar aprendendo"],
    demonstracao: false
  },
  {
    id: 176,
    titulo: "Poesias do Campo",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Literatura",
    descricao: "Poemas sobre a natureza, a vida simples e a beleza serena do campo brasileiro.",
    imagem: "./Poesias do Campo.jpg",
    linkAfiliado: "https://go.hotmart.com/E109354705F",
    precoOriginal: null,
    precoAtual: 24.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["poesia", "campo", "natureza"],
    beneficios: ["Leitura calma e inspiradora", "Versos que celebram a simplicidade"],
    demonstracao: false
  },
  {
    id: 177,
    titulo: "Velas e Intenções",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Espiritualidade",
    descricao: "Cores, significados e rituais com velas para focar intenções e harmonizar o ambiente.",
    imagem: "./Velas e Intenções.jpg",
    linkAfiliado: "https://go.hotmart.com/R109354736V",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["velas", "intenções", "espiritualidade"],
    beneficios: ["Escolha a vela para cada intenção", "Rituais simples e seguros"],
    demonstracao: false
  },
  {
    id: 178,
    titulo: "Redes Sociais sem Vício",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Tecnologia",
    descricao: "Estratégias para usar redes sociais com equilíbrio, sem perder tempo nem atenção.",
    imagem: "./Redes Sociais sem Vício.jpg",
    linkAfiliado: "https://go.hotmart.com/X109354762N",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["redes sociais", "equilíbrio digital", "atenção"],
    beneficios: ["Recupere horas do seu dia", "Use a tecnologia a seu favor"],
    demonstracao: false
  },
  {
    id: 179,
    titulo: "Amizades que Somam",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Desenvolvimento pessoal",
    descricao: "Como cultivar amizades verdadeiras, reconhecer relações tóxicas e criar laços que fortalecem.",
    imagem: "./Amizades que Somam.jpg",
    linkAfiliado: "https://go.hotmart.com/B109355421V",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["amizade", "relações", "confiança"],
    beneficios: ["Fortaleça amizades verdadeiras", "Afaste relações que drenam"],
    demonstracao: false
  },
  {
    id: 180,
    titulo: "Seguro de Vida sem Mistério",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Finanças e investimentos",
    descricao: "Coberturas, custos e como escolher um seguro de vida adequado para proteger sua família.",
    imagem: "./Seguro de Vida sem Mistério.jpg",
    linkAfiliado: "https://go.hotmart.com/E109355435R",
    precoOriginal: null,
    precoAtual: 34.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["seguro de vida", "proteção", "família"],
    beneficios: ["Entenda coberturas e carências", "Escolha sem pagar a mais"],
    demonstracao: false
  },
  {
    id: 181,
    titulo: "Influenciador Local",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Marketing digital",
    descricao: "Construa audiência na sua cidade e feche parcerias com comércios e marcas locais.",
    imagem: "./Influenciador Local.jpg",
    linkAfiliado: "https://go.hotmart.com/T109355450U",
    precoOriginal: null,
    precoAtual: 34.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["influenciador", "cidade", "parcerias"],
    beneficios: ["Cresça na sua região", "Monetize com negócios locais"],
    demonstracao: false
  },
  {
    id: 182,
    titulo: "Papelaria Lucrativa",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Empreendedorismo",
    descricao: "Mix de produtos, sazonalidade e precificação para sua papelaria lucrar o ano todo.",
    imagem: "./Papelaria Lucrativa.jpg",
    linkAfiliado: "https://go.hotmart.com/X109355464W",
    precoOriginal: null,
    precoAtual: 34.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["papelaria", "comércio", "vendas"],
    beneficios: ["Aproveite a volta às aulas", "Produtos de giro constante"],
    demonstracao: false
  },
  {
    id: 183,
    titulo: "Leitura Rápida e Compreensão",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Produtividade",
    descricao: "Técnicas para ler mais rápido sem perder a compreensão e reter o essencial.",
    imagem: "./Leitura Rápida e Compreensão.jpg",
    linkAfiliado: "https://go.hotmart.com/C109355482T",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["leitura", "compreensão", "estudos"],
    beneficios: ["Leia mais em menos tempo", "Retenha o que realmente importa"],
    demonstracao: false
  },
  {
    id: 184,
    titulo: "Alongamento para Idosos",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Saúde e bem-estar",
    descricao: "Alongamentos suaves e seguros para manter mobilidade, equilíbrio e autonomia na terceira idade.",
    imagem: "./Alongamento para Idosos.jpg",
    linkAfiliado: "https://go.hotmart.com/G109355505V",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["alongamento", "idosos", "mobilidade"],
    beneficios: ["Mais flexibilidade e equilíbrio", "Exercícios seguros em casa"],
    demonstracao: false
  },
  {
    id: 185,
    titulo: "Alemão para Iniciantes",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Educação",
    descricao: "Primeiros passos no alemão com vocabulário, pronúncia e frases úteis do dia a dia.",
    imagem: "./Alemão para Iniciantes.jpg",
    linkAfiliado: "https://go.hotmart.com/M109355528F",
    precoOriginal: null,
    precoAtual: 34.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["alemão", "idiomas", "iniciantes"],
    beneficios: ["Frases essenciais para conversar", "Base para continuar aprendendo"],
    demonstracao: false
  },
  {
    id: 186,
    titulo: "Contos de Inverno",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Literatura",
    descricao: "Histórias aconchegantes e reflexivas para os dias frios, entre lareiras e lembranças.",
    imagem: "./Contos de Inverno.jpg",
    linkAfiliado: "https://go.hotmart.com/M109355553T",
    precoOriginal: null,
    precoAtual: 24.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["contos", "inverno", "literatura"],
    beneficios: ["Leitura quente e acolhedora", "Histórias curtas e marcantes"],
    demonstracao: false
  },
  {
    id: 187,
    titulo: "Banhos e Ervas",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Espiritualidade",
    descricao: "Banhos de ervas para limpeza, proteção e renovação das energias, com preparo seguro.",
    imagem: "./Banhos e Ervas.jpg",
    linkAfiliado: "https://go.hotmart.com/M109355573P",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["banhos", "ervas", "limpeza energética"],
    beneficios: ["Escolha ervas para cada intenção", "Preparo simples e seguro"],
    demonstracao: false
  },
  {
    id: 188,
    titulo: "Compras Online sem Golpe",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Tecnologia",
    descricao: "Aprenda a identificar lojas falsas, ofertas enganosas e comprar na internet com segurança.",
    imagem: "./Compras Online sem Golpe.jpg",
    linkAfiliado: "https://go.hotmart.com/X109355603U",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["compras online", "golpes", "segurança"],
    beneficios: ["Identifique lojas falsas", "Compre com segurança e economia"],
    demonstracao: false
  },
  {
    id: 189,
    titulo: "Casamento e Parceria",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Desenvolvimento pessoal",
    descricao: "Comunicação, respeito e parceria para fortalecer o casamento no dia a dia.",
    imagem: "./Casamento e Parceria.jpg",
    linkAfiliado: "https://go.hotmart.com/U109357224F",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["casamento", "parceria", "relacionamento"],
    beneficios: ["Diálogo mais saudável", "Vínculo fortalecido"],
    demonstracao: false
  },
  {
    id: 190,
    titulo: "Empréstimo sem Armadilha",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Finanças e investimentos",
    descricao: "Juros, CET e cuidados para contratar empréstimo sem cair em armadilhas financeiras.",
    imagem: "./Empréstimo sem Armadilha.jpg",
    linkAfiliado: "https://go.hotmart.com/Y109357243V",
    precoOriginal: null,
    precoAtual: 34.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["empréstimo", "juros", "crédito"],
    beneficios: ["Compare o custo total", "Evite dívidas caras"],
    demonstracao: false
  },
  {
    id: 191,
    titulo: "Stories que Vendem",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Marketing digital",
    descricao: "Sequências de stories que geram conexão, desejo e vendas todos os dias.",
    imagem: "./Stories que Vendem.jpg",
    linkAfiliado: "https://go.hotmart.com/P109357255X",
    precoOriginal: null,
    precoAtual: 34.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["stories", "instagram", "vendas"],
    beneficios: ["Roteiros prontos para postar", "Mais respostas e pedidos"],
    demonstracao: false
  },
  {
    id: 192,
    titulo: "Mercadinho Lucrativo",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Empreendedorismo",
    descricao: "Estoque, fornecedores e atendimento para seu mercadinho de bairro lucrar sempre.",
    imagem: "./Mercadinho Lucrativo.jpg",
    linkAfiliado: "https://go.hotmart.com/D109357264Y",
    precoOriginal: null,
    precoAtual: 34.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["mercadinho", "comércio", "bairro"],
    beneficios: ["Controle de estoque eficiente", "Clientes fiéis do bairro"],
    demonstracao: false
  },
  {
    id: 193,
    titulo: "Anotações que Funcionam",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Produtividade",
    descricao: "Métodos de anotação para registrar ideias, estudar melhor e não esquecer o importante.",
    imagem: "./Anotações que Funcionam.jpg",
    linkAfiliado: "https://go.hotmart.com/F109357277G",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["anotações", "organização", "estudos"],
    beneficios: ["Registre e encontre tudo", "Memória mais confiável"],
    demonstracao: false
  },
  {
    id: 194,
    titulo: "Receitas de Sopa e Caldo",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Saúde e bem-estar",
    descricao: "Sopas e caldos nutritivos e reconfortantes para refeições leves e saborosas.",
    imagem: "./Receitas de Sopa e Caldo.jpg",
    linkAfiliado: "https://go.hotmart.com/J109357286R",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["sopas", "caldos", "receitas"],
    beneficios: ["Pratos leves e nutritivos", "Preparo simples e econômico"],
    demonstracao: false
  },
  {
    id: 195,
    titulo: "Japonês para Iniciantes",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Educação",
    descricao: "Primeiros passos no japonês com escrita, pronúncia e frases úteis do dia a dia.",
    imagem: "./Japonês para Iniciantes.jpg",
    linkAfiliado: "https://go.hotmart.com/P109357300T",
    precoOriginal: null,
    precoAtual: 34.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["japonês", "idiomas", "iniciantes"],
    beneficios: ["Frases essenciais para conversar", "Base para continuar aprendendo"],
    demonstracao: false
  },
  {
    id: 196,
    titulo: "Cartas para o Futuro",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Literatura",
    descricao: "Cartas emocionantes sobre sonhos, memória e o que desejamos deixar para quem vem depois.",
    imagem: "./Cartas para o Futuro.jpg",
    linkAfiliado: "https://go.hotmart.com/Q109357317Q",
    precoOriginal: null,
    precoAtual: 24.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["cartas", "memória", "literatura"],
    beneficios: ["Leitura sensível e inspiradora", "Reflexões para guardar"],
    demonstracao: false
  },
  {
    id: 197,
    titulo: "Jardins e Plantas em Casa",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Espiritualidade",
    descricao: "Cultive plantas e um jardim em casa para trazer vida, calma e boas energias ao lar.",
    imagem: "./Jardins e Plantas em Casa.jpg",
    linkAfiliado: "https://go.hotmart.com/B109357334K",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["plantas", "jardim", "lar"],
    beneficios: ["Plantas saudáveis em casa", "Ambiente mais vivo e sereno"],
    demonstracao: false
  },
  {
    id: 198,
    titulo: "Senhas e Contas Seguras",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Tecnologia",
    descricao: "Senhas fortes, autenticação em duas etapas e proteção das suas contas online.",
    imagem: "./Senhas e Contas Seguras.jpg",
    linkAfiliado: "https://go.hotmart.com/L109357356G",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["senhas", "segurança", "contas"],
    beneficios: ["Proteja suas contas", "Evite invasões e golpes"],
    demonstracao: false
  },
  {
    id: 199,
    titulo: "Pais e Filhos em Harmonia",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Desenvolvimento pessoal",
    descricao: "Diálogo, limites e afeto para uma relação mais harmoniosa entre pais e filhos.",
    imagem: "./Pais e Filhos em Harmonia.jpg",
    linkAfiliado: "https://go.hotmart.com/X109358527I",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["família", "pais e filhos", "harmonia"],
    beneficios: ["Comunicação mais acolhedora", "Menos conflitos em casa"],
    demonstracao: false
  },
  {
    id: 200,
    titulo: "Plano de Saúde sem Confusão",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Finanças e investimentos",
    descricao: "Coberturas, carências e reajustes para escolher o plano de saúde ideal sem surpresas.",
    imagem: "./Plano de Saúde sem Confusão.jpg",
    linkAfiliado: "https://go.hotmart.com/I109358555W",
    precoOriginal: null,
    precoAtual: 34.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["plano de saúde", "cobertura", "família"],
    beneficios: ["Compare planos com clareza", "Evite custos inesperados"],
    demonstracao: false
  },
  {
    id: 201,
    titulo: "Anúncios no Instagram",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Marketing digital",
    descricao: "Crie campanhas no Instagram que alcançam o público certo e geram vendas.",
    imagem: "./Anúncios no Instagram.jpg",
    linkAfiliado: "https://go.hotmart.com/T109358587X",
    precoOriginal: null,
    precoAtual: 34.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["anúncios", "instagram", "tráfego"],
    beneficios: ["Segmente o público certo", "Invista sem desperdício"],
    demonstracao: false
  },
  {
    id: 202,
    titulo: "Farmácia Lucrativa",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Empreendedorismo",
    descricao: "Gestão, estoque e atendimento para sua farmácia lucrar com segurança e constância.",
    imagem: "./Farmácia Lucrativa.jpg",
    linkAfiliado: "https://go.hotmart.com/F109358604H",
    precoOriginal: null,
    precoAtual: 34.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["farmácia", "negócios", "gestão"],
    beneficios: ["Controle de estoque e validades", "Atendimento que fideliza"],
    demonstracao: false
  },
  {
    id: 203,
    titulo: "Decisões sem Arrependimento",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Produtividade",
    descricao: "Métodos práticos para decidir com clareza e confiança, sem travar nem se arrepender.",
    imagem: "./Decisões sem Arrependimento.jpg",
    linkAfiliado: "https://go.hotmart.com/Y109358635J",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["decisões", "clareza", "confiança"],
    beneficios: ["Decida mais rápido e melhor", "Menos dúvida e procrastinação"],
    demonstracao: false
  },
  {
    id: 204,
    titulo: "Vitaminas e Energia",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Saúde e bem-estar",
    descricao: "Vitaminas essenciais, fontes alimentares e cuidados para mais energia no dia a dia.",
    imagem: "./Vitaminas e Energia.jpg",
    linkAfiliado: "https://go.hotmart.com/A109358661F",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["vitaminas", "energia", "nutrição"],
    beneficios: ["Identifique carências comuns", "Alimente-se com mais energia"],
    demonstracao: false
  },
  {
    id: 205,
    titulo: "Coreano para Iniciantes",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Educação",
    descricao: "Primeiros passos no coreano com alfabeto, pronúncia e frases úteis do dia a dia.",
    imagem: "./Coreano para Iniciantes.jpg",
    linkAfiliado: "https://go.hotmart.com/F109358692J",
    precoOriginal: null,
    precoAtual: 34.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["coreano", "idiomas", "iniciantes"],
    beneficios: ["Frases essenciais para conversar", "Base para continuar aprendendo"],
    demonstracao: false
  },
  {
    id: 206,
    titulo: "Contos de Natal",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Literatura",
    descricao: "Histórias natalinas de esperança, generosidade e reencontros para aquecer o coração.",
    imagem: "./Contos de Natal.jpg",
    linkAfiliado: "https://go.hotmart.com/B109358725L",
    precoOriginal: null,
    precoAtual: 24.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["contos", "natal", "literatura"],
    beneficios: ["Leitura acolhedora de fim de ano", "Histórias para toda a família"],
    demonstracao: false
  },
  {
    id: 207,
    titulo: "Feng Shui do Quarto",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Espiritualidade",
    descricao: "Organize o quarto segundo o feng shui para dormir melhor e renovar as energias.",
    imagem: "./Feng Shui do Quarto.jpg",
    linkAfiliado: "https://go.hotmart.com/Q109358758K",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["feng shui", "quarto", "sono"],
    beneficios: ["Quarto harmonioso e acolhedor", "Sono mais tranquilo"],
    demonstracao: false
  },
  {
    id: 208,
    titulo: "Planilha de Vendas Passo a Passo",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Tecnologia",
    descricao: "Monte sua planilha de vendas do zero para controlar pedidos, clientes e faturamento.",
    imagem: "./Planilha de Vendas Passo a Passo.jpg",
    linkAfiliado: "https://go.hotmart.com/R109358812Q",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["planilha", "vendas", "controle"],
    beneficios: ["Controle vendas sem complicação", "Relatórios claros do faturamento"],
    demonstracao: false
  },
  {
    id: 209,
    titulo: "Terceira Idade Ativa",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Desenvolvimento pessoal",
    descricao: "Hábitos, movimento e propósito para viver a terceira idade com autonomia e alegria.",
    imagem: "./Terceira Idade Ativa.jpg",
    linkAfiliado: "https://go.hotmart.com/B109365749T",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["terceira idade", "autonomia", "bem-estar"],
    beneficios: ["Mais disposição e independência", "Rotina ativa e prazerosa"],
    demonstracao: false
  },
  {
    id: 210,
    titulo: "Consórcio de Imóvel",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Finanças e investimentos",
    descricao: "Como funciona o consórcio de imóvel, prazos, lances e cuidados para planejar a casa própria.",
    imagem: "./Consórcio de Imóvel.jpg",
    linkAfiliado: "https://go.hotmart.com/Q109365838J",
    precoOriginal: null,
    precoAtual: 34.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["consórcio", "imóvel", "casa própria"],
    beneficios: ["Planeje sem juros de financiamento", "Entenda lances e contemplação"],
    demonstracao: false
  },
  {
    id: 211,
    titulo: "Lives que Vendem",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Marketing digital",
    descricao: "Roteiro, apresentação e oferta para transformar lives em vendas com naturalidade.",
    imagem: "./Lives que Vendem.jpg",
    linkAfiliado: "https://go.hotmart.com/A109365917A",
    precoOriginal: null,
    precoAtual: 34.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["lives", "vendas", "apresentação"],
    beneficios: ["Prenda a atenção da audiência", "Ofertas claras que convertem"],
    demonstracao: false
  },
  {
    id: 212,
    titulo: "Oficina de Costura Lucrativa",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Empreendedorismo",
    descricao: "Serviços, precificação e clientes para sua oficina de costura lucrar todos os meses.",
    imagem: "./Oficina de Costura Lucrativa.jpg",
    linkAfiliado: "https://go.hotmart.com/K109365980V",
    precoOriginal: null,
    precoAtual: 34.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["costura", "oficina", "serviços"],
    beneficios: ["Precifique reparos e encomendas", "Clientes fiéis do bairro"],
    demonstracao: false
  },
  {
    id: 213,
    titulo: "Pomodoro na Prática",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Produtividade",
    descricao: "Use ciclos de foco e pausas para produzir mais sem se esgotar ao longo do dia.",
    imagem: "./Pomodoro na Prática.jpg",
    linkAfiliado: "https://go.hotmart.com/Q109366051J",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["pomodoro", "foco", "produtividade"],
    beneficios: ["Foco em ciclos curtos", "Menos cansaço mental"],
    demonstracao: false
  },
  {
    id: 214,
    titulo: "Receitas de Frango Saudáveis",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Saúde e bem-estar",
    descricao: "Receitas leves e saborosas com frango para variar o cardápio sem sair da dieta.",
    imagem: "./Receitas de Frango Saudáveis.jpg",
    linkAfiliado: "https://go.hotmart.com/G109366108X",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["frango", "receitas saudáveis", "alimentação"],
    beneficios: ["Pratos proteicos e leves", "Preparo rápido para a rotina"],
    demonstracao: false
  },
  {
    id: 215,
    titulo: "Chinês para Iniciantes",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Educação",
    descricao: "Primeiros passos no mandarim com tons, caracteres e frases úteis do dia a dia.",
    imagem: "./Chinês para Iniciantes.jpg",
    linkAfiliado: "https://go.hotmart.com/S109366174I",
    precoOriginal: null,
    precoAtual: 34.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["chinês", "mandarim", "idiomas"],
    beneficios: ["Frases essenciais para conversar", "Base para continuar aprendendo"],
    demonstracao: false
  },
  {
    id: 216,
    titulo: "Poesias da Cidade",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Literatura",
    descricao: "Versos sobre ruas, encontros e a poesia escondida na vida urbana.",
    imagem: "./Poesias da Cidade.jpg",
    linkAfiliado: "https://go.hotmart.com/F109366246O",
    precoOriginal: null,
    precoAtual: 24.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["poesia", "cidade", "literatura"],
    beneficios: ["Leitura leve e reflexiva", "Olhar novo sobre o cotidiano"],
    demonstracao: false
  },
  {
    id: 217,
    titulo: "Orações e Gratidão",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Espiritualidade",
    descricao: "Orações e práticas de gratidão para fortalecer a fé e começar o dia em paz.",
    imagem: "./Orações e Gratidão.jpg",
    linkAfiliado: "https://go.hotmart.com/K109366309K",
    precoOriginal: null,
    precoAtual: 29.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["orações", "gratidão", "fé"],
    beneficios: ["Momentos diários de paz", "Coração mais agradecido"],
    demonstracao: false
  },
  {
    id: 218,
    titulo: "Impressão 3D para Iniciantes",
    autor: "Lucas Maicon dos Santos Ribas",
    categoria: "Tecnologia",
    descricao: "Impressoras, filamentos e primeiros projetos para começar na impressão 3D.",
    imagem: "./Impressão 3D para Iniciantes.jpg",
    linkAfiliado: "https://go.hotmart.com/I109366348V",
    precoOriginal: null,
    precoAtual: 34.90,
    avaliacao: null,
    quantidadeAvaliacoes: 0,
    destaque: false,
    maisVendido: false,
    novidade: true,
    tags: ["impressão 3d", "tecnologia", "projetos"],
    beneficios: ["Escolha a impressora ideal", "Primeiras peças sem frustração"],
    demonstracao: false
  }
];

/*
  Proteção: se dois livros tiverem o mesmo id (ex.: ao copiar
  um objeto e esquecer de trocar o número), o site gera um id
  novo automaticamente. Sem isso, o botão "Comprar" abriria
  sempre o PRIMEIRO livro com aquele id (e o link errado).
*/
(function garantirIdsUnicos() {
  const usados = new Set();
  let maior = LIVROS.reduce((m, l) => Math.max(m, Number(l.id) || 0), 0);

  LIVROS.forEach(livro => {
    if (livro.id === undefined || livro.id === null || usados.has(String(livro.id))) {
      maior += 1;
      console.warn(`Id repetido/ausente em "${livro.titulo}". Novo id: ${maior}`);
      livro.id = maior;
    }
    usados.add(String(livro.id));
  });
})();

/* =====================================================
   ESTADO DA APLICAÇÃO
   ===================================================== */

const STORAGE_KEYS = {
  favorites: "bibliotecaAurea:favoritos:v1",
  theme: "bibliotecaAurea:tema:v1"
};

const state = {
  pesquisa: "",
  categoria: "",
  tipo: "all",
  preco: "all",
  avaliacaoMinima: 0,
  ordenacao: "relevance",
  apenasFavoritos: false,
  favoritos: new Set(),
  tema: "dark",
  livroModal: null,
  toastTimer: null,
  modalAnterior: null
};

const $ = (seletor, raiz = document) =>
  raiz.querySelector(seletor);

const $$ = (seletor, raiz = document) =>
  [...raiz.querySelectorAll(seletor)];

/* =====================================================
   FUNÇÕES UTILITÁRIAS
   ===================================================== */

// Escapa textos antes de inseri-los em HTML.
function escapeHTML(valor) {
  return String(valor ?? "").replace(/[&<>"']/g, caractere => {
    const entidades = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    };

    return entidades[caractere];
  });
}

// Evita erros se o navegador bloquear localStorage.
function lerStorage(chave, padrao) {
  try {
    const valor = localStorage.getItem(chave);

    return valor === null ? padrao : valor;
  } catch {
    return padrao;
  }
}

function salvarStorage(chave, valor) {
  try {
    localStorage.setItem(chave, valor);
    return true;
  } catch {
    return false;
  }
}

// Normaliza palavras para pesquisa sem acentos.
function normalizar(texto) {
  return String(texto ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("pt-BR")
    .trim();
}

function textoProduto(livro) {
  return [
    livro.titulo,
    livro.autor,
    livro.categoria,
    livro.descricao,
    ...(Array.isArray(livro.tags) ? livro.tags : [])
  ].join(" ");
}

function obterLivro(id) {
  return LIVROS.find(livro => String(livro.id) === String(id));
}

function formatarPreco(valor) {
  if (
    typeof valor !== "number" ||
    !Number.isFinite(valor) ||
    valor < 0
  ) {
    return "";
  }

  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

function precoValido(valor) {
  return typeof valor === "number" &&
    Number.isFinite(valor) &&
    valor >= 0;
}

function notaValida(livro) {
  return Number.isFinite(livro.avaliacao) &&
    livro.avaliacao >= 0 &&
    livro.avaliacao <= 5 &&
    Number.isInteger(livro.quantidadeAvaliacoes) &&
    livro.quantidadeAvaliacoes > 0;
}

function urlHttpValida(valor) {
  if (typeof valor !== "string" || !valor.trim()) {
    return false;
  }

  try {
    const url = new URL(valor.trim());

    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

function urlImagemValida(valor) {
  if (typeof valor !== "string" || !valor.trim()) {
    return false;
  }

  try {
    const url = new URL(valor.trim(), document.baseURI);
    return ["http:", "https:", "file:"].includes(url.protocol);
  } catch {
    return false;
  }
}

function temLinkAfiliado(livro) {
  if (!urlHttpValida(livro.linkAfiliado)) {
    return false;
  }

  const url = livro.linkAfiliado.trim();

  return !/SEU-LINK|SEU_LINK|EXEMPLO|SUBSTITUA/i.test(url);
}

function escaparAtributo(valor) {
  return escapeHTML(valor).replace(/`/g, "&#96;");
}

/* =====================================================
   CAPAS E AVALIAÇÕES
   ===================================================== */

function renderizarCapa(livro, classe = "book-cover") {
  const titulo = escapeHTML(livro.titulo || "E-book");
  const imagem = String(livro.imagem || "").trim();

  if (urlImagemValida(imagem)) {
    return `
      <img
        class="${classe}"
        src="${escaparAtributo(imagem)}"
        alt="Capa do e-book ${titulo}"
        loading="lazy"
        decoding="async"
        data-cover-title="${escaparAtributo(titulo)}"
      >
    `;
  }

  return `
    <div class="cover-fallback" role="img"
      aria-label="Capa ilustrativa de ${titulo}">
      <span class="fallback-symbol" aria-hidden="true">✳</span>
      <span class="fallback-title">${titulo}</span>
      <span class="fallback-caption">BIBLIOTECA ÁUREA</span>
    </div>
  `;
}

function renderizarAvaliacao(livro) {
  if (!notaValida(livro)) {
    return `
      <div class="no-rating">
        Ainda sem avaliações cadastradas
      </div>
    `;
  }

  const nota = livro.avaliacao;
  const estrelasCheias = Math.round(nota);
  const estrelas = "★".repeat(estrelasCheias) +
    "☆".repeat(5 - estrelasCheias);

  return `
    <div class="rating-line"
      aria-label="Nota ${nota.toLocaleString("pt-BR")} de 5">
      <span class="stars" aria-hidden="true">${estrelas}</span>
      <span class="rating-number">${nota.toLocaleString("pt-BR", {
        minimumFractionDigits: 1,
        maximumFractionDigits: 1
      })}</span>
      <span class="rating-count">
        (${livro.quantidadeAvaliacoes.toLocaleString("pt-BR")})
      </span>
    </div>
  `;
}

function renderizarPreco(livro) {
  const atual = precoValido(livro.precoAtual)
    ? livro.precoAtual
    : null;

  const original = precoValido(livro.precoOriginal)
    ? livro.precoOriginal
    : null;

  if (atual === null && original === null) {
    return `
      <div class="book-price">
        <span class="price-missing">Consulte o preço na página oficial</span>
      </div>
    `;
  }

  const precoExibido = atual !== null ? atual : original;

  const precoAnterior = original !== null &&
    atual !== null &&
    original > atual
      ? `<span class="price-old">${formatarPreco(original)}</span>`
      : "";

  return `
    <div class="book-price">
      ${precoAnterior}
      <span class="price-current">${formatarPreco(precoExibido)}</span>
    </div>
  `;
}

function renderizarSelo(livro) {
  if (livro.destaque) {
    return '<span class="book-badge">Destaque</span>';
  }

  if (livro.maisVendido) {
    return '<span class="book-badge">Mais popular</span>';
  }

  if (livro.novidade) {
    return '<span class="book-badge">Novidade</span>';
  }

  return "";
}

/* =====================================================
   CARDS DOS PRODUTOS
   ===================================================== */

function renderizarCard(livro) {
  const favorito = state.favoritos.has(String(livro.id));
  const titulo = escapeHTML(livro.titulo);
  const autor = escapeHTML(livro.autor || "Autor não informado");
  const categoria = escapeHTML(livro.categoria || "Sem categoria");
  const descricao = escapeHTML(livro.descricao || "");
  const id = escaparAtributo(livro.id);

  return `
    <article class="book-card" data-book-id="${id}">
      <div class="book-cover-wrap">
        ${renderizarCapa(livro)}
        ${renderizarSelo(livro)}

        <button
          class="favorite-button ${favorito ? "active" : ""}"
          type="button"
          data-action="favorite"
          data-id="${id}"
          aria-pressed="${favorito}"
          aria-label="${favorito ? "Remover dos favoritos" : "Adicionar aos favoritos"}: ${titulo}"
          title="${favorito ? "Remover dos favoritos" : "Adicionar aos favoritos"}"
        >${favorito ? "♥" : "♡"}</button>
      </div>

      <div class="book-card-body">
        <span class="book-category">${categoria}</span>
        <h3>${titulo}</h3>
        <p class="book-author">${autor}</p>
        <p class="book-description">${descricao}</p>

        ${renderizarAvaliacao(livro)}
        ${renderizarPreco(livro)}

        <div class="book-card-actions">
          <button class="button details-button"
            type="button" data-action="details" data-id="${id}">
            Ver detalhes
          </button>

          <button class="button button-gold"
            type="button" data-action="buy" data-id="${id}">
            Adquirir e-book <span aria-hidden="true">↗</span>
          </button>
        </div>
      </div>
    </article>
  `;
}

/* =====================================================
   FILTROS E ORDENAÇÃO
   ===================================================== */

function livroCorrespondeAoPreco(livro) {
  if (state.preco === "all") {
    return true;
  }

  const preco = precoValido(livro.precoAtual)
    ? livro.precoAtual
    : precoValido(livro.precoOriginal)
      ? livro.precoOriginal
      : null;

  // Produtos sem preço cadastrado não entram em faixas de preço.
  if (preco === null) {
    return false;
  }

  switch (state.preco) {
    case "free":
      return preco === 0;

    case "under50":
      return preco > 0 && preco < 50;

    case "50to100":
      return preco >= 50 && preco <= 100;

    case "over100":
      return preco > 100;

    default:
      return true;
  }
}

function filtrarLivros() {
  const termo = normalizar(state.pesquisa);

  let resultado = LIVROS.filter(livro => {
    if (termo && !normalizar(textoProduto(livro)).includes(termo)) {
      return false;
    }

    if (state.categoria && livro.categoria !== state.categoria) {
      return false;
    }

    if (state.apenasFavoritos &&
        !state.favoritos.has(String(livro.id))) {
      return false;
    }

    if (state.tipo === "featured" && !livro.destaque) {
      return false;
    }

    if (state.tipo === "popular" && !livro.maisVendido) {
      return false;
    }

    if (state.tipo === "new" && !livro.novidade) {
      return false;
    }

    if (!livroCorrespondeAoPreco(livro)) {
      return false;
    }

    if (state.avaliacaoMinima > 0) {
      if (!notaValida(livro)) {
        return false;
      }

      if (livro.avaliacao < state.avaliacaoMinima) {
        return false;
      }
    }

    return true;
  });

  switch (state.ordenacao) {
    case "priceAsc":
      resultado.sort((a, b) => {
        const precoA = precoValido(a.precoAtual) ? a.precoAtual : Infinity;
        const precoB = precoValido(b.precoAtual) ? b.precoAtual : Infinity;
        return precoA - precoB;
      });
      break;

    case "priceDesc":
      resultado.sort((a, b) => {
        const precoA = precoValido(a.precoAtual) ? a.precoAtual : -Infinity;
        const precoB = precoValido(b.precoAtual) ? b.precoAtual : -Infinity;
        return precoB - precoA;
      });
      break;

    case "rating":
      resultado.sort((a, b) => {
        const notaA = notaValida(a) ? a.avaliacao : -1;
        const notaB = notaValida(b) ? b.avaliacao : -1;
        return notaB - notaA;
      });
      break;

    default:
      resultado.sort((a, b) => {
        const destaqueA = a.destaque ? 1 : 0;
        const destaqueB = b.destaque ? 1 : 0;

        return destaqueB - destaqueA || Number(a.id) - Number(b.id);
      });
  }

  return resultado;
}

function atualizarContagem(quantidade) {
  const contador = $("#resultsCount");

  if (state.apenasFavoritos) {
    contador.textContent = `${quantidade} ${quantidade === 1 ? "favorito encontrado" : "favoritos encontrados"}`;
    return;
  }

  contador.textContent =
    `${quantidade} ${quantidade === 1 ? "e-book encontrado" : "e-books encontrados"}`;
}

function renderizarBiblioteca() {
  const livros = filtrarLivros();
  const grade = $("#bookGrid");
  const vazio = $("#emptyState");

  grade.innerHTML = livros.map(renderizarCard).join("");
  vazio.hidden = livros.length > 0;

  atualizarContagem(livros.length);
  atualizarBotaoFavoritos();
  atualizarBotaoLimparPesquisa();
}

function atualizarBotaoFavoritos() {
  const botao = $("#favoritesToggle");

  botao.setAttribute("aria-pressed", String(state.apenasFavoritos));
  botao.innerHTML = state.apenasFavoritos
    ? "<span aria-hidden=\"true\">♥</span> Ver todos os livros"
    : "<span aria-hidden=\"true\">♡</span> Meus favoritos";
}

function atualizarBotaoLimparPesquisa() {
  $("#clearSearch").hidden = !$("#searchInput").value;
}

function sincronizarFiltros() {
  $("#searchInput").value = state.pesquisa;
  $("#categoryFilter").value = state.categoria;
  $("#typeFilter").value = state.tipo;
  $("#priceFilter").value = state.preco;
  $("#ratingFilter").value = String(state.avaliacaoMinima);
  $("#sortFilter").value = state.ordenacao;
}

/* =====================================================
   CATEGORIAS
   ===================================================== */

function renderizarCategorias() {
  const categoriasUsadas = [...new Set(
    LIVROS
      .map(livro => livro.categoria)
      .filter(Boolean)
  )];

  const categorias = [
    ...new Set([...CONFIG.categorias, ...categoriasUsadas])
  ];

  const lista = $("#categoryList");
  const filtro = $("#categoryFilter");

  lista.innerHTML = `
    <button class="category-chip ${state.categoria === "" ? "active" : ""}"
      type="button" data-category="">
      <span aria-hidden="true">✳</span> Todas as categorias
    </button>
    ${categorias.map(categoria => `
      <button
        class="category-chip ${state.categoria === categoria ? "active" : ""}"
        type="button"
        data-category="${escaparAtributo(categoria)}"
      >
        <span aria-hidden="true">◇</span>
        ${escapeHTML(categoria)}
      </button>
    `).join("")}
  `;

  const categoriaAnterior = state.categoria;

  filtro.innerHTML = `
    <option value="">Todas as categorias</option>
    ${categorias.map(categoria => `
      <option value="${escaparAtributo(categoria)}">
        ${escapeHTML(categoria)}
      </option>
    `).join("")}
  `;

  if (categorias.includes(categoriaAnterior)) {
    filtro.value = categoriaAnterior;
  } else {
    state.categoria = "";
    filtro.value = "";
  }
}

function selecionarCategoria(categoria) {
  state.categoria = categoria;
  $("#categoryFilter").value = categoria;

  renderizarCategorias();
  renderizarBiblioteca();

  $("#biblioteca").scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
}

/* =====================================================
   SEÇÕES DE DESTAQUES E POPULARES
   ===================================================== */

function renderizarCardDestaque(livro) {
  return `
    <article class="featured-card">
      <div class="featured-cover">
        ${renderizarCapa(livro, "featured-image")}
      </div>
      <div>
        <span class="book-category">${escapeHTML(livro.categoria || "")}</span>
        <h3>${escapeHTML(livro.titulo)}</h3>
        <p>${escapeHTML(livro.descricao || "")}</p>
        <button class="text-link" type="button"
          data-action="details" data-id="${escaparAtributo(livro.id)}">
          Conhecer o e-book <span>↗</span>
        </button>
      </div>
    </article>
  `;
}

function renderizarDestaques() {
  const destaques = LIVROS.filter(livro => livro.destaque);
  const grade = $("#featuredGrid");

  grade.innerHTML = destaques.map(renderizarCardDestaque).join("");
  $("#featuredEmpty").hidden = destaques.length > 0;
}

function renderizarPopulares() {
  const populares = LIVROS
    .filter(livro => livro.maisVendido)
    .slice(0, 3);

  const display = $("#popularDisplay");

  if (!populares.length) {
    display.innerHTML = `
      <p class="section-empty">
        Os títulos desta seleção serão exibidos aqui quando forem cadastrados.
      </p>
    `;
    return;
  }

  display.innerHTML = populares.map(livro => `
    <article class="popular-mini-card"
      role="button" tabindex="0"
      data-action="details"
      data-id="${escaparAtributo(livro.id)}"
      aria-label="Ver detalhes de ${escapeHTML(livro.titulo)}">
      <div class="popular-mini-cover">
        ${renderizarCapa(livro, "popular-cover-image")}
      </div>
      <h3>${escapeHTML(livro.titulo)}</h3>
      <p>${escapeHTML(livro.categoria || "")}</p>
    </article>
  `).join("");
}

/* =====================================================
   FAVORITOS
   ===================================================== */

function carregarFavoritos() {
  try {
    const salvos = JSON.parse(
      lerStorage(STORAGE_KEYS.favorites, "[]")
    );

    if (Array.isArray(salvos)) {
      state.favoritos = new Set(salvos.map(String));
    }
  } catch {
    state.favoritos = new Set();
  }
}

function salvarFavoritos() {
  const sucesso = salvarStorage(
    STORAGE_KEYS.favorites,
    JSON.stringify([...state.favoritos])
  );

  if (!sucesso) {
    mostrarToast("Não foi possível salvar os favoritos neste navegador.");
  }
}

function alternarFavorito(id) {
  const chave = String(id);
  const livro = obterLivro(id);

  if (!livro) return;

  if (state.favoritos.has(chave)) {
    state.favoritos.delete(chave);
    mostrarToast("E-book removido dos favoritos.");
  } else {
    state.favoritos.add(chave);
    mostrarToast("E-book adicionado aos favoritos.");
  }

  salvarFavoritos();
  renderizarBiblioteca();
  renderizarDestaques();
}

/* =====================================================
   MODAL DE DETALHES
   ===================================================== */

function renderizarBeneficios(livro) {
  const beneficios = Array.isArray(livro.beneficios)
    ? livro.beneficios.filter(Boolean)
    : [];

  if (!beneficios.length) {
    return "";
  }

  return `
    <h3>Sobre este conteúdo</h3>
    <ul>
      ${beneficios.map(item => `<li>${escapeHTML(item)}</li>`).join("")}
    </ul>
  `;
}

function abrirDetalhes(id) {
  const livro = obterLivro(id);

  if (!livro) {
    mostrarToast("Não foi possível localizar este e-book.");
    return;
  }

  const dialog = $("#bookDialog");
  const conteudo = $("#dialogContent");

  state.livroModal = livro.id;
  state.modalAnterior = document.activeElement;

  const tags = Array.isArray(livro.tags) ? livro.tags : [];

  conteudo.innerHTML = `
    <div class="dialog-cover">
      ${renderizarCapa(livro, "dialog-cover-image")}
    </div>

    <div class="dialog-details">
      <span class="book-category">${escapeHTML(livro.categoria || "")}</span>
      <h2 id="dialogTitle">${escapeHTML(livro.titulo)}</h2>
      <p class="dialog-author">${escapeHTML(livro.autor || "Autor não informado")}</p>

      ${renderizarAvaliacao(livro)}
      ${renderizarPreco(livro)}

      <p class="dialog-description">
        ${escapeHTML(livro.descricao || "Descrição não cadastrada.")}
      </p>

      ${renderizarBeneficios(livro)}

      ${tags.length ? `
        <div class="dialog-tags" aria-label="Assuntos relacionados">
          ${tags.map(tag => `
            <span class="dialog-tag">${escapeHTML(tag)}</span>
          `).join("")}
        </div>
      ` : ""}

      ${livro.demonstracao ? `
        <p class="no-rating">
          Produto demonstrativo: substitua este cadastro por informações reais antes da publicação.
        </p>
      ` : ""}

      <div class="dialog-actions">
        <button type="button" class="button button-gold"
          data-action="buy" data-id="${escaparAtributo(livro.id)}">
          Adquirir e-book ↗
        </button>
        <button type="button" class="button button-outline"
          data-action="favorite" data-id="${escaparAtributo(livro.id)}">
          ${state.favoritos.has(String(livro.id)) ? "♥ Nos favoritos" : "♡ Favoritar"}
        </button>
      </div>
    </div>
  `;

  if (typeof dialog.showModal === "function") {
    dialog.showModal();
    document.body.classList.add("dialog-open");
    $("#dialogClose").focus();
  } else {
    mostrarToast("Seu navegador não oferece suporte a esta janela de detalhes.");
  }
}

function fecharDetalhes() {
  const dialog = $("#bookDialog");

  if (dialog.open) {
    dialog.close();
  }
}

$("#bookDialog").addEventListener("close", () => {
  document.body.classList.remove("dialog-open");
  state.livroModal = null;

  if (state.modalAnterior &&
      typeof state.modalAnterior.focus === "function") {
    state.modalAnterior.focus();
  }
});

$("#bookDialog").addEventListener("click", evento => {
  if (evento.target === $("#bookDialog")) {
    fecharDetalhes();
  }
});

$("#dialogClose").addEventListener("click", fecharDetalhes);

/* =====================================================
   LINKS INDIVIDUAIS DE AFILIADOS
   ===================================================== */

function abrirCompra(id) {
  const livro = obterLivro(id);

  if (!livro) {
    mostrarToast("Não foi possível localizar este e-book.");
    return;
  }

  if (!temLinkAfiliado(livro)) {
    mostrarToast(
      "Este produto ainda não possui um link de afiliado válido cadastrado."
    );
    return;
  }

  /*
    O endereço é aberto sem alterar seus parâmetros.
    window.open é chamado diretamente pela interação
    do usuário para reduzir o risco de bloqueio do navegador.
  */

  /*
    Com "noopener", window.open SEMPRE devolve null, mesmo quando a
    aba abre normalmente. Por isso a aba é aberta sem essa opção e
    o noopener é aplicado manualmente logo depois.
  */
  const novaAba = window.open(livro.linkAfiliado.trim(), "_blank");

  if (novaAba) {
    try { novaAba.opener = null; } catch (e) { /* ignora */ }
  } else {
    mostrarToast(
      "O navegador pode ter bloqueado a nova aba. Permita pop-ups para este site e tente novamente."
    );
  }
}

/* =====================================================
   JANELAS DE POLÍTICAS E INFORMAÇÕES
   ===================================================== */

function abrirInformacao(titulo, textoHTML) {
  const dialog = $("#infoDialog");

  state.modalAnterior = document.activeElement;

  $("#infoContent").innerHTML = `
    <h2 id="infoTitle">${escapeHTML(titulo)}</h2>
    ${textoHTML}
  `;

  if (typeof dialog.showModal === "function") {
    dialog.showModal();
    document.body.classList.add("dialog-open");
    $("#infoClose").focus();
  }
}

function fecharInformacao() {
  $("#infoDialog").close();
}

$("#infoClose").addEventListener("click", fecharInformacao);

$("#infoDialog").addEventListener("close", () => {
  document.body.classList.remove("dialog-open");

  if (state.modalAnterior &&
      typeof state.modalAnterior.focus === "function") {
    state.modalAnterior.focus();
  }
});

$("#infoDialog").addEventListener("click", evento => {
  if (evento.target === $("#infoDialog")) {
    fecharInformacao();
  }
});

$$("[data-policy]").forEach(link => {
  link.addEventListener("click", evento => {
    evento.preventDefault();

    const tipo = link.dataset.policy;
    const url = CONFIG.politicas[tipo];

    if (urlHttpValida(url)) {
      window.open(url, "_blank", "noopener,noreferrer");
      return;
    }

    const titulo = tipo === "privacy"
      ? "Política de privacidade"
      : "Termos de uso";

    abrirInformacao(
      titulo,
      `<p>
        Esta página ainda precisa ser configurada pelo responsável
        pela biblioteca. Antes de publicar o site, crie o documento
        correspondente e informe seu endereço na seção CONFIG do
        arquivo script.js.
      </p>`
    );
  });
});

/* =====================================================
   MENSAGENS DE FEEDBACK
   ===================================================== */

function mostrarToast(mensagem) {
  const toast = $("#toast");

  toast.textContent = mensagem;
  toast.classList.add("visible");

  if (state.toastTimer) {
    clearTimeout(state.toastTimer);
  }

  state.toastTimer = setTimeout(() => {
    toast.classList.remove("visible");
  }, 3600);
}

/* =====================================================
   TEMA CLARO E ESCURO
   ===================================================== */

function aplicarTema(tema) {
  state.tema = tema === "light" ? "light" : "dark";

  document.documentElement.dataset.theme = state.tema;

  $("#themeIcon").textContent = state.tema === "dark" ? "☼" : "☾";

  $("#themeToggle").setAttribute(
    "aria-label",
    state.tema === "dark"
      ? "Ativar tema claro"
      : "Ativar tema escuro"
  );

  salvarStorage(STORAGE_KEYS.theme, state.tema);
}

function carregarTema() {
  const temaSalvo = lerStorage(STORAGE_KEYS.theme, "dark");
  aplicarTema(temaSalvo);
}

$("#themeToggle").addEventListener("click", () => {
  aplicarTema(state.tema === "dark" ? "light" : "dark");
});

/* =====================================================
   MENU RESPONSIVO
   ===================================================== */

const menuToggle = $("#menuToggle");
const mainNav = $("#mainNav");

function fecharMenu() {
  mainNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Abrir menu");
  menuToggle.querySelector("span").textContent = "☰";
}

menuToggle.addEventListener("click", () => {
  const aberto = mainNav.classList.toggle("open");

  menuToggle.setAttribute("aria-expanded", String(aberto));
  menuToggle.setAttribute(
    "aria-label",
    aberto ? "Fechar menu" : "Abrir menu"
  );

  menuToggle.querySelector("span").textContent = aberto ? "×" : "☰";
});

$$(".main-nav a").forEach(link => {
  link.addEventListener("click", fecharMenu);
});

document.addEventListener("keydown", evento => {
  if (evento.key === "Escape") {
    fecharMenu();
  }
});

/* =====================================================
   CONTROLES DA PESQUISA E DOS FILTROS
   ===================================================== */

$("#searchInput").addEventListener("input", evento => {
  state.pesquisa = evento.target.value;
  renderizarBiblioteca();
});

$("#clearSearch").addEventListener("click", () => {
  state.pesquisa = "";
  $("#searchInput").value = "";
  renderizarBiblioteca();
  $("#searchInput").focus();
});

$("#categoryFilter").addEventListener("change", evento => {
  state.categoria = evento.target.value;
  renderizarCategorias();
  renderizarBiblioteca();
});

$("#typeFilter").addEventListener("change", evento => {
  state.tipo = evento.target.value;
  renderizarBiblioteca();
});

$("#priceFilter").addEventListener("change", evento => {
  state.preco = evento.target.value;
  renderizarBiblioteca();
});

$("#ratingFilter").addEventListener("change", evento => {
  state.avaliacaoMinima = Number(evento.target.value) || 0;
  renderizarBiblioteca();
});

$("#sortFilter").addEventListener("change", evento => {
  state.ordenacao = evento.target.value;
  renderizarBiblioteca();
});

$("#favoritesToggle").addEventListener("click", () => {
  state.apenasFavoritos = !state.apenasFavoritos;
  renderizarBiblioteca();
});

function limparFiltros() {
  state.pesquisa = "";
  state.categoria = "";
  state.tipo = "all";
  state.preco = "all";
  state.avaliacaoMinima = 0;
  state.ordenacao = "relevance";
  state.apenasFavoritos = false;

  sincronizarFiltros();
  renderizarCategorias();
  renderizarBiblioteca();
}

$("#resetFilters").addEventListener("click", limparFiltros);
$("#emptyReset").addEventListener("click", limparFiltros);

/* =====================================================
   CLIQUES DOS CARDS E DAS CATEGORIAS
   ===================================================== */

document.addEventListener("click", evento => {
  const botaoAcao = evento.target.closest("[data-action]");

  if (botaoAcao) {
    const acao = botaoAcao.dataset.action;
    const id = botaoAcao.dataset.id;

    if (acao === "favorite") {
      alternarFavorito(id);

      // Atualiza também o botão do modal aberto.
      if (state.livroModal !== null) {
        const livro = obterLivro(state.livroModal);

        if (livro && $("#bookDialog").open) {
          abrirDetalhes(livro.id);
        }
      }

      return;
    }

    if (acao === "details") {
      abrirDetalhes(id);
      return;
    }

    if (acao === "buy") {
      /*
        Fluxo para TODOS os produtos:
        1º clique em "Adquirir e-book" no card -> abre a janela de
        detalhes (com capa, preço, descrição).
        2º clique no "Adquirir e-book" dessa janela -> abre o link
        de afiliado da Hotmart.
      */
      const modalAberto = $("#bookDialog").open &&
        String(state.livroModal) === String(id);

      if (modalAberto) {
        abrirCompra(id);
      } else {
        abrirDetalhes(id);
      }
      return;
    }
  }

  const categoria = evento.target.closest("[data-category]");

  if (categoria) {
    selecionarCategoria(categoria.dataset.category);
  }
});

document.addEventListener("keydown", evento => {
  const elemento = evento.target.closest(
    '.popular-mini-card[role="button"]'
  );

  if (elemento && (evento.key === "Enter" || evento.key === " ")) {
    evento.preventDefault();
    abrirDetalhes(elemento.dataset.id);
  }
});

/* =====================================================
   RODAPÉ E IDENTIDADE
   ===================================================== */

function configurarIdentidade() {
  $$("[data-library-name]").forEach(elemento => {
    elemento.textContent = CONFIG.nome;
  });

  document.title = `${CONFIG.nome} — Conhecimento que transforma`;

  $("#currentYear").textContent = new Date().getFullYear();

  const email = String(CONFIG.email || "").trim();
  const elementoEmail = $("#footerEmail");

  if (email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    elementoEmail.innerHTML = `
      <a href="mailto:${escaparAtributo(email)}">
        ${escapeHTML(email)}
      </a>
    `;
  } else {
    elementoEmail.textContent =
      "Configure seu e-mail de contato no script.js.";
  }

  const socialLinks = {
    instagram: "Instagram",
    pinterest: "Pinterest",
    youtube: "YouTube"
  };

  $("#socialLinks").innerHTML = Object.entries(socialLinks)
    .filter(([chave]) => urlHttpValida(CONFIG.redesSociais[chave]))
    .map(([chave, nome]) => `
      <a
        href="${escaparAtributo(CONFIG.redesSociais[chave])}"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="${nome}"
        title="${nome}"
      >${escapeHTML(nome.slice(0, 1))}</a>
    `)
    .join("");

  const contato = $("#contactLink");

  if (email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    contato.href = `mailto:${email}`;
  } else {
    contato.href = "#contato";
  }
}

/* =====================================================
   BOTÃO VOLTAR AO TOPO
   ===================================================== */

const backToTop = $("#backToTop");

window.addEventListener("scroll", () => {
  backToTop.classList.toggle("visible", window.scrollY > 500);
}, { passive: true });

backToTop.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth"
  });
});

/* =====================================================
   IMAGENS COM ERRO DE CARREGAMENTO
   ===================================================== */

document.addEventListener("error", evento => {
  const imagem = evento.target;

  if (!(imagem instanceof HTMLImageElement)) {
    return;
  }

  if (!imagem.matches("[data-cover-title]")) {
    return;
  }

  const titulo = imagem.dataset.coverTitle || "E-book";
  const fallback = document.createElement("div");

  fallback.className = "cover-fallback";
  fallback.setAttribute("role", "img");
  fallback.setAttribute("aria-label", `Capa ilustrativa de ${titulo}`);

  fallback.innerHTML = `
    <span class="fallback-symbol" aria-hidden="true">✳</span>
    <span class="fallback-title"></span>
    <span class="fallback-caption">BIBLIOTECA ÁUREA</span>
  `;

  fallback.querySelector(".fallback-title").textContent = titulo;

  imagem.replaceWith(fallback);
}, true);

/* =====================================================
   INICIALIZAÇÃO
   ===================================================== */

function iniciarBiblioteca() {
  carregarFavoritos();
  carregarTema();
  configurarIdentidade();

  renderizarCategorias();
  sincronizarFiltros();

  renderizarDestaques();
  renderizarPopulares();
  renderizarBiblioteca();
}

iniciarBiblioteca();
