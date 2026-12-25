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

## Selección de viaje y acceso de cortesía

La portada de la aplicación es `index.html`; `elegir-viaje.html` abre el selector sin redirigir al último viaje. La guía de verano mantiene sus claves de almacenamiento originales, y la guía de Navidad permanece en `selva-negra-2026/`. El selector utiliza una clave distinta.

Desde la versión 6, las cuatro entradas de la interfaz requieren una contraseña y recuerdan el acceso por 90 días en el almacenamiento local. El código contiene exclusivamente un verificador PBKDF2 con sal, no la contraseña. Esta barrera es de cortesía: GitHub Pages es hosting estático público y ningún archivo queda protegido frente a quien visite su URL o inspeccione el código. Los datos no están cifrados ni se autentica al usuario en el servidor. No debe utilizarse para almacenar información privada o credenciales reutilizadas.

Los service workers cachean por ámbito y versión para evitar que una guía responda con el HTML de otra. `selva-negra-2026/guide-extra.js` contiene la ampliación de contexto y de las 125 paradas, sin modificar los identificadores, las rutas ni los datos de viaje.
