import { tripData } from "../data/trip-data.js";
import { daysBetween, getRelevantDay, getTripPhase } from "../js/utils/dates.js";

const tests = [];
const test = (name, assertion) => tests.push({ name, assertion });

test("El itinerario coincide con la duración declarada", () => tripData.itinerary.length === tripData.durationDays);
test("Las fechas coinciden con las noches declaradas", () => daysBetween(tripData.startDate, tripData.endDate) === tripData.nights);
test("Los viajeros coinciden con las estadísticas", () => tripData.travelers.length === tripData.stats.travelers);
test("Los alojamientos y sus noches coinciden con los totales", () => tripData.stays.length === tripData.stats.stays && tripData.stays.reduce((sum, stay) => sum + stay.nights, 0) === tripData.nights);
test("Los destinos tienen identificador, nombre y mapa", () => tripData.destinations.length === tripData.stats.mainDestinations && tripData.destinations.every((place) => place.id && place.name && place.mapUrl));
test("Todos los destinos usados por el itinerario existen", () => tripData.itinerary.every((day) => day.destinationIds.every((id) => tripData.destinations.some((place) => place.id === id))));
test("Todos los alojamientos usados por el itinerario existen", () => tripData.itinerary.every((day) => !day.stayId || tripData.stays.some((stay) => stay.id === day.stayId)));
test("Antes del viaje se selecciona el primer día", () => getRelevantDay(tripData, null).date === tripData.startDate || getTripPhase(tripData) !== "before");
test("Una fecha solicitada selecciona la jornada correcta", () => getRelevantDay(tripData, tripData.itinerary[5].date).date === tripData.itinerary[5].date);
test("Los enlaces pendientes no contienen URLs falsas", () => tripData.externalLinks.every((link) => link.url === null || link.url.startsWith("https://")));

const results = document.querySelector("#results");
let passed = 0;
tests.forEach(({ name, assertion }) => {
  const item = document.createElement("li");
  try {
    if (!assertion()) throw new Error("La condición no se cumple");
    item.className = "pass";
    item.textContent = `✓ ${name}`;
    passed += 1;
  } catch (error) {
    item.className = "fail";
    item.textContent = `✕ ${name}: ${error.message}`;
  }
  results.append(item);
});
document.querySelector("#summary").textContent = `${passed} de ${tests.length} pruebas superadas.`;
