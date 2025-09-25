import "../App.css";

function Header({ userType, onLogout }) {
  return (
    <header className="header">
      <h2 className="header-title">KarunaChain</h2>
      <div className="header-actions">
  <span className="header-user">Logged in as <b>{userType ? userType.toUpperCase() : "USER"}</b></span>
        <button className="button button-secondary" onClick={onLogout}>
          Logout
        </button>
      </div>
    </header>
  );
}

export default Header;
