import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <section id="Header">
        <h1>PORTFOLIO.EXE</h1>
        <nav>
            <ul>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/About">About</Link></li>
                <li><Link to="/Projects">Artifacts | Projects</Link></li>
                <li><Link to="/Skills">Artifacts | Skills</Link></li>
                <li><Link to="/Contact">Summon Me | Contact Me</Link></li>
            </ul>
            <p class="Temp">##Icons will be added</p>
        </nav>
    </section>
  );
}

export default Navbar;