// A live clock in the profile's time zone.

import { useEffect, useState } from "react";
import { profile } from "../data/profile.js";
import "./Clock.css";

function now() {
  try {
    return new Date().toLocaleTimeString("en-GB", { timeZone: profile.timeZone });
  } catch {
    return "--:--:--";
  }
}

export default function Clock() {
  const [time, setTime] = useState(now);
  useEffect(() => {
    const id = setInterval(() => setTime(now()), 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="clock">
      <i className="clock-dot" />
      {profile.timeZoneLabel} <time>{time}</time>
    </span>
  );
}
