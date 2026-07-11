import React from "react";

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Caught by ErrorBoundary:", error, errorInfo);
  }

  handleReload = () => {
    window.location.href = "/";
  };

  render() {
    if (this.state.hasError) {
      return (
        <div style={styles.container}>
          <div style={styles.content}>
            <h1 style={styles.title}>Something went wrong</h1>
            <p style={styles.text}>
              We hit an unexpected error. Try reloading the page — if it keeps
              happening, let us know through Help & Support.
            </p>
            <button onClick={this.handleReload} style={styles.button}>
              Reload App
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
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
  title: {
    fontSize: "22px",
    fontWeight: 700,
    color: "#1a1a1a",
    marginBottom: "12px",
  },
  text: {
    color: "#6c757d",
    fontSize: "15px",
    marginBottom: "24px",
  },
  button: {
    padding: "12px 28px",
    background: "#3b5bdb",
    color: "white",
    border: "none",
    borderRadius: "8px",
    fontWeight: 600,
    cursor: "pointer",
  },
};

export default ErrorBoundary;
