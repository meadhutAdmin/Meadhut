import React, { useState } from "react";
import { X } from "lucide-react";
import "./Modal.css";
import { toast } from "react-toastify";

function FilterTransactionModal({ onClose }) {
  const [filters, setFilters] = useState({
    type: "All Types",
    dateRange: "Last 30 Days",
    statuses: [],
  });

  const toggleStatus = (status) => {
    const newStatuses = filters.statuses.includes(status)
      ? filters.statuses.filter((s) => s !== status)
      : [...filters.statuses, status];
    setFilters({ ...filters, statuses: newStatuses });
  };

  const handleApplyFilter = () => {
    toast.success("Filter applied!");
    onClose();
  };

  const handleReset = () => {
    setFilters({ type: "All Types", dateRange: "Last 30 Days", statuses: [] });
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <div className="modal-header">
          <h2>Filter Transaction</h2>
          <button className="close-btn" onClick={onClose}>
            <X size={24} />
          </button>
        </div>

        <div className="modal-body">
          <div className="filter-group">
            <label>Transaction Type</label>
            <select
              className="form-input"
              value={filters.type}
              onChange={(e) => setFilters({ ...filters, type: e.target.value })}
            >
              <option>All Types</option>
              <option>Deposit</option>
              <option>Withdrawal</option>
              <option>Transfer</option>
            </select>
          </div>

          <div className="filter-group">
            <label>Data Range</label>
            <select
              className="form-input"
              value={filters.dateRange}
              onChange={(e) =>
                setFilters({ ...filters, dateRange: e.target.value })
              }
            >
              <option>Last 30 Days</option>
              <option>Last 7 Days</option>
              <option>Last 90 Days</option>
              <option>All Time</option>
            </select>
          </div>

          <div className="filter-group">
            <label>Transaction Status</label>
            <div className="status-buttons">
              <button
                className={`status-btn ${filters.statuses.includes("Successful") ? "active" : ""}`}
                onClick={() => toggleStatus("Successful")}
                style={{
                  backgroundColor: filters.statuses.includes("Successful")
                    ? "#51cf66"
                    : "#e9ecef",
                }}
              >
                Successful
              </button>
              <button
                className={`status-btn ${filters.statuses.includes("Pending") ? "active" : ""}`}
                onClick={() => toggleStatus("Pending")}
                style={{
                  backgroundColor: filters.statuses.includes("Pending")
                    ? "#ffa94d"
                    : "#e9ecef",
                }}
              >
                Pending
              </button>
              <button
                className={`status-btn ${filters.statuses.includes("Failed") ? "active" : ""}`}
                onClick={() => toggleStatus("Failed")}
                style={{
                  backgroundColor: filters.statuses.includes("Failed")
                    ? "#ff6b6b"
                    : "#e9ecef",
                }}
              >
                Failed
              </button>
            </div>
          </div>

          <div
            className="modal-actions"
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <button
              type="button"
              onClick={handleReset}
              style={{
                border: "1px solid grey",
                display: "inline-block",
                padding: "1rem 1.5rem",
                borderRadius: "5px",
                cursor: "pointer",
                fontWeight: "600",
                transition: " all 0.3s ease",
                color: "grey",
              }}
            >
              Reset
            </button>
            <button
              type="button"
              onClick={handleApplyFilter}
              style={{
                display: "inline-block",
                padding: "1rem 1.5rem",
                borderRadius: "5px",
                cursor: "pointer",
                fontWeight: "600",
                transition: " all 0.3s ease",
                backgroundColor: "#496AAE",
                color: "white",
              }}
            >
              Apply Filter
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FilterTransactionModal;
