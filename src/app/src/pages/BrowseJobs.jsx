import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Search } from "lucide-react";
import { supabase } from "../../../supabaseClient";
import { useAuth } from "../../../context/AuthContext";
import "../styles/BrowseJobs.css";

function BrowseJobs() {
  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState("");
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState("newest");
  const filteredJobs = jobs.filter(
    (job) =>
      job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.category.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  useEffect(() => {
    if (user) fetchJobs();
  }, [sortBy, user]);

  // const fetchJobs = async () => {
  //   setLoading(true);

  //   let query = supabase.from("jobs").select("*").eq("status", "active");

  //   if (sortBy === "newest") {
  //     query = query.order("created_at", { ascending: false });
  //   } else if (sortBy === "highest") {
  //     query = query.order("payout_per_worker", { ascending: false });
  //   }

  //   const { data, error } = await query;

  //   setJobs(data || []);
  //   setLoading(false);
  // };
  const fetchJobs = async () => {
    setLoading(true);

    // Get jobs user has already submitted to
    const { data: mySubmissions } = await supabase
      .from("task_submissions")
      .select("job_id")
      .eq("worker_id", user.id);

    const submittedJobIds = (mySubmissions || []).map((s) => s.job_id);

    let query = supabase
      .from("jobs")
      .select("*")
      .eq("status", "active")
      .neq("poster_id", user.id); // exclude own jobs

    if (submittedJobIds.length > 0) {
      query = query.not("id", "in", `(${submittedJobIds.join(",")})`); // exclude already submitted
    }

    if (sortBy === "newest") {
      query = query.order("created_at", { ascending: false });
    } else if (sortBy === "highest") {
      query = query.order("payout_per_worker", { ascending: false });
    }

    const { data } = await query;
    setJobs(data || []);
    setLoading(false);
  };

  const getStatusColor = (status) => {
    const colors = {
      active: "#51cf66",
      paused: "#ffa94d",
      done: "#6c757d",
    };
    return colors[status] || "#6c757d";
  };

  return (
    <div className="browse-jobs">
      <div className="header">
        <h2>Browse available jobs and choose tasks that match your skills.</h2>
      </div>

      <div className="filters">
        <div className="search-box">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search transactions..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <select
          className="filter-select"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="relevant">Most Relevant</option>
          <option value="newest">Newest</option>
          <option value="highest">Highest Paying</option>
        </select>
      </div>

      <div className="jobs-grid">
        {loading ? (
          <p style={{ padding: "24px", color: "#6c757d" }}>Loading jobs...</p>
        ) : (
          filteredJobs.map((job) => (
            <Link
              key={job.id}
              to={`/job-details/${job.id}`}
              className="job-card"
            >
              <div className="job-header">
                <h4>{job.title}</h4>
                <span
                  className="job-status"
                  style={{ backgroundColor: getStatusColor(job.status) }}
                >
                  {job.status.charAt(0).toUpperCase() + job.status.slice(1)}
                </span>
              </div>
              <div className="job-info">
                <div>₦{Number(job.payout_per_worker).toLocaleString()}</div>
                <div className="job-duration">
                  🕒 {job.filled_positions}/{job.available_positions} filled
                </div>
              </div>
              <button className="view-details-btn">View Details</button>
            </Link>
          ))
        )}
      </div>
    </div>
  );
}

export default BrowseJobs;
