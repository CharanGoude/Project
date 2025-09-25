
import React from "react";
import "../App.css";

function NgoDetailsPage({ ngo, onBack, onDonateClick, userType }) {
  if (!ngo) return null;
  return (
    <div className="ngo-details-container">
      <button className="button button-secondary" onClick={onBack}>
        &larr; Back
      </button>
      <h2 className="ngo-details-title">{ngo.name}</h2>
      <p className="ngo-details-desc">{ngo.description}</p>
      <div className="ngo-details-section">
        <b>Works/Projects:</b>
        <ul>
          {ngo.recentProjects && ngo.recentProjects.length > 0 ? (
            ngo.recentProjects.map((proj, i) => (
              <li key={i}><b>{proj.title}:</b> {proj.description}</li>
            ))
          ) : (
            <li>No recent projects listed.</li>
          )}
        </ul>
      </div>
      <div className="ngo-details-section">
        <b>Funds Managed:</b> {ngo.impact?.fundsManaged || 'N/A'}
      </div>
      <div className="ngo-details-section">
        <b>Category:</b> {ngo.category}
      </div>
      <div className="ngo-details-section">
        <b>Location:</b> {ngo.location || 'N/A'}
      </div>
      {userType === "donor" && (
        <button className="button" onClick={() => onDonateClick(ngo)} style={{marginTop: 16}}>
          Donate Now
        </button>
      )}
    </div>
  );
}

export default NgoDetailsPage;
