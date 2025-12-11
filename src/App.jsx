import { useState } from "react";
import "./App.css";

 function Counter() {
  const [count, setCount] = useState("0");
  const [step, setStep] = useState(1);

  const numCount = Number(count || 0);

  const date = new Date();
  date.setDate(date.getDate() + numCount);

  function handleCountChange(e) {
    const val = e.target.value;

    if (val === "-" || val === "") {
      setCount(val);
      return;
    }

    if (!isNaN(Number(val))) {
      setCount(val);
    }
  }

  function increment() {
    setCount(String(numCount + step));
  }

  function decrement() {
    setCount(String(numCount - step));
  }

  function reset() {
    setCount("0");
    setStep(1);
  }

  return (
    <>
      <div className="slider-row">
        <input
          type="range"
          min="1"
          max="10"
          value={step}
          onChange={(e) => setStep(Number(e.target.value))}
        />
        <span className="step-value">{step}</span>
      </div>

      <div className="counter-row">
        <button onClick={decrement}>-</button>

        <input
          className="count-input"
          type="text"
          value={count}
          onChange={handleCountChange}
        />

        <button onClick={increment}>+</button>
      </div>

      <p className="date-text">
        {numCount === 0
          ? "Today is"
          : numCount > 0
          ? `${numCount} days from today is`
          : `${Math.abs(numCount)} days ago was`}{" "}
        <strong>{date.toDateString()}</strong>
      </p>

      <button className="reset-btn" onClick={reset}>
        Reset
      </button>
    </>
  );
}


export default function App() {
  return (
    <div className="app">
      <div className="app-card">
        <Counter />
      </div>
    </div>
  );
}
