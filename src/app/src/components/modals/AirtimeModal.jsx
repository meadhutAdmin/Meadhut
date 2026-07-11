import React, { useState } from "react";
import { X } from "lucide-react";
import { supabase } from "../../../../supabaseClient";
import { useAuth } from "../../../../context/AuthContext";
import { toast } from "react-toastify";

function AirtimeModal({ onClose, onSuccess, availableBalance }) {
  const { user } = useAuth();
  const [type, setType] = useState("airtime");
  const [network, setNetwork] = useState("");
  const [phone, setPhone] = useState("");
  const [amount, setAmount] = useState("");
  const [saving, setSaving] = useState(false);

  const networks = ["MTN", "Airtel", "Glo", "9mobile"];

  const handleSubmit = async (e) => {
    e.preventDefault();

    const numAmount = Number(amount);

    if (!network) {
      toast.error("Please select a network");
      return;
    }
    if (!phone.trim() || phone.length < 11) {
      toast.error("Please enter a valid phone number");
      return;
    }
    if (!numAmount || numAmount < 1000) {
      toast.error("Minimum request amount is ₦1,000");
      return;
    }
    if (numAmount > availableBalance) {
      toast.error("Insufficient balance");
      return;
    }

    setSaving(true);

    const { error } = await supabase.rpc("request_airtime", {
      p_user_id: user.id,
      p_type: type,
      p_phone_number: phone,
      p_network: network,
      p_amount: numAmount,
    });

    setSaving(false);

    if (error) {
      toast.error(error.message);
      return;
    }

    toast.success(
      `${type === "airtime" ? "Airtime" : "Data"} request of ₦${numAmount.toLocaleString()} submitted! We'll process it shortly.`,
    );
    onSuccess?.();
    onClose();
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.5)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000,
        padding: 16,
      }}
    >
      <div
        style={{
          background: "white",
          borderRadius: 12,
          width: "100%",
          maxWidth: 420,
          padding: 24,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 20,
          }}
        >
          <h2 style={{ fontSize: 18, fontWeight: 700 }}>
            Request Airtime / Data
          </h2>
          <button
            onClick={onClose}
            style={{ background: "none", border: "none", cursor: "pointer" }}
          >
            <X size={20} />
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          style={{ display: "flex", flexDirection: "column", gap: 14 }}
        >
          {/* Type toggle */}
          <div style={{ display: "flex", gap: 8 }}>
            {["airtime", "data"].map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setType(t)}
                style={{
                  flex: 1,
                  padding: "10px",
                  border: "2px solid",
                  borderRadius: 8,
                  borderColor: type === t ? "#3b5bdb" : "#dee2e6",
                  background: type === t ? "#eef2ff" : "white",
                  color: type === t ? "#3b5bdb" : "#6c757d",
                  fontWeight: 600,
                  cursor: "pointer",
                  textTransform: "capitalize",
                }}
              >
                {t}
              </button>
            ))}
          </div>

          {/* Network */}
          <select
            value={network}
            onChange={(e) => setNetwork(e.target.value)}
            style={{
              padding: "12px",
              border: "1px solid #dee2e6",
              borderRadius: 8,
              fontSize: 14,
            }}
          >
            <option value="">Select Network</option>
            {networks.map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>

          {/* Phone */}
          <input
            type="tel"
            placeholder="Phone Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            maxLength={11}
            style={{
              padding: "12px",
              border: "1px solid #dee2e6",
              borderRadius: 8,
              fontSize: 14,
            }}
          />

          {/* Amount */}
          <input
            type="number"
            placeholder="Amount (min ₦1,000)"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            style={{
              padding: "12px",
              border: "1px solid #dee2e6",
              borderRadius: 8,
              fontSize: 14,
            }}
          />

          <p style={{ fontSize: 12, color: "#6c757d", marginTop: -8 }}>
            Available balance: ₦{Number(availableBalance).toLocaleString()}
          </p>

          <button
            type="submit"
            disabled={saving}
            style={{
              padding: "12px",
              background: "#3b5bdb",
              color: "white",
              border: "none",
              borderRadius: 8,
              fontWeight: 600,
              fontSize: 15,
              cursor: "pointer",
              opacity: saving ? 0.6 : 1,
            }}
          >
            {saving ? "Submitting..." : "Submit Request"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default AirtimeModal;
