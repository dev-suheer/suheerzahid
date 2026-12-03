import { useSyncExternalStore } from "react";

const timeFormat = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "Asia/Karachi",
});

function subscribeToClock(onTick: () => void) {
  const id = setInterval(onTick, 30_000);
  return () => clearInterval(id);
}

/**
 * Current time in Pakistan (PKT, UTC+5), e.g. "14:32". Returns null during
 * the server render so the static HTML never bakes in a stale build-time
 * clock; callers should render a placeholder for null.
 */
export function useLocalTime() {
  return useSyncExternalStore(
    subscribeToClock,
    () => timeFormat.format(new Date()),
    () => null
  );
}
