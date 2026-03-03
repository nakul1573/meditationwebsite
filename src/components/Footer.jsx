import React from 'react';
import { FaInstagram, FaTwitter, FaSpotify, FaYoutube } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-brand">
                        <h2 className="footer-logo">Astroveda</h2>
                        <p className="footer-desc">
                            Your compass for spiritual journeying. Combining the ancient wisdom of astrology with the grounding practice of meditation.
                        </p>
                        <div className="social-links">
                            <a href="#" aria-label="Instagram"><FaInstagram /></a>
                            <a href="#" aria-label="Twitter"><FaTwitter /></a>
                            <a href="#" aria-label="Spotify"><FaSpotify /></a>
                            <a href="#" aria-label="YouTube"><FaYoutube /></a>
                        </div>
                    </div>

                    <div className="footer-links-group">
                        <div className="footer-column">
                            <h4>Sanctuary</h4>
                            <ul>
                                <li><a href="#about">Our Story</a></li>
                                <li><a href="#services">Offerings</a></li>
                                <li><a href="#horoscope">Horoscope</a></li>
                                <li><a href="#blog">Journal</a></li>
                            </ul>
                        </div>

                        <div className="footer-column">
                            <h4>Support</h4>
                            <ul>
                                <li><a href="#">FAQ</a></li>
                                <li><a href="#">Contact Us</a></li>
                                <li><a href="#">Privacy Policy</a></li>
                                <li><a href="#">Terms of Service</a></li>
                            </ul>
                        </div>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; {new Date().getFullYear()} Astroveda. All rights reserved.</p>
                    <div className="footer-stars">✧ ✦ ✧</div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
