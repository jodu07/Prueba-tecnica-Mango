"use client";

import React from "react";
import styles from "./Range.module.css";
import { useRange } from "../../hooks/useRange";
import { RangeProps } from "./Range.types";
import {
  formatCurrencyEUR,
  formatCurrencyEURFixed,
} from "../../utils/rangeUtils";

export const Range: React.FC<RangeProps> = (props) => {
  const {
    trackRef,
    dragging,
    minSel,
    maxSel,
    lo,
    hi,
    pctMin,
    pctMax,
    fixedValues,
    onPointerDown,
    onPointerMove,
    onPointerUp,
    onEditMin,
    onEditMax,
    valueToPct,
  } = useRange(props);

  const selectionLeft = Math.min(pctMin, pctMax);
  const selectionWidth = Math.abs(pctMax - pctMin);

  return (
    <div className={styles.container}>
      <div
        ref={trackRef}
        className={styles.track}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        style={{ marginTop: 16 }}
      >
        <div
          className={styles.selection}
          style={{ left: `${selectionLeft}%`, width: `${selectionWidth}%` }}
        />
        <div
          role="slider"
          aria-label="min"
          className={`${styles.handle} ${
            dragging === "min" ? styles.dragging : ""
          }`}
          style={{ left: `${pctMin}%` }}
          onPointerDown={onPointerDown("min")}
        />
        <div
          role="slider"
          aria-label="max"
          className={`${styles.handle} ${
            dragging === "max" ? styles.dragging : ""
          }`}
          style={{ left: `${pctMax}%` }}
          onPointerDown={onPointerDown("max")}
        />
      </div>

      {props.mode === "normal" ? (
        <div className={styles.labels}>
          <div className={styles.label}>
            <input
              aria-label="input-min"
              type="number"
              step={1}
              value={Math.round(minSel)}
              min={lo}
              max={maxSel}
              onChange={(e) => onEditMin(e.target.value)}
            />
            <strong>Min:</strong>
            <span>{formatCurrencyEUR(minSel)}</span>
          </div>
          <div className={styles.label}>
            <input
              aria-label="input-max"
              type="number"
              step={1}
              value={Math.round(maxSel)}
              min={minSel}
              max={hi}
              onChange={(e) => onEditMax(e.target.value)}
            />
            <strong>Max:</strong>
            <span>{formatCurrencyEUR(maxSel)}</span>
          </div>
        </div>
      ) : (
        <>
          <div className={styles.ticks} aria-hidden="true">
            {fixedValues.map((t, i) => (
              <div
                key={i}
                className={styles.tick}
                style={{ left: `${valueToPct(t)}%` }}
              >
                {formatCurrencyEURFixed(t)}
              </div>
            ))}
          </div>
          <div className={styles.labels}>
            <div className={styles.label}>
              <strong>Min:</strong> {formatCurrencyEURFixed(minSel)}
            </div>
            <div className={styles.label}>
              <strong>Max:</strong> {formatCurrencyEURFixed(maxSel)}
            </div>
          </div>
        </>
      )}
    </div>
  );
};
