"use client";

import React from "react";

const PRODUCT = {
  name: "Test T-Shirt",
  price: 1999,
  image: "/next.svg",
};

export default function Page() {
  const handleBuy = async () => {
    const res = await fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ product: PRODUCT }),
    });

    const data = await res.json();
    if (data.url) window.location.href = data.url;
    else alert("Error creating checkout session");
  };

  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white p-6 rounded shadow-md w-80 text-center">
        <img src={PRODUCT.image} alt={PRODUCT.name} className="mx-auto mb-4 w-32 h-32" />
        <h1 className="text-xl font-bold mb-2">{PRODUCT.name}</h1>
        <p className="text-gray-700 mb-4">${(PRODUCT.price / 100).toFixed(2)}</p>
        <button
          onClick={handleBuy}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
        >
          Buy Now
        </button>
      </div>
    </main>
  );
}
