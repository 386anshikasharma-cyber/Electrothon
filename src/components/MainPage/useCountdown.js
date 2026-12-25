"use client";

import { useEffect, useRef, useState } from "react";
import { COUNTDOWN_COPY, REG_CLOSES_AT } from "@/config/event";

const INITIAL_STATE = {
  isReady: false,
  days: "00",
  hours: "00",
  minutes: "00",
  seconds: "00",
  isClosed: false,
  srLabel: COUNTDOWN_COPY.loading,
};

function computeSnapshot(targetMs) {
  const diffSec = Math.max(0, Math.floor((targetMs - Date.now()) / 1000));
  const isClosed = diffSec === 0;
  const daysNum = Math.floor(diffSec / 86400);
  const hoursNum = Math.floor((diffSec / 3600) % 24);
  const minutesNum = Math.floor((diffSec / 60) % 60);
  const secondsNum = diffSec % 60;

  const pad = (n) => String(n).padStart(2, "0");
  const minuteKey = isClosed
    ? "closed"
    : `${daysNum}:${hoursNum}:${minutesNum}`;

  const srLabel = isClosed
    ? `${COUNTDOWN_COPY.afterDeadline}.`
    : `${COUNTDOWN_COPY.beforeDeadline} ${daysNum} days, ${hoursNum} hours, and ${minutesNum} minutes.`;

  return {
    days: pad(daysNum),
    hours: pad(hoursNum),
    minutes: pad(minutesNum),
    seconds: pad(secondsNum),
    isClosed,
    srLabel,
    minuteKey,
  };
}

export function useCountdown() {
  const [state, setState] = useState(INITIAL_STATE);
  const lastDisplayKeyRef = useRef("");
  const lastMinuteKeyRef = useRef("");
  const lastSrLabelRef = useRef(INITIAL_STATE.srLabel);

  useEffect(() => {
    const targetMs = new Date(REG_CLOSES_AT).getTime();
    if (Number.isNaN(targetMs)) return undefined;

    let timerId = 0;
    let cancelled = false;

    const tick = () => {
      if (cancelled) return;
      const snap = computeSnapshot(targetMs);
      const displayKey = `${snap.days}:${snap.hours}:${snap.minutes}:${snap.seconds}:${snap.isClosed}`;

      if (snap.minuteKey !== lastMinuteKeyRef.current) {
        lastMinuteKeyRef.current = snap.minuteKey;
        lastSrLabelRef.current = snap.srLabel;
      }

      if (displayKey !== lastDisplayKeyRef.current) {
        lastDisplayKeyRef.current = displayKey;
        setState({
          isReady: true,
          days: snap.days,
          hours: snap.hours,
          minutes: snap.minutes,
          seconds: snap.seconds,
          isClosed: snap.isClosed,
          srLabel: lastSrLabelRef.current,
        });
      }

      if (!snap.isClosed) {
        const msToNextSecond = Math.max(50, 1000 - (Date.now() % 1000));
        timerId = window.setTimeout(tick, msToNextSecond);
      }
    };

    timerId = window.setTimeout(tick, 0);

    return () => {
      cancelled = true;
      window.clearTimeout(timerId);
    };
  }, []);

  return state;
}
