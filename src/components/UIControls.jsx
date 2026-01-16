import React, { useState } from 'react';

const UIControls = ({ currentShape, onShapeChange, currentColor, onColorChange, handStatus }) => {
    const [minimized, setMinimized] = useState(true); // Default minimized

    return (
        <div className={`controls-panel glass ${minimized ? 'minimized' : ''}`}>
            <button
                id="toggle-controls"
                className="toggle-btn"
                title={minimized ? "Show Controls" : "Hide Controls"}
                onClick={() => setMinimized(!minimized)}
            >
                <i className="ri-arrow-left-s-line"></i>
            </button>
            <div className="controls-content">
                {['sphere', 'heart', 'flower', 'saturn'].map(shape => (
                    <button
                        key={shape}
                        className={`control-btn ${currentShape === shape ? 'active' : ''}`}
                        onClick={() => onShapeChange(shape)}
                    >
                        {shape.charAt(0).toUpperCase() + shape.slice(1)}
                    </button>
                ))}

                <div className="divider"></div>

                <input
                    type="color"
                    id="particle-color"
                    value={currentColor}
                    onChange={(e) => onColorChange(e.target.value)}
                />

                <span className="status-badge" style={{ color: handStatus && handStatus.includes("Detected") ? 'green' : '' }}>
                    {handStatus || "Waiting for Hand..."}
                </span>
            </div>
        </div>
    );
};

export default UIControls;
