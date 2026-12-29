
import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={styles.navbar}>
      <h2 style={styles.logo}>
        Campus Lost & Found
      </h2>

      <div style={styles.links}>
        <Link to="/" style={styles.link}>
          Dashboard
        </Link>

        <Link to="/report" style={styles.link}>
          Report Item
        </Link>

        <Link to="/browse" style={styles.link}>
          Browse Items
        </Link>
      </div>
    </nav>
  );
}

const styles = {
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "18px 40px",
    backgroundColor: "#172554",
    color: "white",
    flexWrap: "wrap",
    gap: "15px"
  },

  logo: {
    margin: 0,
    fontSize: "22px"
  },

  links: {
    display: "flex",
    gap: "25px",
    flexWrap: "wrap"
  },

  link: {
    color: "white",
    textDecoration: "none",
    fontWeight: "600"
  }
};

export default Navbar;
