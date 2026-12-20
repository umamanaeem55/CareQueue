
import { Activity, Menu } from "lucide-react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        <Activity size={28} />
        <span>CareQueue</span>
      </Link>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/generate-token">Get Token</Link>
        <Link to="/track-token">Track Token</Link>
        <Link to="/display-board">Display Board</Link>
        <Link to="/admin">Admin Login</Link>
      </div>

      <Link to="/generate-token" className="nav-button">
        Generate Token
      </Link>

      <Menu className="menu-icon" />
    </nav>
  );
}

export default Navbar;
