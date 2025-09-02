import { useState } from "react";

function Counter() {
  let [counter, setCounter] = useState(0);
  const addval = () => {
    counter = counter + 1;
    setCounter(counter);
  };
  const remval = () => {
    if (counter > 0) {
      counter = counter - 1;
      setCounter(counter);
    } else{
      alert('Negative value not allowed!!')
    }
  };
  const resetval = () => {
    counter = 0;
    setCounter(counter);
  };
  return (
    <>
      <h1 style={{ color: "black", fontSize: "80px", fontWeight: "700" }}>
        Counter Number
      </h1>
      <h2
        style={{
          backgroundColor: counter % 2 === 0 ? "lightgreen" : "lightcoral",
          color: "black",
        }}
      >
        Counter value: {counter}
      </h2>
      <button
        style={{ margin: "10px", border: "2px solid maroon", outline: "none" }}
        onClick={addval}
      >
        Add value
      </button>
      <button
        style={{ margin: "10px", border: "2px solid maroon", outline: "none" }}
        onClick={remval}
      >
        Remove value
      </button>
      <button
        style={{ margin: "10px", border: "2px solid maroon", outline: "none" }}
        onClick={resetval}
      >
        Reset value
      </button>
    </>
  );
}
export default Counter;
