import React from 'react';
import { Link } from 'react-router-dom';

function Header() {
  return (
    <header>
      <div className="logo">
        <img src="/logo.jpg" alt="Website Logo" onError={(e) => (e.target.style.display = 'none')} />
        SkillHub Resume
      </div>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/signin">Sign In</Link>
        <Link to="/register">Register</Link>
      </nav>
    </header>
  );
}

export default Header;