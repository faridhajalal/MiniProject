import React from "react";

export default function Welcome() {
  return (
    <div style={styles.container}>
      <h2>Welcome to the Nadan Vibavaghall!</h2>
      <p>Select your favorite dishes and enjoy fast delivery.</p>
    </div>
  );
}

const styles = {
  container: {
    padding: "20px",
    textAlign: "center",
  },
};
