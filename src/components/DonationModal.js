import React, { useState } from "react";
import "../App.css";

function DonationModal({ ngo, onClose }) {
  const [amount, setAmount] = useState("");
  const [donorType, setDonorType] = useState("indian");

  const handleDonate = () => {
    if (!amount) return alert("Please enter an amount");
    alert(`You donated ₹${amount} to ${ngo.name}`);
    setAmount("");
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal donation-modal">
        <button onClick={onClose} className="donation-modal-close">
          &times;
        </button>
        <h2 className="modal-title">Donate to {ngo.name}</h2>
        <div className="donation-type-toggle">
          <button
            className={
              donorType === "indian"
                ? "donation-type-btn active"
                : "donation-type-btn"
            }
            onClick={() => setDonorType("indian")}
          >
            Indian Citizen
          </button>
          <button
            className={
              donorType === "foreign"
                ? "donation-type-btn active"
                : "donation-type-btn"
            }
            onClick={() => setDonorType("foreign")}
          >
            Foreign Citizen
          </button>
        </div>
        <input
          type="number"
          value={amount}
          placeholder="Enter amount"
          className="modal-input"
          onChange={(e) => setAmount(e.target.value)}
        />
        {donorType === "indian" ? (
          <div className="donation-form-fields">
            <input
              type="text"
              placeholder="Full Name"
              className="modal-input"
            />
            <input
              type="email"
              placeholder="Email Address"
              className="modal-input"
            />
            <input
              type="tel"
              placeholder="Phone Number"
              className="modal-input"
            />
            <input
              type="text"
              placeholder="PAN Number (for tax benefits)"
              className="modal-input"
            />
          </div>
        ) : (
          <div className="donation-form-fields">
            <input
              type="text"
              placeholder="Full Name"
              className="modal-input"
            />
            <input
              type="email"
              placeholder="Email Address"
              className="modal-input"
            />
            <input
              type="tel"
              placeholder="Phone Number"
              className="modal-input"
            />
            <input
              type="text"
              placeholder="Passport Number"
              className="modal-input"
            />
          </div>
        )}
        <div className="modal-actions">
          <button className="button" onClick={handleDonate}>
            Proceed to Pay ₹{amount || 0}
          </button>
          <button className="button button-secondary" onClick={onClose}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

export default DonationModal;
