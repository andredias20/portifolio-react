import type { Language } from "../../portfolio/content";
import dashboard from "./dashboard.webp";
import dark from "./dark.webp";
import filters from "./filters.webp";
import mobile from "./mobile.webp";
import login from "./login.webp";
import "../Showcase.css";

const screens = [
  { src: dashboard, pt: "Vendas, repasses previstos e recebidos e divergências", en: "Sales, expected and received payouts, and discrepancies" },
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
      <h2>{pt ? "Conciliação de repasses" : "Payout reconciliation"}</h2>
      <p>{pt
        ? "Na demonstração, o painel destaca duas divergências em 14 operações. Para investigar, filtre as vendas por situação, plataforma ou conexão e compare o repasse previsto com o valor recebido."
        : "The demo highlights two discrepancies across 14 transactions. Filter sales by status, platform or connection to compare expected payouts with the amounts received."}</p>
      {screens.map((screen) => (
        <figure key={screen.src}>
          <a href={screen.src}>
            <img src={screen.src} alt={screen[language]} loading="lazy" />
          </a>
          <figcaption>{screen[language]}</figcaption>
        </figure>
      ))}
      <h2>{pt ? "Eventos e sessões" : "Events and sessions"}</h2>
      <p>{pt
        ? "A API em Spring Boot processa os eventos de venda e repasse sem duplicar operações quando há reenvios. O servidor Express renderiza a interface Angular e mantém os dados da sessão no Redis."
        : "The Spring Boot API handles sales and payouts without duplicating transactions when events are retried. Express renders the Angular interface and keeps session data in Redis."}</p>
    </article>
  );
}
