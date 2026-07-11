import React, { useEffect, useState } from "react";
import { Copy, Check, Users, Gift } from "lucide-react";
import { useAuth } from "../../../context/AuthContext";
import { supabase } from "../../../supabaseClient";

function Referral() {
  const { user, profile } = useAuth();
  const [copied, setCopied] = useState(false);
  const [referralBonus, setReferralBonus] = useState(0);

  useEffect(() => {
    if (user) fetchReferralBonus();
  }, [user]);

  const fetchReferralBonus = async () => {
    const { data } = await supabase
      .from("wallets")
      .select("referral_bonus")
      .eq("user_id", user.id)
      .single();
    setReferralBonus(data?.referral_bonus || 0);
  };

  const referralCode = profile?.referral_code || "";
  const referralLink = `${window.location.origin}/signup?ref=${referralCode}`;

  const copyLink = () => {
    navigator.clipboard.writeText(referralLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const copyCode = () => {
    navigator.clipboard.writeText(referralCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div style={{ maxWidth: 600, padding: "24px 16px" }}>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 24, fontWeight: "bold", color: "#496AAE" }}>
          Refer & Earn
        </h1>
        <p style={{ color: "#6c757d", marginTop: 4 }}>
          Invite friends to Meadhut and earn ₦100 when they make their first
          withdrawal.
        </p>
      </div>

      {/* How it works */}
      <div
        style={{
          background: "white",
          border: "1px solid #e9ecef",
          borderRadius: 12,
          padding: 24,
          marginBottom: 16,
        }}
      >
        <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 16 }}>
          How it works
        </h3>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {[
            {
              step: "1",
              text: "Share your referral link or code with friends",
            },
            { step: "2", text: "They sign up using your link or code" },
            {
              step: "3",
              text: "When they make their first withdrawal, you earn ₦100",
            },
          ].map((item) => (
            <div
              key={item.step}
              style={{ display: "flex", alignItems: "center", gap: 12 }}
            >
              <div
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: "50%",
                  background: "#3b5bdb",
                  color: "white",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: 700,
                  fontSize: 14,
                  flexShrink: 0,
                }}
              >
                {item.step}
              </div>
              <p style={{ color: "#1a1a1a", fontSize: 14 }}>{item.text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Referral code */}
      <div
        style={{
          background: "white",
          border: "1px solid #e9ecef",
          borderRadius: 12,
          padding: 24,
          marginBottom: 16,
        }}
      >
        <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 16 }}>
          Your Referral Code
        </h3>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            marginBottom: 16,
          }}
        >
          <div
            style={{
              flex: 1,
              padding: "12px 16px",
              background: "#f8f9fa",
              borderRadius: 8,
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: 4,
              color: "#3b5bdb",
              textAlign: "center",
            }}
          >
            {referralCode || "..."}
          </div>
          <button
            onClick={copyCode}
            style={{
              padding: "12px 16px",
              background: "#3b5bdb",
              color: "white",
              border: "none",
              borderRadius: 8,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: 6,
              fontWeight: 600,
              fontSize: 14,
            }}
          >
            {copied ? <Check size={16} /> : <Copy size={16} />}
            Copy
          </button>
        </div>

        <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 12 }}>
          Your Referral Link
        </h3>
        <div style={{ display: "flex", gap: 8 }}>
          <div
            style={{
              flex: 1,
              padding: "10px 12px",
              background: "#f8f9fa",
              borderRadius: 8,
              fontSize: 12,
              color: "#6c757d",
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            {referralLink}
          </div>
          <button
            onClick={copyLink}
            style={{
              padding: "10px 16px",
              background: "#3b5bdb",
              color: "white",
              border: "none",
              borderRadius: 8,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: 6,
              fontWeight: 600,
              fontSize: 14,
              flexShrink: 0,
            }}
          >
            {copied ? <Check size={16} /> : <Copy size={16} />}
            Copy Link
          </button>
        </div>
      </div>

      {/* Referral bonus balance */}
      <div
        style={{
          background: "linear-gradient(135deg, #3b5bdb, #5c7cfa)",
          borderRadius: 12,
          padding: 24,
          color: "white",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            marginBottom: 8,
          }}
        >
          <Gift size={24} />
          <h3 style={{ fontSize: 16, fontWeight: 600 }}>
            Total Referral Earnings
          </h3>
        </div>
        <p style={{ fontSize: 32, fontWeight: 700 }}>
          ₦{Number(referralBonus).toLocaleString()}
        </p>
        <p style={{ fontSize: 13, opacity: 0.8, marginTop: 4 }}>
          Credited to your available balance automatically
        </p>
      </div>
    </div>
  );
}

export default Referral;
