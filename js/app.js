import { tripData } from "../data/trip-data.js";
import { renderNavigation } from "./components/navigation.js";
import { startRouter } from "./router.js";
import { getWeather } from "./services/weather-service.js";
import { store } from "./store.js";
import { showToast, focusMain } from "./utils/dom.js";
import { tripStatusLabel } from "./utils/dates.js";
import { renderDestinations } from "./views/destinations-view.js";
import { renderHome, renderWelcome } from "./views/home-view.js";
import { renderMore } from "./views/more-view.js";
import { renderRoute } from "./views/route-view.js";
import { renderStays } from "./views/stays-view.js";

const view = document.querySelector("#app-view");
const welcome = document.querySelector("#welcome");
const networkStatus = document.querySelector("#network-status");
let currentRoute = { name: "inicio", parameter: null };
let deferredInstallPrompt = null;
let diaryTimer = null;

const renderers = {
  inicio: (parameter) => renderHome(parameter),
  ruta: renderRoute,
  destinos: renderDestinations,
  alojamientos: renderStays,
  mas: renderMore
};

function render(route, shouldFocus = true) {
  currentRoute = route;
  view.innerHTML = renderers[route.name](route.parameter);
  const navigation = renderNavigation(route.name);
  document.querySelector(".bottom-nav").innerHTML = navigation;
  document.querySelector(".desktop-nav").innerHTML = navigation;
  document.title = `${route.name === "inicio" ? tripData.title : document.querySelector("h1")?.textContent} · ${tripData.brand}`;
  updateInstallButtons();
  hydrateWeather();
  if (shouldFocus) focusMain();
}

async function hydrateWeather() {
  const card = document.querySelector("[data-weather-place]");
  if (!card) return;
  const forecast = await getWeather(card.dataset.weatherPlace, card.dataset.weatherDate);
  if (!card.isConnected) return;
  if (forecast.max !== undefined) {
    card.innerHTML = `<p class="page-eyebrow">Meteo</p><div class="weather"><span class="weather-icon" aria-hidden="true">${forecast.icon}</span><div><strong>${forecast.max}° / ${forecast.min}°</strong><br><span class="meta">${forecast.label} · ${forecast.rain}% lluvia${forecast.cached ? " · guardado" : ""}</span></div></div>`;
  } else {
    card.innerHTML = `<p class="page-eyebrow">Meteo</p><div class="weather"><span class="weather-icon" aria-hidden="true">◌</span><div><strong>${forecast.label}</strong><br><span class="meta">Se actualizará cuando haya previsión</span></div></div>`;
  }
}

function updateNetworkStatus() {
  const online = navigator.onLine;
  networkStatus.textContent = online ? "En línea" : "Modo offline";
  networkStatus.classList.toggle("is-offline", !online);
}

function updateInstallButtons() {
  document.querySelectorAll(".install-trigger").forEach((button) => {
    const installed = window.matchMedia("(display-mode: standalone)").matches;
    button.hidden = installed || (!deferredInstallPrompt && button.id === "install-button");
    button.disabled = !deferredInstallPrompt && !installed;
    if (!deferredInstallPrompt && !installed && button.dataset.installApp !== undefined) {
      button.textContent = "Instalación disponible desde el menú del navegador";
    }
  });
}

async function promptInstall() {
  if (!deferredInstallPrompt) {
    showToast("Puedes instalar la guía desde el menú de tu navegador.");
    return;
  }
  deferredInstallPrompt.prompt();
  await deferredInstallPrompt.userChoice;
  deferredInstallPrompt = null;
  updateInstallButtons();
}

function rerenderWithoutFocus() {
  render(currentRoute, false);
}

document.addEventListener("submit", (event) => {
  const form = event.target.closest("[data-check-form]");
  if (!form) return;
  event.preventDefault();
  const input = form.elements.namedItem("item");
  if (!input.value.trim()) return;
  store.addChecklistItem(form.dataset.date, input.value);
  rerenderWithoutFocus();
  document.querySelector(`#new-check-${form.dataset.date}`)?.focus();
});

document.addEventListener("change", (event) => {
  const diaryDay = event.target.closest("[data-diary-day]");
  if (diaryDay) {
    location.hash = `#/mas/${diaryDay.value}`;
    return;
  }
  const checkbox = event.target.closest("[data-check-toggle]");
  if (!checkbox) return;
  store.toggleChecklistItem(checkbox.dataset.date, checkbox.dataset.id);
  rerenderWithoutFocus();
});

document.addEventListener("click", (event) => {
  const start = event.target.closest("[data-start-trip]");
  if (start) {
    store.setWelcomed();
    welcome.hidden = true;
    document.body.style.overflow = "";
    focusMain();
    return;
  }
  const remove = event.target.closest("[data-check-remove]");
  if (remove) {
    store.removeChecklistItem(remove.dataset.date, remove.dataset.id);
    rerenderWithoutFocus();
    return;
  }
  const pending = event.target.closest("[data-pending-link]");
  if (pending) {
    showToast(`El enlace de ${pending.dataset.pendingLink} está pendiente de añadir.`);
    return;
  }
  if (event.target.closest("[data-install-app], #install-button")) promptInstall();
});

document.addEventListener("input", (event) => {
  const diary = event.target.closest("[data-diary]");
  if (!diary) return;
  const status = document.querySelector("#diary-status");
  if (status) status.textContent = "Guardando…";
  window.clearTimeout(diaryTimer);
  diaryTimer = window.setTimeout(() => {
    const saved = store.setDiary(diary.dataset.date, diary.value);
    if (status) status.textContent = saved ? "Guardado" : "No se pudo guardar en este dispositivo";
  }, 400);
});

window.addEventListener("online", () => { updateNetworkStatus(); showToast("Vuelves a tener conexión."); hydrateWeather(); });
window.addEventListener("offline", () => { updateNetworkStatus(); showToast("La guía seguirá disponible sin conexión."); });
window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  deferredInstallPrompt = event;
  updateInstallButtons();
});

document.querySelector("#trip-status").textContent = tripStatusLabel(tripData);
updateNetworkStatus();

if (!store.welcomed) {
  welcome.innerHTML = renderWelcome();
  welcome.hidden = false;
  document.body.style.overflow = "hidden";
}

startRouter((route) => render(route));

if ("serviceWorker" in navigator) {
  window.addEventListener("load", async () => {
    try {
      const registration = await navigator.serviceWorker.register("./service-worker.js");
      registration.addEventListener("updatefound", () => {
        const worker = registration.installing;
        worker?.addEventListener("statechange", () => {
          if (worker.state === "installed" && navigator.serviceWorker.controller) {
            document.querySelector("#update-banner").hidden = false;
          }
        });
      });
      document.querySelector("[data-update-app]")?.addEventListener("click", () => {
        registration.waiting?.postMessage({ type: "SKIP_WAITING" });
      });
    } catch {
      // The app remains usable if registration is unavailable (for example, file:// previews).
    }
  });
  navigator.serviceWorker.addEventListener("controllerchange", () => location.reload());
}
