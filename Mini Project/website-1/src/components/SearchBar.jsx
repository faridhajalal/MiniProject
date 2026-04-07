import React from "react";

export default function SearchBar({ search, setSearch }) {
  return (
    <div style={styles.searchBox}>
      <input
        type="text"
        placeholder="Search food items..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={styles.input}
      />
    </div>
  );
}

const styles = {
  searchBox: {
    textAlign: "center",
    padding: "10px",
  },
  input: {
    width: "60%",
    padding: "10px",
    fontSize: "16px",
    borderRadius: "6px",
    border: "1px solid gray",
  },
};