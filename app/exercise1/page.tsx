"use client";

import React, { useEffect, useState } from "react";
import { Range } from "../../components/Range/Range";
import {
  fetchNormalRange,
  NormalRangeResponse,
} from "../../services/rangeNormal";

export default function Exercise1Page() {
  const [rangeData, setRangeData] = useState<NormalRangeResponse | null>(null);

  useEffect(() => {
    fetchNormalRange().then(setRangeData);
  }, []);

  if (!rangeData) {
    return <p>Loading normal range...</p>;
  }

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Exercise 1: Normal Range</h1>
      <Range
        mode="normal"
        min={rangeData.min}
        max={rangeData.max}
        initialMin={rangeData.min}
        initialMax={rangeData.max}
        onChange={(min, max) => console.log("Range changed:", min, max)}
      />
    </div>
  );
}
