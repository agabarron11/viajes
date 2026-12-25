"use strict";
// Courtesy gate: the hosting server is public. This is not server-side authentication.
(() => {
  const script = document.currentScript;
  const root = new URL("./", script.src);
  const key = "familia-trotamundos:acceso-hasta:v1";
  const valid = () => {
    try { const expires = Number(localStorage.getItem(key)); return Number.isFinite(expires) && expires > Date.now(); } catch { return false; }
  };
  const requireAccess = () => {
    if (valid()) { document.documentElement.classList.remove("locked"); window.TROTAMUNDOS_AUTHORIZED = true; return; }
    window.TROTAMUNDOS_AUTHORIZED = false;
    document.documentElement.classList.add("locked");
    const params = new URLSearchParams(location.search);
    const relative = location.pathname.slice(root.pathname.length);
    const target = relative === "elegir-viaje.html" || params.has("elegir") ? "elegir" :
      relative.startsWith("selva-negra-2026/") ? "navidad" :
      relative === "entre-acantilados-y-mareas.html" ? "verano" : "inicio";
    const access = new URL("acceso.html", root);
    access.searchParams.set("next", target);
    if (location.hash) access.searchParams.set("fragment", location.hash);
    location.replace(access.href);
  };
  requireAccess();
  window.addEventListener("pageshow", requireAccess);
  window.addEventListener("focus", requireAccess);
  window.addEventListener("storage", event => { if (event.key === key || event.key === null) requireAccess(); });
  document.addEventListener("visibilitychange", () => { if (!document.hidden) requireAccess(); });
})();
