import { tripData } from "../../data/trip-data.js";

function steps(items) {
  return `<ol class="install-steps">${items.map((item) => `<li>${item}</li>`).join("")}</ol>`;
}

export function renderInstall() {
  return `
    <header class="page-header install-header"><div><p class="page-eyebrow">Siempre a mano</p><h1>Instalar la aplicación</h1><p>No necesitas App Store ni Google Play. Elige tu dispositivo y sigue estos pasos.</p></div></header>
    <section class="install-layout" aria-label="Instrucciones de instalación">
      <article class="card install-card" data-platform="android"><span class="platform-icon" aria-hidden="true">A</span><div><p class="page-eyebrow">Android · Chrome</p><h2>En Android</h2>${steps(tripData.installation.android)}</div></article>
      <article class="card install-card" data-platform="ios"><span class="platform-icon" aria-hidden="true">●</span><div><p class="page-eyebrow">iPhone · Safari</p><h2>Con Safari</h2>${steps(tripData.installation.iphoneSafari)}</div></article>
      <article class="card install-card" data-platform="ios"><span class="platform-icon chrome-icon" aria-hidden="true">C</span><div><p class="page-eyebrow">iPhone · Chrome</p><h2>Con Chrome</h2>${steps(tripData.installation.iphoneChrome)}</div></article>
      <article class="card install-card" data-platform="desktop"><span class="platform-icon" aria-hidden="true">▣</span><div><p class="page-eyebrow">Ordenador</p><h2>En el escritorio</h2>${steps(tripData.installation.desktop)}<button class="button button-small" type="button" data-direct-install>Instalar ahora</button></div></article>
    </section>
    <aside class="card install-note"><strong>¿Ya está instalada?</strong><p class="meta">Si se abre sin barra del navegador, ya la estás usando como aplicación. Las actualizaciones llegarán automáticamente.</p></aside>`;
}
