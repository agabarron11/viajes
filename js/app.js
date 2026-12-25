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
import { renderInstall } from "./views/install-view.js";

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
  mas: renderMore,
  instalar: renderInstall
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
  prioritizeInstallGuide();
  if (shouldFocus) focusMain();
}

function prioritizeInstallGuide() {
  if (currentRoute.name !== "instalar") return;
  const ua = navigator.userAgent.toLowerCase();
  const platform = /iphone|ipad|ipod/.test(ua) ? "ios" : /android/.test(ua) ? "android" : "desktop";
  document.querySelectorAll(`[data-platform="${platform}"]`).forEach((card) => card.classList.add("is-recommended"));
}

async function hydrateWeather() {
  const card = document.querySelector("[data-weather-latitude]");
  if (!card) return;
  const forecast = await getWeather({ latitude: card.dataset.weatherLatitude, longitude: card.dataset.weatherLongitude }, card.dataset.weatherDate);
  if (!card.isConnected) return;
  if (forecast.max !== undefined) {
    const updated = new Intl.DateTimeFormat("es-ES", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }).format(new Date(forecast.updatedAt));
    card.innerHTML = `<p class="page-eyebrow">Meteo · ${card.dataset.weatherLabel}</p><div class="weather"><span class="weather-icon" aria-hidden="true">${forecast.icon}</span><div><strong>${forecast.max}° / ${forecast.min}°</strong><br><span class="meta">${forecast.label} · ${forecast.rain}% lluvia</span><br><span class="weather-source">Open-Meteo · actualizada ${updated}${forecast.cached ? " · guardada" : ""}</span></div></div>`;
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
    button.disabled = false;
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

function updateSyncStatus(status) {
  const badge = document.querySelector("[data-sync-status]");
  if (!badge) return;
  badge.textContent = status === "synced" ? "✓ Compartido y sincronizado" : status === "syncing" ? "Sincronizando…" : "Pendiente · se conserva aquí";
  badge.classList.toggle("pill-warning", status === "pending");
}

store.subscribe(({ syncStatus }) => {
  if (syncStatus === "synced") rerenderWithoutFocus();
  updateSyncStatus(syncStatus);
});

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
  if (event.target.closest(".change-trip")) { const diary = view.querySelector("[data-diary]"); if (diary && diaryTimer) { clearTimeout(diaryTimer); store.setDiary(diary.dataset.date,diary.value); } }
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
  if (event.target.closest("[data-direct-install]")) { promptInstall(); return; }
  if (event.target.closest("[data-install-app], #install-button")) location.hash = "#/instalar";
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

window.addEventListener("online", () => { updateNetworkStatus(); showToast("Vuelves a tener conexión."); hydrateWeather(); store.syncChecklists(); });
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
  const back = document.createElement("a"); back.href="./elegir-viaje.html?v=5"; back.textContent="Cambiar viaje"; back.className="change-trip"; back.style.cssText="position:fixed;top:max(12px,env(safe-area-inset-top));right:12px;z-index:200"; welcome.append(back);
  welcome.hidden = false;
  document.body.style.overflow = "hidden";
}

startRouter((route) => render(route));
store.syncChecklists();
window.setInterval(() => store.syncChecklists(), 30000);

if ("serviceWorker" in navigator) {
  window.addEventListener("load", async () => {
    try {
      const registration = await navigator.serviceWorker.register("./service-worker.js",{updateViaCache:"none"});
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
