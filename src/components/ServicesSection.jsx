import React from 'react';
import './ServicesSection.css';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { FaYinYang, FaStar, FaMoon, FaLeaf, FaLaptop } from 'react-icons/fa';

const serviceData = [
    {
        id: 1,
        icon: <FaYinYang className="service-icon" />,
        title: 'Guided Meditation',
        description: 'Find your center with personalized guided sessions focusing on mindfulness and deep relaxation.'
    },
    {
        id: 2,
        icon: <FaStar className="service-icon" />,
        title: 'Astrology Readings',
        description: 'Understand your cosmic blueprint with an in-depth analysis of your birth chart and planetary placements.'
    },
    {
        id: 3,
        icon: <FaMoon className="service-icon" />,
        title: 'Energy Alignment',
        description: 'Rebalance your chakras and clear energetic blockages through guided spiritual healing techniques.'
    },
    {
        id: 4,
        icon: <FaLaptop className="service-icon" />,
        title: 'Online Workshops',
        description: 'Join our digital sanctuary for ongoing courses on self-discovery, manifestation, and universal laws.'
    }
];

const ServicesSection = () => {
    const [ref, isVisible] = useIntersectionObserver({ threshold: 0.1 });

    return (
        <section className="section services-section" id="services" ref={ref}>
            <div className="container">
                <div className={`services-header fade-up ${isVisible ? 'visible' : ''}`}>
                    <h2 className="section-title text-center">Our Offerings</h2>
                    <div className="title-underline center-underline"></div>
                </div>

                <div className="services-grid">
                    {serviceData.map((service, index) => (
                        <div
                            key={service.id}
                            className={`service-card fade-up ${isVisible ? 'visible' : ''}`}
                            style={{ transitionDelay: `${index * 0.15}s` }}
                        >
                            <div className="icon-wrapper">
                                {service.icon}
                            </div>
                            <h3 className="service-title">{service.title}</h3>
                            <p className="service-description">{service.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ServicesSection;
