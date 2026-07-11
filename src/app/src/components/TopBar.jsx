import React, { useState, useEffect } from "react";
import { Menu, LogOut, Settings, Bell } from "lucide-react";
import { Link } from "react-router-dom";
import "./TopBar.css";
import { useAuth } from "../../../context/AuthContext";
import { supabase } from "../../../supabaseClient";

function TopBar({ onMenuClick }) {
  const { user, profile, signOut } = useAuth();
  const [showProfileCard, setShowProfileCard] = useState(false);
  const [balance, setBalance] = useState(0);
  const [notifications, setNotifications] = useState([]);
  const [showNotifications, setShowNotifications] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);



  useEffect(() => {
    if (user) fetchBalance();
  }, [user]);

  useEffect(() => {
    if (user) fetchNotifications();
  }, [user]);

  const fetchNotifications = async () => {
    const { data } = await supabase
      .from("notifications")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .limit(10);

    setNotifications(data || []);
    setUnreadCount((data || []).filter((n) => !n.is_read).length);
  };

  const markAllRead = async () => {
    await supabase
      .from("notifications")
      .update({ is_read: true })
      .eq("user_id", user.id)
      .eq("is_read", false);

    setNotifications((prev) => prev.map((n) => ({ ...n, is_read: true })));
    setUnreadCount(0);
  };

  const fetchBalance = async () => {
    const { data } = await supabase
      .from("wallets")
      .select("available_balance")
      .eq("user_id", user.id)
      .single();
    setBalance(data?.available_balance || 0);
  };

  const handleLogout = async () => {
    await signOut()
    window.location.href = "/";
  };
  const firstName = profile?.first_name || user?.email?.split("@")[0] || "User";
  const initial = profile?.first_name
    ? profile.first_name.charAt(0).toUpperCase()
    : "U";

  return (
    <div className="topbar">
      <div className="topbar-left">
        <button className="menu-btn" onClick={onMenuClick}>
          <Menu size={24} />
        </button>
        <div className="topbar-title">Welcome Back, {firstName}!</div>
      </div>

      <div className="topbar-right">
        <div style={{ position: "relative" }}>
          <button
            className="notification-btn"
            onClick={() => {
              setShowNotifications(!showNotifications);
              if (!showNotifications && unreadCount > 0) markAllRead();
            }}
          >
            <Bell size={20} color="white" />
            {unreadCount > 0 && (
              <span className="notification-badge">{unreadCount}</span>
            )}
          </button>

          {showNotifications && (
            <>
              <div className="notification-dropdown">
                <div className="notification-header">
                  <p className="notification-title">Notifications</p>
                </div>
                {notifications.length === 0 ? (
                  <p className="notification-empty">No notifications yet.</p>
                ) : (
                  notifications.map((n) => (
                    <div
                      key={n.id}
                      className={`notification-item ${!n.is_read ? "unread" : ""}`}
                    >
                      <p className="notification-item-title">{n.title}</p>
                      <p className="notification-item-message">{n.message}</p>
                      <p className="notification-item-date">
                        {new Date(n.created_at).toLocaleDateString("en-NG", {
                          month: "short",
                          day: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </p>
                    </div>
                  ))
                )}
              </div>
              <div
                style={{ position: "fixed", inset: 0, zIndex: 40 }}
                onClick={() => setShowNotifications(false)}
              />
            </>
          )}
        </div>
        <div className="balance-display">
          {/* <span className="balance-icon">💰</span> */}
          <span className="balance-value">
            ₦{Number(balance).toLocaleString("en-NG")}
          </span>
        </div>

        <button
          className="profile-btn"
          onClick={() => setShowProfileCard(!showProfileCard)}
        >
          <div className="avatar">
            {/* {user.first_name.charAt(0)} {user.last_name.charAt(0) } */}
            {initial}
          </div>
        </button>

        {showProfileCard && (
          <>
            <div className="profile-card">
              <div className="profile-header">
                <div className="profile-avatar">{initial}</div>
                <div className="profile-name">
                  {profile?.first_name} {profile?.last_name}
                </div>
                <div className="profile-email">{user.email}</div>
              </div>

              <a href="/settings" className="profile-action">
                <Settings size={18} />
                Settings
              </a>

              <button className="profile-logout" onClick={handleLogout}>
                <LogOut size={18} />
                Log Out
              </button>
            </div>
            <div
              className="profile-overlay"
              onClick={() => setShowProfileCard(false)}
            />
          </>
        )}
      </div>
    </div>
  );
}

export default TopBar;
