import styled from "styled-components";
import { tagsData } from "./TagData.js";

// White text on dark colours, black text on light ones
function textOn(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const value = parseInt(hex.slice(i, i + 2), 16) / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 0.2 ? "#fff" : "#111";
}

const TagStyle = styled.span`
  position: relative;
  isolation: isolate;
  overflow: hidden;
  display: inline-flex;
  align-items: center;
  gap: 12px;
  height: 40px;
  padding: 0 14px 0 4px;
  border: 1px solid var(--line);
  border-radius: 999px;
  font-size: 16px;
  white-space: nowrap;
  cursor: default;
  transition:
    color 0.25s ease,
    border-color 0.3s ease,
    box-shadow 0.3s ease,
    transform 0.3s ease;

  &:not(:has(span)) {
    padding-left: 14px;
  }

  /* a drop of paint behind the logo, which grows until it fills the pill */
  &::before {
    content: "";
    position: absolute;
    z-index: -1;
    top: 50%;
    left: 19px;
    width: 0;
    aspect-ratio: 1;
    border-radius: 50%;
    background: linear-gradient(90deg, ${(props) => props.$color}, ${(props) => props.$color2});
    transform: translate(-50%, -50%);
    transition: width 0.5s cubic-bezier(0.3, 0.7, 0.3, 1);
  }

  > span {
    display: grid;
    place-items: center;
    flex: none;
    width: 32px;
    height: 32px;
    border: 1px solid #e6e6e6;
    border-radius: 50%;
    background: #fff;
    color: #111;
    transition: transform 0.45s cubic-bezier(0.3, 1.8, 0.5, 1);
  }

  &:hover {
    color: ${(props) => textOn(props.$color)};
    border-color: ${(props) => props.$color};
    box-shadow: 0 8px 18px color-mix(in srgb, ${(props) => props.$color} 45%, transparent);
    transform: translateY(-3px);

    &::before {
      width: 560px;
    }

    > span {
      transform: rotate(-12deg) scale(1.08);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    &,
    &::before,
    > span {
      transition: none;
    }

    &:hover,
    &:hover > span {
      transform: none;
    }
  }
`;

export function Tag({ tagName }) {
  const tag = tagsData[tagName] || { name: tagName };
  const Icon = tag.icon;
  const color = tag.color || "#c9b6ff";

  return (
    <TagStyle $color={color} $color2={tag.color2 || color}>
      {Icon && (
        <span aria-hidden="true">
          <Icon width={18} height={18} />
        </span>
      )}
      {tag.name}
    </TagStyle>
  );
}
