"use client";

import { useEffect, useState } from "react";

/** Live IST clock. Renders a stable placeholder until mounted to avoid hydration mismatch. */
export function LocalTime() {
  const [time, setTime] = useState("--:--");

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
      timeZone: "Asia/Kolkata",
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 15000);
    return () => window.clearInterval(id);
  }, []);

  return <span suppressHydrationWarning>{time} IST</span>;
}
