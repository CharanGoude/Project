import React, { useState } from "react";
import Sidebar from "../Sidebar";


function DonorDashboard({ ngos, donations, setDonations, onLogout, onViewNgo, onDonateClick }) {
  const [activePage, setActivePage] = useState("dashboard");

  // Custom handler for sidebar selection
  const handleSidebarSelect = (page) => {
    if (page === "logout") {
      if (typeof onLogout === 'function') onLogout();
    } else {
      setActivePage(page);
    }
  };

  const menu = [
    { label: "Dashboard", page: "dashboard", icon: "🏠" },
    { label: "My Donations", page: "donations", icon: "💰" },
    { label: "Profile", page: "profile", icon: "👤" },
    { label: "Logout", page: "logout", icon: "🚪" },
  ];

  return (
    <div className="dashboard-layout donor-dashboard">
  <Sidebar menu={menu} onSelect={handleSidebarSelect} />
      <div className="dashboard-content">
        <div className="donor-header">
          <div className="donor-header-title">Support a Cause</div>
          <div className="donor-header-tagline">Browse our verified NGOs and make a transparent donation today.</div>
        </div>
        {activePage === "dashboard" && (
          <div className="donor-ngos-grid">
            {ngos.map((ngo) => (
              <div key={ngo.id} className="donor-ngo-card">
                <img src="https://placehold.co/64x64/0d9488/fff?text=NGO" alt="NGO" className="donor-ngo-img" />
                <div className="donor-ngo-title">{ngo.name}</div>
                <div className="donor-ngo-badge">{ngo.type || "NGO"}</div>
                <div className="donor-ngo-desc">{ngo.description}</div>
                <div className="donor-ngo-funds"><b>Funds Raised:</b> ₹{ngo.fundsRaised} / ₹{ngo.goal}</div>
                <div className="donor-ngo-actions">
                  <button className="donor-ngo-btn" onClick={() => (typeof onViewNgo === 'function' ? onViewNgo(ngo.id) : null)}>View Details</button>
                  <button className="donor-ngo-btn" onClick={() => onDonateClick(ngo)}>Donate</button>
                </div>
              </div>
            ))}
          </div>
        )}

        {activePage === "donations" && (
          <div className="dashboard-donations">
            <h2>My Donations</h2>
            {donations.length === 0 ? (
              <p>No donations yet.</p>
            ) : (
              <ul>
                {donations.map((d, i) => (
                  <li key={i}>
                    {d.donorName} donated ${d.amount} to {d.ngoName}
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        {activePage === "profile" && (
          <div className="dashboard-profile">
            <h2>My Profile</h2>
            <p>Donor: Example User</p>
          </div>
        )}

        
      </div>

  {/* Modal handled by App.js */}
    </div>
  );
}

export default DonorDashboard;
