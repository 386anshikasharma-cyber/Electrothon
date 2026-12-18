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
        const x =
          CATS_AREA.GROUP_CENTER_X + (index - 1.5) * CATS_AREA.CAT_PITCH;
        const tabletTopY =
          CATS_AREA.CAT_CENTER_Y +
          CATS_AREA.TABLET_CENTER_DY -
          CATS_AREA.TABLET_H / 2;
        const valueY =
          tabletTopY + CATS_AREA.TABLET_H * CATS_AREA.VALUE_Y_RATIO;
        const unitY =
          tabletTopY + CATS_AREA.TABLET_H * CATS_AREA.UNIT_Y_RATIO;
        return (
          <Fragment key={plate.key}>
            <span
              aria-hidden="true"
              className={styles.countdownValue}
              style={{
                left: `calc(var(--ox) + ${x} * var(--u))`,
                top: `calc(var(--oy) + ${valueY} * var(--u))`,
                "--countdown-font-size": `calc(${CATS_AREA.VALUE_FONT} * var(--u))`,
              }}
            >
              {countdown[plate.key]}
            </span>
            <span
              aria-hidden="true"
              className={styles.countdownUnit}
              style={{
                left: `calc(var(--ox) + ${x} * var(--u))`,
                top: `calc(var(--oy) + ${unitY} * var(--u))`,
                "--countdown-font-size": `calc(${CATS_AREA.UNIT_FONT} * var(--u))`,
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
          left: `calc(var(--ox) + (${CATS_AREA.PILL_CENTER_X} - ${CATS_AREA.PILL_W / 2}) * var(--u))`,
          top: `calc(var(--oy) + (${CATS_AREA.PILL_CENTER_Y} - ${CATS_AREA.PILL_H / 2}) * var(--u))`,
          width: `calc(${CATS_AREA.PILL_W} * var(--u))`,
          height: `calc(${CATS_AREA.PILL_H} * var(--u))`,
        }}
      >
        {countdown.isClosed
          ? COUNTDOWN_COPY.afterDeadline
          : COUNTDOWN_COPY.beforeDeadline}
      </div>
    </div>
  );
}
