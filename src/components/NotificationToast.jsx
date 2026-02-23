import React, { useEffect, useState } from 'react';

const NotificationToast = ({ message, onClose }) => {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        if (message) {
            setVisible(true);
            const timer = setTimeout(() => {
                setVisible(false);
                setTimeout(onClose, 300); // Wait for animation to finish
            }, 5000); // 5s duration
            return () => clearTimeout(timer);
        }
    }, [message, onClose]);

    if (!message) return null;

    return (
        <div
            style={{
                position: 'fixed',
                bottom: '2rem',
                right: '2rem',
                background: 'white',
                padding: '1rem',
                borderRadius: '1rem',
                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                borderLeft: '4px solid var(--color-primary)',
                width: '320px',
                transform: visible ? 'translateX(0)' : 'translateX(120%)',
                opacity: visible ? 1 : 0,
                transition: 'all 0.3s cubic-bezier(0.68, -0.55, 0.27, 1.55)',
                zIndex: 100
            }}
        >
            <div style={{ fontSize: '1.5rem' }}>📢</div>
            <div>
                <h4 style={{ fontSize: '0.9rem', marginBottom: '0.25rem' }}>Notification</h4>
                <p style={{ fontSize: '0.85rem', color: '#64748B' }}>{message}</p>
            </div>
            <button
                onClick={() => setVisible(false)}
                style={{ marginLeft: 'auto', background: 'none', border: 'none', fontSize: '1.2rem', color: '#94A3B8' }}
            >
                ×
            </button>
        </div>
    );
};

export default NotificationToast;
