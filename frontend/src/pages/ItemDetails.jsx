
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

import {
  getItemById,
  updateItem,
  deleteItem
} from "../services/item.service";

import StatusBadge from "../components/StatusBadge";

function ItemDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [item, setItem] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchItem = async () => {
      try {
        const data = await getItemById(id);
        setItem(data.item);
      } catch (err) {
        setError(err.message);
      }
    };

    fetchItem();
  }, [id]);

  const handleStatusChange = async (e) => {
    try {
      const data = await updateItem(id, {
        status: e.target.value
      });

      setItem(data.item);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this item?")) {
      return;
    }

    try {
      await deleteItem(id);
      navigate("/browse");
    } catch (err) {
      setError(err.message);
    }
  };

  if (error) {
    return <p style={{ color: "red" }}>{error}</p>;
  }

  if (!item) {
    return <h2>Loading Item Details...</h2>;
  }

  return (
    <div style={styles.container}>
      <h1>Item Details</h1>

      <div style={styles.card}>
        <h2>{item.itemName}</h2>

        <p><strong>Description:</strong> {item.description}</p>
        <p><strong>Report Type:</strong> {item.reportType}</p>
        <p><strong>Category:</strong> {item.category}</p>
        <p><strong>Location:</strong> {item.location}</p>
        <p>
          <strong>Report Date:</strong>{" "}
          {new Date(item.reportDate).toLocaleDateString()}
        </p>
        <p><strong>Student Name:</strong> {item.studentName}</p>
        <p><strong>Roll Number:</strong> {item.rollNumber}</p>
        <p><strong>Contact Email:</strong> {item.contactEmail}</p>

        <p>
          <strong>Status:</strong>{" "}
          <StatusBadge status={item.status} />
        </p>

        <label><strong>Update Status:</strong></label>

        <select
          value={item.status}
          onChange={handleStatusChange}
          style={styles.select}
        >
          <option value="Open">Open</option>
          <option value="Claimed">Claimed</option>
          <option value="Returned">Returned</option>
        </select>

        <button onClick={handleDelete} style={styles.button}>
          Delete Item
        </button>
      </div>

      <footer style={styles.footer}>
        Developed by Aditi Gupta | Roll No: YOUR_ROLL_NUMBER
      </footer>
    </div>
  );
}

const styles = {
  container: {
    padding: "30px",
    minHeight: "80vh",
    backgroundColor: "#f3f4f6"
  },

  card: {
    maxWidth: "650px",
    margin: "25px auto",
    padding: "25px",
    backgroundColor: "white",
    borderRadius: "10px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)"
  },

  select: {
    display: "block",
    padding: "10px",
    margin: "12px 0",
    width: "100%"
  },

  button: {
    backgroundColor: "#dc2626",
    color: "white",
    padding: "12px 20px",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer"
  },

  footer: {
    textAlign: "center",
    marginTop: "35px",
    color: "#666"
  }
};

export default ItemDetails;
