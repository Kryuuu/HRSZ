import React from 'react';

const Soundtrack = () => {
    return (
        <section className="soundtrack-section" id="soundtrack">
            <h2 className="section-title">Our Soundtrack</h2>
            <div className="tracks-container">
                {/* Track 1 */}
                <div className="spotify-wrapper glass">
                    <iframe style={{ borderRadius: '12px' }}
                        src="https://open.spotify.com/embed/track/3xpMytpniCnjXCgy7TcFDw?utm_source=generator"
                        width="100%" height="152" frameBorder="0" allowFullScreen=""
                        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                        loading="lazy"></iframe>
                </div>
                {/* Track 2 */}
                <div className="spotify-wrapper glass">
                    <iframe style={{ borderRadius: '12px' }}
                        src="https://open.spotify.com/embed/track/4rcuS31IcZynp91dqvmhmA?utm_source=generator"
                        width="100%" height="152" frameBorder="0" allowFullScreen=""
                        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                        loading="lazy"></iframe>
                </div>
                {/* Track 3 */}
                <div className="spotify-wrapper glass">
                    <iframe style={{ borderRadius: '12px' }}
                        src="https://open.spotify.com/embed/track/6VjeuA1GAK1jxk8Ic2N3tq?utm_source=generator"
                        width="100%" height="152" frameBorder="0" allowFullScreen=""
                        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                        loading="lazy"></iframe>
                </div>
            </div>
        </section>
    );
};
export default Soundtrack;
