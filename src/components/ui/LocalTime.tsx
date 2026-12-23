"use client";

import { useSyncExternalStore } from "react";
import { site } from "@/content/site";

const fmt = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  timeZone: site.timezone,
});

function subscribe(cb: () => void) {
  const id = window.setInterval(cb, 15_000);
  return () => window.clearInterval(id);
}
const getTime = () => fmt.format(Date.now());
// The server can't know the visitor's moment; render a placeholder and fill in on the client.
const getServerTime = () => "--:--";

/** Current time where I am, e.g. "14:05". */
export function LocalTime() {
  const time = useSyncExternalStore(subscribe, getTime, getServerTime);
  return <span className="tabular-nums">{time}</span>;
}
