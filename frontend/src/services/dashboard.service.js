
const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

// Get Dashboard Statistics
export const getDashboardStats = async () => {
  const response = await fetch(`${API_URL}/dashboard`);

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to fetch dashboard statistics");
  }

  return data;
};
