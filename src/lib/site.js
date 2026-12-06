/**
 * Prefixo de caminho usado quando o site é publicado em um subdiretório
 * (ex.: GitHub Pages em https://usuario.github.io/repositorio).
 * Definido no build pela variável NEXT_PUBLIC_BASE_PATH.
 */
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Resolve o caminho de um arquivo da pasta `public/` considerando o basePath. */
export const asset = (path) => `${basePath}${path}`;

export const site = {
  name: "Bruno Marques",
  role: "Desenvolvedor Full-Stack",
  description:
    "Portfólio de Bruno Marques, desenvolvedor full-stack com foco em DevOps, automação e infraestrutura em nuvem.",
  email: "bruno.pirschner@outlook.com",
  resume: "/bruno_marques_resume.pdf",
  social: {
    github: "https://github.com/brunopirschner",
    linkedin: "https://www.linkedin.com/in/brunopirschner/",
  },
};

export const navigation = [
  { id: "sobre", label: "Sobre" },
  { id: "habilidades", label: "Habilidades" },
  { id: "projetos", label: "Projetos" },
  { id: "contato", label: "Contato" },
];
