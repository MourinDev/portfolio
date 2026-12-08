# Portfólio · Felipe Moura

Meu portfólio de desenvolvedor júnior: projetos, como eu trabalho e como falar comigo.

Feito com **Next.js 16** (App Router), **TypeScript** e **Tailwind CSS 4**. A página é estática: não tem banco nem JavaScript no navegador além do que o Next.js precisa.

## O que tem na página

- **Topo:** quem eu sou, a stack e os links para o GitHub e o LinkedIn.
- **Projetos:** Syntex Ads, as duas landing pages de portfólio, o StockMind (em grupo, com o crédito do back-end ao João Santana), a lista de tarefas em Django e o organizador de arquivos em Python.
- **Como trabalho:** as três regras que eu sigo.
- **Sobre e contato.**

## Como rodar

```bash
npm install
npm run dev
```

Abre em [http://localhost:3000](http://localhost:3000).

| Comando | O que faz |
| --- | --- |
| `npm run dev` | servidor de desenvolvimento |
| `npm run build` | build de produção |
| `npm run lint` | ESLint |

## Onde mexer

- Textos e lista de projetos: `src/content/site.ts`
- Página: `src/app/page.tsx`
- Cores (as mesmas do meu banner do LinkedIn): `src/app/globals.css`
- Imagens dos projetos: `src/assets/`
