import styled from "styled-components";
import { buttonData } from "./ButtonData.js";

const BlackButtonStyle = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  background-color: var(--button);
  color: var(--button-text);
  font-size: 16px;
  font-weight: 500;
  max-width: 300px;
  padding: 12px 20px;
  border-radius: 12px;
  cursor: pointer;
  text-decoration: none;
  transition: all 0.3s ease;

  &:hover {
    background-color: var(--button-hover);
  }
`;

export function BlackButton({ type, href }) {
  const data = buttonData[type];
  if (!data) return null;
  const Icon = data.icon;

  return (
    <BlackButtonStyle href={href} target="_blank" rel="noopener noreferrer">
      {Icon && <Icon width={20} height={20} style={{ color: "inherit" }} />}
      {data.name}
    </BlackButtonStyle>
  );
}

const WhiteButtonStyle = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  flex: none;
  height: 40px;
  padding: 0 16px;
  border: 1px solid var(--line);
  border-radius: 12px;
  background: var(--surface);
  color: var(--text);
  font-size: 15px;
  font-weight: 500;
  white-space: nowrap;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
  transition: border-color 0.2s ease;

  &:hover {
    border-color: var(--hover-line);
  }
`;

export function WhiteButton({ type, href }) {
  const data = buttonData[type];
  if (!data) return null;
  const Icon = data.icon;

  return (
    <WhiteButtonStyle href={href} target="_blank" rel="noopener noreferrer">
      {Icon && <Icon width={18} height={18} aria-hidden="true" />}
      {data.name}
    </WhiteButtonStyle>
  );
}
