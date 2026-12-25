"use client";

import { Fragment } from "react";
import { useCountdown } from "./useCountdown";
import styles from "./MainPage.module.css";
import { CATS_AREA } from "./scene/config";
import { COUNTDOWN_COPY } from "@/config/event";

const PLATES = [
  { key: "days", unit: "DAYS" },
  { key: "hours", unit: "HRS" },
  { key: "minutes", unit: "MIN" },
  { key: "seconds", unit: "SEC" },
];

export default function Countdown({ visible }) {
  const countdown = useCountdown();

  return (
    <div
      role="timer"
      className={`${styles.countdownGroup} ${visible ? styles.countdownReady : ""}`}
    >
      <span className={styles.srOnly}>{countdown.srLabel}</span>
      {PLATES.map((plate, index) => {
        const x = `calc(var(--ox) + ${CATS_AREA.GROUP_CENTER_X} * var(--u) + ${CATS_AREA.TABLET_CENTER_DX} * var(--u) * var(--fit) + (${index} - 1.5) * ${CATS_AREA.CAT_PITCH} * var(--u) * var(--fit))`;
        const valueY = `calc(var(--oy) + var(--cat-y) * var(--u) + (${CATS_AREA.TABLET_CENTER_DY} - ${CATS_AREA.TABLET_H / 2} + ${CATS_AREA.TABLET_H * CATS_AREA.VALUE_Y_RATIO}) * var(--u) * var(--fit))`;
        const unitY = `calc(var(--oy) + var(--cat-y) * var(--u) + (${CATS_AREA.TABLET_CENTER_DY} - ${CATS_AREA.TABLET_H / 2} + ${CATS_AREA.TABLET_H * CATS_AREA.UNIT_Y_RATIO}) * var(--u) * var(--fit))`;
        return (
          <Fragment key={plate.key}>
            <span
              aria-hidden="true"
              className={`${styles.countdownValue} ${countdown.isReady ? styles.countdownValueReady : styles.countdownValueHidden}`}
              style={{
                left: x,
                top: valueY,
                "--countdown-font-size": `calc(${CATS_AREA.VALUE_FONT} * var(--u) * var(--fit))`,
              }}
            >
              {countdown[plate.key]}
            </span>
            <span
              aria-hidden="true"
              className={`${styles.countdownUnit} ${countdown.isReady ? styles.countdownValueReady : styles.countdownValueHidden}`}
              style={{
                left: x,
                top: unitY,
                "--countdown-font-size": `calc(${CATS_AREA.UNIT_FONT} * var(--u) * var(--fit))`,
              }}
            >
              {plate.unit}
            </span>
          </Fragment>
        );
      })}
      <div
        aria-hidden="true"
        className={styles.countdownPill}
        style={{
          left: `calc(var(--ox) + ${CATS_AREA.PILL_CENTER_X} * var(--u))`,
          top: `calc(var(--oy) + var(--pill-y) * var(--u))`,
          width: "calc(var(--pill-w) * var(--u) * var(--fit))",
          height: "calc(var(--pill-h) * var(--u))",
        }}
      >
        {countdown.isClosed
          ? COUNTDOWN_COPY.afterDeadline
          : COUNTDOWN_COPY.beforeDeadline}
      </div>
    </div>
  );
}
