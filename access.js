"use strict";
const AUTH_KEY = "familia-trotamundos:acceso-hasta:v1";
const SESSION_MS = 90 * 24 * 60 * 60 * 1000;
const SALT = "93b6c9ec16f50d8d4a0b192c44f733a4";
const EXPECTED = "045b1ff980aea84cd0dc95436d5fbaec4881d91926fc62a285b07fd5d185af76";
const ITERATIONS = 210000;
const HEX = s => Uint8Array.from(s.match(/../g), x => parseInt(x, 16));
const params = new URLSearchParams(location.search);
const paths = {inicio:"./?v=6", elegir:"./elegir-viaje.html?v=6", navidad:"./selva-negra-2026/?v=6", verano:"./entre-acantilados-y-mareas.html?v=6"};
function go() {
  const target = Object.hasOwn(paths, params.get("next")) ? params.get("next") : "inicio";
  const next = new URL(paths[target], location.href);
  // Only an in-page fragment is preserved; external return URLs cannot be supplied.
  const hash = params.get("fragment") || "";
  if (hash.startsWith("#") && hash.length < 200) next.hash = hash;
  location.replace(next.href);
}
const form = document.querySelector("#access-form"), field = document.querySelector("#password"), error = document.querySelector("#access-error"), submit = document.querySelector("#access-submit");
form.addEventListener("submit", async event => {
  event.preventDefault();
  error.textContent = "";
  submit.disabled = true;
  try {
    const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(field.value), "PBKDF2", false, ["deriveBits"]);
    const bits = await crypto.subtle.deriveBits({name:"PBKDF2",hash:"SHA-256",salt:HEX(SALT),iterations:ITERATIONS},key,256);
    const actual = new Uint8Array(bits), expected = HEX(EXPECTED);
    let diff = 0;
    for (let i=0;i<expected.length;i++) diff |= expected[i]^actual[i];
    if (diff !== 0) { error.textContent = "La contraseña no es correcta. Inténtalo de nuevo."; field.select(); return; }
    localStorage.setItem(AUTH_KEY, String(Date.now()+SESSION_MS));
    field.value = "";
    go();
  } catch {
    error.textContent = "No se ha podido guardar el acceso. Comprueba que el navegador permite el almacenamiento y que usas HTTPS.";
  } finally { submit.disabled = false; }
});
document.querySelector("#toggle-password").addEventListener("click", event => {
  const show = field.type === "password";
  field.type = show ? "text" : "password"; event.currentTarget.textContent = show ? "Ocultar" : "Mostrar"; event.currentTarget.setAttribute("aria-pressed", String(show));
});
try { if (Number(localStorage.getItem(AUTH_KEY)) > Date.now()) go(); } catch {}
if ("serviceWorker" in navigator) navigator.serviceWorker.register("./service-worker.js",{updateViaCache:"none"}).catch(()=>{});
