import RichText, { Inline } from "../ui/RichText.jsx";

/** On phones each row turns into its own card (data-label shows the column name). */
export default function Table({ headers = [], rows = [] }) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>{headers.map((h, i) => <th key={i}><Inline text={h} /></th>)}</tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              {r.map((c, j) => (
                <td key={j} data-label={j === 0 ? "" : headers[j]}>
                  <RichText text={c} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
