import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { supabase } from "../../../supabaseClient"
import { useAuth } from "../../../context/AuthContext"

function TicketDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [ticket, setTicket] = useState(null);
  const [replies, setReplies] = useState([]);
  const [replyText, setReplyText] = useState("");
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    if (user) fetchTicketData();
  }, [id]);

  const fetchTicketData = async () => {
    setLoading(true);

    const [{ data: ticketData }, { data: repliesData }] = await Promise.all([
      supabase
        .from("support_tickets")
        .select("*")
        .eq("id", id)
        .eq("user_id", user.id)
        .single(),
      supabase
        .from("ticket_replies")
        .select("*, profiles(first_name, last_name)")
        .eq("ticket_id", id)
        .order("created_at", { ascending: true }),
    ]);

    setTicket(ticketData);
    setReplies(repliesData || []);
    setLoading(false);
  };

  const handleSendReply = async () => {
    if (!replyText.trim()) return;

    setSending(true);

    const { error } = await supabase.from("ticket_replies").insert({
      ticket_id: id,
      sender_id: user.id,
      sender_role: "user",
      message: replyText.trim(),
    });

    setSending(false);

    if (error) {
      alert(error.message);
      return;
    }

    setReplyText("");
    fetchTicketData();
  };

  const getStatusColor = (status) => {
    const colors = {
      open: "#ffa94d",
      in_progress: "#3b5bdb",
      resolved: "#51cf66",
    };
    return colors[status] || "#6c757d";
  };

  if (loading)
    return <div style={{ padding: 40, textAlign: "center" }}>Loading...</div>;

  if (!ticket)
    return (
      <div style={{ padding: 40, textAlign: "center" }}>Ticket not found.</div>
    );

  return (
    <div style={{ maxWidth: 700, padding: "24px 16px" }}>
      <button
        onClick={() => navigate("/help-support")}
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          background: "none",
          border: "none",
          cursor: "pointer",
          color: "#3b5bdb",
          marginBottom: 24,
          fontSize: 14,
        }}
      >
        <ArrowLeft size={18} /> Back to Help & Support
      </button>

      <div style={{ marginBottom: 24 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 8,
          }}
        >
          <h1
            style={{
              fontSize: 22,
              fontWeight: 700,
              color: "#1a1a1a",
              margin: 0,
            }}
          >
            {ticket.subject}
          </h1>
          <span
            style={{
              padding: "4px 12px",
              borderRadius: 20,
              background: getStatusColor(ticket.status),
              color: "white",
              fontSize: 12,
              fontWeight: 600,
              textTransform: "capitalize",
            }}
          >
            {ticket.status.replace("_", " ")}
          </span>
        </div>
        <p style={{ color: "#6c757d", fontSize: 13, marginTop: 4 }}>
          {ticket.category}
        </p>
      </div>

      {/* Original message */}
      <div
        style={{
          background: "white",
          border: "1px solid #e9ecef",
          borderRadius: 8,
          padding: 16,
          marginBottom: 16,
        }}
      >
        <p style={{ fontSize: 12, color: "#6c757d", marginBottom: 8 }}>
          Your message
        </p>
        <p style={{ color: "#1a1a1a", whiteSpace: "pre-wrap" }}>
          {ticket.message}
        </p>
      </div>

      {/* Conversation thread */}
      <div
        style={{
          background: "white",
          border: "1px solid #e9ecef",
          borderRadius: 8,
          padding: 16,
          marginBottom: 16,
        }}
      >
        <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 16 }}>
          Conversation ({replies.length})
        </h3>

        {replies.length === 0 ? (
          <p style={{ color: "#6c757d", fontSize: 14 }}>
            No replies yet. We'll get back to you soon.
          </p>
        ) : (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 12,
              marginBottom: 16,
            }}
          >
            {replies.map((reply) => (
              <div
                key={reply.id}
                style={{
                  padding: 12,
                  borderRadius: 8,
                  background:
                    reply.sender_role === "admin" ? "#e7f3ff" : "#f8f9fa",
                  border:
                    reply.sender_role === "admin"
                      ? "1px solid #b8d4f0"
                      : "1px solid #e9ecef",
                  alignSelf:
                    reply.sender_role === "admin" ? "flex-start" : "flex-end",
                  maxWidth: "85%",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: 6,
                    gap: 16,
                  }}
                >
                  <p
                    style={{ fontWeight: 600, fontSize: 13, color: "#1a1a1a" }}
                  >
                    {reply.sender_role === "admin" ? "Support Team" : "You"}
                  </p>
                  <p style={{ fontSize: 11, color: "#6c757d" }}>
                    {new Date(reply.created_at).toLocaleDateString("en-NG", {
                      month: "short",
                      day: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>
                </div>
                <p
                  style={{
                    fontSize: 14,
                    color: "#1a1a1a",
                    whiteSpace: "pre-wrap",
                  }}
                >
                  {reply.message}
                </p>
              </div>
            ))}
          </div>
        )}

        {ticket.status !== "resolved" && (
          <div style={{ borderTop: "1px solid #e9ecef", paddingTop: 16 }}>
            <textarea
              value={replyText}
              onChange={(e) => setReplyText(e.target.value)}
              placeholder="Type your reply..."
              rows={3}
              style={{
                width: "100%",
                padding: 10,
                border: "1px solid #dee2e6",
                borderRadius: 8,
                fontSize: 14,
                marginBottom: 8,
                boxSizing: "border-box",
                resize: "vertical",
              }}
            />
            <button
              onClick={handleSendReply}
              disabled={sending || !replyText.trim()}
              style={{
                padding: "10px 24px",
                background: "#3b5bdb",
                color: "white",
                border: "none",
                borderRadius: 8,
                fontWeight: 600,
                cursor: "pointer",
                opacity: sending || !replyText.trim() ? 0.6 : 1,
              }}
            >
              {sending ? "Sending..." : "Send Reply"}
            </button>
          </div>
        )}

        {ticket.status === "resolved" && (
          <p
            style={{
              color: "#51cf66",
              fontWeight: 600,
              fontSize: 14,
              marginTop: 8,
            }}
          >
            This ticket has been resolved. Open a new ticket if you need further
            help.
          </p>
        )}
      </div>
    </div>
  );
}

export default TicketDetail;
