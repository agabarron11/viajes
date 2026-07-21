const routes = new Set(["inicio", "ruta", "destinos", "alojamientos", "mas", "instalar"]);

export function getRoute() {
  const raw = location.hash.replace(/^#\/?/, "");
  const [name = "inicio", parameter = null] = raw.split("/");
  return { name: routes.has(name) ? name : "inicio", parameter };
}

export function startRouter(onRoute) {
  const handleRoute = () => onRoute(getRoute());
  window.addEventListener("hashchange", handleRoute);
  if (!location.hash) history.replaceState(null, "", "#/inicio");
  handleRoute();
}
