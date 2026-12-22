import styled from "styled-components";

const Intro = styled.div`
  max-width: 620px;
  margin: 0 auto 56px;
  text-align: center;

  h1 {
    font-size: clamp(28px, 4vw, 40px);
    font-weight: 600;
    line-height: 1.15;
    letter-spacing: -0.02em;
    text-wrap: balance;
  }

  p {
    margin-top: 14px;
    font-size: 17px;
    color: var(--muted);
    text-wrap: pretty;
  }

  /* Hack mode: a cursor blinks after the title */
  :root[data-mode="hack"] & h1::after {
    content: "_";
    color: var(--button);
    animation: blink 1.1s steps(1) infinite;
  }

  @keyframes blink {
    50% {
      opacity: 0;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    :root[data-mode="hack"] & h1::after {
      animation: none;
    }
  }

  @media (max-width: 600px) {
    margin-bottom: 36px;
  }
`;

export default function PageIntro({ title, children }) {
  return (
    <Intro>
      <h1>{title}</h1>
      {children && <p>{children}</p>}
    </Intro>
  );
}
