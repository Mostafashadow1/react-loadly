import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import App from "./App.tsx";

// Used only at build time by scripts/prerender.mjs to turn the page into
// static HTML, so search engines and AI crawlers can read it without JavaScript.
export function render(): string {
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>
  );
}
