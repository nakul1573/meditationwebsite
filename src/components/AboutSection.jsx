import React, { useEffect, useRef } from 'react';
import './AboutSection.css';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const AboutSection = () => {
    const [ref, isVisible] = useIntersectionObserver({
        threshold: 0.2, // Trigger when 20% of section is visible
    });

    return (
        <section className="section about-section" id="about" ref={ref}>
            <div className="container">
                <div className={`about-content fade-up ${isVisible ? 'visible' : ''}`}>
                    <div className="about-text">
                        <h2 className="section-title">Guiding You Toward Cosmic Balance</h2>
                        <div className="title-underline"></div>
                        <p className="lead-text">
                            Astroveda was created to help you reconnect with yourself in a fast-moving world.
                        </p>
                        <p>
                            Rooted in ancient astrological wisdom and modern meditation practices, Astroveda is a space where clarity, balance, and inner peace come together. We believe that the universe speaks in subtle ways—through planetary movements, breath, stillness, and self-awareness.
                        </p>
                        <p>
                            Our approach is simple and mindful. We remove complexity and focus on what truly matters: understanding your inner rhythms, aligning with cosmic energies, and living with intention.
                        </p>
                        <p>
                            Whether you are beginning your spiritual journey or deepening an existing practice, Astroveda welcomes you just as you are. This is a place to pause, reflect, and realign—guided by wisdom that has stood the test of time, presented in a way that fits modern life.
                        </p>

                        <div className="about-philosophy" style={{ marginTop: '2rem' }}>
                            <h3 style={{ color: 'var(--color-gold)', marginBottom: '1rem', fontFamily: 'var(--font-heading)' }}>Our Philosophy</h3>
                            <ul style={{ listStyleType: 'none', paddingLeft: '0', color: 'rgba(245, 235, 221, 0.8)', marginBottom: '2rem' }}>
                                <li style={{ marginBottom: '0.8rem', position: 'relative', paddingLeft: '1.5rem' }}>
                                    <span style={{ position: 'absolute', left: 0, color: 'var(--color-accent-soft)' }}>✧</span> Ancient wisdom, explained simply
                                </li>
                                <li style={{ marginBottom: '0.8rem', position: 'relative', paddingLeft: '1.5rem' }}>
                                    <span style={{ position: 'absolute', left: 0, color: 'var(--color-accent-soft)' }}>✧</span> Meditation as a daily anchor, not a ritual
                                </li>
                                <li style={{ marginBottom: '0.8rem', position: 'relative', paddingLeft: '1.5rem' }}>
                                    <span style={{ position: 'absolute', left: 0, color: 'var(--color-accent-soft)' }}>✧</span> Astrology as guidance, not prediction
                                </li>
                                <li style={{ marginBottom: '0.8rem', position: 'relative', paddingLeft: '1.5rem' }}>
                                    <span style={{ position: 'absolute', left: 0, color: 'var(--color-accent-soft)' }}>✧</span> Peace, clarity, and self-growth for everyone
                                </li>
                            </ul>

                            <h3 style={{ color: 'var(--color-gold)', marginBottom: '0.5rem', fontFamily: 'var(--font-heading)' }}>Our Mission</h3>
                            <p style={{ fontStyle: 'italic', color: 'var(--color-text-light)' }}>
                                "To make meditation and astrology accessible, calming, and meaningful—helping people find balance within and around them."
                            </p>
                        </div>
                    </div>
                    <div className="about-visual">
                        <div className="sacred-geometry">
                            {/* A simple CSS sacred geometry representation */}
                            <div className="circle-1"></div>
                            <div className="circle-2"></div>
                            <div className="circle-3"></div>
                            <div className="center-star"></div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutSection;
