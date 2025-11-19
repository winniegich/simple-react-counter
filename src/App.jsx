import { useState } from "react";

function App() {
  const [number, setNumber] = useState(1);
  const [interpretation, setInterpretation] = useState("2 is an even number");

  function incrementNumber() {
    const newNumber = number + 1;
    setNumber(newNumber); 
    interpretNumber(newNumber);
  }

  function decrementNumber() {
    const newNumber = number - 1; 
    setNumber(newNumber); 
    interpretNumber(newNumber); 
  }

  function interpretNumber(value) {
    if (value % 2 === 0) {
      setInterpretation(`${value} is an even number`); 
    } else {
      setInterpretation(`${value} is an odd number`);
    }
  }


  return (
    <div>

<h1>
  Simple React Counter App
      </h1>
      <button
        onClick={incrementNumber}
        onMouseEnter={(e) => (e.target.value)}
        onMouseLeave={(e) => (e.target.value)}
      >
        +
      </button>

      <h2>{number}</h2>

      <h2>
        {interpretation}
      </h2>
      <button
        onClick={decrementNumber}
        onMouseEnter={(e) => (e.target.value)}
        onMouseLeave={(e) => (e.target.value)}
      >
        -
      </button>
    </div>
  );
}

export default App;