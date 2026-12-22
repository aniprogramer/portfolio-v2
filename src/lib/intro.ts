const KEY = "ad-preloader-seen";

/** True when the intro should be skipped: already seen this session, or reduced motion requested. */
export function getSkipIntro(): boolean {
  try {
    if (sessionStorage.getItem(KEY) === "1") return true;
  } catch {}
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function markIntroSeen() {
  try {
    sessionStorage.setItem(KEY, "1");
  } catch {}
}

/** No-op subscribe for useSyncExternalStore reads of values that do not change on their own. */
export const subscribeNoop = () => () => {};
