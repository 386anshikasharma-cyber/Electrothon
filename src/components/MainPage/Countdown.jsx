"use client";

import { useCountdown } from "./useCountdown";
import styles from "./MainPage.module.css";
import { CATS_AREA } from "./scene/config";

const PLATES = [
  { key: "days", unit: "DAYS" },
  { key: "hours", unit: "HRS" },
  { key: "minutes", unit: "MIN" },
  { key: "seconds", unit: "SEC" },
];

export default function Countdown() {
  const countdown = useCountdown();

  return (
    <div role="timer" className={styles.countdownGroup}>
      <span className={styles.srOnly}>{countdown.srLabel}</span>
      {PLATES.map((plate, index) => {
        const x =
          CATS_AREA.GROUP_CENTER_X + (index - 1.5) * CATS_AREA.CAT_PITCH;
        const y = CATS_AREA.CAT_CENTER_Y + CATS_AREA.PLATE_DY;
        return (
          <div
            key={plate.key}
            aria-hidden="true"
            className={styles.plate}
            style={{
              left: `calc(var(--ox) + (${x} - ${CATS_AREA.PLATE_W / 2}) * var(--u))`,
              top: `calc(var(--oy) + (${y} - ${CATS_AREA.PLATE_H / 2}) * var(--u))`,
              width: `calc(${CATS_AREA.PLATE_W} * var(--u))`,
              height: `calc(${CATS_AREA.PLATE_H} * var(--u))`,
              "--plate-radius": `calc(${CATS_AREA.PLATE_RADIUS} * var(--u))`,
              "--plate-value-size": `calc(${CATS_AREA.PLATE_VALUE_FONT} * var(--u))`,
              "--plate-unit-size": `calc(${CATS_AREA.PLATE_UNIT_FONT} * var(--u))`,
            }}
          >
            <span className={styles.plateValue}>{countdown[plate.key]}</span>
            <span className={styles.plateUnit}>{plate.unit}</span>
          </div>
        );
      })}
      <div
        aria-hidden="true"
        className={styles.countdownPill}
        style={{
          left: `calc(var(--ox) + (${CATS_AREA.PILL_CENTER_X} - ${CATS_AREA.PILL_W / 2}) * var(--u))`,
          top: `calc(var(--oy) + (${CATS_AREA.PILL_CENTER_Y} - ${CATS_AREA.PILL_H / 2}) * var(--u))`,
          width: `calc(${CATS_AREA.PILL_W} * var(--u))`,
          height: `calc(${CATS_AREA.PILL_H} * var(--u))`,
        }}
      >
        {countdown.isClosed ? "registrations closed" : "registration closes in"}
      </div>
    </div>
  );
}
