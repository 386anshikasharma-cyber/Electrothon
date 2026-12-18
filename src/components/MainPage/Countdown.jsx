"use client";

import { useCountdown } from "./useCountdown";
import styles from "./MainPage.module.css";

const PLATES = [
  { key: "days", unit: "DAYS", x: 268.5 },
  { key: "hours", unit: "HRS", x: 333.5 },
  { key: "minutes", unit: "MIN", x: 398.5 },
  { key: "seconds", unit: "SEC", x: 463 },
];

export default function Countdown() {
  const countdown = useCountdown();

  return (
    <div role="timer" className={styles.countdownGroup}>
      <span className={styles.srOnly}>{countdown.srLabel}</span>
      {PLATES.map((plate) => (
        <div
          key={plate.key}
          aria-hidden="true"
          className={styles.plate}
          style={{
            left: `calc(var(--ox) + (${plate.x} - 11.5) * var(--u))`,
            top: "calc(var(--oy) + (493 - 15.5) * var(--u))",
          }}
        >
          <span className={styles.plateValue}>{countdown[plate.key]}</span>
          <span className={styles.plateUnit}>{plate.unit}</span>
        </div>
      ))}
      <div aria-hidden="true" className={styles.countdownPill}>
        {countdown.isClosed ? "registrations closed" : "registration closes in"}
      </div>
    </div>
  );
}
