import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Skull, User, Gamepad2, Code, Mail } from 'lucide-react';
import '../styles/Nav.css';

function Navbar() {
  const navItems = [
    { name: 'Home', icon: Skull, path: '/' },
    { name: 'About', icon: User, path: '/About' },
    { name: 'Artifacts | Projects', icon: Gamepad2, path: '/Projects' },
    { name: 'Abilities | Skills', icon: Code, path: '/Skills' },
    { name: 'Summon Me | Contact', icon: Mail, path: '/Contact' },
  ];

  return (
    <motion.nav
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="nav"
    >
      <div className="nav-container">
        <div className="nav-inner">
          <motion.div
            className="nav-logo"
            whileHover={{ scale: 1.05 }}
          >
            <Skull className="nav-logo-icon" />
            <h1 className="nav-logo-text">PORTFOLIO.EXE</h1>
          </motion.div>

          <ul className="nav-links">
            {navItems.map((item, index) => (
              <motion.li
                key={item.name}
                className="nav-item"
                whileHover={{ scale: 1.2 }}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Link to={item.path} className="nav-link">
                  <item.icon className="nav-link-icon" />
                  <span className="nav-link-text">{item.name}</span>
                </Link>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </motion.nav>
  );
}

export default Navbar;
