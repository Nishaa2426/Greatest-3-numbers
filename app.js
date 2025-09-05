import React, { useState } from "react";

export default function GreatestOfThree() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [num3, setNum3] = useState("");
  const [result, setResult] = useState("");

  const findGreatest = () => {
    const a = parseFloat(num1);
    const b = parseFloat(num2);
    const c = parseFloat(num3);

    if (isNaN(a) || isNaN(b) || isNaN(c)) {
      setResult("⚠️ Please enter valid numbers");
      return;
    }

    const greatest = Math.max(a, b, c);
    setResult(`The greatest number is ${greatest}`);
  };

  return (
    <div className="flex flex-col items-center justify-center p-6">
      <h1 className="text-2xl font-bold mb-4">Find Greatest of 3 Numbers</h1>
      <div className="flex gap-2 mb-3">
        <input
          type="number"
          value={num1}
          onChange={(e) => setNum1(e.target.value)}
          placeholder="Enter first number"
          className="border p-2 rounded w-40"
        />
        <input
          type="number"
          value={num2}
          onChange={(e) => setNum2(e.target.value)}
          placeholder="Enter second number"
          className="border p-2 rounded w-40"
        />
        <input
          type="number"
          value={num3}
          onChange={(e) => setNum3(e.target.value)}
          placeholder="Enter third number"
          className="border p-2 rounded w-40"
        />
      </div>
      <button
        onClick={findGreatest}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Find Greatest
      </button>
      {result && <p className="mt-4 text-lg font-semibold">{result}</p>}
    </div>
  );
}
