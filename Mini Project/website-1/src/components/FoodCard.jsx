import React from "react";

export default function FoodCard({ item, addToCart, justAdded }) {
  const restaurant = item.restaurant || item.Restaurant || "Kerala Kitchen";
  const location   = item.location || item.place || "";

  return (
    <div className="food-card">
      <img src={item.img} alt={item.name} />

      <div className="food-card-body">
        <h3>{item.name}</h3>
        <p className="restaurant">🏪 {restaurant}</p>
        {location && <p className="location">📍 {location}</p>}
      </div>

      <div className="food-card-footer">
        <span className="food-price">₹{item.price}</span>
        <button
          className={`add-btn ${justAdded ? "added" : ""}`}
          onClick={() => addToCart(item)}
        >
          {justAdded ? "✓ Added!" : "+ Add"}
        </button>
      </div>
    </div>
  );
}
