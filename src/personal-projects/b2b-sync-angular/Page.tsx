import type { Language } from "../../portfolio/content";
import "../Showcase.css";

export default function Page({ language }: { language: Language }) {
  const pt = language === "pt";
  return (
    <article className="showcase">
      <a href="https://github.com/andredias20/b2b-sync-angular">
        {pt ? "Ver código no GitHub" : "View source on GitHub"}
      </a>
      <h2>{pt ? "Como identificar um repasse divergente" : "Spotting a payout discrepancy"}</h2>
      <p>{pt
        ? "A venda fica pendente até a chegada do repasse. O sistema compara os valores e marca a operação como conciliada ou divergente. No exemplo fictício abaixo, faltam cinco reais."
        : "A sale stays pending until the payout arrives. The system compares the amounts and marks the transaction as matched or disputed. In this fictional example, the payout is five reais short."}</p>
      <dl>
        <div><dt>{pt ? "Previsto" : "Expected"}</dt><dd>R$ 120</dd></div>
        <div><dt>{pt ? "Recebido" : "Received"}</dt><dd>R$ 115</dd></div>
        <div><dt>{pt ? "Diferença" : "Difference"}</dt><dd>−R$ 5</dd></div>
      </dl>
      <p>{pt
        ? "Para investigar, é possível filtrar as operações por situação, plataforma e conexão."
        : "To investigate, filter transactions by status, platform and connection."}</p>
      <h2>{pt ? "Eventos e sessões" : "Events and sessions"}</h2>
      <p>{pt
        ? "A API em Spring Boot processa os eventos de venda e repasse sem duplicar operações quando há reenvios. O servidor Express renderiza a interface Angular e mantém os dados da sessão no Redis."
        : "The Spring Boot API handles sales and payouts without duplicating transactions when events are retried. Express renders the Angular interface and keeps session data in Redis."}</p>
    </article>
  );
}
