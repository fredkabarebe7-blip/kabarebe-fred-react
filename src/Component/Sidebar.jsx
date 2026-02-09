import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Sidebar.css";
import { AuthContext } from "./AuthContext";

function Sidebar() {
  const [open, setOpen] = useState(false);

  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    setOpen(false);
    navigate("/");
  }

  return (
    <>
      {/* TOP BAR */}
      <header className="topbar">
        <div className="hamburger" onClick={() => setOpen(!open)}>
          ☰
        </div>
        <h2 className="logo">Kabarebe fred</h2>
      </header>

      {/* SIDEBAR */}
      <aside className={open ? "sidebar open" : "sidebar"}>
        <Link to="/" onClick={() => setOpen(false)}>Home</Link>
        <Link to="/about" onClick={() => setOpen(false)}>About</Link>
        <Link to="/contact" onClick={() => setOpen(false)}>Contact</Link>
        {user ? (
          <button onClick={handleLogout} className="logout-btn">Logout</button>
        ) : (
          <Link to="/login" onClick={() => setOpen(false)}>Logout</Link>
        )}
      </aside>

      {/* OVERLAY */}
      {open && <div className="overlay" onClick={() => setOpen(false)}></div>}
    </>
  );
}

export default Sidebar;
