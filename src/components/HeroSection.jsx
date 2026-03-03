import React, { useEffect, useRef } from 'react';
import './HeroSection.css';

const HeroSection = () => {
    const contentRef = useRef(null);

    useEffect(() => {
        // Simple fade in effect on mount
        if (contentRef.current) {
            contentRef.current.classList.add('visible');
        }
    }, []);

    return (
        <section className="hero" id="home">
            <div className="hero-background">
                <div className="stars-layer"></div>
                <div className="glow-orb top-right"></div>
                <div className="glow-orb bottom-left"></div>
            </div>

            <div className="container">
                <div className="hero-content fade-up" ref={contentRef}>
                    <h1 className="hero-title">Awaken Your Inner Universe</h1>
                    <p className="hero-subtitle">
                        Meditation and Astrology for Clarity, Balance & Growth
                    </p>
                    <div className="hero-buttons">
                        <a href="#services" className="btn btn-primary">Start Your Journey</a>
                        <a href="#horoscope" className="btn btn-outline">Get Your Birth Chart</a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HeroSection;
