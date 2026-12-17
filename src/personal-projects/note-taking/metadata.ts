import type { ProjectMetadata } from "../../portfolio/projects";
import preview from "./editor-dark.png";

export default {
  slug: "note-taking",
  title: { pt: "Notecraft", en: "Notecraft" },
  description: {
    pt: "Espaço de notas com editor em blocos e um servidor MCP que permite controlar o que um assistente de IA pode ler ou editar.",
    en: "A note-taking workspace with a block editor and a built-in MCP server that lets you control what an AI assistant can read or edit.",
  },
  tags: ["Go", "Inertia", "React", "PostgreSQL", "MCP"],
  status: { pt: "Público no GitHub", en: "Public on GitHub" },
  preview,
} satisfies ProjectMetadata;
