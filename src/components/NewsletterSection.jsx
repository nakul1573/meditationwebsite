import React from 'react';
import './NewsletterSection.css';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const NewsletterSection = () => {
    const [ref, isVisible] = useIntersectionObserver({ threshold: 0.2 });

    const handleSubmit = (e) => {
        e.preventDefault();
        // Dummy submit
        alert('Thank you for subscribing to Astroveda!');
    };

    return (
        <section className="newsletter-section" id="newsletter" ref={ref}>
            <div className={`newsletter-container fade-up ${isVisible ? 'visible' : ''}`}>
                <div className="newsletter-content">
                    <h2 className="newsletter-title">Receive Weekly Cosmic Guidance</h2>
                    <p className="newsletter-text">
                        Join our sanctuary. Get personalized horoscopes, guided meditations, and insights on upcoming planetary shifts delivered straight to your inbox.
                    </p>
                    <form className="newsletter-form" onSubmit={handleSubmit}>
                        <input
                            type="email"
                            placeholder="Your email address"
                            required
                            className="newsletter-input"
                        />
                        <button type="submit" className="btn btn-primary newsletter-btn">Subscribe</button>
                    </form>
                    <p className="newsletter-guarantee">We respect your energy. No spam, ever.</p>
                </div>
            </div>
        </section>
    );
};

export default NewsletterSection;
