/**
 * Única fuente de verdad del viaje.
 * Vistas, servicios y enlaces derivan toda la información desde este objeto.
 */

const maps = (query) => `https://maps.google.com/?q=${encodeURIComponent(query)}`;

const destination = (id, name, coordinates, history, curiosity, highlights, tip, food, parking, sourceUrl) => ({
  id,
  name,
  coordinates,
  history,
  curiosity,
  highlights,
  tip,
  mapUrl: maps(name),
  recommendations: [
    { type: "Comer", name: food.name, detail: food.detail, price: food.price, mapUrl: maps(`${food.name}, ${name}`), reserve: food.reserve ?? false },
    { type: "Aparcar", name: parking.name, detail: parking.detail, mapUrl: maps(`${parking.name}, ${name}`) }
  ],
  sourceUrl
});

export const tripData = Object.freeze({
  schemaVersion: 2,
  id: "acantilados-mareas-2026",
  sharedChecklistId: "familia-trotamundos-2026-tsliuivaty",
  sharedChecklistUrl: "https://jsonblob.com/api/jsonBlob/019f851e-1993-710f-b78b-47a9ed4842c2",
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
  heroImage: { src: "./assets/images/familia-costa-placeholder.png", alt: "Seis viajeros contemplan los acantilados de la costa normanda", provisional: true },
  vehicle: {
    label: "Coche de alquiler",
    provider: "Booking.com",
    pickup: { place: "Aeropuerto París Orly", date: "2026-07-24", time: "18:30" },
    dropoff: { place: "Aeropuerto París Orly", date: "2026-08-03", time: "16:30" },
    mainDriver: "José Luis Méndez del Arco"
  },
  flights: [
    { id: "outbound", direction: "Ida", airline: "Iberia", number: "IB0579", origin: { city: "Madrid", code: "MAD" }, destination: { city: "París Orly", code: "ORY" }, date: "2026-07-24", departure: "16:05", arrival: "18:10" },
    { id: "return", direction: "Vuelta", airline: "Iberia", number: "IB0582", origin: { city: "París Orly", code: "ORY" }, destination: { city: "Madrid", code: "MAD" }, date: "2026-08-03", departure: "20:55", arrival: "23:00" }
  ],
  stays: [
    { id: "saint-pierre", base: 1, name: "Une maison d'hôtes alliant charme et confort", address: ["5130 Route de Berville", "27210 Saint-Pierre-du-Val", "Francia"], checkin: "2026-07-24", checkout: "2026-07-28", nights: 4, coordinates: { latitude: 49.386, longitude: 0.367 }, mapUrl: maps("5130 Route de Berville 27210 Saint-Pierre-du-Val") },
    { id: "plesder", base: 2, name: "Maison de campagne au cœur d'un village", address: ["27 La Rivaudais", "35720 Plesder", "Francia"], checkin: "2026-07-28", checkout: "2026-07-31", nights: 3, coordinates: { latitude: 48.413, longitude: -1.923 }, mapUrl: maps("27 La Rivaudais 35720 Plesder") },
    { id: "le-mans", base: 3, name: "Le Coteau de Gazonfier", address: ["15 Rue de Gazonfier", "72000 Le Mans", "Francia"], checkin: "2026-07-31", checkout: "2026-08-03", nights: 3, coordinates: { latitude: 48.0077, longitude: 0.1984 }, mapUrl: maps("15 Rue de Gazonfier 72000 Le Mans") }
  ],
  destinations: [
    destination("honfleur", "Honfleur", { latitude: 49.419, longitude: 0.232 }, "Puerto normando de origen medieval que prosperó con el comercio marítimo y atrajo a los pintores preimpresionistas.", "La iglesia de Sainte-Catherine fue levantada por carpinteros navales y su techo recuerda el casco invertido de un barco.", ["Vieux Bassin", "Sainte-Catherine", "Lieutenance y calles del Enclos"], "Recorred el puerto temprano y reservad 2–3 horas.", { name: "La Fleur de Sel", detail: "Bib Gourmand, cocina normanda moderna.", price: "€€", reserve: true }, { name: "Parking du Bassin de l'Est", detail: "Amplio y práctico; el casco antiguo se llena en verano." }, "https://www.ot-honfleur.fr/"),
    destination("rouen", "Rouen", { latitude: 49.4432, longitude: 1.0993 }, "Capital histórica de Normandía, marcada por los Plantagenet, Juana de Arco y una excepcional herencia gótica.", "Monet pintó la fachada de su catedral decenas de veces para estudiar los cambios de luz.", ["Catedral de Notre-Dame", "Gros-Horloge", "Place du Vieux-Marché"], "Seguid a pie el eje catedral–Gros-Horloge–Vieux-Marché; 3–4 horas.", { name: "Gill Côté Bistro", detail: "Bistró reconocido en el centro histórico.", price: "€€", reserve: true }, { name: "Parking du Vieux-Marché", detail: "Subterráneo y céntrico; acceso cómodo al recorrido peatonal." }, "https://www.visiterouen.com/"),
    destination("etretat", "Étretat", { latitude: 49.706, longitude: 0.205 }, "Antiguo pueblo pesquero convertido en balneario del siglo XIX, famoso por los arcos de creta de la Côte d'Albâtre.", "Arsène Lupin está ligado al lugar: Maurice Leblanc situó aquí el misterio de la Aguja Hueca.", ["Falaise d'Amont", "Falaise d'Aval", "Jardins d'Étretat"], "Calzado firme y distancia del borde; los senderos pueden cerrar con mal tiempo.", { name: "Le Homard Bleu", detail: "Pescado y marisco frente al paseo marítimo.", price: "€€", reserve: true }, { name: "Parking Grand Val", detail: "Aparcamiento exterior; evitad entrar al centro en horas punta." }, "https://www.lehavre-etretat-tourisme.com/"),
    destination("le-havre", "Le Havre", { latitude: 49.4944, longitude: 0.1079 }, "Reconstruida por Auguste Perret tras la Segunda Guerra Mundial, su centro es Patrimonio Mundial por el uso innovador del hormigón.", "La torre linterna de Saint-Joseph alcanza 107 metros y funciona como faro urbano y memorial.", ["Iglesia Saint-Joseph", "Appartement Témoin Perret", "Le Volcan"], "Un paseo de 2–3 horas basta para leer la arquitectura del centro.", { name: "Le Bouche à Oreille", detail: "Selección Michelin de cocina moderna.", price: "€€", reserve: true }, { name: "Parking Hôtel de Ville", detail: "Céntrico; buen punto para iniciar el paseo Perret." }, "https://www.lehavre-etretat-tourisme.com/"),
    destination("pointe-du-hoc", "Pointe du Hoc", { latitude: 49.3973, longitude: -0.9889 }, "Posición artillera alemana asaltada por los Rangers estadounidenses el 6 de junio de 1944 tras escalar sus acantilados.", "Los enormes cráteres conservados permiten comprender la intensidad del bombardeo previo al desembarco.", ["Monumento Ranger", "Búnkeres", "Sendero de los cráteres"], "Reserva 60–90 min; terreno irregular y muy expuesto al viento.", { name: "La Sapinière", detail: "Opción normanda cercana en Saint-Laurent-sur-Mer.", price: "€€", reserve: true }, { name: "Parking Pointe du Hoc", detail: "Gratuito y junto al centro de visitantes." }, "https://www.abmc.gov/plan/plan-your-visit-to-pointe-du-hoc-ranger-monument/"),
    destination("omaha-beach", "Omaha Beach", { latitude: 49.369, longitude: -0.871 }, "La más costosa de las cinco playas del Día D para las fuerzas estadounidenses; hoy es un extenso lugar de memoria.", "La escultura Les Braves fue instalada para el 60.º aniversario y sus tres partes simbolizan esperanza, libertad y fraternidad.", ["Les Braves", "Playa de Saint-Laurent", "Museo Memorial de Omaha"], "Ved primero el mirador y bajad después a la arena; 45–60 min sin museo.", { name: "La Sapinière", detail: "Cocina local cerca de la playa.", price: "€€", reserve: true }, { name: "Parking Les Braves", detail: "Plazas junto al monumento; se llena a media mañana." }, "https://en.normandie-tourisme.fr/museums-and-heritage-sites/omaha-beach/"),
    destination("american-cemetery", "Cementerio Americano de Normandía", { latitude: 49.359, longitude: -0.856 }, "Cementerio de Colleville-sur-Mer con 9.387 tumbas de militares estadounidenses caídos, principalmente durante la campaña de Normandía.", "Desde el jardín de los desaparecidos se escucha el mar de Omaha, visible desde el borde del recinto.", ["Centro de visitantes", "Memorial", "Mirador sobre Omaha"], "Entrada gratuita; silencio y 60–90 min. Revisad el control de acceso.", { name: "La Sapinière", detail: "Opción práctica entre Omaha y Colleville.", price: "€€", reserve: true }, { name: "Normandy American Cemetery Parking", detail: "Gratuito; pasad el control con tiempo." }, "https://www.abmc.gov/Normandy"),
    destination("arromanches", "Arromanches-les-Bains", { latitude: 49.3406, longitude: -0.6227 }, "Aquí se instaló el puerto artificial Mulberry B, decisivo para abastecer a los Aliados tras el desembarco.", "Con marea baja aún se distinguen sobre la arena piezas del gigantesco puerto prefabricado.", ["Musée du Débarquement", "Restos del puerto Mulberry", "Mirador 360"], "Consultad la marea y dedicad 1–2 horas; museo con reserva aconsejable.", { name: "La Maison du 6", detail: "Cocina francesa cerca del museo.", price: "€€", reserve: true }, { name: "Parking du Musée", detail: "Muy céntrico pero limitado; alternativa en la entrada del pueblo." }, "https://www.musee-arromanches.fr/"),
    destination("caen", "Caen", { latitude: 49.1829, longitude: -0.3707 }, "Ciudad de Guillermo el Conquistador, que fundó sus dos abadías y el castillo en el siglo XI; fue muy dañada en 1944.", "Guillermo y Matilde reposan, respectivamente, en la Abbaye aux Hommes y la Abbaye aux Dames.", ["Château de Caen", "Abbaye aux Hommes", "Barrio de Vaugueux"], "Si el día de playas se alarga, priorizad castillo y Vaugueux al atardecer.", { name: "Séquence", detail: "Selección Michelin, cocina contemporánea.", price: "€€€", reserve: true }, { name: "Parking Château", detail: "Céntrico para castillo y Vaugueux; comprobar restricciones de acceso." }, "https://www.caenlamer-tourisme.com/"),
    destination("mont-saint-michel", "Mont-Saint-Michel", { latitude: 48.636, longitude: -1.512 }, "Santuario fundado en el siglo VIII, abadía medieval, fortaleza y lugar de peregrinación erigido sobre un islote mareal.", "La estatua de San Miguel corona la aguja a unos 157 metros sobre el nivel del mar.", ["Abadía", "Murallas", "Grande Rue y vistas de la bahía"], "Llegad temprano, reservad la abadía y contad 4–5 horas con lanzadera y desniveles.", { name: "La Ferme Saint-Michel", detail: "Productos locales antes de la pasarela.", price: "€€", reserve: true }, { name: "Parking officiel du Mont", detail: "Obligatorio en tierra firme; lanzadera incluida. Tarifa variable." }, "https://www.montsaintmichel.gouv.fr/"),
    destination("dinan", "Dinan", { latitude: 48.4555, longitude: -2.0504 }, "Ciudad amurallada bretona cuyo puerto fluvial y comercio de tejidos impulsaron su prosperidad medieval.", "La Rue du Jerzual salva una fuerte pendiente entre el puerto y la ciudad alta entre talleres y casas entramadas.", ["Rue du Jerzual", "Basílica Saint-Sauveur", "Murallas y puerto"], "Bajad al puerto por Jerzual y valorad subir en bus; calzado cómodo.", { name: "Le Cantorbery", detail: "Cocina francesa en una casa histórica.", price: "€€", reserve: true }, { name: "Parking du Jerzual", detail: "Útil para la ciudad alta; las calles intramuros son estrechas." }, "https://www.dinan-capfrehel.com/"),
    destination("saint-malo", "Saint-Malo", { latitude: 48.6493, longitude: -2.0257 }, "Ciudad corsaria fortificada que fue reconstruida fielmente tras los combates de 1944.", "Con marea baja se llega a pie al Grand Bé, donde está la tumba de Chateaubriand; hay que vigilar el regreso del mar.", ["Vuelta completa a las murallas", "Intra-Muros", "Playa de Bon-Secours"], "Recorred las murallas primero; comprobad mareas antes de ir a Grand Bé.", { name: "Le Comptoir Breizh Café", detail: "Bib Gourmand, galettes y cocina bretona.", price: "€€", reserve: true }, { name: "Parking Paul Féval", detail: "Gran aparcamiento exterior con lanzadera; evita el tráfico de Intra-Muros." }, "https://www.saint-malo-tourisme.com/"),
    destination("cancale", "Cancale", { latitude: 48.6707, longitude: -1.852 }, "Puerto célebre desde hace siglos por sus ostras, cultivadas en parques visibles cuando baja la marea.", "Los puestos del mercado de ostras permiten comerlas frente a la bahía y devolver las conchas a la playa.", ["Port de la Houle", "Marché aux Huîtres", "Pointe du Grouin"], "Tomad ostras en el puerto y reservad 45 min extra para Pointe du Grouin.", { name: "Le Bistrot de Cancale", detail: "Selección Michelin, pescado y marisco frente al mar.", price: "€€€", reserve: true }, { name: "Parking de la Houle", detail: "Junto al puerto; alternativa en la parte alta si está completo." }, "https://www.saint-malo-tourisme.com/cancale/"),
    destination("rennes", "Rennes", { latitude: 48.1173, longitude: -1.6778 }, "Capital de Bretaña, reconstruida parcialmente en piedra tras el gran incendio de 1720, conserva calles medievales y plazas clásicas.", "El Parc du Thabor mezcla jardín francés, parque inglés, rosaleda y antiguo huerto de los monjes.", ["Casas de entramado", "Parlement de Bretagne", "Parc du Thabor"], "Ruta a pie desde Sainte-Anne hasta Thabor; 3 horas.", { name: "Racines", detail: "Cocina contemporánea muy recomendada; reserva esencial.", price: "€€€", reserve: true }, { name: "Parking Hoche", detail: "Céntrico para Sainte-Anne, Parlamento y Thabor." }, "https://www.tourisme-rennes.com/"),
    destination("le-mans", "Le Mans", { latitude: 48.0061, longitude: 0.1996 }, "La Cité Plantagenêt conserva murallas romanas, casas medievales y la catedral de Saint-Julien sobre el casco antiguo.", "Sus murallas tardorromanas mantienen ricos motivos geométricos de ladrillo y piedra, algo excepcional en Europa.", ["Cité Plantagenêt", "Catedral Saint-Julien", "Muralla romana"], "Pasead al final de la tarde; en verano puede haber iluminación nocturna.", { name: "L'Épi'Curieux", detail: "Cocina de mercado en el centro histórico.", price: "€€", reserve: true }, { name: "Parking des Jacobins", detail: "Al pie de la catedral y de la Cité Plantagenêt." }, "https://www.lemans-tourisme.com/"),
    destination("tours", "Tours", { latitude: 47.3941, longitude: 0.6848 }, "Capital histórica de Touraine y gran centro de peregrinación medieval en torno a la tumba de san Martín.", "La plaza Plumereau reúne algunas de las casas de entramado más fotogénicas del valle del Loira.", ["Place Plumereau", "Catedral Saint-Gatien", "Mercado de Les Halles"], "Haced un circuito de 2–3 horas entre catedral, Loira y Plumereau.", { name: "La Deuvalière", detail: "Selección Michelin, cocina moderna en el Vieux Tours.", price: "€€", reserve: true }, { name: "Parking Indigo Halles Vieux Tours", detail: "Céntrico para el casco antiguo y Les Halles." }, "https://www.tours-tourisme.fr/"),
    destination("chenonceau", "Château de Chenonceau", { latitude: 47.3249, longitude: 1.0703 }, "Palacio renacentista construido sobre el Cher y transformado por mujeres como Diane de Poitiers y Catalina de Médici.", "Durante la Primera Guerra Mundial fue hospital y en la Segunda su galería cruzaba la línea de demarcación.", ["Galería sobre el Cher", "Jardines de Diane y Catalina", "Cocinas históricas"], "Entrada con hora reservada; 2–3 horas y llegada 20 min antes.", { name: "Auberge du Bon Laboureur", detail: "Selección Michelin en Chenonceaux.", price: "€€€", reserve: true }, { name: "Parking Château de Chenonceau", detail: "Gratuito para visitantes junto a la entrada." }, "https://www.chenonceau.com/"),
    destination("chartres", "Chartres", { latitude: 48.447, longitude: 1.487 }, "Su catedral gótica, levantada sobre todo en el siglo XIII, conserva una extraordinaria unidad arquitectónica y vidrieras medievales.", "El azul intenso de algunas vidrieras es conocido como bleu de Chartres; el laberinto de la nave data hacia 1200.", ["Catedral y vidrieras", "Casco bajo junto al Eure", "Maison Picassiette"], "Priorizad la catedral; 2 horas permiten verla y pasear por el casco antiguo.", { name: "Le Moulin de Ponceau", detail: "Cocina francesa junto al río Eure.", price: "€€", reserve: true }, { name: "Parking Cathédrale", detail: "Subterráneo y muy cercano; salida rápida hacia Orly." }, "https://www.chartres-tourisme.com/" )
  ],
  itinerary: [
    { date: "2026-07-24", title: "Rumbo a Normandía", stops: ["Llegada a París Orly", "Recoger coche", "Conducir hasta el alojamiento"], destinationIds: [], stayId: "saint-pierre", weatherCoordinates: { latitude: 49.386, longitude: 0.367 }, weatherLabel: "Saint-Pierre-du-Val" },
    { date: "2026-07-25", title: "El puerto de los pintores", stops: ["Honfleur"], destinationIds: ["honfleur"], stayId: "saint-pierre" },
    { date: "2026-07-26", title: "Un día entre siglos", stops: ["Rouen"], destinationIds: ["rouen"], stayId: "saint-pierre" },
    { date: "2026-07-27", title: "Acantilados y arquitectura", stops: ["Étretat", "Le Havre"], destinationIds: ["etretat", "le-havre"], stayId: "saint-pierre" },
    { date: "2026-07-28", title: "Memoria de Normandía", stops: ["Playas del desembarco", "Pointe du Hoc", "Omaha Beach", "Cementerio Americano", "Arromanches", "Caen", "Traslado a Dinan"], destinationIds: ["pointe-du-hoc", "omaha-beach", "american-cemetery", "arromanches", "caen", "dinan"], stayId: "plesder" },
    { date: "2026-07-29", title: "La isla y la ciudad medieval", stops: ["Mont-Saint-Michel", "Dinan"], destinationIds: ["mont-saint-michel", "dinan"], stayId: "plesder", reservation: { label: "Reserva de la abadía", time: null, placeholder: "HORA_RESERVA_MONT_SAINT_MICHEL" } },
    { date: "2026-07-30", title: "La costa esmeralda", stops: ["Saint-Malo", "Cancale"], destinationIds: ["saint-malo", "cancale"], stayId: "plesder" },
    { date: "2026-07-31", title: "De Bretaña a Le Mans", stops: ["Rennes", "Traslado a Le Mans"], destinationIds: ["rennes", "le-mans"], stayId: "le-mans" },
    { date: "2026-08-01", title: "El corazón de Le Mans", stops: ["Le Mans"], destinationIds: ["le-mans"], stayId: "le-mans" },
    { date: "2026-08-02", title: "Castillos del Loira", stops: ["Tours", "Castillo de Chenonceau"], destinationIds: ["tours", "chenonceau"], stayId: "le-mans" },
    { date: "2026-08-03", title: "Última parada", stops: ["Chartres", "Aeropuerto Orly", "Vuelo a Madrid"], destinationIds: ["chartres"], stayId: null }
  ],
  externalLinks: [
    { id: "tricount", label: "Gastos comunes · Tricount", url: "https://tricount.com/tsLIuIvATYLfdCjhsa", icon: "€" },
    { id: "photos", label: "Google Fotos", url: null, placeholder: "ENLACE_FOTOS", icon: "✦" }
  ],
  installation: {
    android: ["Abre la guía en Chrome.", "Toca ⋮ y elige «Añadir a pantalla de inicio» o «Instalar aplicación».", "Confirma con «Instalar»."],
    iphoneSafari: ["Abre la guía en Safari.", "Toca Compartir y después «Añadir a pantalla de inicio».", "Activa «Abrir como app web» y toca «Añadir»."],
    iphoneChrome: ["Abre la guía en Chrome.", "Toca Compartir, a la derecha de la barra de direcciones.", "Elige «Añadir a pantalla de inicio» y confirma con «Añadir»."],
    desktop: ["Abre la guía en Chrome o Edge.", "Pulsa el icono de instalación de la barra de direcciones o abre el menú.", "Elige «Instalar Familia Trotamundos»."],
    sources: ["https://support.apple.com/es-es/guide/iphone/iphea86e5236/ios", "https://support.google.com/chrome/answer/9658361?hl=es"]
  },
  stats: { durationDays: 11, travelers: 6, stays: 3, flights: 2, vehicles: 1, bases: 3, mainDestinations: 18, countries: 1, approximateDrivingKm: 1450 }
});
