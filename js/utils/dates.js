const DAY_MS = 86_400_000;

export function fromISO(isoDate) {
  return new Date(`${isoDate}T12:00:00`);
}

export function toLocalISO(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function formatDate(isoDate, options = {}) {
  return new Intl.DateTimeFormat("es-ES", {
    weekday: "long",
    day: "numeric",
    month: "long",
    ...options
  }).format(fromISO(isoDate));
}

export function formatCompactDate(isoDate) {
  return new Intl.DateTimeFormat("es-ES", { day: "numeric", month: "short" }).format(fromISO(isoDate));
}

export function dateParts(isoDate) {
  const date = fromISO(isoDate);
  return {
    day: String(date.getDate()),
    month: new Intl.DateTimeFormat("es-ES", { month: "short" }).format(date).replace(".", ""),
    weekday: new Intl.DateTimeFormat("es-ES", { weekday: "short" }).format(date).replace(".", "")
  };
}

export function daysBetween(from, to) {
  return Math.round((fromISO(to) - fromISO(from)) / DAY_MS);
}

export function getTripPhase(trip, today = toLocalISO()) {
  if (today < trip.startDate) return "before";
  if (today > trip.endDate) return "after";
  return "during";
}

export function getRelevantDay(trip, requestedDate) {
  if (requestedDate && trip.itinerary.some((day) => day.date === requestedDate)) {
    return trip.itinerary.find((day) => day.date === requestedDate);
  }

  const today = toLocalISO();
  const phase = getTripPhase(trip, today);
  if (phase === "before") return trip.itinerary[0];
  if (phase === "after") return trip.itinerary.at(-1);
  return trip.itinerary.find((day) => day.date === today) ?? trip.itinerary[0];
}

export function tripStatusLabel(trip) {
  const today = toLocalISO();
  const phase = getTripPhase(trip, today);
  if (phase === "before") {
    const days = daysBetween(today, trip.startDate);
    return days === 1 ? "Mañana comienza el viaje" : `Faltan ${days} días`;
  }
  if (phase === "after") return "Un viaje para recordar";
  const dayNumber = daysBetween(trip.startDate, today) + 1;
  return `Día ${dayNumber} de ${trip.durationDays}`;
}

export function relativeDayLabel(trip, day) {
  const today = toLocalISO();
  if (day.date === today) return "Hoy";
  const phase = getTripPhase(trip, today);
  if (phase === "before" && day.date === trip.startDate) return tripStatusLabel(trip);
  if (phase === "after" && day.date === trip.endDate) return "Último día";
  return `Día ${daysBetween(trip.startDate, day.date) + 1}`;
}
