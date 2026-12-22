import HeaderBlock from "./HeaderBlock.jsx";
import Cards from "./Cards.jsx";
import Qa from "./Qa.jsx";
import Table from "./Table.jsx";
import Columns from "./Columns.jsx";
import { Note, Banner, Cta, Panel, Fineprint } from "./Callouts.jsx";
import { Heading, BackLink, TextBlock } from "./Simple.jsx";

// The "type" written in a page file  ->  the component that draws it.
// To invent a brand-new kind of block: make a component, add it here, use its name as "type".
export const blocks = {
  header: HeaderBlock,
  heading: Heading,
  backlink: BackLink,
  cards: Cards,
  qa: Qa,
  table: Table,
  columns: Columns,
  note: Note,
  banner: Banner,
  cta: Cta,
  panel: Panel,
  fineprint: Fineprint,
  text: TextBlock,
};
