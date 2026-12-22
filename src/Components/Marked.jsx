import styled from "styled-components";

// Text with highlights, written like this in the JSON files:
//   [green:#Technigo]                a coloured label
//   [green:#Technigo|#/certificates] a coloured label with a link
//   ==important sentence==           a pink marker line
const colors = {
  green: "#c3dc7a",
  purple: "#d3bdf0",
  pink: "#f7b6d6",
  orange: "#fbcb84",
  blue: "#a5daf3",
};

const Label = styled.span`
  padding: 2px 10px 3px;
  border-radius: 9px;
  background: ${(props) => props.$color};
  color: #111;
  font-size: 0.92em;
  font-weight: 500;
  white-space: nowrap;

  &[href]:hover {
    text-decoration: underline;
    text-underline-offset: 3px;
  }
`;

const Marker = styled.mark`
  padding: 2px 3px;
  background: var(--marker);
  color: inherit;
  box-decoration-break: clone;
  -webkit-box-decoration-break: clone;
`;

export default function Marked({ text }) {
  return text.split(/(\[\w+:[^\]]+\]|==.+?==)/).map((part, i) => {
    if (part.startsWith("==")) return <Marker key={i}>{part.slice(2, -2)}</Marker>;
    const label = part.match(/^\[(\w+):([^|\]]+)\|?(.*)\]$/);
    if (!label) return part;
    const [, color, name, link] = label;
    return (
      <Label key={i} $color={colors[color]} as={link ? "a" : "span"} href={link || undefined}>
        {name}
      </Label>
    );
  });
}
