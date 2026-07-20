import { tripData } from "../../data/trip-data.js";
import { formatCompactDate } from "../utils/dates.js";

export function renderDestinations() {
  return `
    <header class="page-header">
      <div><p class="page-eyebrow">${tripData.stats.mainDestinations} lugares</p><h1>Destinos</h1><p>Puertos, ciudades medievales, playas y castillos de este viaje.</p></div>
    </header>
    <section class="grid grid-3" aria-label="Destinos del viaje">
      ${tripData.destinations.map((destination, index) => {
        const days = tripData.itinerary.filter((day) => day.destinationIds.includes(destination.id));
        return `<article class="card destination-card">
          <span class="destination-index" aria-hidden="true">${String(index + 1).padStart(2, "0")}</span>
          <p class="page-eyebrow">${days.map((day) => formatCompactDate(day.date)).join(" · ") || "En ruta"}</p>
          <h2>${destination.name}</h2>
          <a class="button button-secondary button-small" href="${destination.mapUrl}" target="_blank" rel="noopener">Ver mapa <span aria-hidden="true">↗</span></a>
        </article>`;
      }).join("")}
    </section>`;
}
