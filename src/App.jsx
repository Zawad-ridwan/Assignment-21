import { useState } from 'react';
import './App.css';

function App() {
  const [count, setCount] = useState(0);

  const handleIncrement = () => {
    setCount((prevCount) => prevCount + 1);
  };

  const handleDecrement = () => {
    setCount((prevCount) => prevCount - 1);
  };

  const handleReset = () => {
    setCount(0);
  };

  return (
    <div className="container">
      <div className="counter-card">
        <h1 className="title">Simple Counter</h1>
        <p className="count-display">
          Count: <span className="count-value">{count}</span>
        </p>
        <div className="button-group">
          <button
            className="btn btn-decrement"
            onClick={handleDecrement}
            aria-label="Decrement"
          >
            -
          </button>
          <button
            className="btn btn-reset"
            onClick={handleReset}
            aria-label="Reset"
          >
            Reset
          </button>
          <button
            className="btn btn-increment"
            onClick={handleIncrement}
            aria-label="Increment"
          >
            +
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
