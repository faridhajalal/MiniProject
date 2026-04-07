import React, { useState } from "react";

const OPTIONS = [
  { value: "cod",  label: "Cash on Delivery",      icon: "💵" },
  { value: "upi",  label: "UPI (PhonePe / Paytm)", icon: "📱" },
  { value: "gpay", label: "Google Pay",             icon: "🟢" },
  { value: "card", label: "Credit / Debit Card",   icon: "💳" },
];

export default function Payment({ onPlaceOrder, onBack }) {
  const [method, setMethod] = useState("cod");

  return (
    <div className="payment-page">
      <h2>💳 Choose Payment</h2>

      <div className="payment-card">
        {OPTIONS.map((opt) => (
          <div
            key={opt.value}
            className={`payment-option ${method === opt.value ? "selected" : ""}`}
            onClick={() => setMethod(opt.value)}
          >
            <input
              type="radio"
              name="pay"
              value={opt.value}
              checked={method === opt.value}
              onChange={() => setMethod(opt.value)}
            />
            <span className="pay-icon">{opt.icon}</span>
            <span className="pay-label">{opt.label}</span>
          </div>
        ))}
      </div>

      <div className="cart-actions">
        <button className="btn-secondary" onClick={onBack}>← Back</button>
        <button className="btn-primary" onClick={() => onPlaceOrder(method)}>
          Place Order ✓
        </button>
      </div>
    </div>
  );
}
