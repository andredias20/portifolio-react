import type { Language } from "../../portfolio/content";
import editor from "./editor-dark.png";
import integrations from "./mcp-integrations.png";
import mobile from "./mobile-editor.png";
import { ProjectGallery } from "../ProjectGallery";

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
      <h2>{pt ? "Escrever e encontrar documentação" : "Writing and finding documentation"}</h2>
      <p>{pt
        ? "Criei um editor em React com 12 tipos de bloco, de listas de tarefas a trechos de código. O comando / insere novos blocos e as alterações são salvas automaticamente. A busca percorre títulos e conteúdo, mesmo em páginas aninhadas."
        : "I built a React editor with 12 block types, from task lists to code snippets. The / menu inserts blocks and edits save automatically. Search covers titles and content, including nested pages."}</p>
      <ProjectGallery screens={screens} language={language} />
      <h2>{pt ? "Acesso controlado para assistentes de IA" : "Controlling AI assistant access"}</h2>
      <p>{pt
        ? "Integrei ao backend em Go um servidor MCP com dez ferramentas. Para consultar a documentação sem editar páginas, por exemplo, a equipe pode criar um token de leitura restrito a um único espaço de trabalho."
        : "I built an MCP server with ten tools into the Go backend. For example, a team can issue a read-only token for a single workspace so an assistant can search documentation without editing pages."}</p>
      <h2>{pt ? "Permissões e auditoria" : "Permissions and auditing"}</h2>
      <p>{pt
        ? "Cada operação precisa respeitar tanto as permissões do token quanto o papel do usuário na equipe. O histórico registra as ações da integração e permite revisar o uso antes de revogar um acesso."
        : "Each operation must be allowed by both the token and the user’s workspace role. An audit log records integration activity so teams can review usage and revoke access when needed."}</p>
    </article>
  );
}
