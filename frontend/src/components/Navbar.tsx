import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

const Navbar: React.FC = () => {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          Hangi<span>Kredi</span>
        </Link>
        <ul className="navbar-menu">
          <li>
            <Link to="/">Ana Sayfa</Link>
          </li>
          <li>
            <Link to="/kredi-turleri">Kredi Türleri</Link>
          </li>
          <li>
            <Link to="/hesapla">Kredi Hesapla</Link>
          </li>
          <li>
            <Link to="/sorgula">Kredi Sorgula</Link>
          </li>
        </ul>
        <a href="#" className="navbar-login">
          Giriş Yap
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
