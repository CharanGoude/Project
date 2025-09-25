import "../App.css";

function NgoCard({ ngo, onViewDetails, onDonateClick }) {
  return (
    <div className="ngo-card">
      <h3 className="ngo-card-title">{ngo.name}</h3>
      <p className="ngo-card-desc">{ngo.description}</p>
      <p className="ngo-card-funds">
        <b>Funds Raised:</b> 9{ngo.fundsRaised} / 9{ngo.goal}
      </p>
      <div className="ngo-card-actions">
        <button className="button" onClick={() => onViewDetails(ngo.id)}>
          View Details
        </button>
        <button
          className="button button-secondary"
          onClick={() => onDonateClick(ngo)}
        >
          Donate
        </button>
      </div>
    </div>
  );
}

export default NgoCard;
