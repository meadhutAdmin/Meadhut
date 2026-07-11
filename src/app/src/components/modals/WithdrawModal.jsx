import React, { useState, useEffect } from "react";
import { X, Eye, EyeOff } from "lucide-react";
import { useAuth } from "../../../../context/AuthContext";
import { supabase } from "../../../../supabaseClient";
import "./Modal.css";
import { toast } from "react-toastify";
import { MdAccountBalanceWallet } from "react-icons/md";

function WithdrawModal({ onClose, onSuccess, availableBalance }) {
  const { user } = useAuth();
  const [amount, setAmount] = useState("");
  const [bankAccounts, setBankAccounts] = useState([]);
  const [selectedBank, setSelectedBank] = useState("");
  const [saving, setSaving] = useState(false);
  const quickAmounts = [3000, 5000, 7000, 10000];

  useEffect(() => {
    if (user) {
      fetchBankAccounts();
    }
  }, [user]);

  const fetchBankAccounts = async () => {
    const { data, error } = await supabase
      .from("bank_accounts")
      .select("*")
      .eq("user_id", user.id)
      .order("is_default", { ascending: false });

    setBankAccounts(data || []);
    if (data && data.length > 0) {
      setSelectedBank(data[0].id);
    }
  };
  const handleQuickAmount = (value) => {
    setAmount(value.toString());
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const numAmount = Number(amount);
    if (!numAmount || numAmount <= 0) {
      toast.error("Please enter a valid amount");
      return;
    }
    if (numAmount < 3000) {
      toast.error(
        "Withdrawals are only available for amounts greater than ₦3,000.00",
      );
      return;
    }
    if (numAmount > availableBalance) {
      toast.error("Insufficient balance for this withdrawal amount");
      return;
    }

    if (!selectedBank) {
      toast.error("Please select a bank account for withdrawal");
      return;
    }

    setSaving(true);

    const { error } = await supabase.rpc("request_withdrawal", {
      p_user_id: user.id,
      p_amount: numAmount,
      p_bank_account_id: selectedBank,
    });

    setSaving(false);

    if (error) {
      toast.error("Error creating withdrawal request: " + error.message);
      return;
    }

    toast.success(
      `Withdrawal request of ₦${numAmount.toLocaleString()} submitted. We will process your withdrawal and credit your bank account.`,
    );
    onSuccess();
    onClose();

    toast.success(`Withdrawal of ₦${amount} initiated!`);
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <div className="modal-header">
          <h2>Withdraw Funds</h2>
          <button className="close-btn" onClick={onClose}>
            <X size={24} />
          </button>
        </div>

        <div className="modal-body">
          <div className="warning-box">
            <p>
              Withdrawals are available once your earnings exceed ₦3,000.00. All
              withdrawals are processed every Friday, so please ensure your bank
              details are up to date in your Profile before making a request.
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="available-balance">
              <span className="balance-icon">
                <MdAccountBalanceWallet size={20} />
              </span>
              <span className="balance-label">Available Balance</span>
              <span className="balance-amount" style={{ color: "black" }}>
                ₦{availableBalance}
              </span>
            </div>

            <label>Amount</label>
            <input
              type="text"
              placeholder="₦ Enter amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="amount-input"
            />

            <div className="quick-amounts">
              {quickAmounts.map((qa) => (
                <button
                  key={qa}
                  type="button"
                  className="quick-btn"
                  onClick={() => handleQuickAmount(qa)}
                >
                  ₦{qa.toLocaleString()}
                </button>
              ))}
            </div>

            <label>Withdrawal Method</label>
            <select
              className="form-input"
              value={selectedBank}
              onChange={(e) => setSelectedBank(e.target.value)}
            >
              {bankAccounts.length === 0 ? (
                <option value="">
                  No bank accounts found. Please add one in Settings.
                </option>
              ) : (
                bankAccounts.map((acc) => (
                  <option key={acc.id} value={acc.id}>
                    {acc.bank_name} - {acc.account_number}
                  </option>
                ))
              )}
            </select>

            {/* <button type="button" className="add-method-btn">
              + Add Withdrawal Method
            </button> */}

            {amount && Number(amount) > 0 && (
              <div className="charges-info">
                <div className="charges-label">
                  <span>Platform Fee (7.5%):</span>
                  <span>
                    ₦
                    {(Number(amount) * 0.075).toLocaleString("en-NG", {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </span>
                </div>
                <div className="charges-label">
                  <span>You'll Receive:</span>
                  <span>
                    ₦
                    {(Number(amount) * 0.925).toLocaleString("en-NG", {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </span>
                </div>
                <div className="charges-notice">
                  <span>ℹ️</span>
                  <span>
                    A <strong>7.5%</strong> platform fee is deducted from your
                    withdrawal amount.
                  </span>
                </div>
              </div>
            )}

            <button
              type="submit"
              className="btn-primary btn-large"
              disabled={saving}
            >
              {saving ? "Submitting..." : "Request Withdrawal"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default WithdrawModal;
