import React from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ServicesSection from './components/ServicesSection';
import HoroscopeSection from './components/HoroscopeSection';
import BlogSection from './components/BlogSection';
import NewsletterSection from './components/NewsletterSection';
import Footer from './components/Footer';

function App() {
    return (
        <div className="app-container">
            <Navbar />
            <main>
                <HeroSection />
                <AboutSection />
                <ServicesSection />
                <HoroscopeSection />
                <BlogSection />

                <NewsletterSection />
            </main>
            <Footer />
        </div>
    );
}

export default App;
