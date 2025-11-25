import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { Range } from "../components/Range/Range";

describe("<Range /> component", () => {
  test("renders normal range with inputs and € labels", () => {
    render(<Range mode="normal" min={1} max={100} initialMin={10} initialMax={90} />);

    const inputMin = screen.getByLabelText("input-min") as HTMLInputElement;
    const inputMax = screen.getByLabelText("input-max") as HTMLInputElement;

    expect(inputMin).toHaveValue(10);
    expect(inputMax).toHaveValue(90);

    expect(screen.getByText("10€")).toBeInTheDocument();
    expect(screen.getByText("90€")).toBeInTheDocument();
  });

  test("updates min value when typing in input", () => {
    render(<Range mode="normal" min={1} max={100} initialMin={10} initialMax={90} />);

    const minInput = screen.getByLabelText("input-min") as HTMLInputElement;
    fireEvent.change(minInput, { target: { value: "20" } });

    expect(minInput).toHaveValue(20);
    expect(screen.getByText("20€")).toBeInTheDocument();
  });

  test("renders fixed range with ticks and labels", () => {
    const values = [1.99, 5.99, 10.99, 30.99, 50.99, 70.99];
    render(
      <Range
        mode="fixed"
        values={values}
        initialMin={values[0] ?? 0}
        initialMax={values[values.length - 1] ?? 0}
      />
    );

    expect(screen.getByText("1.99€")).toBeInTheDocument();
    expect(screen.getByText("70.99€")).toBeInTheDocument();

    values.forEach((v) => {
      expect(screen.getByText(`${v.toFixed(2)}€`)).toBeInTheDocument();
    });
  });

  test("calls onChange when dragging min handle (simulated)", () => {
    const handleChange = jest.fn();
    render(
      <Range
        mode="normal"
        min={1}
        max={100}
        initialMin={10}
        initialMax={90}
        onChange={handleChange}
      />
    );

    const minHandle = screen.getByRole("slider", { name: "min" });
    fireEvent.pointerDown(minHandle, { clientX: 50 });
    fireEvent.pointerMove(minHandle, { clientX: 100 });
    fireEvent.pointerUp(minHandle);

    expect(handleChange).toHaveBeenCalled();
  });

  test("prevents crossing: min cannot exceed max and max cannot go below min", () => {
    render(<Range mode="normal" min={1} max={100} initialMin={40} initialMax={60} />);

    const inputMin = screen.getByLabelText("input-min") as HTMLInputElement;
    const inputMax = screen.getByLabelText("input-max") as HTMLInputElement;

    // intentar cruzar por inputs
    fireEvent.change(inputMin, { target: { value: "80" } });
    // min se ajusta como máximo al valor actual de max (60)
    expect(inputMin).toHaveValue(60);

    fireEvent.change(inputMax, { target: { value: "20" } });
    // max se ajusta como mínimo al valor actual de min (60)
    expect(inputMax).toHaveValue(60);
  });
});