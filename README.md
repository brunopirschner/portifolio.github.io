<div align="center">

# Bruno Marques — Portfólio

Portfólio pessoal de **Bruno Marques**, desenvolvedor full-stack com foco em DevOps, automação e infraestrutura em nuvem.

[![Deploy](https://github.com/brunopirschner/portifolio.github.io/actions/workflows/nextjs.yml/badge.svg)](https://github.com/brunopirschner/portifolio.github.io/actions/workflows/nextjs.yml)
![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=nextdotjs)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38BDF8?logo=tailwindcss&logoColor=white)

**[🔗 Acessar o site](https://brunopirschner.github.io/portifolio.github.io/)** · [LinkedIn](https://www.linkedin.com/in/brunopirschner/) · [GitHub](https://github.com/brunopirschner)

</div>

---

## Sobre o projeto

Site estático (single page) que reúne apresentação, habilidades, projetos e formas de contato. Construído com Next.js (App Router) e exportado como HTML estático para hospedagem no GitHub Pages.

### Funcionalidades

- Seções de início, sobre, habilidades, projetos e contato com navegação por âncoras
- Animações com Framer Motion e efeito de digitação na apresentação
- Layout responsivo (mobile first) com Tailwind CSS
- Formulário de contato que abre o cliente de e-mail com a mensagem preenchida
- SEO básico (título, descrição e Open Graph) e página 404 personalizada
- Acessibilidade: HTML semântico, rótulos em links de ícones e atalho "pular para o conteúdo"
- Deploy automático no GitHub Pages via GitHub Actions

## Tecnologias

| Categoria  | Ferramentas                               |
| ---------- | ----------------------------------------- |
| Framework  | [Next.js 15](https://nextjs.org/) · React 19 |
| Estilo     | [Tailwind CSS 4](https://tailwindcss.com/) |
| Animações  | [Framer Motion](https://motion.dev/)      |
| Ícones     | Lucide React · React Icons                |
| Qualidade  | ESLint (`next/core-web-vitals`)           |
| CI/CD      | GitHub Actions · GitHub Pages             |

## Como executar

Pré-requisitos: **Node.js 20+** (a versão usada no CI está em [`.nvmrc`](.nvmrc)) e npm.

```bash
# Clonar o repositório
git clone https://github.com/brunopirschner/portifolio.github.io.git
cd portifolio.github.io

# Instalar as dependências
npm install

# Ambiente de desenvolvimento (http://localhost:3000)
npm run dev
```

### Scripts

| Comando           | Descrição                                           |
| ----------------- | --------------------------------------------------- |
| `npm run dev`     | Inicia o servidor de desenvolvimento                |
| `npm run build`   | Gera o site estático na pasta `out/`                |
| `npm run preview` | Serve localmente o conteúdo de `out/`               |
| `npm run lint`    | Executa o ESLint                                    |

## Estrutura

```
.
├── .github/workflows/   # Pipeline de lint, build e deploy
├── public/              # Arquivos estáticos (ícones, currículo)
└── src/
    ├── app/             # Rotas (App Router): página inicial, /projetos e 404
    ├── components/      # Seções da página e componentes reutilizáveis
    │   └── common/      # Section, Button, SocialLinks
    ├── data/            # Conteúdo editável: projetos e habilidades
    └── lib/site.js      # Dados pessoais, links e navegação
```

## Personalização

Todo o conteúdo fica separado dos componentes:

- **Dados pessoais e links** → [`src/lib/site.js`](src/lib/site.js)
- **Projetos** → [`src/data/projects.js`](src/data/projects.js). Projetos com `featured: true` aparecem na página inicial; quando houver projetos não destacados, o botão "Ver todos os projetos" (rota `/projetos`) aparece automaticamente. Vídeos opcionais devem ficar em `public/`.
- **Habilidades** → [`src/data/skills.js`](src/data/skills.js)
- **Currículo** → substitua `public/bruno_marques_resume.pdf`

## Deploy

O workflow [`nextjs.yml`](.github/workflows/nextjs.yml) roda lint e build em todo pull request e, a cada push na `main`, publica o conteúdo de `out/` no GitHub Pages.

O caminho base do site (ex.: `/portifolio.github.io`) é obtido automaticamente do GitHub Pages e passado ao build pela variável `NEXT_PUBLIC_BASE_PATH`. Em **Settings → Pages**, a origem deve estar configurada como **GitHub Actions**.

## Contato

- E-mail: [bruno.pirschner@outlook.com](mailto:bruno.pirschner@outlook.com)
- LinkedIn: [linkedin.com/in/brunopirschner](https://www.linkedin.com/in/brunopirschner/)
