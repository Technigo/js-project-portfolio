import styled from "styled-components";

// A soft tile in the brand colour, used in the "Contact me" menu and in the left menu
export const ContactTile = styled.span`
  display: grid;
  place-items: center;
  flex: none;
  width: ${(props) => props.$size || 42}px;
  height: ${(props) => props.$size || 42}px;
  border: 1px solid color-mix(in srgb, ${(props) => props.$color} 28%, var(--surface));
  border-radius: 11px;
  background: color-mix(in srgb, ${(props) => props.$color} 13%, var(--surface));
  color: color-mix(in srgb, ${(props) => props.$color} var(--tile), #fff);
  box-shadow: 0 5px 12px color-mix(in srgb, ${(props) => props.$color} 20%, transparent);
`;
