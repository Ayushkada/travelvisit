import RichText from "../ui/RichText.jsx";
import { ChevronDown } from "../ui/Icons.jsx";

/** Question & answer list. Click a question to open / close it (first one starts open). */
export default function Qa({ items = [] }) {
  return (
    <div className="qa-list">
      {items.map((q, i) => (
        <details key={i} className="qa" open={i === 0}>
          <summary>
            <span>{q.question}</span>
            <ChevronDown size={20} />
          </summary>
          <RichText text={q.answer} className="qa-answer" />
        </details>
      ))}
    </div>
  );
}
