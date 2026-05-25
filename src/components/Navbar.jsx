import { useState } from 'react';
import { FiMenu, FiX, FiSun, FiMoon } from 'react-icons/fi';

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="navbar glass-card">
      <div className="brand">
        <span className="brand-symbol">AI</span>
        <div>
          <h1>Sutheshna A</h1>
          <p>AI & Machine Learning Engineer</p>
        </div>
      </div>

      <nav className={open ? 'nav-links open' : 'nav-links'}>
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#internships">Internships</a>
        <a href="#projects">Projects</a>
        <a href="#education">Education</a>
        <a href="#certifications">Certifications</a>
        <a href="#contact">Contact</a>
      </nav>

      <div className="nav-actions">
        <button className="icon-button">
          <FiSun />
        </button>
        <button className="icon-button mobile-menu" onClick={() => setOpen(!open)}>
          {open ? <FiX /> : <FiMenu />}
        </button>
      </div>
    </header>
  );
}

export default Navbar;
