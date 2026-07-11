import React, { useState } from 'react';
import { X } from 'lucide-react';
import './Modal.css';
import { toast } from 'react-toastify';

function TransferModal({ onClose }) {
  const [formData, setFormData] = useState({
    from: 'Task Earnings',
    to: 'Work Funds',
    amount: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success(`Transfer of ₦${formData.amount} initiated!`);
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <div className="modal-header">
          <h2>Transfer Funds</h2>
          <button className="close-btn" onClick={onClose}>
            <X size={24} />
          </button>
        </div>

        <div className="modal-body">
          <form onSubmit={handleSubmit}>
            <label>From Account</label>
            <select 
              className="form-input"
              value={formData.from}
              onChange={(e) => setFormData({...formData, from: e.target.value})}
            >
              <option>Task Earnings • ₦ 10,000.00</option>
            </select>

            <label>To Account</label>
            <select 
              className="form-input"
              value={formData.to}
              onChange={(e) => setFormData({...formData, to: e.target.value})}
            >
              <option>Work Funds • ₦ 10,000.00</option>
            </select>

            <label>Amount</label>
            <input 
              type="text"
              placeholder="₦ Enter amount"
              value={formData.amount}
              onChange={(e) => setFormData({...formData, amount: e.target.value})}
              className="amount-input"
            />

            <div className="modal-actions">
              <button type="button" className="btn-secondary" onClick={onClose}>
                Cancel
              </button>
              <button type="submit" className="btn-primary">
                Transfer
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default TransferModal;
