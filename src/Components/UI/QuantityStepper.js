import React from "react";
import style from "./QuantityStepper.module.css";

const QuantityStepper = ({ value, onChange, min = 1, max = 5, id }) => {
  const numericValue = Number(value) || min;

  const update = (next) => {
    const clamped = Math.min(max, Math.max(min, next));
    onChange(clamped);
  };

  return (
    <div className={style.stepper}>
      <button
        type="button"
        onClick={() => update(numericValue - 1)}
        aria-label="Decrease quantity"
        disabled={numericValue <= min}
      >
        <i className="fa-solid fa-minus"></i>
      </button>
      <input
        id={id}
        type="number"
        min={min}
        max={max}
        value={numericValue}
        onChange={(event) => update(Number(event.target.value))}
        aria-label="Quantity"
      />
      <button
        type="button"
        onClick={() => update(numericValue + 1)}
        aria-label="Increase quantity"
        disabled={numericValue >= max}
      >
        <i className="fa-solid fa-plus"></i>
      </button>
    </div>
  );
};

export default QuantityStepper;
