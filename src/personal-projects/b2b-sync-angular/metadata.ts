import type { ProjectMetadata } from "../../portfolio/projects";
import preview from "./dashboard.webp";

export default {
  slug: "b2b-sync-angular",
  title: { pt: "B2B Sync", en: "B2B Sync" },
  description: {
    pt: "Painel de conciliação financeira para quem vende em vários marketplaces. Reúne vendas e repasses e mostra quais pagamentos estão pendentes ou divergem do valor previsto.",
    en: "A reconciliation dashboard for merchants selling across multiple marketplaces. It brings sales and payouts together and flags missing payments and unexpected amounts.",
  },
  tags: ["Angular SSR", "Java", "Spring Boot", "Redis", "Docker"],
  status: { pt: "Público no GitHub", en: "Public on GitHub" },
  preview,
} satisfies ProjectMetadata;
