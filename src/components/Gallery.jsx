import React from 'react';

const Gallery = () => {
    return (
        <section className="gallery-section">
            <h2 className="section-title">Captured Moments</h2>
            <div className="masonry-grid">
                <div className="masonry-column">
                    <div className="gallery-item"><img src="/pict/IMG_1452.jpg" alt="Memory" loading="lazy" /></div>
                    <div className="gallery-item"><img src="/pict/IMG_2462.jpg" alt="Memory" loading="lazy" /></div>
                    <div className="gallery-item"><img src="/pict/IMG_2615.jpg" alt="Memory" loading="lazy" /></div>
                    <div className="gallery-item"><img src="/pict/IMG_2621.JPG" alt="Memory" loading="lazy" /></div>
                    <div className="gallery-item"><img src="/pict/IMG_2623.JPG" alt="Memory" loading="lazy" /></div>
                </div>
                <div className="masonry-column">
                    <div className="gallery-item"><img src="/pict/IMG_1453.jpg" alt="Memory" loading="lazy" /></div>
                    <div className="gallery-item"><img src="/pict/IMG_2464.jpg" alt="Memory" loading="lazy" /></div>
                    <div className="gallery-item"><img src="/pict/IMG_2618.jpg" alt="Memory" loading="lazy" /></div>
                    <div className="gallery-item"><img src="/pict/IMG_2622.JPG" alt="Memory" loading="lazy" /></div>
                    <div className="gallery-item"><img src="/pict/IMG_2624.JPG" alt="Memory" loading="lazy" /></div>
                </div>
                <div className="masonry-column">
                    <div className="gallery-item"><img src="/pict/IMG_2737.jpg" alt="Memory" loading="lazy" /></div>
                    <div className="gallery-item"><img src="/pict/IMG_2749.jpg" alt="Memory" loading="lazy" /></div>
                    <div className="gallery-item"><img src="/pict/IMG_2751.jpg" alt="Memory" loading="lazy" /></div>
                    <div className="gallery-item"><img src="/pict/IMG_2758.jpg" alt="Memory" loading="lazy" /></div>
                    <div className="gallery-item"><img src="/pict/IMG_3060.jpg" alt="Memory" loading="lazy" /></div>
                </div>
            </div>
        </section>
    );
};
export default Gallery;
