import React, { useState } from 'react';

const CameraModal = ({ onEnable }) => {
    const [visible, setVisible] = useState(true);
    const [loading, setLoading] = useState(false);

    const handleEnable = () => {
        setLoading(true);
        if (!onEnable) {
            alert("Camera function not ready yet.");
            setLoading(false);
            return;
        }
        onEnable().then(() => {
            setVisible(false);
        }).catch((err) => {
            console.error(err);
            setLoading(false);
            alert("Permission Failed or Camera Error: " + err);
        });
    }

    if (!visible) return null;

    return (
        <div className="modal-overlay">
            <div className="modal-content glass">
                <h2>Experience the Magic ✨</h2>
                <p>Allow camera access to interact with the particles using your hands.</p>
                <p className="modal-note">(We do not record or save any video)</p>
                <div className="modal-actions">
                    <button onClick={handleEnable} className="enable-btn" disabled={loading}>
                        {loading ? "Starting..." : "Yes, Enable Camera"}
                    </button>
                    <button onClick={() => setVisible(false)} className="skip-btn" disabled={loading}>
                        No, Enter without Camera
                    </button>
                </div>
            </div>
        </div>
    );
};
export default CameraModal;
