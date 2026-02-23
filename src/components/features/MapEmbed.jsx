import React from 'react';

const MapEmbed = ({ lat, lng, location, className = '' }) => {
    // Using OpenStreetMap embed as a free alternative to Google Maps API
    const mapUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${lng - 0.005},${lat - 0.005},${lng + 0.005},${lat + 0.005}&layer=mapnik&marker=${lat},${lng}`;
    const linkUrl = `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lng}#map=16/${lat}/${lng}`;

    return (
        <div className={`rounded-xl overflow-hidden border border-slate-200 ${className}`}>
            <iframe
                title={`Map - ${location}`}
                src={mapUrl}
                className="w-full h-64 border-0"
                loading="lazy"
            />
            <div className="bg-white px-4 py-2.5 border-t border-slate-100">
                <a
                    href={linkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-primary hover:underline font-medium"
                >
                    🗺️ Buka di Google Maps / OpenStreetMap
                </a>
            </div>
        </div>
    );
};

export default MapEmbed;
