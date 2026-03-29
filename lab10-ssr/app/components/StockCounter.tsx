"use client";

import { useState, useEffect } from "react";

export default function StockCounter() {
  const [stock, setStock] = useState(0);

  useEffect(() => {
    setStock(Math.floor(Math.random() * 10) + 1);
  }, []);

  return (
    <div>
      <p>Stock: {stock}</p>
      <button onClick={() => alert("Added to cart")}>
        Add to Cart
      </button>
    </div>
  );
}