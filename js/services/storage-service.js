const STORAGE_KEY = "familia-trotamundos:v1";

const defaultState = {
  welcomed: false,
  checklists: {},
  diary: {}
};

export function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null");
    return saved && typeof saved === "object"
      ? { ...defaultState, ...saved, checklists: saved.checklists ?? {}, diary: saved.diary ?? {} }
      : structuredClone(defaultState);
  } catch {
    return structuredClone(defaultState);
  }
}

export function persistState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}
