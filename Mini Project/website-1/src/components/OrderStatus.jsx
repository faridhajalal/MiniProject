import React from "react";

export default function OrderStatus({ cart, onProceedToPayment }) {
  const boxStyle = {
    padding: "20px",
    background: "#7fa6b9ff",
    borderRadius: "10px",
    textAlign: "center",
  };

  const btnStyle = {
    padding: "10px 20px",
    background: "green",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    marginTop: "10px",
  };

  return (
    <div style={boxStyle}>
      <h2>Order Status</h2>

      {cart.length === 0 ? (
        <p>No active orders.</p>
      ) : (
        <button style={btnStyle} onClick={onProceedToPayment}>
          Proceed to Payment
        </button>
      )}
    </div>
  );
}
