import React from 'react';

const Hero = () => {
    return (
        <header style={{
            background: 'linear-gradient(135deg, var(--color-primary) 0%, #1E293B 100%)',
            color: 'white',
            padding: '4rem 0',
            marginBottom: '3rem',
            borderRadius: '0 0 2rem 2rem'
        }}>
            <div className="container">
                <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem', maxWidth: '600px' }}>
                    Dapatkan Informasi Terkini Seputar Kegiatan <span style={{ color: 'var(--color-accent)' }}>Kota Semarang</span>
                </h1>
                <p style={{ opacity: 0.9, fontSize: '1.1rem', maxWidth: '500px' }}>
                    Satu pintu untuk semua akses informasi event, agenda pemerintahan, dan kegiatan masyarakat di Kota Semarang.
                </p>
            </div>
        </header>
    );
};

export default Hero;
