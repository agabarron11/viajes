import { loadState, persistState } from "./services/storage-service.js";
import { synchronizeChecklists } from "./services/checklist-sync-service.js";

const state = loadState();
const listeners = new Set();
let syncTimer;

function notify(detail = {}) { listeners.forEach((listener) => listener(detail)); }

function save() {
  return persistState(state);
}

export const store = {
  get welcomed() { return state.welcomed; },
  setWelcomed() { state.welcomed = true; return save(); },
  getChecklist(date) { return (state.checklists[date] ?? []).filter((item) => !item.deleted); },
  addChecklistItem(date, text) {
    const item = { id: crypto.randomUUID?.() ?? `${Date.now()}-${Math.random()}`, text: text.trim(), done: false, updatedAt: Date.now() };
    state.checklists[date] = [...(state.checklists[date] ?? []), item];
    save();
    this.queueSync();
    return item;
  },
  toggleChecklistItem(date, id) {
    state.checklists[date] = (state.checklists[date] ?? []).map((item) => item.id === id ? { ...item, done: !item.done, updatedAt: Date.now() } : item);
    save();
    this.queueSync();
  },
  removeChecklistItem(date, id) {
    state.checklists[date] = (state.checklists[date] ?? []).map((item) => item.id === id ? { ...item, deleted: true, updatedAt: Date.now() } : item);
    save();
    this.queueSync();
  },
  subscribe(listener) { listeners.add(listener); return () => listeners.delete(listener); },
  async syncChecklists() {
    notify({ syncStatus: "syncing" });
    try {
      const result = await synchronizeChecklists(state.checklists);
      state.checklists = result.checklists;
      state.checklistSyncedAt = result.syncedAt;
      save();
      notify({ syncStatus: "synced", syncedAt: result.syncedAt });
      return true;
    } catch {
      notify({ syncStatus: "pending" });
      return false;
    }
  },
  queueSync() {
    notify({ syncStatus: "pending" });
    clearTimeout(syncTimer);
    syncTimer = setTimeout(() => this.syncChecklists(), 500);
  },
  getDiary(date) { return state.diary[date] ?? ""; },
  setDiary(date, value) { state.diary[date] = value; return save(); }
};
