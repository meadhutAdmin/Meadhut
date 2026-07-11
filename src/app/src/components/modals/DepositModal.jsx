import React, { useState } from "react";
import { X, Copy } from "lucide-react";
import { useAuth } from "../../../../context/AuthContext";
import { supabase } from "../../../../supabaseClient";
import "./Modal.css";
import { toast } from "react-toastify";

function DepositModal({ onClose, onSuccess }) {
  const { user } = useAuth();
  const [amount, setAmount] = useState("");
  const [saving, setSaving] = useState(false);
  const quickAmounts = [1000, 2000, 5000, 10000, 50000];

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
    setSaving(true);

    const { error } = await supabase.from("transactions").insert({
      user_id: user.id,
      type: "deposit",
      amount: numAmount,
      status: "pending",
      note: "awaiting admin confirmation of bank transfer",
    });
    setSaving(false);

    if (error) {
      toast.error("Error creating transaction: " + error.message);
    }

    toast.success(
      `Deposit request of ₦${numAmount.toLocaleString()} submitted. We will credit your wallet once we confirm your transfer.`,
    );
    onSuccess();
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <div className="modal-header">
          <h2>Deposit Funds</h2>
          <button className="close-btn" onClick={onClose}>
            <X size={24} />
          </button>
        </div>

        <div className="modal-body">
          <form onSubmit={handleSubmit}>
            <h4>Instant Bank Transfer</h4>
            <div className="bank-transfers">
              <div className="bank-account">
                <p className="bank-name" style={{ color: "white" }}>
                  PalmPay or PalmPay Limited
                </p>
                <p className="account-number" style={{ color: "white" }}>
                  8991697525 <Copy size={16} />
                </p>
                <p className="bank-owner" style={{ color: "white" }}>
                 JOSEPH ADEKUNLE
                </p>
              </div>
              {/* <div className="bank-account">
                <p className="bank-name" style={{ color: "white" }}>
                  Opay
                </p>
                <p className="account-number" style={{ color: "white" }}>
                  0123456789 <Copy size={16} />
                </p>
                <p className="bank-owner" style={{ color: "white" }}>
                  MeadHut
                </p>
              </div> */}
            </div>

            <div className="info-box">
              <p>
                Once your transfer is successful, kindly notify us through the
                contact form and include your Full Name, Username, Email
                Address, and Amount Deposited so we can verify and credit your
                wallet without delay.
              </p>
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

            <button
              type="submit"
              className="btn-primary btn-large"
              disabled={saving}
            >
              {saving ? "Processing..." : "I've Made the Transfer"}
            </button>

            {/* <div className="divider">OR</div> */}
          </form>
        </div>
      </div>
    </div>
  );
}

export default DepositModal;
