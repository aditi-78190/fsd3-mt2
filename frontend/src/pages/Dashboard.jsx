
import React, { useEffect, useState } from "react";
import { getDashboardStats } from "../services/dashboard.service";

function Dashboard() {
  const [stats, setStats] = useState({
    totalReports: 0,
    totalLost: 0,
    totalFound: 0,
    totalOpen: 0,
    totalReturned: 0
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await getDashboardStats();
        setStats(data.statistics);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  const cards = [
    { title: "Total Reports", value: stats.totalReports },
    { title: "Lost Items", value: stats.totalLost },
    { title: "Found Items", value: stats.totalFound },
    { title: "Open Items", value: stats.totalOpen },
    { title: "Returned Items", value: stats.totalReturned }
  ];

  if (loading) return <h2>Loading Dashboard...</h2>;

  return (
    <div style={styles.container}>
      <h1>Campus Lost and Found Dashboard</h1>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <div style={styles.grid}>
        {cards.map((card, index) => (
          <div key={index} style={styles.card}>
            <h3>{card.title}</h3>
            <h1>{card.value}</h1>
          </div>
        ))}
      </div>

      <p style={styles.footer}>
        Developed by Aditi Gupta | Roll No: 2500320100069
      </p>
    </div>
  );
}

const styles = {
  container: {
    padding: "30px"
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
    gap: "20px",
    marginTop: "30px"
  },

  card: {
    backgroundColor: "white",
    padding: "25px",
    textAlign: "center",
    borderRadius: "12px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)"
  },

  footer: {
    marginTop: "40px",
    textAlign: "center",
    color: "#666"
  }
};

export default Dashboard;
