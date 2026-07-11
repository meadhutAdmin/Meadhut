import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";
import AuthProvider from "./context/AuthContext.jsx";
import { ToastContainer } from "react-toastify";
import ErrorBoundary from "./layouts/ErrorBoundary.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ErrorBoundary>
      <AuthProvider>
        <ToastContainer />
        <App />
      </AuthProvider>
    </ErrorBoundary>
  </React.StrictMode>,
);
