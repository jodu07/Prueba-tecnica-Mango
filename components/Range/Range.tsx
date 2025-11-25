"use client";

import React from "react";
import styles from "./Range.module.css";

type RangeMode = "normal" | "fixed";

type RangeProps = {
  mode: RangeMode;
  min?: number;
  max?: number;
  values?: number[];
  initialMin?: number;
  initialMax?: number;
  onChange?: (minSelected: number, maxSelected: number) => void;
};

function clamp(n: number, lo: number, hi: number) {
  return Math.min(hi, Math.max(lo, n));
}

function nearestIndex(values: number[], x: number): number {
  let best = 0;
  let d = Infinity;
  for (let i = 0; i < values.length; i++) {
    const di = Math.abs(values[i] - x);
    if (di < d) {
      d = di;
      best = i;
    }
  }
  return best;
}

export const Range: React.FC<RangeProps> = ({
  mode,
  min,
  max,
  values,
  initialMin,
  initialMax,
  onChange,
}) => {
  const trackRef = React.useRef<HTMLDivElement | null>(null);
  const [dragging, setDragging] = React.useState<"min" | "max" | null>(null);

  const fixedValues = React.useMemo(
    () => (values && values.length ? [...values].sort((a, b) => a - b) : []),
    [values]
  );

  const [minSel, setMinSel] = React.useState<number>(() => {
    if (mode === "normal") return initialMin ?? min ?? 0;
    const arr = fixedValues;
    return initialMin ?? arr[0] ?? 0;
  });

  const [maxSel, setMaxSel] = React.useState<number>(() => {
    if (mode === "normal") return initialMax ?? max ?? 100;
    const arr = fixedValues;
    return initialMax ?? arr[arr.length - 1] ?? 100;
  });

  const lo: number =
    mode === "normal"
      ? min !== undefined
        ? min
        : 0
      : fixedValues.length > 0
      ? fixedValues[0]!
      : 0;

  const hi: number =
    mode === "normal"
      ? max !== undefined
        ? max
        : 100
      : fixedValues.length > 0
      ? fixedValues[fixedValues.length - 1]!
      : 100;

  const valueToPct = (v: number) => {
    const range = hi - lo || 1;
    return ((v - lo) / range) * 100;
  };

  const pctMin = clamp(valueToPct(minSel), 0, 100);
  const pctMax = clamp(valueToPct(maxSel), 0, 100);

  const onPointerDown = (which: "min" | "max") => (e: React.PointerEvent) => {
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    setDragging(which);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragging || !trackRef.current) return;
    const rect = trackRef.current.getBoundingClientRect();
    const x = clamp(e.clientX - rect.left, 0, rect.width);
    const pct = x / rect.width;
    const val = lo + pct * (hi - lo);

    if (mode === "fixed" && fixedValues.length) {
      const idx = nearestIndex(fixedValues, val);
      const snapped = fixedValues[idx];
      if (snapped !== undefined) {
        if (dragging === "min") {
          const newMin = Math.min(snapped, maxSel);
          setMinSel(newMin);
          onChange?.(newMin, maxSel);
        } else {
          const newMax = Math.max(snapped, minSel);
          setMaxSel(newMax);
          onChange?.(minSel, newMax);
        }
      }
      return;
    }

    const clamped = clamp(val, lo, hi);
    const integer = Math.round(clamped);
    if (dragging === "min") {
      const newMin = Math.min(integer, maxSel);
      setMinSel(newMin);
      onChange?.(newMin, maxSel);
    } else {
      const newMax = Math.max(integer, minSel);
      setMaxSel(newMax);
      onChange?.(minSel, newMax);
    }
  };

  const onPointerUp = (e: React.PointerEvent) => {
    (e.target as HTMLElement).releasePointerCapture(e.pointerId);
    setDragging(null);
  };

  const onEditMin = (v: string) => {
    if (mode !== "normal") return;
    const n = Math.round(Number(v));
    if (Number.isNaN(n)) return;
    const clamped = clamp(n, lo, maxSel);
    setMinSel(clamped);
    onChange?.(clamped, maxSel);
  };

  const onEditMax = (v: string) => {
    if (mode !== "normal") return;
    const n = Math.round(Number(v));
    if (Number.isNaN(n)) return;
    const clamped = clamp(n, minSel, hi);
    setMaxSel(clamped);
    onChange?.(minSel, clamped);
  };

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

      {mode === "normal" ? (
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
            <span>{Math.round(minSel)}€</span> {}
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
            <span>{Math.round(maxSel)}€</span> {}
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
                {t.toFixed(2)}€
              </div>
            ))}
          </div>
          <div className={styles.labels}>
            <div className={styles.label}>
              <strong>Min:</strong> {minSel.toFixed(2)}€
            </div>
            <div className={styles.label}>
              <strong>Max:</strong> {maxSel.toFixed(2)}€
            </div>
          </div>
        </>
      )}
    </div>
  );
};
