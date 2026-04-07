import React from "react";

export default function Cart({ cart }) {
  // Calculate total
  const totalAmount = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div style={styles.container}>
      <h2>Your Cart ({cart.length} items)</h2>

      {cart.length === 0 ? (
        <p>No items in cart.</p>
      ) : (
        <>
          {cart.map((item, index) => (
            <div key={index} style={styles.item}>
              <span>{item.name}</span>
              <span>₹{item.price}</span>
            </div>
          ))}

          {/* TOTAL SECTION */}
          <div style={styles.totalRow}>
            <strong>Total Amount:</strong>
            <strong>₹{totalAmount}</strong>
          </div>
        </>
      )}
    </div>
  );
}

const styles = {
  container: {
    marginTop: "20px",
    padding: "15px",
    background: "#fff",
    borderRadius: "10px",
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
  },
  item: {
    display: "flex",
    justifyContent: "space-between",
    padding: "10px 0",
    borderBottom: "1px solid #eee",
  },
  totalRow: {
    marginTop: "15px",
    display: "flex",
    justifyContent: "space-between",
    fontSize: "18px",
  }
};