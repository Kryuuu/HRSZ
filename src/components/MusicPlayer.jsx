import React, { useRef, useState, useEffect } from 'react';

const MusicPlayer = () => {
    const audioRef = useRef(null);
    const [isPlaying, setIsPlaying] = useState(false);

    const toggleMusic = () => {
        if (isPlaying) {
            audioRef.current.pause();
        } else {
            audioRef.current.play().catch(e => console.log("Autoplay blocked", e));
        }
        setIsPlaying(!isPlaying);
    };

    // Auto-play attempt
    useEffect(() => {
        const handleFirstClick = () => {
            if (!isPlaying && audioRef.current) {
                audioRef.current.play().then(() => setIsPlaying(true)).catch(() => { });
            }
            document.removeEventListener('click', handleFirstClick);
        };
        document.addEventListener('click', handleFirstClick);
        return () => document.removeEventListener('click', handleFirstClick);
    }, []);

    return (
        <>
            <audio ref={audioRef} id="bg-music" loop preload="auto">
                <source src="https://cdn.pixabay.com/audio/2025/11/04/audio_4d1bf9ad93.mp3" type="audio/mpeg" />
            </audio>

            <button id="music-toggle" className={`music-btn glass ${isPlaying ? 'playing' : ''}`} onClick={toggleMusic}>
                <i className={isPlaying ? "ri-pause-line" : "ri-music-2-line"}></i>
                <span>{isPlaying ? "Pause Music" : "Play Music"}</span>
            </button>
        </>
    );
};
export default MusicPlayer;
