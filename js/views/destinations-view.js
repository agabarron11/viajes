import { tripData } from "../../data/trip-data.js";
import { formatCompactDate } from "../utils/dates.js";

export function renderDestinations() {
  return `
    <header class="page-header">
      <div><p class="page-eyebrow">${tripData.stats.mainDestinations} lugares</p><h1>Destinos</h1><p>Historia, imprescindibles y recomendaciones prácticas para aprovechar cada parada.</p></div>
    </header>
    <section class="destination-list" aria-label="Destinos del viaje">
      ${tripData.destinations.map((place, index) => {
        const days = tripData.itinerary.filter((day) => day.destinationIds.includes(place.id));
        return `<article class="card destination-guide">
          <div class="destination-summary">
            <span class="destination-number" aria-hidden="true">${String(index + 1).padStart(2, "0")}</span>
            <div><p class="page-eyebrow">${days.map((day) => formatCompactDate(day.date)).join(" · ") || "En ruta"}</p><h2>${place.name}</h2><p>${place.history}</p></div>
          </div>
          <details>
            <summary>Qué ver y consejos <span aria-hidden="true">＋</span></summary>
            <div class="destination-detail">
              <div><h3>Imprescindibles</h3><ul class="compact-list">${place.highlights.map((item) => `<li>${item}</li>`).join("")}</ul></div>
              <div><h3>¿Sabías que…?</h3><p class="meta">${place.curiosity}</p><p class="travel-tip">${place.tip}</p></div>
              <div class="recommendation-stack">${place.recommendations.map((item) => `<a class="mini-recommendation" href="${item.mapUrl}" target="_blank" rel="noopener"><span class="pill">${item.type}</span><strong>${item.name}</strong><span class="meta">${item.detail}</span></a>`).join("")}</div>
              <div class="detail-actions"><a class="button button-secondary button-small" href="${place.mapUrl}" target="_blank" rel="noopener">Ver mapa ↗</a><a class="source-link" href="${place.sourceUrl}" target="_blank" rel="noopener">Fuente oficial ↗</a></div>
            </div>
          </details>
        </article>`;
      }).join("")}
    </section>`;
}
