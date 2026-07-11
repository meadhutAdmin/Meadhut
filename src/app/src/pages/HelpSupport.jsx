import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ChevronDown, Mail, Phone, MessageSquare } from "lucide-react";
import { supabase } from "../../../supabaseClient";
import { useAuth } from "../../../context/AuthContext";
import "../styles/HelpSupport.css";
import { toast } from "react-toastify";
import { FaFacebookSquare } from "react-icons/fa";
import { AiFillTikTok } from "react-icons/ai";
import { BiLogoGmail } from "react-icons/bi";
import { IoLogoWhatsapp } from "react-icons/io";

function HelpSupport() {
  const { user } = useAuth();
  const [expandedFaq, setExpandedFaq] = useState(null);
  const [formData, setFormData] = useState({
    category: "",
    subject: "",
    message: "",
  });
  const [saving, setSaving] = useState(false);
  const [myTickets, setMyTickets] = useState([]);

  useEffect(() => {
    if (user) fetchMyTickets();
  }, [user]);

  const fetchMyTickets = async () => {
    const { data } = await supabase
      .from("support_tickets")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false });

    setMyTickets(data || []);
  };

  const faqs = [
    {
      id: 1,
      question: "What is MeadHut?",
      answer:
        "MeadHut is a platform connecting workers with employers for various micro-tasks.",
    },
    {
      id: 2,
      question: "How do I keep my account secure?",
      answer:
        "Use a strong password, enable 2FA, and never share your credentials.",
    },
    {
      id: 3,
      question: "How do I find my jobs?",
      answer: "Go to Jobs & Tasks section to browse and manage your jobs.",
    },
    {
      id: 4,
      question: "Are there fees on deposits?",
      answer: "No deposit fees. Withdrawals may have a small service charge.",
    },
    {
      id: 5,
      question: "Why can't I perform jobs?",
      answer:
        "Complete your profile and verify your account to access all jobs.",
    },
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (
      !formData.category ||
      !formData.subject.trim() ||
      !formData.message.trim()
    ) {
      toast.warn("Please fill in all fields", { position: "top-center" });
      return;
    }
    setSaving(true);

    const { error } = await supabase.from("support_tickets").insert({
      user_id: user.id,
      category: formData.category,
      subject: formData.subject,
      message: formData.message,
    });

    setSaving(false);

    if (error) {
      toast.error(error.message);
      return;
    }
    toast.success("Support ticket submitted! We'll get back to you soon");
    setFormData({ category: "", subject: "", message: "" });
  };

  return (
    <div className="help-support">
      <div className="header">
        <h1 style={{ color: "#496AAE" }}>Help & Support</h1>
      </div>

      <div className="help-container">
        <div style={{ maxWidth: "100%" }}>
          <img
            src="/customer-service-executive.svg"
            alt="custumer service ilustration"
          />
        </div>
        <div className="faq-section">
          <h3 style={{ color: "#496AAE", fontWeight: "bold" }}>
            Frequently Asked Questions (FAQs)
          </h3>
          <div className="faq-list">
            {faqs.map((faq) => (
              <div
                key={faq.id}
                className={`faq-item ${expandedFaq === faq.id ? "expanded" : ""}`}
              >
                <button
                  className="faq-question"
                  onClick={() =>
                    setExpandedFaq(expandedFaq === faq.id ? null : faq.id)
                  }
                >
                  <span>{faq.question}</span>
                  <ChevronDown size={18} />
                </button>
                {expandedFaq === faq.id && (
                  <div className="faq-answer">{faq.answer}</div>
                )}
              </div>
            ))}
          </div>
          <Link
            to="/faq"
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
          >
            View All FAQs
          </Link>
        </div>

        <div className="support-section">
          <h3 style={{ color: "#496AAE", fontWeight: "bold" }}>
            How can we assist you?
          </h3>

          <div className="contact-box">
            <div className="contact-item">
              <div>
                <p
                  className="contact-desc"
                  style={{ color: "black", fontWeight: "bold" }}
                >
                  If you need further assistance you can reach out to us
                  directly via email or phone.
                </p>
                <p className="contact-phone" style={{ fontWeight: "bold" }}>
                  +234 810 419 8761
                </p>
                {/* <p className="contact-phone" style={{ fontWeight: "bold" }}>
                  +234 012 345 6789
                </p> */}
              </div>
            </div>
            <div className="social-links" style={{ color: "#496AAE" }}>
              <a href="mailto:adekunle.alf@gmail.com">
                <BiLogoGmail size={20} color="red" />: adekunle.alf@gmail.com
              </a>
              <a href="https://www.facebook.com/share/19AvD6H7kE/">
                <FaFacebookSquare size={20} />
                :meadhut.com
              </a>
              <a href="https://chat.whatsapp.com/DDuTtJYugnzDneBgUtsGi9">
                <IoLogoWhatsapp size={20} color="#25D366" />
                :MeadHut Official Whatsapp Group
              </a>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="support-form">
            <h3 style={{ color: "#496AAE", fontWeight: "bold" }}>
              Submit a Support Ticket
            </h3>
            <select
              className="form-input"
              value={formData.category}
              onChange={(e) =>
                setFormData({ ...formData, category: e.target.value })
              }
            >
              <option value="">Select Category</option>
              <option value="account">Account Issues</option>
              <option value="payment">Payment Issues</option>
              <option value="jobs">Job Related</option>
            </select>
            <input
              type="text"
              placeholder="Enter Subject"
              className="form-input"
              value={formData.subject}
              onChange={(e) =>
                setFormData({ ...formData, subject: e.target.value })
              }
            />
            <textarea
              placeholder="Describe your issue here..."
              className="form-input form-textarea"
              rows="5"
              value={formData.message}
              onChange={(e) =>
                setFormData({ ...formData, message: e.target.value })
              }
            />
            <button type="submit" className="btn-primary" disabled={saving}>
              {saving ? "Submitting...." : "Submit Ticket"}
            </button>
          </form>
          {myTickets.length > 0 && (
            <div style={{ marginBottom: 32, marginTop: 32 }}>
              <h3
                style={{
                  fontSize: 18,
                  marginBottom: 12,
                  color: "#496AAE",
                  fontWeight: "bold",
                }}
              >
                My Tickets
              </h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {myTickets.map((ticket) => (
                  <Link
                    key={ticket.id}
                    to={`/ticket/${ticket.id}`}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      padding: "12px 16px",
                      background: "white",
                      border: "1px solid #e9ecef",
                      borderRadius: 8,
                      textDecoration: "none",
                      color: "#1a1a1a",
                    }}
                  >
                    <div>
                      <p style={{ fontWeight: 600, fontSize: 14 }}>
                        {ticket.subject}
                      </p>
                      <p style={{ fontSize: 12, color: "#6c757d" }}>
                        {ticket.category}
                      </p>
                    </div>
                    <span
                      style={{
                        padding: "4px 10px",
                        borderRadius: 20,
                        fontSize: 11,
                        fontWeight: 600,
                        color: "white",
                        background:
                          ticket.status === "resolved"
                            ? "#51cf66"
                            : ticket.status === "in_progress"
                              ? "#3b5bdb"
                              : "#ffa94d",
                        textTransform: "capitalize",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {ticket.status.replace("_", " ")}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default HelpSupport;
