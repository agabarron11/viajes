# Familia Trotamundos

PWA mobile first para organizar y disfrutar un viaje familiar. Funciona directamente con HTML, CSS y JavaScript nativos, sin framework ni proceso de compilación. Incluye meteo actualizada, checklist familiar compartido y recomendaciones prácticas para cada parada.

## Principios

- La experiencia de uso y la información del día tienen prioridad.
- La interfaz es accesible, responsive e instalable.
- El itinerario principal funciona sin conexión después de la primera visita.
- Datos, lógica y presentación permanecen separados.
- No existen dependencias de producción.

## Fuente única de datos

Toda la información específica de cada viaje se encuentra en `data/trip-data.js`. Para reutilizar la aplicación en otro viaje se modifica ese objeto, sin tocar las vistas.

El diario y el estado de bienvenida se guardan localmente. El checklist conserva una copia local y se sincroniza mediante el identificador privado del viaje cuando hay conexión.

## Estructura

- `data/`: fuente única del viaje.
- `js/views/`: pantallas de la aplicación.
- `js/components/`: elementos reutilizables.
- `js/services/`: almacenamiento y meteorología.
- `js/utils/`: fechas, accesibilidad y utilidades seguras de interfaz.
- `css/`: sistema visual modular.
- `service-worker.js`: instalación, actualización y caché offline.
- `tests/`: comprobaciones de coherencia ejecutables en el navegador.

## Previsualización local

Debe servirse mediante HTTP para probar los módulos y el service worker. Cualquier servidor estático local es suficiente; después se abre `index.html` desde la dirección local que proporcione.

Las pruebas se consultan abriendo `/tests/` desde el mismo servidor.

## Publicación

El proyecto es compatible con GitHub Pages y no requiere una compilación. La navegación usa fragmentos de URL para funcionar correctamente en hosting estático.

## Datos pendientes

La interfaz identifica claramente los campos todavía no confirmados. Se completan únicamente desde `data/trip-data.js`, sin modificar HTML, CSS o módulos de interfaz.
