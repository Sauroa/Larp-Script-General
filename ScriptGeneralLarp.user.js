// ==UserScript==
// @name         Script General Larp
// @namespace    https://github.com/Sauroa/Larp-Script-General
// @version      1.0
// @match        *://*/*
// @updateURL    https://raw.githubusercontent.com/Sauroa/Larp-Script-General/main/ScriptGeneralLarp.user.js
// @downloadURL  https://raw.githubusercontent.com/Sauroa/Larp-Script-General/main/ScriptGeneralLarp.user.js
// @grant        none
// ==/UserScript==

(function () {
  "use strict";

  const style = document.createElement("style");
  style.textContent = `
    .tm-oculto-forzado {
      display: none !important;
    }
  `;
  document.head.appendChild(style);

  function ocultarElementosObjetivo() {
    document
      .querySelectorAll("li.pn-salir, a.dropdown-item[href='logout.php']")
      .forEach((el) => {
        const objetivo = el.matches("li.pn-salir") ? el : el.closest("li.pn-salir") || el;
        objetivo.classList.add("tm-oculto-forzado");
      });

    document.querySelectorAll("button.pn-btn").forEach((btn) => {
      const tieneIconoResultados = Boolean(btn.querySelector('[data-ico="resultados"]'));
      const textoLimpio = (btn.textContent || "").trim().toLowerCase();
      if (tieneIconoResultados || textoLimpio === "resultados") {
        btn.classList.add("tm-oculto-forzado");
      }
    });
  }

  ocultarElementosObjetivo();

  const observador = new MutationObserver(() => {
    ocultarElementosObjetivo();
  });

  if (document.body) {
    observador.observe(document.body, { childList: true, subtree: true });
  } else {
    document.addEventListener("DOMContentLoaded", () => {
      ocultarElementosObjetivo();
      observador.observe(document.body, { childList: true, subtree: true });
    });
  }
})();