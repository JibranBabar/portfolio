/** DOM id for the sticky desktop `<header>`; shared by nav observer. */
export const HEADER_NAV_ELEMENT_ID = "headerNav";

/** Read inside effects only — avoids any import-time `window` / `navigator` access. */
export function getIsMobile(): boolean {
  if (typeof window === "undefined") {
    return false;
  }
  return window.matchMedia("(pointer: coarse)").matches;
}

/** Read inside effects only (e.g. iOS `background-attachment: fixed` quirks). */
export function getIsApple(): boolean {
  if (typeof window === "undefined" || typeof navigator === "undefined") {
    return false;
  }
  return /Mac|iPod|iPhone|iPad/.test(navigator.platform);
}
