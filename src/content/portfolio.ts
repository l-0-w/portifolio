/**
 * Conteúdo de exemplo para avaliar o desenho.
 * Troque pelos seus dados quando quiser — a página inteira lê daqui.
 * Um href "#" não navega. Um href que começa com http abre em nova aba.
 * Em cada projeto, `accent` colore o endereço e a tinta da gravura.
 * `motif` "hatch", "dots" ou "cross" imprime o fundo; "plain" deixa o papel liso.
 * Na aba, o retrato seleciona o projeto. O botão da chapa abre `/projetos/slug`.
 * Cada projeto tem três `tags`, quatro `marks` e um `poster`.
 * `mark: "novo"` imprime a tarja. A ordem do elenco está em `rosterSlots`.
 * As gravuras ficam em `public/projetos/`.
 * `linkLabel` nomeia o link externo da folha quando o href começa com http.
 * `visibility` imprime o adesivo Público ou Privado. Projeto privado fica com `href` "#"
 * e `repos` sem `href`; o público leva o link de cada repositório.
 * O perfil tem `trade` e três `tags`. Escrituras e leituras têm `id`.
 * Uma leitura pode ter `cover`, o caminho da capa em `public/`.
 * O clique seleciona a escritura ou a leitura. O botão "Ler" só aparece se o href começa com http.
 */

export type InlinePart = {
  text: string;
  href?: string;
  badge?: boolean;
};

export type SocialIcon = "linkedin" | "github" | "mail";

export type SocialLink = {
  label: string;
  href: string;
  icon: SocialIcon;
};

export type ProjectIcon =
  | "book"
  | "clipboard"
  | "grid"
  | "bell"
  | "notebook"
  | "type"
  | "cube"
  | "chip"
  | "terminal"
  | "network"
  | "database"
  | "cart"
  | "coffee"
  | "chat";

export type Wash =
  | "verdigris"
  | "sand"
  | "periwinkle"
  | "rose"
  | "sage"
  | "stone";

export type Accent = "teal" | "ochre" | "plum" | "red" | "green" | "blue";

export type Motif = "hatch" | "dots" | "cross" | "plain";

export const posterIds = ["lamp", "press", "sheet", "pin", "folio", "sort"] as const;

export type PosterId = (typeof posterIds)[number];

export const craftMarks = [
  "tipo",
  "grade",
  "cor",
  "papel",
  "movimento",
  "prova",
  "voz",
  "medida",
] as const;

export type CraftMark = (typeof craftMarks)[number];

export const craftMarkLabel: Record<CraftMark, string> = {
  tipo: "Tipo",
  grade: "Grade",
  cor: "Cor",
  papel: "Papel",
  movimento: "Movimento",
  prova: "Prova",
  voz: "Voz",
  medida: "Medida",
};

export type Visibility = "publico" | "privado";

export const visibilityLabel: Record<Visibility, string> = {
  publico: "Público",
  privado: "Privado",
};

/** Um repositório do projeto. Só o público tem `href`. */
export type Repo = {
  name: string;
  href?: string;
};

export type ProjectFigure = {
  src: string;
  alt: string;
  title: string;
  description: string;
};

export type Project = {
  slug: string;
  title: string;
  description: string;
  url: string;
  href: string;
  linkLabel?: string;
  icon: ProjectIcon;
  accent: Accent;
  motif: Motif;
  mark?: "novo" | "destaque";
  visibility: Visibility;
  repos: readonly Repo[];
  poster: PosterId;
  tags: readonly [string, string, string];
  marks: readonly [CraftMark, CraftMark, CraftMark, CraftMark];
  figures: ProjectFigure[];
};

export type Writing = {
  id: string;
  title: string;
  dek: string;
  date: string;
  dateTime: string;
  href: string;
};

export type ReadingStatus = "lendo" | "na-mesa" | "lido";

export type Reading = {
  id: string;
  title: string;
  author: string;
  status: ReadingStatus;
  note?: string;
  wash: Wash;
  cover?: string;
};

export const statusLabel: Record<ReadingStatus, string> = {
  lendo: "Lendo",
  "na-mesa": "Na mesa",
  lido: "Lido",
};

export const writings: Writing[] = [];

export const profile = {
  name: "Luiz Felipe",
  kicker: "Folha pessoal",
  trade: "Full-stack / System Programming",
  tags: ["Full-stack", "Sistemas", "Gráficos"] as const,
  year: 2026,
  description:
    "Sistemas de suporte e controle administrativo, computação gráfica e programação de sistemas.",
  paragraphs: [
    [
      {
        text: "Trabalhou na Revele Cosméticos, na Revele PRO e na CodigoUP, criando sistemas de suporte e controle administrativo, e levantou requisitos de pequenas empresas para criar soluções agradáveis. Estuda e gosta bastante de computação gráfica e de programação de sistemas.",
      },
    ],
    [
      { text: "Também gosta de ler " },
      { text: "livros", href: "#lendo" },
      ...(writings.length > 0
        ? [
            {
              text: " sobre a área, de conhecer tecnologias novas e de escrever ",
            },
            { text: "artigos", href: "#escrituras" },
            { text: " sobre descobertas e feitos." },
          ]
        : [{ text: " sobre a área e de conhecer tecnologias novas." }]),
    ],
  ] satisfies InlinePart[][],
};

export const platformIds = [
  "web",
  "sistemas",
  "graficos",
  "backend",
  "mobile",
  "devops",
  "nuvem",
  "ferramentas",
  "explorando",
] as const;

export type PlatformId = (typeof platformIds)[number];

export type Platform = {
  id: PlatformId;
  title: string;
  lead: string;
  accent: Accent;
  items: readonly string[];
};

/** O que está na mão, por plataforma. O último grupo é o que ainda se explora. */
export const platforms: readonly Platform[] = [
  {
    id: "web",
    title: "Web",
    lead: "Interfaces e tudo o que roda no navegador.",
    accent: "teal",
    items: ["React", "Next.js", "Vite", "React Router", "Tailwind CSS", "shadcn/ui", "Axios", "TypeScript", "JavaScript"],
  },
  {
    id: "sistemas",
    title: "Sistemas",
    lead: "Memória, rede e o que fica perto da máquina.",
    accent: "red",
    items: ["C", "C++", "Rust", "Zig", "CMake", "Cargo", "Npcap", "clangd"],
  },
  {
    id: "graficos",
    title: "Gráficos",
    lead: "Pixels, câmeras e matrizes feitos à mão.",
    accent: "blue",
    items: ["OpenGL", "GLFW", "GLM", "GLSL", "Ray tracing"],
  },
  {
    id: "backend",
    title: "Back-end",
    lead: "APIs, bancos e a lógica que fica no servidor.",
    accent: "ochre",
    items: ["Java", "Spring Boot", "Node.js", "Express", "Hono", "Axum", "Tokio", "Python", "JWT", "Knex", "SQLite", "libSQL"],
  },
  {
    id: "mobile",
    title: "Mobile e IoT",
    lead: "Apps de celular e firmware que falam em tempo real.",
    accent: "green",
    items: ["React Native", "Expo", "EAS", "ESP32", "PlatformIO", "WebSocket", "Tauri"],
  },
  {
    id: "devops",
    title: "DevOps e testes",
    lead: "Empacotar, testar e colocar no ar.",
    accent: "plum",
    items: ["Docker", "Docker Compose", "GitHub Actions", "Git", "Jest", "Playwright", "Postman"],
  },
  {
    id: "nuvem",
    title: "Nuvem",
    lead: "Onde as coisas rodam e ficam hospedadas.",
    accent: "teal",
    items: ["Google Cloud", "AWS", "Vercel", "Render", "Railway", "Turso", "GitHub Pages"],
  },
  {
    id: "ferramentas",
    title: "Ferramentas",
    lead: "Editores e o ambiente do dia a dia.",
    accent: "ochre",
    items: ["CLion", "IntelliJ", "VS Code", "Neovim", "WSL2", "Claude Code", "Shell"],
  },
  {
    id: "explorando",
    title: "Explorando",
    lead: "O que está na mesa de estudo agora.",
    accent: "red",
    items: ["WebTransport", "QUIC", "Gemini Live API", "ONNX"],
  },
];

export const socialLinks: SocialLink[] = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/luiz-felipe-oliveira-520578331/",
    icon: "linkedin",
  },
  { label: "GitHub", href: "https://github.com/L-0-W", icon: "github" },
  { label: "E-mail", href: "mailto:fluiz7880@gmail.com", icon: "mail" },
];

/** A aba Escrituras só aparece quando existe uma escritura para ler. */
const allSections = [
  { id: "projetos", label: "Projetos", dek: "" },
  {
    id: "escrituras",
    label: "Escrituras",
    dek: "Notas curtas sobre ofício, tipo e interface.",
  },
  { id: "lendo", label: "Lendo", dek: "" },
  { id: "tecnologias", label: "Tecnologias", dek: "" },
] as const;

export type SectionId = (typeof allSections)[number]["id"];

export const sections = allSections.filter(
  (section) => section.id !== "escrituras" || writings.length > 0,
);

const open = (name: string): Repo => ({
  name,
  href: `https://github.com/L-0-W/${name}`,
});

const closed = (name: string): Repo => ({ name });

const github = (name: string) => `github.com/L-0-W/${name}`;
const sealedUrl = (name: string) => `privado · ${name}`;

export const projects: Project[] = [
  {
    slug: "portal-administrativo",
    title: "Portal Administrativo",
    description:
      "Portal para o dia a dia de uma empresa: boletos, recebimentos, transferências, usuários e plugins para falar com outros lugares, como WhatsApp, Instagram, Gmail e MCP. Nasceu para a Revele Cosméticos e serve a qualquer operação.",
    url: sealedUrl("revele_portal_muriae"),
    href: "#",
    icon: "clipboard",
    accent: "ochre",
    motif: "dots",
    mark: "novo",
    visibility: "privado",
    repos: [closed("revele_portal_muriae")],
    poster: "sheet",
    tags: ["Administrativo", "Utilizável", "Em evolução"],
    marks: ["grade", "medida", "prova", "voz"],
    figures: [
      {
        src: "/projetos/portal-recebimentos.png",
        alt: "Tela de recebimentos com o saldo do período, cinco lançamentos e o caixa em dinheiro.",
        title: "Os recebimentos",
        description:
          "O dia entra numa lista, com o saldo, a forma e o que ainda falta lançar.",
      },
      {
        src: "/projetos/portal-boletos.png",
        alt: "Tela de boletos com quatro vencimentos, o total a pagar e um boleto vencido.",
        title: "Os boletos",
        description:
          "Vencimento, situação e o total a pagar ficam no mesmo balcão.",
      },
      {
        src: "/projetos/portal-transferencias.png",
        alt: "Tela de transferências com o formulário e um lançamento entre caixas.",
        title: "As transferências",
        description:
          "O valor sai de um caixa e entra em outro, com a data na mesma linha.",
      },
      {
        src: "/projetos/portal-usuarios.png",
        alt: "Tela de usuários com a conta administradora e as permissões por área.",
        title: "Os usuários",
        description: "Cada conta leva o que pode ver, criar, editar e apagar.",
      },
      {
        src: "/projetos/portal-plugins.png",
        alt: "Tela de plugins com os cartões de MCP, WhatsApp, Instagram e Bling.",
        title: "Os plugins",
        description:
          "Um encaixe para falar com outros lugares: MCP, WhatsApp, Instagram e Bling.",
      },
    ],
  },
  {
    slug: "grifo",
    title: "Grifo",
    description:
      "Uma mesa de estudo: leitor de PDF com marcações e notas ligadas num grafo, a Mesa. Monorepo com app web, desktop (Tauri), celular (Expo), CLI própria e uma API de sincronização com OCR. Funciona offline no navegador.",
    url: sealedUrl("brain-study"),
    href: "#",
    icon: "notebook",
    accent: "plum",
    motif: "cross",
    mark: "destaque",
    visibility: "privado",
    repos: [closed("brain-study")],
    poster: "folio",
    tags: ["Estudo", "Monorepo", "Em evolução"],
    marks: ["grade", "movimento", "prova", "papel"],
    figures: [
      {
        src: "/projetos/grifo-mesa.webp",
        alt: "A Mesa de estudos vazia, com uma coruja e a pergunta 'O que vamos estudar?'.",
        title: "A Mesa",
        description:
          "Começa vazia: livros, vídeos, blogs e artigos entram e o que tem algo em comum se liga sozinho.",
      },
      {
        src: "/projetos/grifo-grafo.webp",
        alt: "A Mesa com oito nós de estudo ligados por linhas tracejadas, como Sistemas operacionais, Memória virtual, Redes e Ray tracing.",
        title: "O grafo",
        description:
          "Cada tema vira um nó, e as ligações montam o mapa do que se estuda.",
      },
      {
        src: "/projetos/grifo-ficha.webp",
        alt: "A ficha de um nó chamado Sistemas operacionais, com o estado de estudo, ligações, livros, notas, etiquetas e links.",
        title: "A ficha",
        description:
          "Cada nó tem estado de estudo, livros, notas, etiquetas e links.",
      },
    ],
  },
  {
    slug: "revele-portal",
    title: "Revele Portal",
    description:
      "ERP em três partes: um orquestrador em Rust que integra APIs como Mercos e Bling e carrega plugins Node.js por IPC, um SDK de plugins com telas dirigidas pelo servidor e um front em React com design system próprio.",
    url: sealedUrl("RevelePortal-*"),
    href: "#",
    icon: "grid",
    accent: "teal",
    motif: "hatch",
    mark: "destaque",
    visibility: "privado",
    repos: [
      closed("RevelePortal-Backend"),
      closed("RevelePortal-Frontend"),
      closed("RevelePortal-Plugin"),
    ],
    poster: "press",
    tags: ["Rust", "Plugins", "Em evolução"],
    marks: ["movimento", "grade", "medida", "prova"],
    figures: [],
  },
  {
    slug: "opengl",
    title: "OpenGL",
    description:
      "Mini engine gráfica 3D feita do zero em C e C++ modernos. Duas camadas: ENGINE (janela, câmera, malhas, shaders GLSL, teclado e mouse) e APP (eventos, comandos e mundo). GLFW e GLM entram por CMake.",
    url: github("opengl"),
    href: "https://github.com/L-0-W/opengl",
    linkLabel: "Código",
    icon: "cube",
    accent: "blue",
    motif: "cross",
    mark: "destaque",
    visibility: "publico",
    repos: [open("opengl")],
    poster: "pin",
    tags: ["Gráficos", "C / C++", "Estudo"],
    marks: ["movimento", "cor", "medida", "grade"],
    figures: [],
  },
  {
    slug: "storage-gram",
    title: "Storage Gram",
    description:
      "Workspace em Rust que usa o Telegram como camada de armazenamento. Tem uma API de bancos e tabelas (create_db, create_table, insert, get), macros procedurais com #[derive(StoreTable)] e um site de documentação.",
    url: github("storage_gram"),
    href: "https://github.com/L-0-W/storage_gram",
    linkLabel: "Código",
    icon: "terminal",
    accent: "red",
    motif: "dots",
    visibility: "publico",
    repos: [open("storage_gram")],
    poster: "sort",
    tags: ["Rust", "Macros", "Experimento"],
    marks: ["tipo", "grade", "prova", "medida"],
    figures: [],
  },
  {
    slug: "helpsecure",
    title: "HelpSecure",
    description:
      "Sistema IoT de ponta a ponta: app em React Native (Expo) com telas de autenticação e firmware em C++ para ESP32-CAM, com câmera, sensor ultrassônico e comunicação em tempo real por WebSocket.",
    url: github("HelpSecure"),
    href: "https://github.com/L-0-W/HelpSecure",
    linkLabel: "Código",
    icon: "bell",
    accent: "green",
    motif: "hatch",
    visibility: "publico",
    repos: [open("HelpSecure")],
    poster: "lamp",
    tags: ["IoT", "Mobile", "Protótipo"],
    marks: ["voz", "movimento", "medida", "prova"],
    figures: [],
  },
  {
    slug: "api-robotica-movel",
    title: "API de Robótica Móvel",
    description:
      "Back-end em Rust (Axum e Tokio) para um robô móvel: login com Argon2 e tokens assinados, SQLite, streaming de câmera por WebSocket e reconhecimento facial com modelos ONNX.",
    url: sealedUrl("API_ROBOTICA_MOVEL"),
    href: "#",
    icon: "chip",
    accent: "ochre",
    motif: "cross",
    visibility: "privado",
    repos: [closed("API_ROBOTICA_MOVEL")],
    poster: "lamp",
    tags: ["Rust", "Robótica", "Protótipo"],
    marks: ["voz", "movimento", "prova", "medida"],
    figures: [],
  },
  {
    slug: "cloud-streaming",
    title: "Cloud Streaming",
    description:
      "Experimento de tela remota: o cliente captura a tela, converte as cores, codifica em H.264 e envia por WebTransport e QUIC a um servidor concorrente em Rust. Usa certificados autoassinados, só para teste.",
    url: sealedUrl("cloudex · cloud_server · cloud_apps"),
    href: "#",
    icon: "network",
    accent: "blue",
    motif: "dots",
    visibility: "privado",
    repos: [closed("cloudex"), closed("cloud_server"), closed("cloud_apps")],
    poster: "sort",
    tags: ["Rust", "QUIC", "Experimento"],
    marks: ["movimento", "cor", "medida", "prova"],
    figures: [],
  },
  {
    slug: "simples-sniffer",
    title: "Simples Sniffer",
    description:
      "Sniffer de pacotes de rede para Windows com Npcap, com build em Zig integrando código C. Estudo de captura e análise de tráfego bruto.",
    url: github("simples_sniffer"),
    href: "https://github.com/L-0-W/simples_sniffer",
    linkLabel: "Código",
    icon: "network",
    accent: "red",
    motif: "hatch",
    visibility: "publico",
    repos: [open("simples_sniffer")],
    poster: "pin",
    tags: ["Redes", "C / Zig", "Estudo"],
    marks: ["medida", "prova", "movimento", "grade"],
    figures: [],
  },
  {
    slug: "twod-math-lib",
    title: "TwoDMathLib",
    description:
      "Biblioteca de matemática 2D em C e C++ (C23 e C++26) para vetores e geometria, empacotada com CMake e Presets, com testes lógicos e testes visuais em suítes separadas.",
    url: github("TwoDMathLib"),
    href: "https://github.com/L-0-W/TwoDMathLib",
    linkLabel: "Código",
    icon: "type",
    accent: "teal",
    motif: "cross",
    visibility: "publico",
    repos: [open("TwoDMathLib")],
    poster: "sort",
    tags: ["Matemática", "C / C++", "Em evolução"],
    marks: ["medida", "grade", "prova", "tipo"],
    figures: [],
  },
  {
    slug: "api-fundacao-guia",
    title: "API Fundação Guia",
    description:
      "API REST em TypeScript, em camadas (router, controller, business, data), para eventos, notícias e vagas de uma fundação. Tem JWT, Argon2, Knex com SQLite, testes em Jest, front-end próprio e um scraper que a alimenta.",
    url: "3 repositórios · github.com/L-0-W",
    href: "https://github.com/L-0-W/API_FUNDACAO_GUIA",
    linkLabel: "Código da API",
    icon: "database",
    accent: "green",
    motif: "dots",
    visibility: "publico",
    repos: [
      open("API_FUNDACAO_GUIA"),
      open("API_FUNDACAO_GUIA_FRONT"),
      open("fundacao_scrapper"),
    ],
    poster: "sheet",
    tags: ["Full-stack", "API REST", "Testado"],
    marks: ["grade", "prova", "medida", "voz"],
    figures: [],
  },
  {
    slug: "allocators",
    title: "Allocators",
    description:
      "Estudo de alocadores de memória customizados em C++, com um alocador linear e a aritmética de ponteiros feita à mão.",
    url: github("allocators"),
    href: "https://github.com/L-0-W/allocators",
    linkLabel: "Código",
    icon: "chip",
    accent: "plum",
    motif: "plain",
    visibility: "publico",
    repos: [open("allocators")],
    poster: "press",
    tags: ["Memória", "C++", "Estudo"],
    marks: ["medida", "prova", "grade", "papel"],
    figures: [],
  },
  {
    slug: "ray-tracer",
    title: "Ray Tracer",
    description:
      "Ray tracer em Rust: vetores, raios e cores gerando imagens PPM, com ambiente reproduzível em Nix.",
    url: github("color_image_creator"),
    href: "https://github.com/L-0-W/color_image_creator",
    linkLabel: "Código",
    icon: "cube",
    accent: "ochre",
    motif: "dots",
    visibility: "publico",
    repos: [open("color_image_creator")],
    poster: "lamp",
    tags: ["Gráficos", "Rust", "Estudo"],
    marks: ["cor", "medida", "prova", "movimento"],
    figures: [],
  },
  {
    slug: "red4api",
    title: "RED4api",
    description:
      "Biblioteca em C++ para aprender modding de Cyberpunk 2077: integra o RED4ext.SDK a um transpilador que gera scripts .reds. Está incompleta e não pretende substituir as ferramentas tradicionais.",
    url: github("RED4api"),
    href: "https://github.com/L-0-W/RED4api",
    linkLabel: "Código",
    icon: "terminal",
    accent: "red",
    motif: "cross",
    visibility: "publico",
    repos: [open("RED4api")],
    poster: "folio",
    tags: ["Modding", "C++", "Inacabado"],
    marks: ["tipo", "grade", "medida", "prova"],
    figures: [],
  },
  {
    slug: "revele-automacoes",
    title: "Revele Automações",
    description:
      "Bots e scripts para o varejo: robô de estoque que consolida faltantes e compras, automação de WhatsApp, rotina em Python que acha clientes inativos nas planilhas de vendas e uma landing page institucional.",
    url: sealedUrl("Revele-Sistemas · revele_lading_page"),
    href: "#",
    icon: "terminal",
    accent: "teal",
    motif: "plain",
    visibility: "privado",
    repos: [closed("Revele-Sistemas"), closed("revele_lading_page")],
    poster: "pin",
    tags: ["Automação", "Varejo", "Scripts"],
    marks: ["voz", "movimento", "medida", "prova"],
    figures: [],
  },
  {
    slug: "garimpai",
    title: "GarimpAI",
    description:
      "Protótipo de app mobile de chat com IA para lojistas, em Expo e HeroUI Native, com animações em Reanimated e dados simulados. O agente e a integração com o Bling ainda não existem.",
    url: sealedUrl("garimpai-cui"),
    href: "#",
    icon: "chat",
    accent: "plum",
    motif: "hatch",
    visibility: "privado",
    repos: [closed("garimpai-cui")],
    poster: "lamp",
    tags: ["Mobile", "Protótipo", "Dados simulados"],
    marks: ["voz", "movimento", "cor", "grade"],
    figures: [],
  },
  {
    slug: "look-at-function",
    title: "LookAtFunction",
    description:
      "Experimento em Rust com a função look-at das câmeras 3D: vetores, matrizes 4×4 e as duas direções, da câmera para o mundo e do mundo para a câmera.",
    url: github("LookAtFunction"),
    href: "https://github.com/L-0-W/LookAtFunction",
    linkLabel: "Código",
    icon: "cube",
    accent: "blue",
    motif: "plain",
    visibility: "publico",
    repos: [open("LookAtFunction")],
    poster: "pin",
    tags: ["Gráficos", "Rust", "Experimento"],
    marks: ["medida", "grade", "movimento", "prova"],
    figures: [],
  },
  {
    slug: "reactshop-cart-explorer",
    title: "ReactShop",
    description:
      "Mini e-commerce em React e TypeScript sobre a Fake Store API: listagem, detalhes, filtro por categoria na URL, carrinho com Context API, favoritos e layout mobile-first com shadcn/ui.",
    url: github("reactshop-cart-explorer"),
    href: "https://github.com/L-0-W/reactshop-cart-explorer",
    linkLabel: "Código",
    icon: "cart",
    accent: "green",
    motif: "hatch",
    visibility: "publico",
    repos: [open("reactshop-cart-explorer")],
    poster: "sheet",
    tags: ["Front-end", "React", "Estudo"],
    marks: ["grade", "cor", "tipo", "prova"],
    figures: [
      {
        src: "/projetos/reactshop-loja.webp",
        alt: "Página inicial da ReactShop, com o título de boas-vindas, o filtro por categoria e a fileira de itens mais comprados.",
        title: "A loja",
        description:
          "A vitrine lista os produtos da Fake Store API, com favoritos e um filtro por categoria.",
      },
      {
        src: "/projetos/reactshop-produto.webp",
        alt: "Página de um produto, uma jaqueta masculina, com foto, nota, preço, descrição e botão de adicionar ao carrinho.",
        title: "O produto",
        description:
          "Cada produto tem a sua rota, com foto, nota, preço e descrição.",
      },
      {
        src: "/projetos/reactshop-carrinho.webp",
        alt: "Carrinho com três itens, os botões de quantidade e o resumo do pedido com o total.",
        title: "O carrinho",
        description:
          "O carrinho vive num Context: muda a quantidade, remove itens e soma o total.",
      },
    ],
  },
  {
    slug: "ai-persona",
    title: "AI Persona",
    description:
      "Experimento com a Gemini Live API, do Google: personagens de IA com voz, áudio e vídeo em tempo real, cada uma em seu processo e ligadas a uma página web por WebSocket.",
    url: sealedUrl("AI_Persona"),
    href: "#",
    icon: "chat",
    accent: "ochre",
    motif: "dots",
    visibility: "privado",
    repos: [closed("AI_Persona")],
    poster: "lamp",
    tags: ["IA", "Python", "Experimento"],
    marks: ["voz", "movimento", "prova", "medida"],
    figures: [],
  },
  {
    slug: "itau-java-api",
    title: "Itaú Java API",
    description:
      "API de transações e estatísticas em Java com Spring Boot, feita como desafio técnico de back-end.",
    url: github("Itau_Java_API"),
    href: "https://github.com/L-0-W/Itau_Java_API",
    linkLabel: "Código",
    icon: "coffee",
    accent: "red",
    motif: "plain",
    visibility: "publico",
    repos: [open("Itau_Java_API")],
    poster: "sheet",
    tags: ["Back-end", "Java", "Desafio"],
    marks: ["medida", "prova", "grade", "voz"],
    figures: [],
  },
  {
    slug: "cli-books",
    title: "CLI Books",
    description:
      "Aplicação de livros em Java com Spring Boot, dividida em um módulo de API e um módulo de linha de comando.",
    url: github("CLI_BOOKS"),
    href: "https://github.com/L-0-W/CLI_BOOKS",
    linkLabel: "Código",
    icon: "book",
    accent: "teal",
    motif: "cross",
    visibility: "publico",
    repos: [open("CLI_BOOKS")],
    poster: "folio",
    tags: ["Java", "Spring Boot", "Estudo"],
    marks: ["tipo", "grade", "prova", "voz"],
    figures: [],
  },
  {
    slug: "trabalho-ed-final",
    title: "Estruturas de Dados",
    description:
      "Estruturas de dados feitas à mão em Java (árvore AVL, árvore B e vetor), com relatórios que comparam o tempo de inserção, busca e ordenação.",
    url: github("trabalho_ED_final"),
    href: "https://github.com/L-0-W/trabalho_ED_final",
    linkLabel: "Código",
    icon: "notebook",
    accent: "plum",
    motif: "hatch",
    visibility: "publico",
    repos: [open("trabalho_ED_final")],
    poster: "sort",
    tags: ["Algoritmos", "Java", "Faculdade"],
    marks: ["medida", "grade", "prova", "papel"],
    figures: [],
  },
  {
    slug: "trabalho-poo",
    title: "Pedidos e SOLID",
    description:
      "Sistema de pedidos e pagamentos em console, em Java, em que cada funcionalidade destaca um princípio SOLID, com Strategy para desconto, frete e pagamento.",
    url: github("trabalho_poo"),
    href: "https://github.com/L-0-W/trabalho_poo",
    linkLabel: "Código",
    icon: "coffee",
    accent: "blue",
    motif: "plain",
    visibility: "publico",
    repos: [open("trabalho_poo")],
    poster: "press",
    tags: ["POO", "Java", "Faculdade"],
    marks: ["grade", "prova", "medida", "tipo"],
    figures: [],
  },
  {
    slug: "folha",
    title: "Folha",
    description:
      "Este site: um portfólio em palco de pôster, em Next.js e TypeScript, com o conteúdo todo dirigido por um único arquivo tipado e uma folha para cada projeto.",
    url: github("portifolio"),
    href: "https://github.com/L-0-W/portifolio",
    linkLabel: "Código",
    icon: "type",
    accent: "ochre",
    motif: "cross",
    visibility: "publico",
    repos: [open("portifolio")],
    poster: "folio",
    tags: ["Web", "Next.js", "Em evolução"],
    marks: ["tipo", "grade", "cor", "papel"],
    figures: [],
  },
];

export type RosterSlot =
  | { kind: "project"; slug: string }
  | { kind: "held"; id: string; title: string }
  | { kind: "sealed"; id: string };

export const rosterSlots: readonly RosterSlot[] = [
  { kind: "project", slug: "portal-administrativo" },
  { kind: "project", slug: "grifo" },
  { kind: "project", slug: "revele-portal" },
  { kind: "project", slug: "opengl" },
  { kind: "project", slug: "storage-gram" },
  { kind: "project", slug: "cloud-streaming" },
  { kind: "project", slug: "api-robotica-movel" },
  { kind: "project", slug: "helpsecure" },
  { kind: "project", slug: "api-fundacao-guia" },
  { kind: "project", slug: "simples-sniffer" },
  { kind: "project", slug: "twod-math-lib" },
  { kind: "project", slug: "revele-automacoes" },
  { kind: "project", slug: "red4api" },
  { kind: "project", slug: "allocators" },
  { kind: "project", slug: "ray-tracer" },
  { kind: "project", slug: "look-at-function" },
  { kind: "project", slug: "garimpai" },
  { kind: "project", slug: "reactshop-cart-explorer" },
  { kind: "project", slug: "folha" },
  { kind: "project", slug: "ai-persona" },
  { kind: "project", slug: "itau-java-api" },
  { kind: "project", slug: "cli-books" },
  { kind: "project", slug: "trabalho-ed-final" },
  { kind: "project", slug: "trabalho-poo" },
];

export const readings: Reading[] = [
  {
    id: "beautiful-cpp",
    title: "Beautiful C++",
    author: "J. Guy Davidson e Kate Gregory",
    status: "lendo",
    wash: "sage",
    cover: "/leituras/beautiful-cpp.png",
  },
  {
    id: "crafting-interpreters",
    title: "Crafting Interpreters",
    author: "Robert Nystrom",
    status: "lendo",
    wash: "stone",
    cover: "/leituras/crafting-interpreters.png",
  },
];
