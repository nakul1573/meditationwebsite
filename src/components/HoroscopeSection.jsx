import React, { useState } from 'react';
import './HoroscopeSection.css';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const zodiacSigns = [
    { name: 'Aries', symbol: '♈', date: 'Mar 21 - Apr 19' },
    { name: 'Taurus', symbol: '♉', date: 'Apr 20 - May 20' },
    { name: 'Gemini', symbol: '♊', date: 'May 21 - Jun 20' },
    { name: 'Cancer', symbol: '♋', date: 'Jun 21 - Jul 22' },
    { name: 'Leo', symbol: '♌', date: 'Jul 23 - Aug 22' },
    { name: 'Virgo', symbol: '♍', date: 'Aug 23 - Sep 22' },
    { name: 'Libra', symbol: '♎', date: 'Sep 23 - Oct 22' },
    { name: 'Scorpio', symbol: '♏', date: 'Oct 23 - Nov 21' },
    { name: 'Sagittarius', symbol: '♐', date: 'Nov 22 - Dec 21' },
    { name: 'Capricorn', symbol: '♑', date: 'Dec 22 - Jan 19' },
    { name: 'Aquarius', symbol: '♒', date: 'Jan 20 - Feb 18' },
    { name: 'Pisces', symbol: '♓', date: 'Feb 19 - Mar 20' }
];

const mockHoroscopes = {
    'Aries': "Today's cosmic energy fuels your pioneering spirit. A sudden surge of creativity will allow you to break through a lingering obstacle. Trust your instincts over logic today.",
    'Taurus': "Patience is your greatest ally as the moon shifts into a grounding phase. Focus on tending to your inner garden; the results you seek require steady, gentle nurturing right now.",
    'Gemini': "Communication lines are glowing with potential. A meaningful conversation could open a new doorway. Stay adaptable and listen closely to what isn't being said.",
    'Cancer': "Draw your energy inward today. The stars form a protective shell around your domestic sphere, making it the perfect time for self-care and quiet reflection.",
    'Leo': "Your natural radiance is amplified by a favorable sun trine. Step into the spotlight with confidence, but remember to share the warmth with those around you.",
    'Virgo': "Detail-oriented energy helps you organize your thoughts and your space. It’s a great day to clear out mental clutter and set clear, practical intentions for the week.",
    'Libra': "Balance takes effort today as opposing cosmic forces pull your attention. Seek harmony by prioritizing relationships and aesthetic pursuits that soothe your soul.",
    'Scorpio': "Deep transformative energy surrounds you. Don't shy away from uncovering hidden truths, either within yourself or a complex situation. There is power in understanding.",
    'Sagittarius': "Your adventurous spirit is calling. Even if you can't travel, you can expand your mind. Dive into a new philosophy or perspective that challenges your current beliefs.",
    'Capricorn': "Discipline meets inspiration today. A structured approach to a long-term goal will suddenly feel effortlessly aligned with your deeper purpose. Keep building.",
    'Aquarius': "Innovative ideas flow as electric energy sparks your ruling planet. Don't dismiss your unconventional thoughts; they hold the key to a collective problem.",
    'Pisces': "Your intuition is highly tuned right now. Pay attention to your dreams and subtle synchronicities. The universe is whispering guidance specifically meant for you."
};

const HoroscopeSection = () => {
    const [ref, isVisible] = useIntersectionObserver({ threshold: 0.1 });
    const [selectedSign, setSelectedSign] = useState(null);
    const [isFading, setIsFading] = useState(false);

    const handleSignSelect = (sign) => {
        if (selectedSign === sign) return;

        setIsFading(true);
        setTimeout(() => {
            setSelectedSign(sign);
            setIsFading(false);
        }, 300); // 300ms transition time
    };

    return (
        <section className="section horoscope-section" id="horoscope" ref={ref}>
            <div className="container">
                <div className={`horoscope-header fade-up ${isVisible ? 'visible' : ''}`}>
                    <h2 className="section-title text-center">Daily Cosmic Guidance</h2>
                    <div className="title-underline center-underline"></div>
                    <p className="text-center lead-text" style={{ maxWidth: '600px', margin: '0 auto 3rem auto' }}>
                        Select your sun sign to reveal how the planetary alignments are influencing your journey today.
                    </p>
                </div>

                <div className={`horoscope-container fade-up ${isVisible ? 'visible' : ''}`} style={{ transitionDelay: '0.2s' }}>

                    <div className="zodiac-selector">
                        {zodiacSigns.map((sign) => (
                            <button
                                key={sign.name}
                                className={`zodiac-btn ${selectedSign === sign.name ? 'active' : ''}`}
                                onClick={() => handleSignSelect(sign.name)}
                                aria-label={sign.name}
                            >
                                <span className="zodiac-symbol">{sign.symbol}</span>
                                <span className="zodiac-name">{sign.name}</span>
                            </button>
                        ))}
                    </div>

                    <div className={`horoscope-display ${isFading ? 'fading' : ''} ${selectedSign ? 'active' : ''}`}>
                        {selectedSign ? (
                            <div className="reading-card">
                                <div className="reading-header">
                                    <span className="reading-symbol">
                                        {zodiacSigns.find(s => s.name === selectedSign)?.symbol}
                                    </span>
                                    <h3>{selectedSign}</h3>
                                    <span className="reading-date">
                                        {zodiacSigns.find(s => s.name === selectedSign)?.date}
                                    </span>
                                </div>
                                <div className="reading-divider"></div>
                                <p className="reading-text">{mockHoroscopes[selectedSign]}</p>
                            </div>
                        ) : (
                            <div className="reading-placeholder">
                                <div className="placeholder-stars">✧ ✦ ✧</div>
                                <p>Your cosmic reading awaits...</p>
                            </div>
                        )}
                    </div>

                </div>
            </div>
        </section>
    );
};

export default HoroscopeSection;
