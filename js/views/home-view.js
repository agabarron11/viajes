import { tripData } from "../../data/trip-data.js";
import { store } from "../store.js";
import { checklistMarkup } from "../components/checklist.js";
import { formatDate, formatCompactDate, getRelevantDay, relativeDayLabel } from "../utils/dates.js";

function dayPlaces(day) {
  return day.destinationIds.map((id) => tripData.destinations.find((destination) => destination.id === id)).filter(Boolean);
}

function relevantStay(day) {
  return tripData.stays.find((stay) => stay.id === day.stayId);
}

export function renderWelcome() {
  return `
    <section class="welcome-panel">
      <img class="welcome-image" src="${tripData.heroImage.src}" alt="${tripData.heroImage.alt}">
      <div class="welcome-content">
        <p class="welcome-kicker">${tripData.brand}</p>
        <h1 id="welcome-title">${tripData.title}</h1>
        <p>${tripData.intro}</p>
        <button class="button button-coral" type="button" data-start-trip>Comenzar <span aria-hidden="true">→</span></button>
      </div>
    </section>`;
}

export function renderHome(requestedDate) {
  const day = getRelevantDay(tripData, requestedDate);
  const places = dayPlaces(day);
  const stay = relevantStay(day);
  const mapUrl = places[0]?.mapUrl ?? stay?.mapUrl;
  const reservation = day.reservation;
  const weatherPlace = places[0] ?? { coordinates: day.weatherCoordinates ?? stay?.coordinates, name: day.weatherLabel ?? stay?.address[1] };

  return `
    <div class="home-layout">
      <section class="hero" aria-labelledby="trip-title">
        <img class="hero-image" src="${tripData.heroImage.src}" alt="${tripData.heroImage.alt}">
        <div class="hero-content">
          <p class="page-eyebrow">${tripData.brand}</p>
          <h1 id="trip-title">${tripData.title}</h1>
          <div class="hero-meta">
            <span>${formatCompactDate(tripData.startDate)} — ${formatCompactDate(tripData.endDate)}</span>
            <span>${tripData.travelers.length} viajeros</span>
            <span>${tripData.nights} noches</span>
          </div>
        </div>
      </section>

      <section class="card today-card" aria-labelledby="today-title">
        <header class="today-head">
          <p class="page-eyebrow">${relativeDayLabel(tripData, day)}</p>
          <h2 id="today-title">${day.title}</h2>
          <p>${formatDate(day.date)}</p>
        </header>
        <div class="today-body">
          <div>
            <ol class="route-list">
              ${day.stops.map((stop) => `<li class="route-stop"><span class="route-dot" aria-hidden="true"></span><div><strong>${stop}</strong></div></li>`).join("")}
            </ol>
            ${reservation ? `<div class="card ${reservation.time ? "" : "empty-state"}"><strong>${reservation.label}</strong><br><span class="meta">${reservation.time ?? "Horario pendiente de confirmar"}</span></div>` : ""}
          </div>
          <div class="grid grid-2 section">
            <div id="weather-card" class="card" data-weather-latitude="${weatherPlace.coordinates.latitude}" data-weather-longitude="${weatherPlace.coordinates.longitude}" data-weather-label="${weatherPlace.name}" data-weather-date="${day.date}">
              <p class="page-eyebrow">Meteo</p>
              <div class="weather"><span class="weather-icon" aria-hidden="true">◌</span><div><strong>Consultando…</strong><br><span class="meta">Previsión del día</span></div></div>
            </div>
            <div class="card">
              <p class="page-eyebrow">Mapa</p>
              <h3>${places[0]?.name ?? stay?.address[1] ?? "Ruta del día"}</h3>
              ${mapUrl ? `<a class="button button-secondary button-small" href="${mapUrl}" target="_blank" rel="noopener">Abrir en Google Maps</a>` : `<p class="meta">Ruta pendiente</p>`}
            </div>
          </div>
        </div>
      </section>
    </div>

    <section class="section" aria-labelledby="checklist-title">
      <div class="section-heading"><div><p class="page-eyebrow">A mano</p><h2 id="checklist-title">Checklist compartido</h2></div><span class="pill sync-status" data-sync-status>Sincronizando…</span></div>
      <div class="card">${checklistMarkup(day.date, store.getChecklist(day.date))}</div>
    </section>

    <section class="section" aria-labelledby="recommendations-title">
      <div class="section-heading"><div><p class="page-eyebrow">Elegido para esta jornada</p><h2 id="recommendations-title">Recomendaciones</h2></div></div>
      <div class="grid grid-2 recommendation-grid">
        ${places.flatMap((place) => place.recommendations.map((item) => `<article class="card recommendation-card">
          <div class="chip-list"><span class="pill">${item.type}</span>${item.price ? `<span class="pill pill-warning">${item.price}</span>` : ""}</div>
          <h3>${item.name}</h3><p class="meta">${item.detail}</p>
          <a class="button button-secondary button-small" href="${item.mapUrl}" target="_blank" rel="noopener">Abrir en Maps ↗</a>
        </article>`)).join("") || `<article class="card"><h3>Primera noche</h3><p class="meta">Compra algo sencillo antes de salir de Orly: la llegada al alojamiento será tarde.</p></article>`}
      </div>
    </section>`;
}
