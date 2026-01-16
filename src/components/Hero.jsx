import React from 'react';

const Hero = () => {
    const handleScroll = () => {
        const section = document.getElementById('soundtrack');
        if (section) section.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section className="hero">
            <div className="hero-content">
                <div className="hero-text-wrapper">
                    <h1 className="main-title">She Is<br /><span className="highlight">Everything</span></h1>
                    <p className="sub-text">Every moment with you is a favorite memory.</p>
                </div>
            </div>
            <div className="scroll-down" onClick={handleScroll}>
                <span>Scroll to see us</span>
                <i className="ri-arrow-down-line"></i>
            </div>
        </section>
    );
};
export default Hero;
