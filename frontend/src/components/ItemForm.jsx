
import React, { useState } from "react";
import { createItem } from "../services/item.service";

function ItemForm() {
  const [formData, setFormData] = useState({
    itemName: "",
    description: "",
    reportType: "Lost",
    category: "Electronics",
    location: "",
    reportDate: "",
    studentName: "",
    rollNumber: "",
    contactEmail: ""
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      await createItem(formData);

      setMessage("Item reported successfully!");

      setFormData({
        itemName: "",
        description: "",
        reportType: "Lost",
        category: "Electronics",
        location: "",
        reportDate: "",
        studentName: "",
        rollNumber: "",
        contactEmail: ""
      });
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <h2>Report Lost / Found Item</h2>

      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          type="text"
          name="itemName"
          placeholder="Item Name"
          value={formData.itemName}
          onChange={handleChange}
          required
        />

        <textarea
          name="description"
          placeholder="Item Description"
          value={formData.description}
          onChange={handleChange}
          required
        />

        <select
          name="reportType"
          value={formData.reportType}
          onChange={handleChange}
        >
          <option value="Lost">Lost</option>
          <option value="Found">Found</option>
        </select>

        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
        >
          <option value="Electronics">Electronics</option>
          <option value="ID Card">ID Card</option>
          <option value="Books">Books</option>
          <option value="Bags">Bags</option>
          <option value="Accessories">Accessories</option>
          <option value="Other">Other</option>
        </select>

        <input
          type="text"
          name="location"
          placeholder="Location"
          value={formData.location}
          onChange={handleChange}
          required
        />

        <label>Report Date</label>
        <input
          type="date"
          name="reportDate"
          value={formData.reportDate}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="studentName"
          placeholder="Student Name"
          value={formData.studentName}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="rollNumber"
          placeholder="Roll Number"
          value={formData.rollNumber}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="contactEmail"
          placeholder="Contact Email"
          value={formData.contactEmail}
          onChange={handleChange}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Submitting..." : "Submit Report"}
        </button>
      </form>

      {message && <p>{message}</p>}
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "600px",
    margin: "30px auto",
    padding: "25px",
    backgroundColor: "white",
    borderRadius: "10px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)"
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px"
  }
};

export default ItemForm;
