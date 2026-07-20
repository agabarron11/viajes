import { tripData } from "../../data/trip-data.js";
import { dateParts, formatDate, toLocalISO } from "../utils/dates.js";

export function renderRoute() {
  return `
    <header class="page-header">
      <div><p class="page-eyebrow">${tripData.durationDays} días · ${tripData.stats.bases} bases</p><h1>La ruta</h1><p>${tripData.routeDescription}</p></div>
    </header>
    <section class="timeline" aria-label="Itinerario completo">
      ${tripData.itinerary.map((day, index) => {
        const parts = dateParts(day.date);
        const stay = tripData.stays.find((item) => item.id === day.stayId);
        return `<article class="card day-card ${day.date === toLocalISO() ? "is-current" : ""}">
          <div class="day-date"><span>${parts.weekday}</span><strong>${parts.day}</strong><span>${parts.month}</span></div>
          <div class="day-content">
            <div class="chip-list"><span class="pill">Día ${index + 1}</span>${day.date === toLocalISO() ? '<span class="pill pill-warning">Hoy</span>' : ""}</div>
            <h3>${day.title}</h3>
            <p class="meta">${day.stops.join(" · ")}</p>
            ${stay ? `<p class="meta">⌂ Noche en ${stay.address[1].split(" ").slice(1).join(" ")}</p>` : ""}
            <a class="button button-secondary button-small" href="#/inicio/${day.date}" aria-label="Ver detalle de ${formatDate(day.date)}">Ver el día</a>
          </div>
        </article>`;
      }).join("")}
    </section>`;
}
