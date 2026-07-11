import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Plus, Eye, Edit, ReceiptJapaneseYen } from "lucide-react";
import { useAuth } from "../../../context/AuthContext";
import { supabase } from "../../../supabaseClient";
import "../styles/JobsAndTasks.css";
import { toast } from "react-toastify";
import { BsBriefcaseFill } from "react-icons/bs";
import { RiUserSettingsFill } from "react-icons/ri";

function JobsAndTasks() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState("posted");
  const [jobs, setJobs] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedJob, setExpandedJob] = useState(null);
  const [submissions, setSubmissions] = useState([]);

  useEffect(() => {
    if (user) {
      fetchData();
    }
  }, [user]);

  const fetchData = async () => {
    setLoading(true);
    const { data: jobsData } = await supabase
      .from("jobs")
      .select("*")
      .eq("poster_id", user.id)
      .order("created_at", { ascending: false });
    setJobs(jobsData || []);

    const { data: tasksData } = await supabase
      .from("task_submissions")
      .select("*, jobs(title, payout_per_worker)")
      .eq("worker_id", user.id)
      .order("submitted_at", { ascending: false });
    setTasks(tasksData || []);

    setLoading(false);
  };

  const viewSubmissions = async (jobId) => {
    if (expandedJob === jobId) {
      setExpandedJob(null);
      return;
    }
    setExpandedJob(jobId);
    const { data } = await supabase
      .from("task_submissions")
      .select(
        "*, profiles(first_name, last_name, username), task_proof_files(file_url)",
      )
      .eq("job_id", jobId)
      .order("submitted_at", { ascending: false });
    setSubmissions(data || []);
  };

  const handleApprove = async (submissionId, jobId) => {
    if (!confirm("Approve this submission and pay the worker")) return;

    const { error } = await supabase.rpc("approve_submission", {
      p_submission_id: submissionId,
      p_job_id: jobId,
    });
    if (error) {
      toast.error(error.message);
      return;
    }
    toast.success("Approved and worker paid!");
    viewSubmissions(jobId);
    fetchData();
  };

  const handleReject = async (submissionId) => {
    if (!confirm("Reject this submission?")) return;

    const { error } = await supabase
      .from("task_submissions")
      .update({ status: "rejected", reviewed_at: new Date().toISOString() })
      .eq("id", submissionId);

    if (error) {
      toast.error(error.message);
      return;
    }

    toast.success("Submission rejected.");
    setSubmissions((prev) =>
      prev.map((s) =>
        s.id == submissionId ? { ...s, status: "rejected" } : s,
      ),
    );
  };
  const handleTogglePause = async (job) => {
    const newStatus = job.status === "active" ? "paused" : "active";
    const { error } = await supabase
      .from("jobs")
      .update({ status: newStatus })
      .eq("id", job.id)
      .eq("poster_id", user.id);

    if (error) {
      toast.error(error.message);
      return;
    }

    setJobs((prev) =>
      prev.map((j) => (j.id === job.id ? { ...j, status: newStatus } : j)),
    );
  };

  const getStatusColor = (status) => {
    const colors = {
      active: "#51cf66",
      pending: "#ffa94d",
      paused: "#ffa94d",
      done: "#6c757d",
      satisfied: "#51cf66",
      rejected: "#ff6b6b",
    };
    return colors[status] || "#6c757d";
  };

  return (
    <div className="jobs-tasks">
      <div className="header">
        <h1 style={{ color: "#496AAE" }}>Jobs & Tasks</h1>
      </div>

      <div className="action-buttons">
        <Link to="/post-job" className="btn-primary">
          <BsBriefcaseFill size={20} color="white" />
          Post a Job
        </Link>
        <Link to="/browse-jobs" className="btn-secondary">
          <RiUserSettingsFill size={20} color="#496AAE" />
          Browse Jobs
        </Link>
        {/* <button className="btn-outline">
          <Edit size={20} />
          My Jobs (Draft)
        </button> */}
      </div>

      <div className="tabs" style={{ color: "#496AAE" }}>
        <button
          className={`tab ${activeTab === "posted" ? "active" : ""}`}
          onClick={() => setActiveTab("posted")}
        >
          Jobs I Posted
        </button>
        <button
          className={`tab ${activeTab === "completed" ? "active" : ""}`}
          onClick={() => setActiveTab("completed")}
        >
          Tasks I Completed
        </button>
      </div>

      {activeTab === "posted" && (
        <div className="table-section">
          <table className="data-table">
            <thead>
              <tr>
                <th>Job Title</th>
                <th>Status</th>
                <th>Payout</th>
                <th>Job Cost</th>
                <th>Created</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td
                    colSpan="6"
                    style={{ padding: "20px", textAlign: "center" }}
                  >
                    Loading...
                  </td>
                </tr>
              ) : jobs.length === 0 ? (
                <tr>
                  <td
                    colSpan="6"
                    style={{ padding: "20px", textAlign: "center" }}
                  >
                    You haven't posted any jobs yet.
                  </td>
                </tr>
              ) : (
                jobs.map((job) => (
                  <React.Fragment key={job.id}>
                    <tr>
                      <td data-label="Job Title" style={{ color: "#496AAE" }}>
                        {job.title}
                      </td>
                      <td data-label="Status">
                        <span
                          className="status-badge"
                          style={{
                            backgroundColor: getStatusColor(job.status),
                          }}
                        >
                          {job.status.charAt(0).toUpperCase() +
                            job.status.slice(1)}
                        </span>
                      </td>
                      <td data-label="Payout" style={{ color: "#496AAE" }}>
                        ₦{Number(job.payout_per_worker).toLocaleString()}
                      </td>
                      <td data-label="Job Cost" style={{ color: "#496AAE" }}>
                        ₦{Number(job.total_cost).toLocaleString()}
                      </td>
                      <td data-label="Created">
                        {new Date(job.created_at).toLocaleDateString("en-NG", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </td>
                      <td data-label="Actions">
                        <button
                          className="action-link"
                          onClick={() => viewSubmissions(job.id)}
                        >
                          {expandedJob === job.id ? "Hide" : "View"} Submissions
                          ({job.filled_positions}/{job.available_positions})
                        </button>
                        {job.status === "active" && (
                          <button
                            className="action-link"
                            style={{ color: "#ffa94d", marginLeft: 8 }}
                            onClick={() => handleTogglePause(job)}
                          >
                            Pause
                          </button>
                        )}
                        {job.status === "paused" && (
                          <button
                            className="action-link"
                            style={{ color: "#51cf66", marginLeft: 8 }}
                            onClick={() => handleTogglePause(job)}
                          >
                            Resume
                          </button>
                        )}
                      </td>
                    </tr>
                    {expandedJob === job.id && (
                      <tr>
                        <td colSpan="6" style={{ padding: 0 }}>
                          <div
                            style={{ padding: "16px", background: "#f8f9fa" }}
                          >
                            {submissions.length === 0 ? (
                              <p style={{ color: "#6c757d" }}>
                                No submissions yet.
                              </p>
                            ) : (
                              submissions.map((sub) => (
                                <div
                                  key={sub.id}
                                  style={{
                                    background: "white",
                                    padding: "12px",
                                    borderRadius: "8px",
                                    marginBottom: "8px",
                                    border: "1px solid #e9ecef",
                                  }}
                                >
                                  <p>
                                    <strong>
                                      {sub.profiles?.first_name}{" "}
                                      {sub.profiles?.last_name}
                                    </strong>{" "}
                                    {sub.profiles?.username &&
                                      `(${sub.profiles.username})`}
                                  </p>
                                  <p
                                    style={{
                                      color: "#6c757d",
                                      fontSize: "14px",
                                    }}
                                  >
                                    {sub.proof_text}
                                  </p>
                                  <div
                                    style={{
                                      display: "flex",
                                      gap: "8px",
                                      flexWrap: "wrap",
                                      margin: "8px 0",
                                    }}
                                  >
                                    {sub.task_proof_files?.map((file, idx) => (
                                      <ProofImage
                                        key={idx}
                                        path={file.file_url}
                                      />
                                    ))}
                                  </div>
                                  <div
                                    style={{
                                      display: "flex",
                                      alignItems: "center",
                                      gap: "12px",
                                    }}
                                  >
                                    <span
                                      className="status-badge"
                                      style={{
                                        backgroundColor: getStatusColor(
                                          sub.status,
                                        ),
                                      }}
                                    >
                                      {sub.status}
                                    </span>
                                    {sub.status === "pending" && (
                                      <>
                                        <button
                                          className="action-link"
                                          onClick={() =>
                                            handleApprove(sub.id, job.id)
                                          }
                                        >
                                          Approve & Pay
                                        </button>
                                        <button
                                          className="action-link"
                                          style={{ color: "#ff6b6b" }}
                                          onClick={() => handleReject(sub.id)}
                                        >
                                          Reject
                                        </button>
                                      </>
                                    )}
                                  </div>
                                </div>
                              ))
                            )}
                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === "completed" && (
        <div className="table-section">
          <table className="data-table">
            <thead>
              <tr>
                <th>Task Title</th>
                <th>Payout</th>
                <th>Submitted</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td
                    colSpan="4"
                    style={{ padding: "20px", textAlign: "center" }}
                  >
                    Loading...
                  </td>
                </tr>
              ) : tasks.length === 0 ? (
                <tr>
                  <td
                    colSpan="4"
                    style={{ padding: "20px", textAlign: "center" }}
                  >
                    You haven't completed any tasks yet.
                  </td>
                </tr>
              ) : (
                tasks.map((task) => (
                  <tr key={task.id}>
                    <td style={{ color: "#496AAE" }}>
                      {task.jobs?.title || "Job no longer available"}
                    </td>
                    <td style={{ color: "#496AAE" }}>
                      ₦
                      {Number(
                        task.jobs?.payout_per_worker || 0,
                      ).toLocaleString()}
                    </td>
                    <td>
                      {new Date(task.submitted_at).toLocaleDateString("en-NG", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </td>
                    <td>
                      <span
                        className="status-badge"
                        style={{ backgroundColor: getStatusColor(task.status) }}
                      >
                        {task.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
function ProofImage({ path }) {
  const [signedUrl, setSignedUrl] = useState(null);

  useEffect(() => {
    const getUrl = async () => {
      const { data } = await supabase.storage
        .from("proof-uploads")
        .createSignedUrl(path, 3600);
      setSignedUrl(data?.signedUrl || null);
    };
    getUrl();
  }, [path]);

  if (!signedUrl)
    return (
      <div
        style={{
          width: "80px",
          height: "80px",
          background: "#e9ecef",
          borderRadius: "6px",
        }}
      />
    );

  return (
    <a href={signedUrl} target="_blank" rel="noopener noreferrer">
      <img
        src={signedUrl}
        alt="proof"
        style={{
          width: "80px",
          height: "80px",
          objectFit: "cover",
          borderRadius: "6px",
        }}
      />
    </a>
  );
}
export default JobsAndTasks;
