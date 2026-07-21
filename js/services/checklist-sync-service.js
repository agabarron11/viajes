import { tripData } from "../../data/trip-data.js";

const endpoint = tripData.sharedChecklistUrl;

function newest(localItems = [], remoteItems = []) {
  const merged = new Map();
  [...localItems, ...remoteItems].forEach((item) => {
    const current = merged.get(item.id);
    if (!current || (item.updatedAt ?? 0) >= (current.updatedAt ?? 0)) merged.set(item.id, item);
  });
  return [...merged.values()];
}

function mergeChecklists(local = {}, remote = {}) {
  const dates = new Set([...Object.keys(local), ...Object.keys(remote)]);
  return Object.fromEntries([...dates].map((date) => [date, newest(local[date], remote[date])]));
}

async function request(method = "GET", body) {
  const response = await fetch(endpoint, {
    method,
    cache: "no-store",
    headers: { accept: "application/json", ...(body ? { "content-type": "application/json" } : {}) },
    body: body ? JSON.stringify(body) : undefined
  });
  if (!response.ok) throw new Error("Checklist sync unavailable");
  return response.json();
}

export async function synchronizeChecklists(localChecklists) {
  if (!navigator.onLine || !endpoint) throw new Error("Offline");
  const remote = await request();
  const checklists = mergeChecklists(localChecklists, remote.checklists);
  const payload = { version: 1, updatedAt: Date.now(), checklists };
  await request("PUT", payload);
  return { checklists, syncedAt: payload.updatedAt };
}
