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
            <div id="weather-card" class="card" data-weather-place="${places[0]?.name ?? stay?.address[1] ?? tripData.flights[0].destination.city}" data-weather-date="${day.date}">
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
      <div class="section-heading"><div><p class="page-eyebrow">A mano</p><h2 id="checklist-title">Checklist del día</h2></div><span class="pill">Se guarda en este dispositivo</span></div>
      <div class="card">${checklistMarkup(day.date, store.getChecklist(day.date))}</div>
    </section>

    <section class="section" aria-labelledby="restaurant-title">
      <div class="section-heading"><div><p class="page-eyebrow">Para sentarse a la mesa</p><h2 id="restaurant-title">Dónde comer</h2></div></div>
      <div class="grid grid-2">
        ${tripData.restaurants.categories.map((category) => `<article class="card"><span class="pill pill-warning">Por decidir</span><h3>${category}</h3><p class="meta">Preparado para añadir una recomendación sin cambiar la aplicación.</p></article>`).join("")}
      </div>
    </section>`;
}
