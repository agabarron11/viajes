import { tripData } from "../../data/trip-data.js";
import { formatCompactDate } from "../utils/dates.js";

export function renderStays() {
  return `
    <header class="page-header">
      <div><p class="page-eyebrow">${tripData.nights} noches · ${tripData.stays.length} casas</p><h1>Alojamientos</h1><p>Las bases desde las que recorreremos el viaje.</p></div>
    </header>
    <section class="grid grid-3" aria-label="Alojamientos">
      ${tripData.stays.map((stay) => `<article class="card stay-card">
        <div class="section-heading"><span class="stay-number">${stay.base}</span><span class="pill">${stay.nights} noches</span></div>
        <div><p class="page-eyebrow">Base ${stay.base}</p><h2>${stay.name}</h2></div>
        <address class="stay-address">${stay.address.join("<br>")}</address>
        <p class="meta">${formatCompactDate(stay.checkin)} — ${formatCompactDate(stay.checkout)}</p>
        <a class="button button-secondary" href="${stay.mapUrl}" target="_blank" rel="noopener">Cómo llegar <span aria-hidden="true">↗</span></a>
      </article>`).join("")}
    </section>`;
}
