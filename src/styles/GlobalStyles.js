import { createGlobalStyle } from "styled-components";
import "@fontsource/jetbrains-mono/latin-600.css";

export const GlobalStyles = createGlobalStyle`
  :root {
    --bg: #f7f7f7;
    --surface: #ffffff;
    --line: #dcdcdc;
    --text: #111111;
    --muted: #5f5f5f;
    --header: 64px;
    --soft: #eeeeee;
    --button: #111111;
    --button-hover: #333333;
    --button-text: #ffffff;
    --hover-line: #999999;
    --marker: #f9dbe0;
    --pink: #d38a99;
    --blue: #79b3d9;
    --tile: 100%;
    color-scheme: light;
  }

  /* Hack mode */
  :root[data-mode="hack"] {
    --bg: #0a0d0f;
    --surface: #12171a;
    --line: #27323a;
    --text: #e6f2ea;
    --muted: #93a89c;
    --soft: #0f1417;
    --button: #3dff8f;
    --button-hover: #86ffb9;
    --button-text: #04140a;
    --hover-line: #3dff8f;
    --marker: #12402a;
    --pink: #3dff8f;
    --blue: #35d0ff;
    --tile: 55%;
    color-scheme: dark;
  }

  :root[data-mode="hack"] h1 {
    font-family: "JetBrains Mono", monospace;
    letter-spacing: -0.04em;
  }

  /* The new mode opens as a circle from the button */
  ::view-transition-old(root),
  ::view-transition-new(root) {
    animation: none;
    mix-blend-mode: normal;
  }

  *, *::after, *::before {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  html, body {
    font-family: "Montserrat Variable", "Montserrat", sans-serif;
    background-color: var(--bg);
    color: var(--text);
    font-size: 16px;
    line-height: 1.5;
  }

  a {
    text-decoration: none;
    color: inherit;
  }

  img {
    display: block;
    max-width: 100%;
  }

  :focus-visible {
    outline: 3px solid #0a7cff;
    outline-offset: 3px;
  }

  main:focus {
    outline: none;
  }
`;
