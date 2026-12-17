import type { ProjectMetadata } from "../../portfolio/projects";
import preview from "./editor-dark.png";

export default {
  slug: "note-taking",
  title: { pt: "Notecraft", en: "Notecraft" },
  description: {
    pt: "Espaço de documentação para equipes com editor em blocos, busca no conteúdo e integração com assistentes de IA. Cada equipe controla o que o assistente pode ler ou alterar.",
    en: "A team documentation workspace with a block editor, full-text search and AI integrations. Teams control what each assistant can read or change.",
  },
  tags: ["Go", "Inertia", "React", "PostgreSQL", "MCP"],
  status: { pt: "Público no GitHub", en: "Public on GitHub" },
  preview,
} satisfies ProjectMetadata;
