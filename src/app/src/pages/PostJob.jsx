import React, { useState, useEffect } from "react";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../../../supabaseClient";
import { useAuth } from "../../../context/AuthContext";
import "../styles/PostJob.css";
import { toast } from "react-toastify";
import { BiTask } from "react-icons/bi";

function PostJob() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [category, setCategory] = useState(null);
  const [walletBalance, setWalletBalance] = useState(0);
  const [saving, setSaving] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    positions: "",
    payout: "",
    description: "",
  });

  useEffect(() => {
    if (user) fetchWallet();
  }, [user]);

  const fetchWallet = async () => {
    const { data } = await supabase
      .from("wallets")
      .select("available_balance")
      .eq("user_id", user.id)
      .single();
    setWalletBalance(data?.available_balance || 0);
  };

  const handleSubmit = async () => {
    const positions = Number(formData.positions);
    const payout = Number(formData.payout);
    const totalCost = positions * payout;

    if (!positions || positions <= 0) {
      toast.error("Please enter a valid number of workers needed");
      return;
    }
    if (!payout || payout <= 0) {
      toast.error("Please enter a valid payout amount");
      return;
    }
    if (!formData.title.trim()) {
      toast.error("Please enter a job title.");
      return;
    }
    if (!formData.description.trim()) {
      toast.error("Please describe what should be done.");
      return;
    }
    const totalWithFee = totalCost * 1.2;
    if (totalWithFee > walletBalance) {
      toast.error(
        `Insufficient wallet balance. You need ₦${totalWithFee.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} to create this job. (20% Fee included)`,
      );
      return;
    }

    setSaving(true);

    const { error } = await supabase.rpc("create_job", {
      p_poster_id: user.id,
      p_category: category,
      p_description: formData.description,
      p_title: formData.title,
      p_payout_per_worker: payout,
      p_total_cost: totalCost,
      p_available_positions: positions,
    });

    setSaving(false);

    if (error) {
      toast.error("Error creating job: " + error.message);
      return;
    }

    toast.success("Job created successfully!");
    navigate("/jobs-tasks");
  };

  const categories = [
    "Sign up",
    "Facebook",
    "Twitter/X",
    "Instagram / TikTok",
    "WhatsApp / Telegram",
    "SEO / Website Owners",
    "Pdf",
    "Write an honest review (Product / Services)",
    "Mobile Applications (Android & iPhone)",
    "Discord",
    "YouTube",
    "Surveys / Offers",
    "Forum",
  ];

  if (step === 1) {
    return (
      <div className="post-job">
        <button className="back-btn" onClick={() => navigate(-1)}>
          <ArrowLeft size={20} />
        </button>

        <h1 style={{ color: "#496AAE" }}>Select Job Category</h1>
        <p className="subtitle" style={{ color: "black" }}>
          Jobs submitted under the wrong category, may be rejected.
        </p>

        <div className="categories-grid">
          {categories.map((cat, idx) => (
            <div
              key={idx}
              className="category-btn"
              onClick={() => {
                setCategory(cat);
                setStep(2);
              }}
              role="button"
              tabIndex={0}
            >
              <div className="category-icon">
                <BiTask />
              </div>
              <div>{cat}</div>
              <button className="view-details">View Details</button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="post-job step-2">
      <button className="back-btn" onClick={() => setStep(1)}>
        <ArrowLeft size={20} />
      </button>

      <h1>Create New Job - {category}</h1>

      <div className="form-container">
        <div className="form-column">
          <h3>Job Summary</h3>
          <select
            className="form-input"
            value={category || ""}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">Category</option>
            {categories.map((cat, idx) => (
              <option key={idx} value={cat}>
                {cat}
              </option>
            ))}
          </select>
          <input
            type="number"
            placeholder="Workers Needed"
            className="form-input"
            value={formData.positions}
            onChange={(e) =>
              setFormData({ ...formData, positions: e.target.value })
            }
          />
          <input
            type="number"
            placeholder="Payout per Worker (₦)"
            className="form-input"
            value={formData.payout}
            onChange={(e) =>
              setFormData({ ...formData, payout: e.target.value })
            }
          />
          {/* <input
            type="text"
            placeholder="Job Cost to Create"
            className="form-input"
            value={
              formData.positions && formData.payout
                ? `₦${(Number(formData.positions) * Number(formData.payout)).toLocaleString()}`
                : ""
            }
            disabled
          /> */}
          {formData.positions && formData.payout && (
            <div
              style={{
                background: "#1a1a2e",
                border: "1px solid #333",
                borderRadius: "8px",
                padding: "12px",
                fontSize: "13px",
                color: "#ccc",
                lineHeight: "1.8",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span>
                  Job Cost ({formData.positions} workers × ₦
                  {Number(formData.payout).toLocaleString()}):
                </span>
                <span>
                  ₦
                  {(
                    Number(formData.positions) * Number(formData.payout)
                  ).toLocaleString()}
                </span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span>Platform Fee (20%):</span>
                <span>
                  ₦
                  {(
                    Number(formData.positions) *
                    Number(formData.payout) *
                    0.2
                  ).toLocaleString(undefined, {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </span>
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  color: "white",
                  fontWeight: "bold",
                  borderTop: "1px solid #444",
                  marginTop: "6px",
                  paddingTop: "6px",
                }}
              >
                <span>Total Deducted:</span>
                <span>
                  ₦
                  {(
                    Number(formData.positions) *
                    Number(formData.payout) *
                    1.2
                  ).toLocaleString(undefined, {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </span>
              </div>
            </div>
          )}
          <p className="hint">
            Your wallet balance: ₦{walletBalance.toLocaleString()}
          </p>
          <p className="hint">You can review the payment on next</p>
          <div className="required-list">
            <strong>Required Proof of Completed Job</strong>
            <p style={{ color: "#ff6b6b" }}>
              You are required to provide a proof of Job done when
              submitting....
              <br />
              should be short and complete within a set period of time. Do not
              use AI
            </p>
          </div>
        </div>

        <div className="form-column">
          <h3>Job Title</h3>
          <input
            type="text"
            placeholder="Job Title (e.g. Follow us on Instagram and Like 3 posts)"
            className="form-input"
            value={formData.title}
            onChange={(e) =>
              setFormData({ ...formData, title: e.target.value })
            }
          />
          <textarea
            placeholder="What should be done?"
            className="form-input form-textarea"
            value={formData.description}
            onChange={(e) =>
              setFormData({ ...formData, description: e.target.value })
            }
          ></textarea>
        </div>
      </div>

      <div className="form-actions">
        <button
          onClick={() => setStep(1)}
          style={{
            display: "inline-block",
            padding: "1rem 3rem",
            borderRadius: "5px",
            cursor: "pointer",
            fontWeight: "600",
            transition: " all 0.3s ease",
            border: "1px solid #496AAE",
          }}
        >
          Previous
        </button>
        <button
          style={{
            display: "inline-block",
            padding: "1rem 3rem",
            borderRadius: "5px",
            cursor: "pointer",
            fontWeight: "600",
            transition: " all 0.3s ease",
            backgroundColor: "#496AAE",
            color: "white",
          }}
          disabled={saving}
          onClick={handleSubmit}
        >
          {saving ? "Posting..." : "Post Job"}
        </button>
      </div>
    </div>
  );
}

export default PostJob;
