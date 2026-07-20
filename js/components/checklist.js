import { escapeHTML } from "../utils/dom.js";

export function checklistMarkup(date, items) {
  const list = items.length
    ? `<ul class="check-list">${items.map((item) => `
        <li class="check-item ${item.done ? "is-done" : ""}">
          <input type="checkbox" ${item.done ? "checked" : ""} data-check-toggle data-date="${date}" data-id="${item.id}" aria-label="Marcar ${escapeHTML(item.text)}">
          <span>${escapeHTML(item.text)}</span>
          <button type="button" data-check-remove data-date="${date}" data-id="${item.id}" aria-label="Eliminar ${escapeHTML(item.text)}">×</button>
        </li>`).join("")}</ul>`
    : `<div class="empty-state">Añade lo que no queréis olvidar hoy.</div>`;

  return `
    ${list}
    <form class="inline-form" data-check-form data-date="${date}">
      <label class="sr-only" for="new-check-${date}">Nueva tarea</label>
      <input id="new-check-${date}" name="item" maxlength="100" autocomplete="off" placeholder="Añadir a la lista…" required>
      <button class="button button-small" type="submit">Añadir</button>
    </form>`;
}
