import React from 'react';

const Navbar = ({ isOfficialMode, toggleMode, unreadCount }) => {
    return (
        <nav className="glass" style={{ position: 'sticky', top: 0, index: 50, padding: '1rem 0' }}>
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ width: '40px', height: '40px', background: 'var(--color-primary)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 'bold' }}>
                        SMG
                    </div>
                    <span style={{ fontWeight: '700', fontSize: '1.25rem' }}>
                        Info
                        <span style={{ color: 'var(--color-primary)' }}>Kegiatan</span>
                    </span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    {isOfficialMode && (
                        <div style={{ position: 'relative', cursor: 'pointer' }}>
                            <span style={{ fontSize: '1.5rem' }}>🔔</span>
                            {unreadCount > 0 && (
                                <span style={{
                                    position: 'absolute',
                                    top: '-5px',
                                    right: '-5px',
                                    background: 'var(--color-primary)',
                                    color: 'white',
                                    borderRadius: '50%',
                                    width: '20px',
                                    height: '20px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontSize: '0.75rem'
                                }}>
                                    {unreadCount}
                                </span>
                            )}
                        </div>
                    )}

                    <button
                        onClick={toggleMode}
                        className={`btn ${isOfficialMode ? 'btn-primary' : 'btn-outline'}`}
                    >
                        {isOfficialMode ? '👤 Official View (Walikota)' : '🌍 Public View'}
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
