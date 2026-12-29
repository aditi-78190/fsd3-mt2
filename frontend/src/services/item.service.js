
const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

// Create Item
export const createItem = async (itemData) => {
  const response = await fetch(`${API_URL}/items`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(itemData)
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to create item");
  }

  return data;
};

// Get All Items
export const getAllItems = async (filters = {}) => {
  const query = new URLSearchParams(filters).toString();

  const response = await fetch(
    `${API_URL}/items${query ? `?${query}` : ""}`
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to fetch items");
  }

  return data;
};

// Get Single Item
export const getItemById = async (id) => {
  const response = await fetch(`${API_URL}/items/${id}`);
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Item not found");
  }

  return data;
};

// Update Item
export const updateItem = async (id, itemData) => {
  const response = await fetch(`${API_URL}/items/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(itemData)
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to update item");
  }

  return data;
};

// Delete Item
export const deleteItem = async (id) => {
  const response = await fetch(`${API_URL}/items/${id}`, {
    method: "DELETE"
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to delete item");
  }

  return data;
};
