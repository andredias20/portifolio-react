import type { ProjectMetadata } from "../../portfolio/projects";
import preview from "./dashboard.webp";

export default {
  slug: "b2b-sync-angular",
  title: { pt: "B2B Sync", en: "B2B Sync" },
  description: {
    pt: "Painel para acompanhar vendas de lojas virtuais e conferir se os repasses dos marketplaces batem com os valores previstos.",
    en: "A dashboard for tracking online sales and checking marketplace payouts against expected amounts.",
  },
  tags: ["Angular SSR", "Spring Boot", "Redis", "Docker"],
  status: { pt: "Público no GitHub", en: "Public on GitHub" },
  preview,
} satisfies ProjectMetadata;
