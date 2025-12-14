import React from "react";
import { Link, useLocation } from "react-router-dom";

const Navigation = () => {
  const location = useLocation();

  const isActive = (path) => location.pathname === path ? "active" : "";

  return (
    <nav className="navigation">
      <div className="nav-brand">
        <Link to="/">MyApp</Link>
      </div>
      <ul className="nav-links">
        <li>
          <Link to="/" className={isActive("/")}>Home</Link>
        </li>
        <li>
          <Link to="/about" className={isActive("/about")}>About</Link>
        </li>
        <li>
          <Link to="/products" className={isActive("/products")}>Products</Link>
        </li>
        <li>
          <Link to="/contact" className={isActive("/contact")}>Contact</Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navigation;
