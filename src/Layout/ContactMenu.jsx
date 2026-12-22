import { useEffect, useRef, useState } from "react";
import styled from "styled-components";
import { ContactTile } from "./ContactTile";
import { contacts, linkProps } from "./contactList";
import ChevronIcon from "../assets/Icon/Contact/ChevronDown.svg?react";

const Wrap = styled.div`
  position: relative;
`;

const Trigger = styled.button`
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 9px 12px 9px 16px;
  border: 0;
  border-radius: 10px;
  background: var(--button);
  color: var(--button-text);
  font: inherit;
  font-size: 15px;
  font-weight: 500;
  white-space: nowrap;
  cursor: pointer;

  &:hover {
    background: var(--button-hover);
  }

  svg {
    transition: transform 0.2s ease;
  }

  &[aria-expanded="true"] svg {
    transform: rotate(180deg);
  }

  @media (max-width: 480px) {
    gap: 4px;
    padding: 8px 8px 8px 12px;
    font-size: 14px;
  }
`;

// The top padding keeps the menu open while the mouse moves down to it
const Panel = styled.div`
  position: absolute;
  top: 100%;
  right: 0;
  z-index: 20;
  padding-top: 12px;
  opacity: 0;
  visibility: hidden;
  transform: translateY(-6px);
  transition:
    opacity 0.18s ease,
    transform 0.18s ease,
    visibility 0.18s;

  &[data-open="true"] {
    opacity: 1;
    visibility: visible;
    transform: none;
    transition:
      opacity 0.18s ease,
      transform 0.18s ease;
  }

  ul {
    width: min(340px, calc(100vw - 32px));
    max-height: calc(100vh - var(--header) - 24px);
    overflow-y: auto;
    padding: 16px;
    list-style: none;
    border: 6px solid var(--surface);
    border-radius: 20px;
    background: var(--soft);
    box-shadow:
      0 0 0 1px var(--line),
      0 16px 40px rgba(0, 0, 0, 0.14);
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

const Item = styled.a`
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 10px 12px;
  border-radius: 12px;

  &:hover,
  &:focus-visible {
    background: var(--surface);
  }

  strong {
    display: block;
    font-size: 15px;
    font-weight: 600;
    line-height: 1.3;
  }

  small {
    font-size: 14px;
    color: var(--muted);
  }
`;

export default function ContactMenu() {
  const [open, setOpen] = useState(false);
  const wrap = useRef(null);
  const button = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onPointer = (e) => !wrap.current.contains(e.target) && setOpen(false);
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      if (wrap.current.contains(document.activeElement)) button.current.focus();
      setOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // A mouse opens the menu by hovering; touch and keyboard open it with a press
  const onHover = (value) => (e) => e.pointerType === "mouse" && setOpen(value);
  const onClick = (e) => {
    const byMouse = e.nativeEvent.pointerType === "mouse";
    setOpen((now) => byMouse || !now);
  };

  return (
    <Wrap
      ref={wrap}
      onPointerEnter={onHover(true)}
      onPointerLeave={onHover(false)}
      onBlur={(e) => e.relatedTarget && !wrap.current.contains(e.relatedTarget) && setOpen(false)}
    >
      <Trigger ref={button} type="button" aria-expanded={open} aria-controls="contact-menu" onClick={onClick}>
        Contact me
        <ChevronIcon width={18} height={18} aria-hidden="true" />
      </Trigger>
      <Panel id="contact-menu" data-open={open}>
        <ul>
          {contacts.map(({ name, text, link, icon: Icon, color }) => (
            <li key={name}>
              <Item {...linkProps(link)} onClick={() => setOpen(false)}>
                <ContactTile $color={color} aria-hidden="true">
                  <Icon width={21} height={21} />
                </ContactTile>
                <span>
                  <strong>{name}</strong>
                  <small>{text}</small>
                </span>
              </Item>
            </li>
          ))}
        </ul>
      </Panel>
    </Wrap>
  );
}
