import React from "react";
import { isPrerendering } from "./prerender";

// Start with stable markup so the prerendered page hydrates without a time mismatch.
export const useLocalClock = () => {
  const [now, setNow] = React.useState<Date | null>(null);

  React.useEffect(() => {
    if (isPrerendering()) return;

    setNow(new Date());
    let interval: ReturnType<typeof setInterval> | undefined;
    const current = new Date();
    const delay = (60 - current.getSeconds()) * 1000 - current.getMilliseconds();
    const timeout = setTimeout(() => {
      setNow(new Date());
      interval = setInterval(() => setNow(new Date()), 60_000);
    }, delay);

    return () => {
      clearTimeout(timeout);
      if (interval) clearInterval(interval);
    };
  }, []);

  const time = now
    ? `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`
    : "--:--";
  const date = now
    ? `${String(now.getDate()).padStart(2, "0")}-${now.toLocaleString("en-GB", { month: "short" })}-${String(now.getFullYear()).slice(-2)}`
    : "-- --- --";

  return { time, date };
};
