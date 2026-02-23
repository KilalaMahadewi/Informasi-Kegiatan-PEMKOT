import { useEffect } from 'react';
import { useMap, useMapEvents, Marker } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix Leaflet's default icon path issue
import iconUrl from 'leaflet/dist/images/marker-icon.png';
import iconRetinaUrl from 'leaflet/dist/images/marker-icon-2x.png';
import shadowUrl from 'leaflet/dist/images/marker-shadow.png';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl,
    iconUrl,
    shadowUrl,
});

export function MapLocationPicker({ position, onLocationSelect }) {
    const map = useMap();

    useMapEvents({
        click(e) {
            onLocationSelect({
                lat: e.latlng.lat,
                lng: e.latlng.lng,
            });
            map.flyTo(e.latlng, map.getZoom());
        },
    });

    // Update map view when position changes externally
    useEffect(() => {
        if (position) {
            map.setView([position.lat, position.lng], map.getZoom());
        }
    }, [position, map]);

    return position === null ? null : (
        <Marker position={[position.lat, position.lng]} />
    );
}

// Re-export Leaflet components to be used in the parent
export { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
