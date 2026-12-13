import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
// index.html ships with prerendered markup (see scripts/prerender.mjs).
// createRoot replaces it with the live app once the bundle loads.
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
