import React from 'react';
import { downloadICS } from '../utils/calendar';

const EventCard = ({ event, isOfficialMode }) => {
    const handleAddToCalendar = () => {
        downloadICS(event);
        alert(`Success! '${event.title}' has been exported to your calendar.`);
    };

    return (
        <div className="card event-card">
            <div
                className="event-image"
                style={{
                    backgroundImage: `url(${event.image})`,
                    height: '200px',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center'
                }}
            />
            <div style={{ padding: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                    <span className="badge" style={{ backgroundColor: event.isOfficial ? '#FFF7ED' : '#EFF6FF', color: event.isOfficial ? '#C2410C' : '#1D4ED8' }}>
                        {event.category}
                    </span>
                    {event.isOfficial && <span className="badge" style={{ backgroundColor: '#FEF2F2', color: '#B91C1C' }}>RESTRICTED</span>}
                </div>

                <h3 style={{ marginBottom: '0.5rem', fontSize: '1.25rem' }}>{event.title}</h3>

                <div style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', marginBottom: '1rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
                        <span>📅</span> {event.date} • {event.time}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <span>📍</span> {event.location}
                    </div>
                </div>

                <p style={{ fontSize: '0.95rem', marginBottom: '1.5rem', color: '#334155' }}>
                    {event.description}
                </p>

                <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button className="btn btn-outline" style={{ width: '100%' }}>Detail</button>

                    {isOfficialMode && (
                        <button
                            className="btn btn-primary"
                            onClick={handleAddToCalendar}
                            title="Add to Official Agenda"
                            style={{ whiteSpace: 'nowrap' }}
                        >
                            📅 Add to Agenda
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};

export default EventCard;
