import React from 'react';
import './BlogSection.css';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const articles = [
    {
        id: 1,
        title: "Understanding the Lunar Cycles for Inner Peace",
        excerpt: "Learn how to align your daily meditation practice with the phases of the moon to maximize emotional and spiritual clarity.",
        category: "Astrology",
        readTime: "5 min read",
        image: "https://images.unsplash.com/photo-1532767153582-b1a0e5145009?q=80&w=600&auto=format&fit=crop"
    },
    {
        id: 2,
        title: "A Beginner's Guide to Breathwork",
        excerpt: "Discover three fundamental breathing techniques that can instantly calm your nervous system and bring you back to center.",
        category: "Meditation",
        readTime: "7 min read",
        image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=600&auto=format&fit=crop"
    },
    {
        id: 3,
        title: "Navigating Mercury Retrograde without Fear",
        excerpt: "Instead of fearing the retrograde, use this cosmic pause as a powerful tool for review, reassessment, and realignment.",
        category: "Cosmic Wisdom",
        readTime: "4 min read",
        image: "https://images.unsplash.com/photo-1516339901601-2e1b62dc0c45?q=80&w=600&auto=format&fit=crop"
    }
];

const BlogSection = () => {
    const [ref, isVisible] = useIntersectionObserver({ threshold: 0.1 });

    return (
        <section className="section blog-section" id="blog" ref={ref}>
            <div className="container">
                <div className={`blog-header fade-up ${isVisible ? 'visible' : ''}`}>
                    <h2 className="section-title text-center">Cosmic Insights</h2>
                    <div className="title-underline center-underline"></div>
                </div>

                <div className="blog-grid">
                    {articles.map((article, index) => (
                        <article
                            key={article.id}
                            className={`blog-card fade-up ${isVisible ? 'visible' : ''}`}
                            style={{ transitionDelay: `${index * 0.2}s` }}
                        >
                            <div className="blog-image">
                                {/* We use gradient overly to blend image into the dark theme */}
                                <div className="image-overlay"></div>
                                <img src={article.image} alt={article.title} loading="lazy" />
                                <span className="blog-category">{article.category}</span>
                            </div>
                            <div className="blog-content">
                                <span className="blog-meta">{article.readTime}</span>
                                <h3 className="blog-title">
                                    <a href="#">{article.title}</a>
                                </h3>
                                <p className="blog-excerpt">{article.excerpt}</p>
                                <a href="#" className="read-more">Read Article <span>→</span></a>
                            </div>
                        </article>
                    ))}
                </div>

                <div className="text-center" style={{ marginTop: '3rem' }}>
                    <a href="#" className="btn btn-outline" style={{ marginTop: '2rem' }}>View All Insights</a>
                </div>
            </div>
        </section>
    );
};

export default BlogSection;
