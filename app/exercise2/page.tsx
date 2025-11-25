"use client";

import React from "react";
import { Range } from "../../components/Range/Range.js";
import { fetchFixedRange } from "../../services/rangeFixed.js";

export default function Exercise2Page() {
  const [loading, setLoading] = React.useState(true);
  const [values, setValues] = React.useState<number[]>([]);

  React.useEffect(() => {
    fetchFixedRange().then((data) => {
      setValues(data.rangeValues);
      setLoading(false);
    });
  }, []);

  if (loading) return <p>Loading fixed values...</p>;

  return (
    <section>
      <h2>Exercise 2 — Fixed Values Range</h2>
      <p>Drag the handles to select fixed currency values.</p>
      {values.length > 0 && (
        <Range
          mode="fixed"
          values={values}
          initialMin={values[0] ?? 0}
          initialMax={values[values.length - 1] ?? 0}
          onChange={(lo, hi) => {
            console.log("Fixed range changed:", lo, hi);
          }}
        />
      )}
    </section>
  );
}


