import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./styles/styles.css";

if (!window.__CURSOR_ALREADY_MADE__) {
  window.__CURSOR_ALREADY_MADE__ = true;

  document.addEventListener("DOMContentLoaded", () => {
    const old = document.getElementById("custom-cursor");
    if (old) old.remove();

    const wrapper = document.createElement("div");
    wrapper.id = "custom-cursor";
    wrapper.className = "custom-cursor";
    wrapper.style.zIndex = "2000";

    const ring = document.createElement("div");
    ring.className = "cursor-ring";

    const dot = document.createElement("div");
    dot.className = "cursor-dot";

    wrapper.appendChild(ring);
    wrapper.appendChild(dot);
    document.body.appendChild(wrapper);

    // movimiento del cursor
    window.addEventListener("mousemove", (e) => {
      wrapper.style.left = `${e.clientX}px`;
      wrapper.style.top = `${e.clientY}px`;
    });

    // cambiar color con tema
    const observer = new MutationObserver(() => {
      const theme = document.documentElement.getAttribute("data-theme");
      if (theme === "light") {
        dot.style.background = "#00c8ff";
        dot.style.boxShadow = "0 0 15px #00c8ff";
      } else {
        dot.style.background = "#facc15";
        dot.style.boxShadow = "0 0 15px #facc15";
      }
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
  });
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
