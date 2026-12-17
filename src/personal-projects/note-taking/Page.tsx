import type { Language } from "../../portfolio/content";
import editor from "./editor-dark.png";
import integrations from "./mcp-integrations.png";
import mobile from "./mobile-editor.png";
import "../Showcase.css";

const screens = [
  { src: editor, pt: "Editor em blocos no tema escuro", en: "Block editor in dark mode" },
  { src: integrations, pt: "Permissões de acesso e histórico de uso do MCP", en: "MCP access permissions and audit log" },
  { src: mobile, pt: "Editor de notas no celular", en: "Note editor on mobile" },
];

export default function Page({ language }: { language: Language }) {
  const pt = language === "pt";
  return (
    <article className="showcase">
      <a href="https://github.com/andredias20/note-taking">
        {pt ? "Ver código no GitHub" : "View source on GitHub"}
      </a>
      <h2>{pt ? "Do editor ao assistente" : "From editor to assistant"}</h2>
      <p>{pt
        ? "Uma equipe pode organizar notas em páginas e conectar um assistente ao espaço de trabalho. Para consultar a documentação sem alterar o conteúdo, por exemplo, basta criar um token MCP com acesso de leitura. O histórico registra as ações da integração."
        : "A team can organize notes into pages and connect an assistant to its workspace. To look up documentation without changing it, for example, create a read-only MCP token. The audit log records the integration’s actions."}</p>
      {screens.map((screen) => (
        <figure key={screen.src}>
          <a href={screen.src}>
            <img src={screen.src} alt={screen[language]} loading="lazy" />
          </a>
          <figcaption>{screen[language]}</figcaption>
        </figure>
      ))}
    </article>
  );
}
