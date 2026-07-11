import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Briefcase,
  DollarSign,
  Eye,
  TrendingUp,
  FileText,
  Upload,
  Download,
} from "lucide-react";
import "../styles/Dashboard.css";
import { useAuth } from "../../../context/AuthContext";
import { supabase } from "../../../supabaseClient";
import { BsBriefcaseFill } from "react-icons/bs";
import { RiUserSettingsFill } from "react-icons/ri";
import { BiMoneyWithdraw } from "react-icons/bi";
import { GiPayMoney } from "react-icons/gi";

function Dashboard() {
  const { user, profile } = useAuth();
  const [wallet, setWallet] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [activeJobsCount, setActiveJobsCount] = useState(0);
  const [successRate, setSuccessRate] = useState(0);
  const [loading, setLoading] = useState(true);
  const [pendingEarnings, setPendingEarnings] = useState(0);

  useEffect(() => {
    if (user) {
      fetchDashboardData();
    }
  }, [user]);

  const fetchDashboardData = async () => {
    setLoading(true);

    // Fetch wallet
    const { data: walletData } = await supabase
      .from("wallets")
      .select("*")
      .eq("user_id", user.id)
      .single();

    setWallet(walletData);

    // Fetch recent transactions
    const { data: txData } = await supabase
      .from("transactions")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .limit(4);

    setTransactions(txData || []);

    // Fetch active jobs count
    const { count: jobsCount } = await supabase
      .from("jobs")
      .select("*", { count: "exact", head: true })
      .eq("poster_id", user.id)
      .eq("status", "active");

    setActiveJobsCount(jobsCount || 0);

    // Fetch success rate from submissions
    const { data: allSubmissions } = await supabase
      .from("task_submissions")
      .select("status")
      .eq("worker_id", user.id);

    if (allSubmissions && allSubmissions.length > 0) {
      const satisfied = allSubmissions.filter(
        (s) => s.status === "satisfied",
      ).length;
      setSuccessRate(Math.round((satisfied / allSubmissions.length) * 100));
    }

    //PENDING EARNINGS
    const { data: pendingSubs } = await supabase
      .from("task_submissions")
      .select("job_id, jobs(payout_per_worker)")
      .eq("worker_id", user.id)
      .eq("status", "pending");

    const totalPending = (pendingSubs || []).reduce(
      (sum, sub) => sum + Number(sub.jobs?.payout_per_worker || 0),
      0,
    );
    setPendingEarnings(totalPending);

    setLoading(false);
  };

  const formatAmount = (amount) => {
    return `₦${Number(amount || 0).toLocaleString()}`;
  };

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString("en-NG", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "successful":
        return "#51cf66";
      case "pending":
        return "#ffa94d";
      case "failed":
        return "#ff6b6b";
      default:
        return "#6c757d";
    }
  };

  const quickStats = [
    {
      label: "Available Balance",
      value: loading ? "..." : formatAmount(wallet?.available_balance),
      icon: DollarSign,
      color: "#496AAE",
      backgroundColor: "#496AAE",
    },
    {
      label: "Pending Earnings",
      value: loading ? "..." : formatAmount(pendingEarnings),
      icon: TrendingUp,
      color: "#626262",
      backgroundColor: "#626262",
    },
    {
      label: "Active Jobs",
      value: loading ? "..." : String(activeJobsCount),
      icon: Eye,
      color: "#473399",
      backgroundColor: "#473399",
    },
    {
      label: "Success Rate",
      value: loading ? "..." : `${successRate}%`,
      icon: Briefcase,
      color: "#C9C6C6",
      backgroundColor: "#C9C6C6",
    },
  ];

  const firstName =
    profile?.first_name || user?.email?.split("@")[0] || "there";

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1 style={{ color: "#496AAE" }}>
          <span style={{ fontWeight: "bold" }}>Welcome Back,</span> {firstName}!
        </h1>
        <p style={{ fontSize: "20px" }}>Let's grow your earnings</p>
      </div>

      {/* Quick Stats */}
      <div className="stats-grid">
        {quickStats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div
              key={idx}
              className="stat-card"
              style={{
                borderTopColor: stat.color,
                backgroundColor: stat.backgroundColor,
              }}
            >
              {/* <Icon size={24} style={{ color: stat.color }} /> */}
              <div className="stat-info">
                <div className="stat-label">{stat.label}</div>
                <div className="stat-value">{stat.value}</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div className="quick-actions">
        <h2
          style={{ fontWeight: "bold", color: "#496AAE", marginBottom: "16px" }}
        >
          Quick Actions
        </h2>
        <div className="actions-grid">
          <Link to="/post-job" className="action-btn">
            <BsBriefcaseFill size={20} color="#496AAE" />
            Post a Job
          </Link>
          <Link to="/browse-jobs" className="action-btn">
            <RiUserSettingsFill size={20} color="#496AAE" />
            Browse Jobs
          </Link>
          <Link to="/wallet" className="action-btn">
            <BiMoneyWithdraw size={20} color="#496AAE" />
            Withdraw
          </Link>
          <Link to="/wallet" className="action-btn">
            <GiPayMoney size={20} color="#496AAE" />
            Deposit
          </Link>
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="recent-section">
        <div className="section-header">
          <h3
            style={{
              fontWeight: "bold",
              color: "#496AAE",
            }}
          >
            Recent Transactions
          </h3>
          <Link to="/wallet" className="view-all">
            View All
          </Link>
        </div>
        <div className="transactions-list">
          {loading ? (
            <p style={{ padding: "16px", color: "#6c757d" }}>Loading...</p>
          ) : transactions.length === 0 ? (
            <p style={{ padding: "16px", color: "#6c757d" }}>
              No transactions yet.
            </p>
          ) : (
            transactions.map((tx) => (
              <div key={tx.id} className="transaction-row">
                <div className="transaction-title" style={{ color: "#496AAE" }}>
                  {tx.type}
                </div>
                <div className="transaction-status">
                  <span
                    className="status-badge"
                    style={{ backgroundColor: getStatusColor(tx.status) }}
                  >
                    {tx.status}
                  </span>
                </div>
                <div
                  className="transaction-amount"
                  style={{ color: "#496AAE" }}
                >
                  {formatAmount(tx.amount)}
                </div>
                <div className="transaction-date">
                  {formatDate(tx.created_at)}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
