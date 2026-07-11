import React, { useState, useEffect } from "react";

function OfflineBanner() {
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  if (isOnline) return null;

  return (
    <div style={styles.banner}>
      No internet connection. Some features may not work until you're back
      online.
    </div>
  );
}

const styles = {
  banner: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    background: "#ff6b6b",
    color: "white",
    textAlign: "center",
    padding: "10px",
    fontSize: "14px",
    fontWeight: 600,
    zIndex: 9999,
  },
};

export default OfflineBanner;
