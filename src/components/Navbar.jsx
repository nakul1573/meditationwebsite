import React, { useState, useEffect } from 'react';
import { FaMoon, FaSun, FaBars, FaTimes } from 'react-icons/fa';
import './Navbar.css';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleMenu = () => setMenuOpen(!menuOpen);

    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
            <div className="container nav-container">
                <a href="#" className="nav-logo">Astroveda</a>

                <div className={`nav-links ${menuOpen ? 'active' : ''}`}>
                    <a href="#about" onClick={toggleMenu}>About</a>
                    <a href="#services" onClick={toggleMenu}>Services</a>
                    <a href="#horoscope" onClick={toggleMenu}>Horoscope</a>
                    <a href="#blog" onClick={toggleMenu}>Blog</a>
                </div>

                <div className="nav-actions">
                    <button className="theme-toggle">
                        <FaMoon />
                    </button>
                    <button className="mobile-toggle" onClick={toggleMenu}>
                        {menuOpen ? <FaTimes /> : <FaBars />}
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
