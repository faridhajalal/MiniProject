import React, { useState } from "react";
import { foodItems } from "../foodData.js";
import FoodCard from "../components/FoodCard.jsx";
import AddToCart from "../components/AddToCart.jsx";
import Payment from "../components/Payment.jsx";
import SuccessTick from "../components/SuccessTick.jsx";
import "../App.css";

const CATEGORIES = ["All", "Chorru", "Puttu", "Kappa", "Seafood", "Sweets"];

function filterByCategory(items, cat) {
  if (cat === "All") return items;
  const map = {
    Chorru:  ["Chorru"],
    Puttu:   ["Puttu"],
    Kappa:   ["Kappa", "Kapp"],
    Seafood: ["Karimeen", "Meen", "Seafood"],
    Sweets:  ["Pazham", "Sambaram"],
  };
  const keywords = map[cat] || [];
  return items.filter((item) =>
    keywords.some((k) => item.name.toLowerCase().includes(k.toLowerCase()))
  );
}

export default function Home({ cart, setCart, userName }) {
  const [search, setSearch]       = useState("");
  const [category, setCategory]   = useState("All");
  const [stage, setStage]         = useState("home"); // home | cart | payment | success
  const [addedIds, setAddedIds]   = useState([]);

  const filtered = filterByCategory(
    foodItems.filter((item) =>
      item.name.toLowerCase().includes(search.toLowerCase())
    ),
    category
  );

  const addToCart = (item) => {
    setCart([...cart, item]);
    setAddedIds((prev) => [...prev, item.id]);
    setTimeout(() => setAddedIds((prev) => prev.filter((id) => id !== item.id)), 1200);
  };

  const onOrderPlaced = () => {
    setStage("success");
    setCart([]);
    setTimeout(() => setStage("home"), 2800);
  };

  /* ── HOME STAGE ── */
  if (stage === "home") return (
    <div>
      {/* BANNER */}
      <div className="welcome-banner">
        <span className="welcome-greeting">👋 Welcome back, {userName}!</span>
        <h2>What are you craving today?</h2>
        <p>Authentic Kerala dishes, fast delivery to your door 🌿</p>
      </div>

      {/* SEARCH */}
      <div className="search-wrap">
        <input
          type="text"
          placeholder="🔍  Search dishes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* CATEGORY PILLS */}
      <div className="categories">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            className={`cat-pill ${category === cat ? "active" : ""}`}
            onClick={() => setCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* SECTION LABEL */}
      <p style={{ padding: "16px 32px 0", fontSize: "13px", color: "#7a5c48", fontWeight: 500 }}>
        {filtered.length} dishes found
      </p>

      {/* FOOD GRID */}
      <div className="food-grid">
        {filtered.length === 0 ? (
          <p style={{ color: "#bbb", padding: "40px", gridColumn: "1/-1", textAlign: "center" }}>
            No dishes found 🍽️
          </p>
        ) : (
          filtered.map((item) => (
            <FoodCard
              key={item.id}
              item={item}
              addToCart={addToCart}
              justAdded={addedIds.includes(item.id)}
            />
          ))
        )}
      </div>

      {/* FLOATING CART BUTTON */}
      {cart.length > 0 && (
        <button className="float-cart-btn" onClick={() => setStage("cart")}>
          🛒 View Cart &nbsp;·&nbsp; {cart.length} item{cart.length > 1 ? "s" : ""}
        </button>
      )}
    </div>
  );

  if (stage === "cart") return (
    <AddToCart
      cart={cart}
      setCart={setCart}
      onBack={() => setStage("home")}
      onCheckout={() => setStage("payment")}
    />
  );

  if (stage === "payment") return (
    <Payment onPlaceOrder={onOrderPlaced} onBack={() => setStage("cart")} />
  );

  if (stage === "success") return <SuccessTick />;

  return null;
}
