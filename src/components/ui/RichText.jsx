import SmartLink from "./SmartLink.jsx";

// Tiny text format used inside the content files:
//   **bold**   *italic*   [link text](https://...)   [[Button text|https://...]]
//   a blank line starts a new paragraph;  lines starting with "- " make a bullet list.

const TOKEN = /\[\[(.+?)\|(.*?)\]\]|\[([^\]]+?)\]\(([^)]*?)\)|\*\*(.+?)\*\*|\*(.+?)\*/g;

export function Inline({ text = "" }) {
  const out = [];
  let last = 0, m, i = 0;
  TOKEN.lastIndex = 0;
  while ((m = TOKEN.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    if (m[1] !== undefined) out.push(<SmartLink key={i++} href={m[2]} className="rt-btn">{m[1]}</SmartLink>);
    else if (m[3] !== undefined) out.push(<SmartLink key={i++} href={m[4]}><Inline text={m[3]} /></SmartLink>);
    else if (m[5] !== undefined) out.push(<strong key={i++}><Inline text={m[5]} /></strong>);
    else out.push(<em key={i++}>{m[6]}</em>);
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return <>{out}</>;
}

const Lines = ({ text }) =>
  text.split("\n").map((ln, i) => (
    <span key={i}>
      {i > 0 && <br />}
      <Inline text={ln} />
    </span>
  ));

export default function RichText({ text, className = "" }) {
  if (!text) return null;
  return (
    <div className={`rt ${className}`}>
      {String(text).split(/\n\s*\n/).map((p, i) => {
        const lines = p.split("\n");
        if (lines.every((l) => l.startsWith("- ")))
          return (
            <ul key={i}>
              {lines.map((l, j) => <li key={j}><Inline text={l.slice(2)} /></li>)}
            </ul>
          );
        // a paragraph made only of buttons becomes a row of buttons
        if (/^(\[\[.+?\|.*?\]\]\s*)+$/.test(p.trim()))
          return <div key={i} className="rt-btnrow"><Inline text={p.trim()} /></div>;
        return <p key={i}><Lines text={p} /></p>;
      })}
    </div>
  );
}
