import RichText from "../ui/RichText.jsx";
import SmartLink from "../ui/SmartLink.jsx";
import { ChevronRight } from "../ui/Icons.jsx";

export const Heading = ({ text }) => <h2 className="section-title">{text}</h2>;

export const BackLink = ({ text, link }) => (
  <SmartLink href={link} className="back-link">
    {text.replace(/^[←\s]+/, "")}
  </SmartLink>
);

export const TextBlock = ({ heading, text }) => (
  <div className="plain-text">
    {heading && <h2 className="section-title">{heading}</h2>}
    <RichText text={text} />
  </div>
);
