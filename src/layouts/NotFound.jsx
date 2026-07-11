import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function NotFound() {
  const { user } = useAuth();

  return (
    <div style={styles.container}>
      <div style={styles.content}>
        <h1 style={styles.code}>404</h1>
        <h2 style={styles.title}>Page Not Found</h2>
        <p style={styles.text}>
          The page you're looking for doesn't exist or may have been moved.
        </p>
        <Link to={user ? "/dashboard" : "/"} style={styles.button}>
          {user ? "Back to Dashboard" : "Back to Home"}
        </Link>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "#f8f9fa",
    padding: "24px",
  },
  content: {
    textAlign: "center",
    maxWidth: "400px",
  },
  code: {
    fontSize: "96px",
    fontWeight: 800,
    color: "#3b5bdb",
    margin: 0,
    lineHeight: 1,
  },
  title: {
    fontSize: "24px",
    fontWeight: 600,
    color: "#1a1a1a",
    margin: "12px 0",
  },
  text: {
    color: "#6c757d",
    fontSize: "15px",
    marginBottom: "24px",
  },
  button: {
    display: "inline-block",
    padding: "12px 28px",
    background: "#3b5bdb",
    color: "white",
    borderRadius: "8px",
    fontWeight: 600,
    textDecoration: "none",
  },
};

export default NotFound;
