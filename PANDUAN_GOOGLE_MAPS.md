# Panduan Integrasi Google Maps API

Untuk menambahkan fitur peta menggunakan Google Maps, Anda perlu memiliki **API Key** dari Google Cloud Platform. Berikut adalah langkah-langkah lengkapnya:

## 1. Dapatkan API Key Google Maps

1.  Kunjungi [Google Cloud Console](https://console.cloud.google.com/).
2.  Buat **Project Baru** (atau pilih project yang sudah ada).
3.  Buka menu navigasi (garis tiga di kiri atas) -> **APIs & Services** -> **Library**.
4.  Cari **"Maps JavaScript API"**, lalu klik **Enable**.
5.  Pergi ke **APIs & Services** -> **Credentials**.
6.  Klik **Create Credentials** -> **API Key**.
7.  Salin API Key Anda (Contoh: `AIzaSyB...`).

> **Pentig:** Pastikan untuk membatasi (restrict) API Key Anda hanya untuk domain website Anda agar tidak disalahgunakan orang lain.

## 2. Install Library React Google Maps

Jalankan perintah berikut di terminal VS Code Anda:

```bash
npm install @react-google-maps/api
```

## 3. Konfigurasi Environment Variable

Buat file `.env` di folder root project (sejajar dengan package.json) jika belum ada, dan tambahkan:

```env
VITE_GOOGLE_MAPS_API_KEY=MASUKKAN_API_KEY_ANDA_DISINI
```

## 4. Implementasi Kode

Buat komponen `GoogleMapPicker.jsx` di `src/components/ui/`:

```jsx
import React, { useState, useCallback } from 'react';
import { GoogleMap, useJsApiLoader, Marker } from '@react-google-maps/api';

const containerStyle = {
  width: '100%',
  height: '300px'
};

const center = {
  lat: -6.9932,
  lng: 110.4203
};

function GoogleMapPicker({ onLocationSelect }) {
  const { isLoaded } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY
  })

  const [marker, setMarker] = useState(null);

  const onLoad = useCallback(function callback(map) {
    // map instance
  }, [])

  const onUnmount = useCallback(function callback(map) {
    setMarker(null)
  }, [])

  const handleMapClick = (e) => {
      const newPos = {
          lat: e.latLng.lat(),
          lng: e.latLng.lng()
      };
      setMarker(newPos);
      onLocationSelect(newPos);
  };

  return isLoaded ? (
      <GoogleMap
        mapContainerStyle={containerStyle}
        center={center}
        zoom={13}
        onLoad={onLoad}
        onUnmount={onUnmount}
        onClick={handleMapClick}
      >
        {marker && <Marker position={marker} />}
      </GoogleMap>
  ) : <></>
}

export default React.memo(GoogleMapPicker)
```

## 5. Gunakan di EventForm

Import dan gunakan komponen tersebut di `EventForm.jsx`.

```jsx
import GoogleMapPicker from '../ui/GoogleMapPicker';

// ... di dalam form
<div className="rounded-lg overflow-hidden">
    <GoogleMapPicker onLocationSelect={(pos) => {
        handleChange('lat', pos.lat);
        handleChange('lng', pos.lng);
    }} />
</div>
```
