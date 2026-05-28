import React, { useState } from "react";

const TestState = () => {
  const [a, setA] = useState(0);

  function TangA() {
    setA(a + 1);
    console.log(a);
  }

  return (
    <div>
      <h1>Giá trị A: {a}</h1>
      <button style={{ background: "red" }} onClick={TangA}>
        Giá trị của A: {a}
      </button>
    </div>
  );
};

export default TestState;
