import { tripData } from "../../data/trip-data.js";
import { store } from "../store.js";
import { formatDate, formatCompactDate, getRelevantDay } from "../utils/dates.js";
import { escapeHTML } from "../utils/dom.js";

function flightCard(flight) {
  return `<article class="card">
    <div class="section-heading"><div><p class="page-eyebrow">${flight.direction}</p><h3>${flight.airline} · ${flight.number}</h3></div><span class="pill">${formatCompactDate(flight.date)}</span></div>
    <div class="flight-route">
      <div class="airport"><strong>${flight.origin.code}</strong><span class="meta">${flight.origin.city}<br>${flight.departure}</span></div>
      <span class="flight-line" aria-hidden="true"></span>
      <div class="airport"><strong>${flight.destination.code}</strong><span class="meta">${flight.destination.city}<br>${flight.arrival}</span></div>
    </div>
  </article>`;
}

export function renderMore(requestedDate) {
  const diaryDay = getRelevantDay(tripData, requestedDate);
  const diaryText = store.getDiary(diaryDay.date);
  const stats = [
    [tripData.stats.durationDays, "días"],
    [tripData.stats.travelers, "viajeros"],
    [tripData.stats.mainDestinations, "destinos"],
    [`${tripData.stats.approximateDrivingKm.toLocaleString("es-ES")}`, "km aprox."]
  ];

  return `
    <header class="page-header">
      <div><p class="page-eyebrow">Todo lo importante</p><h1>Más</h1><p>Vuelos, coche, diario, enlaces y cifras del viaje.</p></div>
    </header>

    <section class="section" aria-label="Cambiar viaje"><a class="card link-card change-trip" href="./elegir-viaje.html?v=7"><span class="link-icon" aria-hidden="true">🌍</span><span><strong>Cambiar viaje</strong><br><span class="meta">Elegir otro viaje</span></span></a></section>

    <section aria-labelledby="flights-title">
      <div class="section-heading"><h2 id="flights-title">Vuelos</h2></div>
      <div class="grid grid-2">${tripData.flights.map(flightCard).join("")}</div>
    </section>

    <section class="section" aria-labelledby="car-title">
      <div class="section-heading"><h2 id="car-title">Coche de alquiler</h2></div>
      <article class="card">
        <div class="section-heading"><div><p class="page-eyebrow">${tripData.vehicle.provider}</p><h3>${tripData.vehicle.label}</h3></div><span class="pill">1 vehículo</span></div>
        <div class="grid grid-3">
          <div><span class="meta">Recogida</span><strong>${tripData.vehicle.pickup.place}</strong><br><span class="meta">${formatCompactDate(tripData.vehicle.pickup.date)} · ${tripData.vehicle.pickup.time}</span></div>
          <div><span class="meta">Devolución</span><strong>${tripData.vehicle.dropoff.place}</strong><br><span class="meta">${formatCompactDate(tripData.vehicle.dropoff.date)} · ${tripData.vehicle.dropoff.time}</span></div>
          <div><span class="meta">Conductor principal</span><strong>${tripData.vehicle.mainDriver}</strong></div>
        </div>
      </article>
    </section>

    <section class="section" aria-labelledby="diary-title">
      <div class="section-heading">
        <div><p class="page-eyebrow">${formatDate(diaryDay.date)}</p><h2 id="diary-title">Diario del viaje</h2></div>
        <div class="diary-tools">
          <label class="sr-only" for="diary-day">Elegir día del diario</label>
          <select id="diary-day" data-diary-day>
            ${tripData.itinerary.map((day, index) => `<option value="${day.date}" ${day.date === diaryDay.date ? "selected" : ""}>Día ${index + 1} · ${formatCompactDate(day.date)}</option>`).join("")}
          </select>
          <span class="pill">Privado en este dispositivo</span>
        </div>
      </div>
      <div class="card">
        <div class="form-field">
          <label for="diary-entry">¿Qué queréis recordar de este día?</label>
          <textarea id="diary-entry" data-diary data-date="${diaryDay.date}" placeholder="Un momento, una frase, ese sitio que os sorprendió…">${escapeHTML(diaryText)}</textarea>
          <span id="diary-status" class="diary-status" role="status"></span>
        </div>
      </div>
    </section>

    <section class="section" aria-labelledby="links-title">
      <div class="section-heading"><h2 id="links-title">Enlaces compartidos</h2></div>
      <div class="grid grid-2">
        ${tripData.externalLinks.map((link) => link.url
          ? `<a class="card link-card" href="${link.url}" target="_blank" rel="noopener"><span class="link-icon">${link.icon}</span><span><strong>${link.label}</strong><br><span class="meta">Abrir enlace compartido</span></span></a>`
          : `<button class="card link-card" type="button" data-pending-link="${link.label}"><span class="link-icon">${link.icon}</span><span><strong>${link.label}</strong><br><span class="meta">Enlace pendiente de añadir</span></span></button>`).join("")}
      </div>
    </section>

    <section class="section" aria-labelledby="stats-title">
      <div class="section-heading"><h2 id="stats-title">El viaje en cifras</h2></div>
      <div class="stat-grid">${stats.map(([value, label]) => `<div class="stat"><strong>${value}</strong><span>${label}</span></div>`).join("")}</div>
    </section>

    <section class="section" aria-labelledby="app-title">
      <div class="section-heading"><h2 id="app-title">La guía en tu móvil</h2></div>
      <div class="card"><h3>Disponible incluso sin conexión</h3><p class="meta">Instálala para abrir el itinerario como una aplicación y conservarlo cuando no haya cobertura.</p><a class="button install-trigger" href="#/instalar">Cómo instalarla</a></div>
    </section>`;
}
