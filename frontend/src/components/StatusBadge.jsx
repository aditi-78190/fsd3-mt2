
import React from "react";

function StatusBadge({ status }) {
  const getBadgeStyle = () => {
    switch (status) {
      case "Open":
        return {
          backgroundColor: "#fff3cd",
          color: "#856404"
        };

      case "Claimed":
        return {
          backgroundColor: "#cce5ff",
          color: "#004085"
        };

      case "Returned":
        return {
          backgroundColor: "#d4edda",
          color: "#155724"
        };

      default:
        return {
          backgroundColor: "#eeeeee",
          color: "#333333"
        };
    }
  };

  return (
    <span
      style={{
        ...getBadgeStyle(),
        padding: "6px 12px",
        borderRadius: "20px",
        fontSize: "13px",
        fontWeight: "bold",
        display: "inline-block"
      }}
    >
      {status}
    </span>
  );
}

export default StatusBadge;
