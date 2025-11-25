"use client";

import React, { useEffect, useState } from "react";
import { Range } from "../../components/Range/Range";
import { fetchFixedRange, FixedRangeResponse } from "../../services/rangeFixed";

export default function Exercise2Page() {
  const [rangeData, setRangeData] = useState<FixedRangeResponse | null>(null);

  useEffect(() => {
    fetchFixedRange().then(setRangeData);
  }, []);

  if (!rangeData) {
    return <p>Loading fixed range...</p>;
  }

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Exercise 2: Fixed Values Range</h1>
      <Range
        mode="fixed"
        values={rangeData.rangeValues}
        initialMin={rangeData.rangeValues[0]}
        initialMax={rangeData.rangeValues[rangeData.rangeValues.length - 1]}
        onChange={(min, max) => console.log("Range changed:", min, max)}
      />
    </div>
  );
}
