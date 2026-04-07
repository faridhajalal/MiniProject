import React from "react";

export default function AddToCart({ cart, setCart, onBack, onCheckout }) {
  // Build a quantity map: { itemId: { item, qty } }
  const itemMap = {};
  cart.forEach((item) => {
    if (itemMap[item.id]) {
      itemMap[item.id].qty += 1;
    } else {
      itemMap[item.id] = { item, qty: 1 };
    }
  });
  const entries = Object.values(itemMap);

  const increaseQty = (item) => setCart([...cart, item]);

  const decreaseQty = (item) => {
    const idx = cart.findLastIndex?.((c) => c.id === item.id)
      ?? [...cart].map((c) => c.id).lastIndexOf(item.id);
    if (idx === -1) return;
    const updated = [...cart];
    updated.splice(idx, 1);
    setCart(updated);
  };

  const removeAll = (item) => setCart(cart.filter((c) => c.id !== item.id));

  const total = cart.reduce((sum, i) => sum + i.price, 0);

  if (cart.length === 0) return (
    <div className="cart-page">
      <div className="empty-cart">
        <div className="emoji">🛒</div>
        <h3>Your cart is empty</h3>
        <p>Go back and add some delicious Kerala dishes!</p>
        <button className="btn-secondary" style={{ marginTop: 20, maxWidth: 200, flex: "none" }} onClick={onBack}>
          ← Browse Menu
        </button>
      </div>
    </div>
  );

  return (
    <div className="cart-page">
      <h2>🛒 Your Cart</h2>

      {entries.map(({ item, qty }) => (
        <div className="cart-item" key={item.id}>
          <img className="cart-item-img" src={item.img} alt={item.name} />
          <div className="cart-item-info">
            <h4>{item.name}</h4>
            <p>₹{item.price} × {qty} = ₹{item.price * qty}</p>
          </div>

          <div className="qty-control">
            <button className="qty-btn" onClick={() => decreaseQty(item)}>−</button>
            <span className="qty-num">{qty}</span>
            <button className="qty-btn" onClick={() => increaseQty(item)}>+</button>
          </div>

          <button className="remove-btn" onClick={() => removeAll(item)} title="Remove">🗑</button>
        </div>
      ))}

      <div className="cart-total-box">
        <span className="label">Total Amount</span>
        <span className="amount">₹{total}</span>
      </div>

      <div className="cart-actions">
        <button className="btn-secondary" onClick={onBack}>← Back</button>
        <button className="btn-primary" onClick={onCheckout}>Proceed to Pay 💳</button>
      </div>
    </div>
  );
}
