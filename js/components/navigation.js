const navigation = [
  { route: "inicio", label: "Inicio", icon: "⌂" },
  { route: "ruta", label: "Ruta", icon: "↝" },
  { route: "destinos", label: "Destinos", icon: "◇" },
  { route: "alojamientos", label: "Alojamientos", icon: "⌑" },
  { route: "mas", label: "Más", icon: "•••" }
];

export function renderNavigation(activeRoute) {
  return navigation.map((item) => `
    <a class="nav-link" href="#/${item.route}" ${activeRoute === item.route ? 'aria-current="page"' : ""}>
      <span class="nav-icon" aria-hidden="true">${item.icon}</span>
      <span>${item.label}</span>
    </a>
  `).join("");
}
