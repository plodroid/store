/* The bar at the top of the shop: live event offers first, then the owner's own messages. It does not move. */
import { esc } from "./ui.js?v=16";

let last = "";
export const resetTicker = () => { last = ""; };
/** items: plain strings. Pass [] to hide the bar. */
export function paintTicker(el, items) {
  const list = items.map(s => String(s).trim()).filter(Boolean);
  const key = JSON.stringify(list);
  if (key === last) return;
  last = key;
  el.hidden = !list.length;
  if (!list.length) { el.innerHTML = ""; return; }
  const dot = `<i class="tk-dot" aria-hidden="true"></i>`;
  el.innerHTML = `<div class="tk-track"><div class="tk-group">${list.map(s => `<span class="tk-item">${esc(s)}</span>${dot}`).join("")}</div></div>`;
}

/** Owner's messages: one per line (or separated by " | "). */
export const splitMessages = s => String(s || "").split(/\n|\s\|\s/).map(x => x.trim()).filter(Boolean);
