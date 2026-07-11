import React, { useState, useEffect } from "react";
import { ArrowLeft, Upload } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { supabase } from "../../../supabaseClient";
import { useAuth } from "../../../context/AuthContext";
import "../styles/JobDetails.css";
import { toast } from "react-toastify";

function JobDetails() {
  const { user } = useAuth();
  const { id } = useParams();
  const navigate = useNavigate();

  const [job, setJob] = useState(null);
  const [employer, setEmployer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [proofFiles, setProofFiles] = useState([null, null, null]);
  const [proofText, setProofText] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [mySubmission, setMySubmission] = useState(null);

  useEffect(() => {
    fetchJobDetails();
  }, [id]);

  const fetchJobDetails = async () => {
    setLoading(true);
    // Fetch job details from Supabase
    const { data: jobData } = await supabase
      .from("jobs")
      .select("*")
      .eq("id", id)
      .single();

    setJob(jobData);

    if (jobData) {
      const { data: employerData } = await supabase
        .from("profiles")
        .select("first_name, last_name, username")
        .eq("id", jobData.poster_id)
        .maybeSingle();
      setEmployer(employerData);

      const { data: submissionData } = await supabase
        .from("task_submissions")
        .select("*")
        .eq("job_id", id)
        .eq("worker_id", user.id)
        .maybeSingle();
      setMySubmission(submissionData);
    }

    setLoading(false);
  };

  const handleFileChange = (index, e) => {
    const newFiles = [...proofFiles];
    newFiles[index] = e.target.files[0];
    setProofFiles(newFiles);
  };

  const handleSubmitProof = async (e) => {
    e.preventDefault();
    const filesToUpload = proofFiles.filter(Boolean);
    if (filesToUpload.length === 0) {
      toast.error("Please upload at least one proof file.");
      return;
    }
    setSubmitting(true);

    // 1 CREATE THE SUBMISSION ROW FIRST
    const { data: submission, error: submissionError } = await supabase
      .from("task_submissions")
      .insert({
        job_id: job.id,
        worker_id: user.id,
        proof_text: proofText,
        status: "pending",
      })
      .select()
      .single();

    if (submissionError) {
      setSubmitting(false);
      toast.error(
        "Failed to submit proof. Please try again.: " + submissionError.message,
      );
      return;
    }

    // 2 UPLOAD EACH FILES TO STORAGE AND LINK IT
    for (const file of filesToUpload) {
      const filePath = `${user.id}/${submission.id}/${file.name}`;
      const { error: uploadError } = await supabase.storage
        .from("proof-uploads")
        .upload(filePath, file);
      if (uploadError) {
        toast.error(
          "Failed to upload file: " +
            file.name +
            ". Error: " +
            uploadError.message,
        );
        continue; // Continue with the next file
      }

      const { data: urlData } = await supabase.storage
        .from("proof-uploads")
        .getPublicUrl(filePath);

      await supabase.from("task_proof_files").insert({
        submission_id: submission.id,
        file_url: filePath,
      });
    }

    setSubmitting(false);
    toast.success(
      "Proof submitted successfully!, awaiting review from the employer.",
    );
    fetchJobDetails(); // Refresh job details to reflect the new submission
  };

  if (loading) {
    return (
      <div style={{ padding: "40px", textAlign: "center" }}>
        <p>Loading job details...</p>
      </div>
    );

    if (!job) {
      return (
        <div style={{ padding: "40px", textAlign: "center" }}>
          <p>Job not found.</p>
        </div>
      );
    }
  }
  const isOwnJob = job && user && job.poster_id === user.id;
  const isJobFull =
    job &&
    (job.status === "done" ||
      job.status === "paused" ||
      job.filled_positions >= job.available_positions);
  return (
    <div className="job-details">
      <button className="back-btn" onClick={() => navigate(-1)}>
        <ArrowLeft size={20} />
      </button>

      <h1 style={{ color: "#496AAE" }}>Job Details</h1>
      <p className="subtitle" style={{ color: "black" }}>
        Browse available jobs and choose tasks that match your skills.
      </p>

      <div className="job-details-grid">
        <div className="job-main">
          <div className="job-summary">
            <h2>Job Summary</h2>
            <div className="summary-item">
              <span>Job Title:</span>
              <span>{job.title}</span>
            </div>
            <div className="summary-item">
              <span>Job ID:</span>
              <span>{job.id.slice(0, 12)}</span>
            </div>
            <div className="summary-item">
              <span>Category:</span>
              <span>{job.category}</span>
            </div>
            <div className="summary-item">
              <span>Completed:</span>
              <span>
                {job.filled_positions} / {job.available_positions}
              </span>
            </div>
            <div className="summary-item">
              <span>Amount:</span>
              <span>₦{Number(job.payout_per_worker).toLocaleString()}</span>
            </div>
            <div className="summary-item">
              <span>Employer:</span>
              <span>
                {employer
                  ? `${employer.first_name || ""} ${employer.last_name || ""}`.trim() ||
                    employer.username
                  : "Unknown"}
              </span>
            </div>
          </div>

          <div className="job-description">
            <h1>{job.title}</h1>

            <div className="important-notice">
              <h4>
                <strong>What is expected from workers?</strong>
              </h4>
              <p style={{ whiteSpace: "pre-wrap" }}>{job.description}</p>
            </div>

            {/* <p className="link-text">https://taskkart.com</p> */}
          </div>

          <div className="proof-section">
            {isOwnJob ? (
              <div
                style={{
                  padding: "16px",
                  background: "#e7f3ff",
                  borderRadius: "8px",
                }}
              >
                <p>
                  <strong>This is your own job posting.</strong>
                </p>
                <p>You can't submit proof for a job you created.</p>
              </div>
            ) : isJobFull ? (
              <div
                style={{
                  padding: "16px",
                  background: "#f8f9fa",
                  borderRadius: "8px",
                }}
              >
                <p>
                  <strong>This job is no longer accepting submissions.</strong>
                </p>
                <p>All positions have been filled.</p>
              </div>
            ) : mySubmission ? (
              <div
                style={{
                  padding: "16px",
                  background: "#fff3e0",
                  borderRadius: "8px",
                }}
              >
                <p>
                  <strong>You've already submitted proof for this job.</strong>
                </p>
                <p>
                  Status:{" "}
                  <span style={{ textTransform: "capitalize" }}>
                    {mySubmission.status}
                  </span>
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmitProof}>
                <h3>Required proof that task was finished</h3>
                <p>Send screenshots of Success Message of the task.</p>
                <p className="warning">
                  (IMPORTANT NOTICE MAKE SURE YOUR SCREENSHOTS ACCURATE AND NOT
                  FAKE)
                </p>
                {/* <div className="file-upload">
                  <Upload size={24} />
                  <p>Insert Image / files</p>
                </div> */}

                <div className="proof-text">
                  <textarea
                    className="proof-editor"
                    placeholder="Enter any additional information about the proof..."
                    value={proofText}
                    onChange={(e) => setProofText(e.target.value)}
                  ></textarea>
                </div>

                <div className="file-inputs">
                  <div className="file-group">
                    <label>Upload 1st proof</label>
                    <input
                      type="file"
                      onChange={(e) => handleFileChange(0, e)}
                    />
                    <span>
                      {proofFiles[0] ? "✓ File chosen" : "No file chosen"}
                    </span>
                  </div>
                  <div className="file-group">
                    <label>Upload 2nd proof</label>
                    <input
                      type="file"
                      onChange={(e) => handleFileChange(1, e)}
                    />
                    <span>
                      {proofFiles[1] ? "✓ File chosen" : "No file chosen"}
                    </span>
                  </div>
                  <div className="file-group">
                    <label>Upload 3rd proof</label>
                    <input
                      type="file"
                      onChange={(e) => handleFileChange(2, e)}
                    />
                    <span>
                      {proofFiles[2] ? "✓ File chosen" : "No file chosen"}
                    </span>
                  </div>
                </div>

                <button
                  type="submit"
                  className="btn-submit"
                  disabled={submitting}
                >
                  {submitting ? "Submitting..." : "Submit Proof"}
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="job-sidebar">
          <div className="job-status">
            <span className="status-badge active">
              The job is currently in progress.
            </span>
          </div>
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
          >
            Post a Job
          </button>
        </div>
      </div>
    </div>
  );
}

export default JobDetails;
