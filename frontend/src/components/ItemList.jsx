
import React from "react";
import StatusBadge from "./StatusBadge";

function ItemList({ items, onDelete }) {
  return (
    <div style={styles.container}>
      <h2>All Reported Items</h2>

      {items.length === 0 ? (
        <p>No items found.</p>
      ) : (
        <div style={styles.grid}>
          {items.map((item) => (
            <div key={item._id} style={styles.card}>
              <h3>{item.itemName}</h3>

              <p>
                <strong>Type:</strong> {item.reportType}
              </p>

              <p>
                <strong>Category:</strong> {item.category}
              </p>

              <p>
                <strong>Location:</strong> {item.location}
              </p>

              <p>
                <strong>Date:</strong>{" "}
                {new Date(item.reportDate).toLocaleDateString()}
              </p>

              <p>
                <strong>Student:</strong> {item.studentName}
              </p>

              <p>
                <strong>Status:</strong>{" "}
                <StatusBadge status={item.status} />
              </p>

              <button
                onClick={() => onDelete(item._id)}
                style={styles.button}
              >
                Delete Item
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    padding: "25px"
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "20px"
  },

  card: {
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
  },

  button: {
    backgroundColor: "#dc2626",
    color: "white",
    border: "none",
    padding: "10px 15px",
    borderRadius: "5px",
    cursor: "pointer"
  }
};

export default ItemList;
