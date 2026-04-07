import React from "react";

export default function SuccessTick() {
  return (
    <div className="success-overlay">
      <div className="success-box">
        <div className="success-tick">✅</div>
        <h3>Order Placed!</h3>
        <p>Your food is on the way 🛵</p>
        <p style={{ marginTop: 6, fontSize: 12, color: "#aaa" }}>
          Estimated delivery: 30–45 minutes
        </p>
      </div>
    </div>
  );
}
