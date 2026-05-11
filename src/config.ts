/** DOM id for the sticky desktop `<header>`; shared by nav observer. */
export const HEADER_NAV_ELEMENT_ID = "headerNav";

export const isBrowser = typeof window !== "undefined";
export const isMobile = isBrowser
  ? window.matchMedia("(pointer: coarse)").matches
  : false;
export const canUseDOM: boolean =
  typeof window !== "undefined" &&
  typeof window.document !== "undefined" &&
  typeof window.document.createElement !== "undefined";
export const isApple: boolean =
  canUseDOM && /Mac|iPod|iPhone|iPad/.test(navigator.platform);
