

import React, { useState } from "react";
import Header from "../Header";
import dummyNgos from "../../data/ngos";

function NgoDashboard    ({ onLogout }) {
  const [search, setSearch] = useState("");
  const filteredNgos = dummyNgos.filter(
    ngo => ngo.name.toLowerCase().includes(search.toLowerCase())
  );
  return (
    <div className="ngo-dashboard-list-bg">
      <Header userType="ngo" onLogout={onLogout} />
      <div className="ngo-dashboard-list">
        <h2 className="ngo-dashboard-title">NGO Directory</h2>
        <input
          type="search"
          className="ngo-dashboard-search"
          placeholder="Search by NGO name..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <div className="ngo-dashboard-cards">
          {filteredNgos.map((ngo) => (
            <div key={ngo.id} className="ngo-dashboard-card">
              <h3 className="ngo-dashboard-card-title">{ngo.name}</h3>
              <div className="ngo-dashboard-card-info">
                <span><b>Reg No:</b> {ngo.regNo}</span>
                <span><b>Type:</b> {ngo.type}</span>
                <span><b>Location:</b> {ngo.location}</span>
              </div>
              <p className="ngo-dashboard-card-desc">{ngo.description}</p>
              <p className="ngo-dashboard-card-funds">
                <b>Funds Raised:</b> ₹{ngo.fundsRaised} / ₹{ngo.goal}
              </p>
              <ul className="ngo-dashboard-card-donations">
                {ngo.donations.map((d, i) => (
                  <li key={i}>{d.donor}: ₹{d.amount}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default NgoDashboard;
