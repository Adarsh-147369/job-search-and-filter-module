import React from 'react';
import { Link } from 'react-router-dom';
import { Search, Briefcase } from 'lucide-react';

const Header = () => {
  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="header-logo">
          <Briefcase size={28} />
          <span className="header-title">TalentBridge</span>
        </Link>

        <nav className="header-nav">
          <Link to="/" className="nav-link">
            <Search size={18} />
            Job Search
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;