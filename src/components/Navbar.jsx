import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Navbar() {
  const { user } = useAuth();
  const navigate = useNavigate();

  return (
    <header className="nav">
      <button className="nav__brand" onClick={() => navigate("/")} aria-label="Go to DozzynetEnterprise home">
        <img src="/assets/logo2.png" alt="DozzynetEnterprise" className="nav__logo" />
        <span className="brand__name">DozzynetEnterprise</span>
      </button>
      <input id="nav-toggle" type="checkbox" className="nav__toggle" />
      <label htmlFor="nav-toggle" className="nav__hamburger" aria-label="Toggle navigation"><span></span><span></span><span></span></label>
      <nav className="nav__menu" aria-label="Primary navigation">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/programmes">Learning</NavLink>
        <NavLink to="/services">Services</NavLink>
        <NavLink to="/blog">Blog</NavLink>
        <NavLink to="/contact">Contact</NavLink>
        {user ? <NavLink to="/signout" className="btn btn--ghost">Sign out</NavLink> : <NavLink to="/login" className="btn btn--primary">Login</NavLink>}
      </nav>
    </header>
  );
}
