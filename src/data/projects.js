/**
 * Lista de projetos exibidos no portfólio.
 *
 * Campos:
 *  - name:        nome do projeto (obrigatório)
 *  - description: descrição curta (obrigatório)
 *  - tags:        tecnologias utilizadas (opcional)
 *  - site:        URL da versão publicada (opcional)
 *  - github:      URL do repositório (opcional)
 *  - video:       caminho de um vídeo em `public/` (opcional)
 *  - featured:    exibe o projeto na página inicial (opcional)
 */
export const projects = [
  {
    name: "Costs",
    description: "Sistema para gerenciar orçamentos e custos de projetos.",
    tags: ["React", "JavaScript", "CSS"],
    site: "https://projeto-costs-two.vercel.app/",
    github: "https://github.com/kayquemab/Projeto_Costs",
    featured: true,
  },
  {
    name: "100 Algoritmos",
    description: "Repositório com 100 algoritmos de lógica de programação.",
    tags: ["JavaScript", "Lógica"],
    github: "https://github.com/kayquemab/Projeto_Algoritmos",
    featured: true,
  },
  {
    name: "Google Glass",
    description: "Site informativo sobre o Google Glass e suas especificações.",
    tags: ["HTML", "CSS"],
    site: "https://google-glass-blue.vercel.app/",
    github: "https://github.com/kayquemab/Projeto_GoogleGlass",
    featured: true,
  },
];

export const featuredProjects = projects.filter((project) => project.featured);
