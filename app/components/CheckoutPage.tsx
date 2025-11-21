"use client";

import React, { useState } from "react";

const CheckoutPage = ({ priceId }: { priceId: string }) => {
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handlePay = async () => {
    try {
      setLoading(true);
      setErrorMessage("");

      const res = await fetch("/api/create-payment-intent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ priceId }),
      });

      const data = await res.json();

      if (data.url) {
        window.location.href = data.url; // redirige al checkout
      } else {
        setErrorMessage("No se pudo iniciar el pago.");
      }
    } catch (err: any) {
      setErrorMessage(err.message || "Error inesperado");
    }
    setLoading(false);
  };

  return (
    <div className="bg-white p-4 rounded-md space-y-4">
      {errorMessage && <div className="text-red-600">{errorMessage}</div>}

      <button
        onClick={handlePay}
        disabled={loading}
        className="text-white w-full p-5 bg-black mt-2 rounded-md font-bold disabled:opacity-50 disabled:animate-pulse"
      >
        {!loading ? "Pagar ahora" : "Procesando..."}
      </button>
    </div>
  );
};

export default CheckoutPage;
