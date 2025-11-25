"use client";

import React from "react";
import { Range } from "../../components/Range/Range.js";
import { fetchNormalRange } from "../../services/rangeNormal.js";

export default function Exercise1Page() {
  const [loading, setLoading] = React.useState(true);
  const [range, setRange] = React.useState<{ min: number; max: number } | null>(
    null
  );

  React.useEffect(() => {
    fetchNormalRange().then((data) => {
      setRange(data);
      setLoading(false);
    });
  }, []);

  if (loading) return <p>Loading range...</p>;

  return (
    <section>
      <h2>Exercise 1 — Normal Range</h2>
      <p>Drag the handles or edit the min/max values directly.</p>
      {range && (
        <Range
          mode="normal"
          min={range.min}
          max={range.max}
          initialMin={range.min}
          initialMax={range.max}
          onChange={(lo, hi) => {
            console.log("Normal range changed:", lo, hi);
          }}
        />
      )}
    </section>
  );
}
