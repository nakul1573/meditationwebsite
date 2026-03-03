import React from 'react';
import './TestimonialsSection.css';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const testimonials = [
    {
        id: 1,
        quote: "Astroveda completely changed my morning routine. The guided meditations have brought me a level of peace I didn't know was possible.",
        author: "Elena M.",
        role: "Writer"
    },
    {
        id: 2,
        quote: "The birth chart reading was uncannily accurate. It offered profound clarity during a transition period in my career.",
        author: "David K.",
        role: "Designer"
    },
    {
        id: 3,
        quote: "A beautiful fusion of deep spiritual wisdom and practical modern-day application. The energy alignment sessions are life-changing.",
        author: "Sarah L.",
        role: "Yoga Instructor"
    }
];

const TestimonialsSection = () => {
    const [ref, isVisible] = useIntersectionObserver({ threshold: 0.1 });

    return (
        <section className="section testimonials-section" id="testimonials" ref={ref}>
            <div className="container">
                <div className={`testimonials-header fade-up ${isVisible ? 'visible' : ''}`}>
                    <h2 className="section-title text-center">Voices of the Cosmos</h2>
                    <div className="title-underline center-underline"></div>
                </div>

                <div className="testimonials-grid">
                    {testimonials.map((testimonial, index) => (
                        <div
                            key={testimonial.id}
                            className={`testimonial-card fade-up ${isVisible ? 'visible' : ''}`}
                            style={{ transitionDelay: `${index * 0.2}s` }}
                        >
                            <div className="quote-icon">"</div>
                            <p className="testimonial-quote">{testimonial.quote}</p>
                            <div className="testimonial-author">
                                <h4>{testimonial.author}</h4>
                                <span>{testimonial.role}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TestimonialsSection;
