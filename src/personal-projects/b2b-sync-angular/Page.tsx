import type { Language } from "../../portfolio/content";
import dashboard from "./dashboard.webp";
import dark from "./dark.webp";
import filters from "./filters.webp";
import mobile from "./mobile.webp";
import login from "./login.webp";
import { ProjectGallery } from "../ProjectGallery";

const screens = [
  { src: dashboard, pt: "Resumo das vendas e conciliação de repasses", en: "Sales, expected and received payouts, and discrepancies" },
  { src: filters, pt: "Filtros por situação, plataforma e conexão", en: "Filters by status, platform and connection" },
  { src: dark, pt: "Conciliação de repasses no tema escuro", en: "Payout reconciliation in dark mode" },
  { src: mobile, pt: "Indicadores de vendas no celular", en: "Sales metrics on mobile" },
  { src: login, pt: "Acesso à conta", en: "Account sign-in" },
];

export default function Page({ language }: { language: Language }) {
  const pt = language === "pt";
  return (
    <article className="showcase">
      <a href="https://github.com/andredias20/b2b-sync-angular">
        {pt ? "Ver código no GitHub" : "View source on GitHub"}
      </a>
      <h2>{pt ? "Da venda ao repasse" : "From sale to payout"}</h2>
      <p>{pt
        ? "Desenvolvi o painel em Angular para que a equipe financeira possa investigar diferenças sem conferir cada venda manualmente. Na demonstração, duas das 14 vendas têm divergências. Os filtros por situação, plataforma e conexão ajudam a localizar essas operações."
        : "I built the Angular dashboard so finance teams can investigate discrepancies without checking every sale by hand. In the demo, two of 14 sales have mismatched payouts. Filters by status, platform and connection help isolate those transactions."}</p>
      <ProjectGallery screens={screens} language={language} />
      <h2>{pt ? "Como evitei lançamentos duplicados" : "Preventing duplicate entries"}</h2>
      <p>{pt
        ? "Um marketplace pode enviar o mesmo evento mais de uma vez. Implementei o processamento idempotente na API em Java e Spring Boot para que reenvios não dupliquem vendas ou repasses. Documentei os contratos e critérios de aceitação antes da implementação."
        : "Marketplaces can send the same event more than once. I built idempotent event handling into the Java and Spring Boot API so retries never create duplicate sales or payouts. I documented the contracts and acceptance criteria before implementation."}</p>
      <h2>{pt ? "Sessões compartilhadas entre servidores" : "Sharing sessions across servers"}</h2>
      <p>{pt
        ? "O servidor Express renderiza o Angular e mantém os tokens no Redis. O navegador recebe apenas um cookie de sessão. Testei a expiração das sessões e a continuidade do acesso após reinícios com requisições HTTP e uma instância real do Redis em Docker."
        : "Express renders Angular on the server and stores tokens in Redis. The browser receives only a session cookie. I tested session expiry and access after restarts over HTTP using a real Redis instance in Docker."}</p>
    </article>
  );
}
