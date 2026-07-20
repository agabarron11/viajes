/**
 * Única fuente de verdad del viaje.
 * Las vistas derivan fechas, etiquetas y relaciones desde este objeto.
 */
export const tripData = Object.freeze({
  schemaVersion: 1,
  id: "acantilados-mareas-2026",
  brand: "Familia Trotamundos",
  title: "Entre acantilados y mareas",
  intro: "Once días para recorrer juntos Normandía, Bretaña y el valle del Loira. Todo el viaje, siempre a mano.",
  routeDescription: "De París a Normandía, Bretaña y el Loira, jornada a jornada.",
  startDate: "2026-07-24",
  endDate: "2026-08-03",
  durationDays: 11,
  nights: 10,
  country: "Francia",
  travelers: ["Alfon", "Celia", "Pilar", "Laura", "José", "Rosi"],
  heroImage: {
    src: "./assets/images/familia-costa-placeholder.png",
    alt: "Seis viajeros contemplan los acantilados de la costa normanda",
    provisional: true
  },
  vehicle: {
    label: "Coche de alquiler",
    provider: "Booking.com",
    pickup: { place: "Aeropuerto París Orly", date: "2026-07-24", time: "18:30" },
    dropoff: { place: "Aeropuerto París Orly", date: "2026-08-03", time: "16:30" },
    mainDriver: "José Luis Méndez del Arco"
  },
  flights: [
    {
      id: "outbound",
      direction: "Ida",
      airline: "Iberia",
      number: "IB0579",
      origin: { city: "Madrid", code: "MAD" },
      destination: { city: "París Orly", code: "ORY" },
      date: "2026-07-24",
      departure: "16:05",
      arrival: "18:10"
    },
    {
      id: "return",
      direction: "Vuelta",
      airline: "Iberia",
      number: "IB0582",
      origin: { city: "París Orly", code: "ORY" },
      destination: { city: "Madrid", code: "MAD" },
      date: "2026-08-03",
      departure: "20:55",
      arrival: "23:00"
    }
  ],
  stays: [
    {
      id: "saint-pierre",
      base: 1,
      name: "Une maison d'hôtes alliant charme et confort",
      address: ["5130 Route de Berville", "27210 Saint-Pierre-du-Val", "Francia"],
      checkin: "2026-07-24",
      checkout: "2026-07-28",
      nights: 4,
      mapUrl: "https://maps.google.com/?q=5130+Route+de+Berville+27210+Saint-Pierre-du-Val"
    },
    {
      id: "plesder",
      base: 2,
      name: "Maison de campagne au cœur d'un village",
      address: ["27 La Rivaudais", "35720 Plesder", "Francia"],
      checkin: "2026-07-28",
      checkout: "2026-07-31",
      nights: 3,
      mapUrl: "https://maps.google.com/?q=27+La+Rivaudais+35720+Plesder"
    },
    {
      id: "le-mans",
      base: 3,
      name: "Le Coteau de Gazonfier",
      address: ["15 Rue de Gazonfier", "72000 Le Mans", "Francia"],
      checkin: "2026-07-31",
      checkout: "2026-08-03",
      nights: 3,
      mapUrl: "https://maps.google.com/?q=15+Rue+de+Gazonfier+72000+Le+Mans"
    }
  ],
  destinations: [
    ["honfleur", "Honfleur"],
    ["rouen", "Rouen"],
    ["etretat", "Étretat"],
    ["le-havre", "Le Havre"],
    ["pointe-du-hoc", "Pointe du Hoc"],
    ["omaha-beach", "Omaha Beach"],
    ["american-cemetery", "American Cemetery"],
    ["arromanches", "Arromanches-les-Bains"],
    ["caen", "Caen"],
    ["mont-saint-michel", "Mont-Saint-Michel"],
    ["dinan", "Dinan"],
    ["saint-malo", "Saint-Malo"],
    ["cancale", "Cancale"],
    ["rennes", "Rennes"],
    ["le-mans", "Le Mans"],
    ["tours", "Tours"],
    ["chenonceau", "Château de Chenonceau"],
    ["chartres", "Chartres"]
  ].map(([id, name]) => ({
    id,
    name,
    mapUrl: `https://maps.google.com/?q=${encodeURIComponent(name)}`
  })),
  itinerary: [
    {
      date: "2026-07-24",
      title: "Rumbo a Normandía",
      stops: ["Llegada a París Orly", "Recoger coche", "Conducir hasta el alojamiento"],
      destinationIds: [],
      stayId: "saint-pierre"
    },
    { date: "2026-07-25", title: "El puerto de los pintores", stops: ["Honfleur"], destinationIds: ["honfleur"], stayId: "saint-pierre" },
    { date: "2026-07-26", title: "Un día entre siglos", stops: ["Rouen"], destinationIds: ["rouen"], stayId: "saint-pierre" },
    { date: "2026-07-27", title: "Acantilados y arquitectura", stops: ["Étretat", "Le Havre"], destinationIds: ["etretat", "le-havre"], stayId: "saint-pierre" },
    {
      date: "2026-07-28",
      title: "Memoria de Normandía",
      stops: ["Playas del desembarco", "Pointe du Hoc", "Omaha Beach", "Cementerio Americano", "Arromanches", "Caen", "Traslado a Dinan"],
      destinationIds: ["pointe-du-hoc", "omaha-beach", "american-cemetery", "arromanches", "caen", "dinan"],
      stayId: "plesder"
    },
    {
      date: "2026-07-29",
      title: "La isla y la ciudad medieval",
      stops: ["Mont-Saint-Michel", "Dinan"],
      destinationIds: ["mont-saint-michel", "dinan"],
      stayId: "plesder",
      reservation: { label: "Reserva de la abadía", time: null, placeholder: "HORA_RESERVA_MONT_SAINT_MICHEL" }
    },
    { date: "2026-07-30", title: "La costa esmeralda", stops: ["Saint-Malo", "Cancale"], destinationIds: ["saint-malo", "cancale"], stayId: "plesder" },
    { date: "2026-07-31", title: "De Bretaña a Le Mans", stops: ["Rennes", "Traslado a Le Mans"], destinationIds: ["rennes", "le-mans"], stayId: "le-mans" },
    { date: "2026-08-01", title: "El corazón de Le Mans", stops: ["Le Mans"], destinationIds: ["le-mans"], stayId: "le-mans" },
    { date: "2026-08-02", title: "Castillos del Loira", stops: ["Tours", "Castillo de Chenonceau"], destinationIds: ["tours", "chenonceau"], stayId: "le-mans" },
    { date: "2026-08-03", title: "Última parada", stops: ["Chartres", "Aeropuerto Orly", "Vuelo a Madrid"], destinationIds: ["chartres"], stayId: null }
  ],
  restaurants: {
    categories: ["Restaurante recomendado", "Alternativa económica", "Cafetería", "Heladería"],
    entries: []
  },
  externalLinks: [
    { id: "splitwise", label: "Splitwise", url: null, placeholder: "ENLACE_DE_SPLITWISE", icon: "€" },
    { id: "photos", label: "Google Fotos", url: null, placeholder: "ENLACE_FOTOS", icon: "✦" }
  ],
  stats: {
    durationDays: 11,
    travelers: 6,
    stays: 3,
    flights: 2,
    vehicles: 1,
    bases: 3,
    mainDestinations: 18,
    countries: 1,
    approximateDrivingKm: 1450
  }
});
