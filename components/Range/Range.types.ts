import { RangeMode } from "../../hooks/useRange";

export type RangeProps = {
  mode: RangeMode;
  min?: number;
  max?: number;
  values?: number[];
  initialMin?: number;
  initialMax?: number;
  onChange?: (minSelected: number, maxSelected: number) => void;
};
