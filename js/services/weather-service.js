const CACHE_PREFIX = "familia-trotamundos:weather:";
const CACHE_TTL = 4 * 60 * 60 * 1000;

const weatherCodes = {
  0: ["Despejado", "☀️"],
  1: ["Casi despejado", "🌤️"],
  2: ["Parcialmente nublado", "⛅"],
  3: ["Nublado", "☁️"],
  45: ["Niebla", "🌫️"], 48: ["Niebla", "🌫️"],
  51: ["Llovizna", "🌦️"], 53: ["Llovizna", "🌦️"], 55: ["Llovizna", "🌦️"],
  61: ["Lluvia", "🌧️"], 63: ["Lluvia", "🌧️"], 65: ["Lluvia intensa", "🌧️"],
  80: ["Chubascos", "🌦️"], 81: ["Chubascos", "🌦️"], 82: ["Chubascos fuertes", "🌧️"],
  95: ["Tormenta", "⛈️"], 96: ["Tormenta", "⛈️"], 99: ["Tormenta", "⛈️"]
};

function readCache(key, allowExpired = false) {
  try {
    const cached = JSON.parse(localStorage.getItem(`${CACHE_PREFIX}${key}`) ?? "null");
    if (!cached) return null;
    if (!allowExpired && Date.now() - cached.savedAt > CACHE_TTL) return null;
    return cached.value;
  } catch {
    return null;
  }
}

function writeCache(key, value) {
  try { localStorage.setItem(`${CACHE_PREFIX}${key}`, JSON.stringify({ savedAt: Date.now(), value })); } catch { /* Offline cache is optional. */ }
}

export async function getWeather(location, date) {
  const key = `${location.latitude}:${location.longitude}:${date}`;
  const fresh = readCache(key);
  if (fresh) return { ...fresh, cached: true };

  try {
    const forecastUrl = new URL("https://api.open-meteo.com/v1/forecast");
    forecastUrl.search = new URLSearchParams({
      latitude: String(location.latitude),
      longitude: String(location.longitude),
      daily: "weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max",
      timezone: "Europe/Paris",
      forecast_days: "16"
    });
    const forecastResponse = await fetch(forecastUrl);
    if (!forecastResponse.ok) throw new Error("Forecast unavailable");
    const forecast = await forecastResponse.json();
    const index = forecast.daily?.time?.indexOf(date) ?? -1;
    if (index < 0) return { pending: true, label: "Previsión aún no disponible" };
    const [label, icon] = weatherCodes[forecast.daily.weather_code[index]] ?? ["Tiempo variable", "🌤️"];
    const value = {
      label,
      icon,
      max: Math.round(forecast.daily.temperature_2m_max[index]),
      min: Math.round(forecast.daily.temperature_2m_min[index]),
      rain: forecast.daily.precipitation_probability_max[index]
      ,updatedAt: Date.now(), source: "Open-Meteo"
    };
    writeCache(key, value);
    return value;
  } catch {
    const stale = readCache(key, true);
    return stale ? { ...stale, cached: true } : { unavailable: true, label: "Sin previsión disponible" };
  }
}
