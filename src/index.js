import React from "react";
import ReactDOM from "react-dom/client";
import "./App.css";
import App from "./App";
import Lenis from "lenis";

// ── Lenis smooth scroll ───────────────────────────────
const lenis = new Lenis({
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smoothWheel: true,
});

function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

// Expose lenis globally for scroll-to-top on navigation
window.__lenis = lenis;

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
