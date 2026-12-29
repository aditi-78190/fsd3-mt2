
import React from "react";
import ItemForm from "../components/ItemForm";

function ReportItem() {
  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Report an Item</h1>

      <p style={styles.description}>
        Lost something or found something on campus?
        Submit the details below.
      </p>

      <ItemForm />

      <footer style={styles.footer}>
        Developed by Aditi Gupta | Roll No: YOUR_ROLL_NUMBER
      </footer>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "80vh",
    padding: "30px 20px",
    backgroundColor: "#f3f4f6"
  },

  heading: {
    textAlign: "center",
    color: "#172554"
  },

  description: {
    textAlign: "center",
    color: "#555"
  },

  footer: {
    textAlign: "center",
    marginTop: "30px",
    color: "#666"
  }
};

export default ReportItem;
