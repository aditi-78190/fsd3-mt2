
import React, { useEffect, useState } from "react";
import { getAllItems, deleteItem } from "../services/item.service";
import ItemList from "../components/ItemList";

function BrowseItems() {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState("");
  const [reportType, setReportType] = useState("");
  const [category, setCategory] = useState("");
  const [message, setMessage] = useState("");

  const fetchItems = async () => {
    try {
      const data = await getAllItems({
        search,
        reportType,
        category
      });
      setItems(data.items || data);
    } catch (error) {
      setMessage(error.message);
    }
  };

  useEffect(() => {
    fetchItems();
  }, [search, reportType, category]);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this item?")) {
      return;
    }

    try {
      await deleteItem(id);
      setMessage("Item deleted successfully!");
      fetchItems();
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <div style={{ padding: "30px" }}>
      <h1>Browse Lost & Found Items</h1>

      <input
        type="text"
        placeholder="Search items..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ padding: "10px", margin: "10px" }}
      />

      <select
        value={reportType}
        onChange={(e) => setReportType(e.target.value)}
        style={{ padding: "10px", margin: "10px" }}
      >
        <option value="">All Types</option>
        <option value="Lost">Lost</option>
        <option value="Found">Found</option>
      </select>

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        style={{ padding: "10px", margin: "10px" }}
      >
        <option value="">All Categories</option>
        <option value="Electronics">Electronics</option>
        <option value="ID Card">ID Card</option>
        <option value="Books">Books</option>
        <option value="Bags">Bags</option>
        <option value="Accessories">Accessories</option>
        <option value="Other">Other</option>
      </select>

      {message && <p>{message}</p>}

      <ItemList items={items} onDelete={handleDelete} />

      <footer style={{ marginTop: "40px", textAlign: "center" }}>
        Developed by Aditi Gupta | Roll No: YOUR_ROLL_NUMBER
      </footer>
    </div>
  );
}

export default BrowseItems;
