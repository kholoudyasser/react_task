import React, { useState } from "react";

export default function SplitNumbers() {
  const [numbers] = useState([0, -1, -2, 4, 12, 5, 6]);

  const splitNumbers = (arr) => {
    let positive = arr.filter((num) => num > 0);
    let negative = arr.filter((num) => num < 0);
    let zero = arr.filter((num) => num === 0);
    return { positive, negative, zero };
  };

  const result = splitNumbers(numbers);

  return (
    <div>
      <h1>Split Numbers</h1>
      <p><strong>Original:</strong> {numbers.join(", ")}</p>
      <p><strong>Positive:</strong> {result.positive.join(", ") || "No positives"}</p>
      <p><strong>Negative:</strong> {result.negative.join(", ") || "No negatives"}</p>
      <p><strong>Zero:</strong> {result.zero.join(", ") || "No zeros"}</p>
    </div>
  );
}