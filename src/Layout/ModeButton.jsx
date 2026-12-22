import { useRef } from "react";
import { flushSync } from "react-dom";
import styled from "styled-components";
import { setMode, useMode } from "../mode";
import { reducedMotion } from "../Trailers/useTrailer";

const Button = styled.button`
  display: grid;
  place-items: center;
  flex: none;
  width: 40px;
  height: 40px;
  border: 0;
  border-radius: 10px;
  background: var(--button);
  color: var(--button-text);
  cursor: pointer;
  transition: background-color 0.2s ease;

  &:hover {
    background: var(--button-hover);
  }
`;

// Day mode shows a moon, and Hack mode shows a sun
export default function ModeButton() {
  const mode = useMode();
  const button = useRef(null);
  const next = mode === "hack" ? "day" : "hack";
  const label = next === "hack" ? "Switch to Hack mode" : "Switch to Day mode";

  const change = async () => {
    if (!document.startViewTransition || reducedMotion()) return setMode(next);
    const box = button.current.getBoundingClientRect();
    const x = box.left + box.width / 2;
    const y = box.top + box.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    await document.startViewTransition(() => flushSync(() => setMode(next))).ready;
    document.documentElement.animate(
      { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
      { duration: 550, easing: "ease-in-out", pseudoElement: "::view-transition-new(root)" },
    );
  };

  return (
    <Button ref={button} type="button" onClick={change} aria-label={label} title={label}>
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {next === "hack" ? (
          <path d="M20 14.500A8.500 8.500 0 0 1 9.500 4a8.500 8.500 0 1 0 10.500 10.500z" />
        ) : (
          <>
            <circle cx="12" cy="12" r="4.500" />
            <path d="M12 2v2.500M12 19.500V22M4.900 4.900l1.800 1.800M17.300 17.300l1.800 1.800M2 12h2.500M19.500 12H22M4.900 19.100l1.800-1.800M17.300 6.700l1.800-1.800" />
          </>
        )}
      </svg>
    </Button>
  );
}
