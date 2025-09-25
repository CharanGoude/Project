


import React, { useState } from 'react';
import ngosData from "./data/ngos";


import NgoDetailsPage from "./components/NgoDetailsPage";
import DonationFormPage from "./components/DonationFormPage";
import DonorDashboard from "./components/dashboards/DonorDashboard";




// --- STYLES (Normally in separate CSS files) ---
const styles = `

  /* Donation Form Enhanced Styles */
  .donation-form-page {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: flex-start;
    background: linear-gradient(120deg, #f0fdfa 0%, #e0e7ff 100%);
    padding-top: 48px;
  }
  .donation-form {
    background: #fff;
    border-radius: 1.5rem;
    box-shadow: 0 8px 32px 0 rgba(16, 38, 70, 0.14);
    padding: 2.5rem 2rem 2rem 2rem;
    width: 100%;
    max-width: 440px;
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
    margin-top: 1.5rem;
    animation: fadeIn 0.5s;
    border: 1.5px solid #e0e7ef;
    transition: box-shadow 0.2s, border 0.2s;
  }
  .donation-form:hover {
    box-shadow: 0 12px 36px 0 rgba(16, 38, 70, 0.18);
    border: 1.5px solid #38bdf8;
  }
  .donation-form h2 {
    text-align: center;
    color: #0ea5e9;
    font-weight: 700;
    margin-bottom: 1.5rem;
    letter-spacing: 0.5px;
  }
  .form-group {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    position: relative;
  }
  .form-group label {
    font-weight: 600;
    color: #334155;
    margin-bottom: 0.25rem;
    letter-spacing: 0.1px;
    transition: color 0.2s;
  }
  .form-group input[type="text"],
  .form-group input[type="email"],
  .form-group input[type="tel"],
  .form-group input[type="number"],
  .form-group select {
    padding: 0.85rem 1.1rem;
    border: 1.5px solid #cbd5e1;
    border-radius: 0.85rem;
    font-size: 1.05rem;
    background: #f8fafc;
    transition: border 0.2s, box-shadow 0.2s, background 0.2s;
    outline: none;
    color: #1e293b;
    box-shadow: 0 1px 2px #0001;
    appearance: none;
    -webkit-appearance: none;
    -moz-appearance: none;
  }
  .form-group input:focus,
  .form-group select:focus {
    border-color: #0ea5e9;
    background: #e0f2fe;
    box-shadow: 0 0 0 2px #bae6fd, 0 2px 8px #0ea5e922;
  }
  .form-group input:hover:not(:focus),
  .form-group select:hover:not(:focus) {
    border-color: #38bdf8;
    background: #f0f9ff;
  }
  .country-select {
    background-image: url('data:image/svg+xml;utf8,<svg fill="%230ea5e9" height="20" viewBox="0 0 20 20" width="20" xmlns="http://www.w3.org/2000/svg"><path d="M7.293 7.293a1 1 0 011.414 0L10 8.586l1.293-1.293a1 1 0 111.414 1.414l-2 2a1 1 0 01-1.414 0l-2-2a1 1 0 010-1.414z"/></svg>');
    background-repeat: no-repeat;
    background-position: right 1rem center;
    background-size: 1.25rem 1.25rem;
    cursor: pointer;
  }
  .donor-type-toggle {
    display: flex;
    gap: 1.5rem;
    margin-top: 0.5rem;
  }
  .donor-type-toggle label {
    font-weight: 600;
    color: #475569;
    display: flex;
    align-items: center;
    gap: 0.5rem;
    cursor: pointer;
    transition: color 0.2s;
  }
  .donor-type-toggle input[type="radio"]:checked + span {
    color: #0ea5e9;
    font-weight: 700;
  }
  .donate-btn {
    background: linear-gradient(90deg, #0ea5e9 0%, #38bdf8 100%);
    color: #fff;
    font-weight: 700;
    font-size: 1.1rem;
    border: none;
    border-radius: 0.85rem;
    padding: 1rem 0;
    margin-top: 1rem;
    box-shadow: 0 2px 12px #0ea5e933;
    cursor: pointer;
    transition: background 0.2s, transform 0.2s, box-shadow 0.2s;
    letter-spacing: 0.2px;
  }
  .donate-btn:hover, .donate-btn:focus {
    background: linear-gradient(90deg, #38bdf8 0%, #0ea5e9 100%);
    transform: translateY(-2px) scale(1.04);
    box-shadow: 0 4px 18px #0ea5e955;
  }
  .back-btn {
    background: none;
    border: none;
    color: #0ea5e9;
    font-size: 1rem;
    font-weight: 600;
    margin-bottom: 0.5rem;
    cursor: pointer;
    align-self: flex-start;
    transition: color 0.2s;
  }
  .back-btn:hover {
    color: #334155;
    text-decoration: underline;
  }
  @media (max-width: 600px) {
    .donation-form {
      padding: 1.25rem 0.5rem;
    }
  }
  /* Global Styles */
  body {
    margin: 0;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
      'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
      sans-serif;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    background-color: #f8fafc;
  }
  @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
  .animate-fade-in { animation: fadeIn 0.3s ease-out; }

  /* Login Page */
  .login-page { min-height: 100vh; display: flex; flex-direction: column; justify-content: center; align-items: center; padding: 1rem; background-size: cover; background-position: center; position: relative; }
  .login-overlay { position: absolute; inset: 0; background-color: rgba(0, 0, 0, 0.5); }
  .login-content { position: relative; z-index: 10; text-align: center; color: white; margin-bottom: 3rem; }
  .login-title { font-size: 3.75rem; font-weight: 800; text-shadow: 2px 2px 4px rgba(0,0,0,0.5); }
  .login-subtitle { margin-top: 1rem; font-size: 1.125rem; text-shadow: 1px 1px 2px rgba(0,0,0,0.5); }
  .login-panel { position: relative; z-index: 10; width: 100%; max-width: 28rem; background-color: rgba(255, 255, 255, 0.2); backdrop-filter: blur(4px); padding: 2rem; border-radius: 1rem; box-shadow: 0 20px 25px -5px rgb(0 0 0 / 0.1); border: 1px solid rgba(255, 255, 255, 0.3); }
  .login-panel-title { font-size: 1.5rem; font-weight: bold; color: white; text-align: center; margin-bottom: 2rem; text-shadow: 1px 1px 2px rgba(0,0,0,0.5); }
  .login-buttons { display: flex; flex-direction: column; gap: 1rem; }
  .login-button { width: 100%; color: white; font-weight: bold; padding: 0.75rem 1rem; border: none; border-radius: 0.75rem; transition: all 0.3s; cursor: pointer; box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1); }
  .login-button:hover { transform: scale(1.05); }
  .login-button.donor { background-color: #14b8a6; }
  .login-button.donor:hover { background-color: #0d9488; }
  .login-button.ngo { background-color: #334155; }
  .login-button.ngo:hover { background-color: #1e293b; }

  /* Header */
  .header { background-color: white; box-shadow: 0 1px 3px 0 rgb(0 0 0 / 0.1); position: sticky; top: 0; z-index: 40; }
  .header-nav { max-width: 1280px; margin: 0 auto; padding: 1rem 1.5rem; display: flex; justify-content: space-between; align-items: center; }
  .header-title { font-size: 1.25rem; font-weight: bold; color: #1e293b; }
  .logout-button { font-size: 0.875rem; font-weight: 600; color: #475569; background: none; border: none; cursor: pointer; transition: color 0.2s; }
  .logout-button:hover { color: #0d9488; }

  /* Dashboard (Shared) */
  .dashboard-page { min-height: 100vh; }
  .dashboard-main { max-width: 1280px; margin: 0 auto; padding: 2.5rem 1.5rem; }
  .dashboard-hero { text-align: center; margin-bottom: 3rem; }
  .hero-title { font-size: 2.25rem; font-weight: 800; color: #1e293b; }
  .hero-subtitle { color: #64748b; margin-top: 0.5rem; }

  /* NGO Card */
  .ngo-card { background-color: white; border-radius: 1rem; box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1); transition: all 0.3s; }
  .ngo-card:hover { box-shadow: 0 20px 25px -5px rgb(0 0 0 / 0.1); transform: translateY(-4px); }
  .ngo-card-header { padding: 1.5rem; border-top-left-radius: 1rem; border-top-right-radius: 1rem; display: flex; align-items: center; }
  .rank-gold { background: linear-gradient(to right, #facc15, #f59e0b); color: #78350f; }
  .rank-silver { background: linear-gradient(to right, #d1d5db, #e5e7eb); color: #374151; }
  .rank-bronze { background: linear-gradient(to right, #fb923c, #f59e0b); color: #7c2d12; }
  .ngo-card-logo { width: 5rem; height: 5rem; border-radius: 9999px; border: 4px solid white; box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1); margin-right: 1.25rem; }
  .ngo-card-category { padding: 0.25rem 0.75rem; font-size: 0.75rem; font-weight: 600; border-radius: 9999px; background-color: rgba(255, 255, 255, 0.5); }
  .ngo-card-name { font-size: 1.5rem; font-weight: bold; }
  .ngo-card-body { padding: 1.5rem; }
  .ngo-card-description { color: #475569; font-size: 0.875rem; margin-bottom: 1.25rem; height: 2.5rem; }
  .ngo-card-impact-stats { display: flex; justify-content: space-around; text-align: center; border-top: 1px solid #f1f5f9; border-bottom: 1px solid #f1f5f9; padding: 1rem 0; margin-bottom: 1.25rem; }
  .impact-number { font-size: 1.25rem; font-weight: bold; color: #0d9488; }
  .impact-label { font-size: 0.75rem; color: #64748b; }
  .ngo-card-button { width: 100%; background-color: #14b8a6; color: white; font-weight: 600; padding: 0.75rem 1rem; border: none; border-radius: 0.5rem; transition: all 0.3s; cursor: pointer; }
  .ngo-card-button:hover { background-color: #0d9488; transform: scale(1.05); }

  /* Donor Dashboard Specific */
  .filter-panel { margin-bottom: 2rem; padding: 1rem; background-color: white; border-radius: 0.75rem; box-shadow: 0 1px 3px 0 rgb(0 0 0 / 0.1); }
  .filter-controls { display: flex; flex-direction: column; gap: 1rem; }
  @media (min-width: 768px) { .filter-controls { flex-direction: row; } }
  .search-input { flex-grow: 1; padding: 0.75rem; border: 1px solid #cbd5e1; border-radius: 0.5rem; }
  .search-input:focus { outline: none; box-shadow: 0 0 0 1px #14b8a6; }
  .category-filters { display: flex; align-items: center; gap: 0.5rem; overflow-x: auto; padding-bottom: 0.5rem; }
  .category-button { padding: 0.5rem 1rem; font-size: 0.875rem; font-weight: 600; border-radius: 9999px; white-space: nowrap; transition: background-color 0.2s, color 0.2s; border: none; cursor: pointer; }
  .category-button.category-active { background-color: #14b8a6; color: white; }
  .category-button:not(.category-active) { background-color: #f1f5f9; }
  .ngo-grid { display: grid; grid-template-columns: 1fr; gap: 2rem; }
  @media (min-width: 768px) { .ngo-grid { grid-template-columns: repeat(2, 1fr); } }
  @media (min-width: 1024px) { .ngo-grid { grid-template-columns: repeat(3, 1fr); } }
`;

// --- COMPONENTS ---

const LoginPage = ({ onLogin }) => {
  return (
    <div className="login-page" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?q=80&w=2070&auto=format&fit=crop')" }}>
      <div className="login-overlay"></div>
      <div className="login-content">
        <h1 className="login-title">KarunaChain</h1>
        <p className="login-subtitle">Transparent Giving. Verifiable Impact.</p>
      </div>
      <div className="login-panel">
        <h2 className="login-panel-title">Join Our Platform</h2>
        <div className="login-buttons">
          <button onClick={() => onLogin('donor')} className="login-button donor">Login as a Donor</button>
          <button onClick={() => onLogin('ngo')} className="login-button ngo">Login as an NGO</button>
        </div>
      </div>
    </div>
  );
};

const Header = ({ onLogout, pageTitle }) => {
    return (
        <header className="header">
          <nav className="header-nav">
            <h1 className="header-title">{pageTitle}</h1>
            <button onClick={onLogout} className="logout-button">Logout</button>
          </nav>
        </header>
    );
};






const NgoDashboard = ({ onLogout }) => {
  // For demo, assume NGO 1 is logged in
  const myNgo = ngosData[0];
  return (
    <div className="dashboard-page" style={{backgroundColor: '#f1f5f9'}}>
      <Header onLogout={onLogout} pageTitle="NGO Dashboard" />
      <main className="dashboard-main">
        <div style={{backgroundColor: 'white', padding: '2rem', borderRadius: '1rem', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)', marginBottom: '2.5rem'}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 24}}>
            <img src={`https://placehold.co/100x100/0ea5e9/fff?text=${myNgo.name.split(' ').map(w=>w[0]).join('')}`} alt={myNgo.name} style={{borderRadius: '50%', width: 80, height: 80, objectFit: 'cover', border: '3px solid #e0e7ef'}} />
            <div>
              <h2 style={{fontSize: '1.875rem', fontWeight: 'bold', color: '#1e293b', margin: 0}}>{myNgo.name}</h2>
              <div style={{color: '#64748b', fontSize: 16}}>{myNgo.type} | {myNgo.location}</div>
              <div style={{color: '#64748b', fontSize: 14}}>Reg No: {myNgo.regNo}</div>
            </div>
          </div>
          <p style={{marginTop: 16, color: '#475569'}}>{myNgo.description}</p>
        </div>
        <div style={{display: 'flex', gap: 32, flexWrap: 'wrap', marginBottom: 32}}>
          <div style={{flex: 1, minWidth: 220, background: '#fff', borderRadius: 12, boxShadow: '0 2px 8px #0001', padding: 24}}>
            <h3 style={{margin: 0, color: '#0ea5e9'}}>Funds Raised</h3>
            <div style={{fontSize: 28, fontWeight: 700, color: '#16a34a'}}>₹{myNgo.fundsRaised.toLocaleString()}</div>
            <div style={{color: '#64748b'}}>Goal: ₹{myNgo.goal.toLocaleString()}</div>
          </div>
          <div style={{flex: 1, minWidth: 220, background: '#fff', borderRadius: 12, boxShadow: '0 2px 8px #0001', padding: 24}}>
            <h3 style={{margin: 0, color: '#0ea5e9'}}>Donors</h3>
            <div style={{fontSize: 28, fontWeight: 700, color: '#f59e42'}}>{myNgo.donations.length}</div>
            <div style={{color: '#64748b'}}>Recent: {myNgo.donations[0]?.donor || 'N/A'}</div>
          </div>
        </div>
        <div style={{background: '#fff', borderRadius: 12, boxShadow: '0 2px 8px #0001', padding: 24, marginBottom: 32}}>
          <h3 style={{color: '#0ea5e9', marginTop: 0}}>Donation History</h3>
          <table style={{width: '100%', borderCollapse: 'collapse'}}>
            <thead>
              <tr style={{background: '#f1f5f9'}}>
                <th style={{padding: 8, textAlign: 'left', color: '#64748b'}}>Donor</th>
                <th style={{padding: 8, textAlign: 'left', color: '#64748b'}}>Amount (₹)</th>
              </tr>
            </thead>
            <tbody>
              {myNgo.donations.map((d, i) => (
                <tr key={i} style={{borderBottom: '1px solid #e5e7eb'}}>
                  <td style={{padding: 8}}>{d.donor}</td>
                  <td style={{padding: 8}}>{d.amount.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div style={{background: '#fff', borderRadius: 12, boxShadow: '0 2px 8px #0001', padding: 24}}>
          <h3 style={{color: '#0ea5e9', marginTop: 0}}>About & Impact</h3>
          <div><b>Description:</b> {myNgo.description}</div>
          <div style={{marginTop: 8}}><b>Location:</b> {myNgo.location}</div>
          <div style={{marginTop: 8}}><b>Type:</b> {myNgo.type}</div>
          <div style={{marginTop: 8}}><b>Registration No:</b> {myNgo.regNo}</div>
        </div>
      </main>
    </div>
  );
};




// --- MAIN APP ---



function App() {
  const [userType, setUserType] = useState(null);
  const [page, setPage] = useState("dashboard"); // "dashboard", "details", "donate"
  const [selectedNgo, setSelectedNgo] = useState(null);
  const [donations, setDonations] = useState([]);

  // Inject styles into the document head
  React.useEffect(() => {
    const styleSheet = document.createElement("style");
    styleSheet.type = "text/css";
    styleSheet.innerText = styles;
    document.head.appendChild(styleSheet);
    return () => {
      document.head.removeChild(styleSheet);
    };
  }, []);

  const handleLogin = (type) => {
    setUserType(type);
    setPage("dashboard");
  };
  const handleLogout = () => {
    setUserType(null);
    setPage("dashboard");
    setSelectedNgo(null);
  };

  // Navigation handlers
  const handleViewDetails = (ngo) => {
    setSelectedNgo(ngo);
    setPage("details");
  };
  const handleDonate = (ngo) => {
    setSelectedNgo(ngo);
    setPage("donate");
  };
  const handleBackToDashboard = () => {
    setPage("dashboard");
    setSelectedNgo(null);
  };
  const handleBackToDetails = () => {
    setPage("details");
  };

  const handleDonationSubmit = (amount, donorType) => {
    alert(`You donated ₹${amount} to ${selectedNgo.name} as a ${donorType} donor!`);
    setDonations(prev => [
      ...prev,
      {
        donorName: donorType === 'anonymous' ? 'Anonymous' : 'You',
        amount,
        ngoName: selectedNgo.name,
        ngoId: selectedNgo.id
      }
    ]);
    setPage("dashboard");
    setSelectedNgo(null);
  };

  // Main render logic
  if (!userType) {
    return <LoginPage onLogin={handleLogin} />;
  }
  if (userType === "ngo") {
    return <NgoDashboard onLogout={handleLogout} />;
  }
  // Donor flow
  if (page === "dashboard") {
    return (
      <DonorDashboard
        ngos={ngosData}
        donations={donations}
        setDonations={setDonations}
        onLogout={handleLogout}
        onViewNgo={handleViewDetails}
        onDonateClick={handleDonate}
      />
    );
  }
  if (page === "details" && selectedNgo) {
    return <NgoDetailsPage ngo={selectedNgo} onBack={handleBackToDashboard} onDonateClick={handleDonate} userType={userType} />;
  }
  if (page === "donate" && selectedNgo) {
    return <DonationFormPage ngo={selectedNgo} onBack={handleBackToDetails} onDonate={handleDonationSubmit} />;
  }
  return null;
}

export default App;
