import type { StaticImageData } from "next/image";

import barbearia from "@/assets/barbearia.png";
import b2b from "@/assets/b2b.png";
import stockmind from "@/assets/stockmind.png";
import syntexAds from "@/assets/syntex-ads.png";

export const links = {
  github: "https://github.com/MourinDev",
  linkedin: "https://www.linkedin.com/in/felipemoura-developer/",
  repo: "https://github.com/MourinDev/portfolio",
};

export type ProjectLink =
  | { kind: "demo" | "code"; href: string }
  | { kind: "private" };

export type Project = {
  slug: string;
  tag: string;
  title: string;
  summary: string;
  highlights: string[];
  stack: string[];
  links: ProjectLink[];
  image?: { src: StaticImageData; alt: string };
  note?: string;
};

export const featured: Project[] = [
  {
    slug: "syntex-ads",
    tag: "Projeto pessoal",
    title: "Syntex Ads",
    summary:
      "Sistema que calcula se uma oferta pode dar lucro antes de gastar com anúncio e depois prepara a campanha no Meta Ads.",
    highlights: [
      "Não existe código para ligar campanha: tudo é criado pausado e só em conta de teste.",
      "Validador calcula o CPA de empate, estima o custo em 3 cenários e dá um veredito: viável, no limite ou inviável.",
      "A aprovação vale para um plano exato e vence em 72 horas.",
      "Permissão mínima: a chave de leitura é separada da de escrita, e os dados pessoais ficam só em hash.",
      "81 testes de unidade e 45 de integração.",
    ],
    stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "API de Marketing da Meta", "Vercel"],
    links: [{ kind: "private" }],
    image: {
      src: syntexAds,
      alt: "Fluxo do Syntex Ads: oferta, validador, página e imagens, campanha criada pausada no Meta Ads",
    },
  },
  {
    slug: "barbearia",
    tag: "Landing page · demo",
    title: "Barbearia premium",
    summary:
      "Site responsivo com foco em UI/UX, identidade visual e conversão. O visitante descobre o formato do rosto (visagismo) e recebe um resultado interativo.",
    highlights: [
      "Apresentação de serviços, depoimentos e contadores animados.",
      "Menu mobile acessível.",
    ],
    stack: ["HTML", "CSS", "JavaScript"],
    links: [{ kind: "demo", href: "https://atelie-do-corte.vercel.app" }],
    image: {
      src: barbearia,
      alt: "Topo da landing page da barbearia: Muito mais que um corte. A sua melhor versão.",
    },
    note: "Versão de portfólio, com marca e dados fictícios.",
  },
  {
    slug: "b2b",
    tag: "Landing page · demo",
    title: "Estúdio de tecnologia B2B",
    summary:
      "Landing page para um estúdio de tecnologia, feita para transformar visitantes corporativos em clientes.",
    highlights: [
      "Arquitetura componentizada, animações de entrada e contadores.",
      "Carrossel acessível e formulário com validação em um Route Handler do Next.js.",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    links: [{ kind: "demo", href: "https://quvel-studio.vercel.app" }],
    image: {
      src: b2b,
      alt: "Topo da landing page B2B: A primeira impressão da sua empresa não aceita segundas chances.",
    },
    note: "Versão de portfólio, com marca e dados fictícios.",
  },
  {
    slug: "stockmind",
    tag: "Projeto em grupo · Uniceplac",
    title: "StockMind",
    summary:
      "Controle de estoque para pequeno comércio, feito como projeto integrador do último semestre da faculdade.",
    highlights: [
      "Dashboard, cadastro de produtos, movimentações e QR Code de prateleira.",
      "Curva ABC e sugestão de compra pelo giro de cada produto.",
      "O back-end (banco, trigger de saldo e sugestão de compra) foi do João Santana.",
    ],
    stack: ["Next.js", "React", "TypeScript", "Prisma", "PostgreSQL"],
    links: [{ kind: "code", href: "https://github.com/MourinDev/stockmind" }],
    image: {
      src: stockmind,
      alt: "Capa do StockMind com um gráfico de curva ABC",
    },
  },
];

export const python: Project[] = [
  {
    slug: "django-tarefas",
    tag: "Python",
    title: "Lista de tarefas em Django",
    summary:
      "Aplicação web de lista de tarefas: cadastro e listagem com model, ModelForm, views e templates com herança de layout.",
    highlights: [],
    stack: ["Python", "Django"],
    links: [{ kind: "code", href: "https://github.com/MourinDev/django-lista-de-tarefas" }],
  },
  {
    slug: "organizador",
    tag: "Python",
    title: "Organizador de arquivos",
    summary:
      "Script que organiza uma pasta sozinho: move cada arquivo para a pasta da categoria dele (imagens, documentos, vídeos, áudios, compactados) e cria as pastas que faltarem.",
    highlights: [],
    stack: ["Python", "Automação"],
    links: [{ kind: "code", href: "https://github.com/MourinDev/organizador_arquivos.py" }],
  },
];

export const syntex = {
  role: "Cofundador e desenvolvedor",
  company: "SYNTEX Technology Partners",
  since: "desde set. 2026",
  summary:
    "Empresa de sites, sistemas e automações com IA para pequenos negócios, que abri com um sócio. Já temos dois projetos com clientes.",
  doing: [
    "Desenvolvo os sites e landing pages, do layout ao deploy na Vercel.",
    "Criei o Syntex Ads, que valida se uma oferta dá lucro antes de gastar com anúncio.",
    "Estou desenvolvendo o Syntex Atende, um atendente com IA no WhatsApp para clínicas.",
    "Participo do atendimento aos clientes: proposta, contrato, prazos e entrega.",
  ],
  stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "PostgreSQL", "IA"],
};

export const principles = [
  {
    title: "Travas antes das telas",
    text: "Quando o código mexe com dinheiro, primeiro decido o que ele não pode fazer. No Syntex Ads, tudo nasce pausado e só em conta de teste.",
  },
  {
    title: "Conta de dinheiro tem teste",
    text: "Erro em código que mexe com dinheiro não é bug, é prejuízo. Por isso as contas e as travas têm testes de unidade e de integração.",
  },
  {
    title: "IA como par, entendimento meu",
    text: "Uso IA (Claude) para acelerar. A regra é simples: só vai para produção o que eu entendo.",
  },
];

export const stack = [
  { group: "Linguagens", items: ["Python", "TypeScript", "JavaScript"] },
  { group: "Back-end e dados", items: ["Django", "Node.js", "Prisma", "PostgreSQL"] },
  { group: "Front-end", items: ["Next.js", "React", "Tailwind CSS", "HTML e CSS"] },
  { group: "Ferramentas", items: ["Git e GitHub", "Docker", "Vercel", "Figma"] },
];
