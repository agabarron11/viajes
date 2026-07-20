import { loadState, persistState } from "./services/storage-service.js";

const state = loadState();

function save() {
  return persistState(state);
}

export const store = {
  get welcomed() { return state.welcomed; },
  setWelcomed() { state.welcomed = true; return save(); },
  getChecklist(date) { return state.checklists[date] ?? []; },
  addChecklistItem(date, text) {
    const item = { id: crypto.randomUUID?.() ?? `${Date.now()}-${Math.random()}`, text: text.trim(), done: false };
    state.checklists[date] = [...this.getChecklist(date), item];
    save();
    return item;
  },
  toggleChecklistItem(date, id) {
    state.checklists[date] = this.getChecklist(date).map((item) => item.id === id ? { ...item, done: !item.done } : item);
    save();
  },
  removeChecklistItem(date, id) {
    state.checklists[date] = this.getChecklist(date).filter((item) => item.id !== id);
    save();
  },
  getDiary(date) { return state.diary[date] ?? ""; },
  setDiary(date, value) { state.diary[date] = value; return save(); }
};
