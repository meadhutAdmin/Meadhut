import React, { useState, useEffect } from "react";
import { Plus, ArrowUp, Clock, DollarSign, Copy, Phone } from "lucide-react";
import DepositModal from "../components/modals/DepositModal";
import WithdrawModal from "../components/modals/WithdrawModal";
import FilterTransactionModal from "../components/modals/FilterTransactionModal";
import { useAuth } from "../../../context/AuthContext";
import { supabase } from "../../../supabaseClient";
import "../styles/Wallet.css";
import { GiPayMoney } from "react-icons/gi";
import { BiMoneyWithdraw } from "react-icons/bi";
import { GrHistory } from "react-icons/gr";
import AirtimeModal from "../components/modals/AirtimeModal";

function Wallet() {
  const { user, profile } = useAuth();
  const [loading, setLoading] = useState(true);
  const [wallet, setWallet] = useState(null);
  const [showDeposit, setShowDeposit] = useState(false);
  const [showWithdraw, setShowWithdraw] = useState(false);
  const [showFilter, setShowFilter] = useState(false);
  const [page, setPage] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const pageSize = 10;

  const [transactions, setTransactions] = useState([]);
  const [showAirtime, setShowAirtime] = useState(false);

  useEffect(() => {
    if (user) fetchWalletData();
  }, [user, page]);

  const fetchWalletData = async () => {
    setLoading(true);
    const { data: walletData } = await supabase
      .from("wallets")
      .select("*")
      .eq("user_id", user.id)
      .single();
    setWallet(walletData);

    const from = (page - 1) * pageSize;
    const to = from + pageSize - 1;
    const { data: txData, count } = await supabase
      .from("transactions")
      .select("*", { count: "exact" })
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .range(from, to);
    setTransactions(txData || []);

    setTotalCount(count || 0);
    setLoading(false);
  };

  const getStatusColor = (status) => {
    const colors = {
      successful: "#51cf66",
      pending: "#ffa94d",
      failed: "#ff6b6b",
    };
    return colors[status] || "#6c757d";
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="wallet">
      <div className="wallet-header">
        <h1>Wallet</h1>
      </div>

      {/* Balance Card */}
      <div className="balance-card">
        <div className="balance-main">
          <div>
            <div className="balance-label">Available Balance</div>
            <div className="balance-amount">
              {loading ? "..." : formatCurrency(wallet.available_balance || 0)}
            </div>
            <div className="balance-meta">
              <span>User ID: {user?.id?.slice(0, 8)}</span>
              <Copy
                size={16}
                className="copy-icon"
                onClick={() => navigator.clipboard.writeText(user.id)}
              />
            </div>
          </div>
        </div>

        <div className="balance-actions">
          <button
            className="btn-action btn-deposit"
            onClick={() => setShowDeposit(true)}
          >
            <GiPayMoney size={20} />
            Deposit
          </button>
          <button
            className="btn-action btn-withdraw"
            onClick={() => setShowWithdraw(true)}
          >
            <BiMoneyWithdraw size={20} />
            Withdraw
          </button>

          <button
            className="btn-action"
            onClick={() => setShowAirtime(true)}
            style={{ background: "#ffffff33" }}
          >
            <Phone size={20} />
            Airtime / Data
          </button>
        </div>
      </div>

      {/* Balance Breakdown */}
      <div className="breakdown">
        <h3 style={{ color: "#496AAE", fontWeight: "bold" }}>
          Balance Breakdown
        </h3>
        <div className="breakdown-grid">
          <div
            className="breakdown-item"
            style={{
              background: "white",
              border: "2px solid #238B33",
              borderRadius: "8px",
              padding: "24px",
              marginBottom: "32px",
            }}
          >
            <div
              // className="item-dot"
              style={{
                backgroundColor: "green",
                width: "12px",
                height: "12px",
                borderRadius: "50%",
                flexShrink: "0",
              }}
            ></div>
            <div className="item-info">
              <div
                className="item-label"
                style={{ color: "#238B33", fontWeight: "bold" }}
              >
                Available
              </div>
              <div
                className="item-value"
                style={{ color: "#238B33", fontWeight: "bold" }}
              >
                {formatCurrency(wallet?.available_balance || 0)}
              </div>
            </div>
          </div>
          <div
            className="breakdown-item"
            style={{
              background: "white",
              border: "2px solid #ffa94d",
              borderRadius: "8px",
              padding: "24px",
              marginBottom: "32px",
            }}
          >
            <div
              className="item-dot"
              style={{ backgroundColor: "#ffa94d" }}
            ></div>
            <div className="item-info">
              <div
                className="item-label"
                style={{ color: "#ffa94d", fontWeight: "bold" }}
              >
                Pending
              </div>
              <div
                className="item-value"
                style={{ color: "#ffa94d", fontWeight: "bold" }}
              >
                {formatCurrency(wallet?.pending_balance || 0)}
              </div>
            </div>
          </div>
          {/* <div
            className="breakdown-item"
            style={{
              background: "white",
              border: "2px solid #7a8db8",
              borderRadius: "8px",
              padding: "24px",
              marginBottom: "32px",
            }}
          >
            <div
              className="item-dot"
              style={{ backgroundColor: "#7a8db8" }}
            ></div>
            <div className="item-info">
              <div
                className="item-label"
                style={{ color: "#7a8db8", fontWeight: "bold" }}
              >
                Work Funds
              </div>
              <div
                className="item-value"
                style={{ color: "#7a8db8", fontWeight: "bold" }}
              >
                {formatCurrency(wallet?.work_funds || 0)}
              </div>
            </div>
          </div> */}
          <div
            className="breakdown-item"
            style={{
              background: "white",
              border: "2px solid #5c3ca1",
              borderRadius: "8px",
              padding: "24px",
              marginBottom: "32px",
            }}
          >
            <div
              className="item-dot"
              style={{ backgroundColor: "#5c3ca1" }}
            ></div>
            <div className="item-info">
              <div
                className="item-label"
                style={{ color: "#5c3ca1", fontWeight: "bold" }}
              >
                Task Earnings
              </div>
              <div
                className="item-value"
                style={{ color: "#5c3ca1", fontWeight: "bold" }}
              >
                {formatCurrency(wallet?.task_earnings || 0)}
              </div>
            </div>
          </div>
          <div
            className="breakdown-item"
            style={{
              background: "white",
              border: "2px solid orangered",
              borderRadius: "8px",
              padding: "24px",
              marginBottom: "32px",
            }}
          >
            <div
              className="item-dot"
              style={{ backgroundColor: "orangered" }}
            ></div>
            <div className="item-info">
              <div
                className="item-label"
                style={{ color: "orangered", fontWeight: "bold" }}
              >
                Referral Bonus
              </div>
              <div
                className="item-value"
                style={{ color: "orangered", fontWeight: "bold" }}
              >
                {formatCurrency(wallet?.referral_bonus || 0)}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="transactions-section">
        <div className="section-header">
          <h3>Recent Transactions</h3>
          <button className="btn-filter" onClick={() => setShowFilter(true)}>
            Filter
          </button>
        </div>

        <div className="transactions-table">
          <div className="table-header">
            <div>Transaction Type</div>
            <div>Status</div>
            <div>Amount</div>
            <div>Date</div>
          </div>

          {transactions.length === 0 ? (
            <p
              style={{ padding: "24px", textAlign: "center", color: "#6c757d" }}
            >
              No transactions yet.
            </p>
          ) : (
            transactions.map((tx) => (
              <div key={tx.id} className="table-row">
                <div
                  className="col-type"
                  style={{ textTransform: "capitalize" }}
                >
                  {tx.type}
                </div>
                <div className="col-status">
                  <span
                    className="status-badge"
                    style={{ backgroundColor: getStatusColor(tx.status) }}
                  >
                    {tx.status}
                  </span>
                </div>
                <div className="col-amount">
                  {formatCurrency(tx.amount || 0)}
                </div>
                <div className="col-date">
                  {new Date(tx.created_at).toLocaleDateString("en-NG", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </div>
              </div>
            ))
          )}
        </div>

        {totalCount > pageSize && (
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: "12px",
              padding: "16px",
            }}
          >
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="action-link"
              style={{ opacity: page === 1 ? 0.4 : 1 }}
            >
              Prev
            </button>
            <span style={{ fontSize: "14px", color: "#6c757d" }}>
              Page {page} of {Math.ceil(totalCount / pageSize)}
            </span>
            <button
              onClick={() => setPage((p) => p + 1)}
              disabled={page >= Math.ceil(totalCount / pageSize)}
              className="action-link"
              style={{
                opacity: page >= Math.ceil(totalCount / pageSize) ? 0.4 : 1,
              }}
            >
              Next
            </button>
          </div>
        )}
      </div>

      {/* Modals */}
      {showDeposit && (
        <DepositModal
          onClose={() => setShowDeposit(false)}
          onSuccess={fetchWalletData}
        />
      )}
      {showWithdraw && (
        <WithdrawModal
          onClose={() => setShowWithdraw(false)}
          onSuccess={fetchWalletData}
          availableBalance={wallet?.available_balance || 0}
        />
      )}
      {/* {showTransfer && <TransferModal onClose={() => setShowTransfer(false)} />} */}
      {showFilter && (
        <FilterTransactionModal onClose={() => setShowFilter(false)} />
      )}
      {showAirtime && (
        <AirtimeModal
          onClose={() => setShowAirtime(false)}
          onSuccess={fetchWalletData}
          availableBalance={wallet?.available_balance || 0}
        />
      )}
    </div>
  );
}

export default Wallet;
