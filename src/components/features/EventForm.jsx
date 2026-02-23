import React, { useState } from 'react';
import { Button } from '../ui/Button';
import { categories } from '../../data/events';
import { Save, X, Search, Loader2 } from 'lucide-react';
import { MapLocationPicker, MapContainer, TileLayer } from '../ui/MapPicker';

const EventForm = ({ event, onSubmit, onCancel }) => {
    const [form, setForm] = useState({
        title: event?.title || '',
        date: event?.date || '',
        time: event?.time || '',
        location: event?.location || '',
        lat: event?.lat || -6.9666,
        lng: event?.lng || 110.4196,
        category: event?.category || categories[0],
        image: event?.image || 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1000',
        description: event?.description || '',
        isOfficial: event?.isOfficial ?? false,
        target_role: event?.target_role || 'public',
        priority_level: event?.priority_level || 'umum',
        send_notification: event?.send_notification ?? false,
        sync_calendar: event?.sync_calendar ?? false,
        opd: event?.opd || '',
    });

    const [searchMapQuery, setSearchMapQuery] = useState('');
    const [isSearchingMap, setIsSearchingMap] = useState(false);

    const handleSearchLocation = async (e) => {
        e?.preventDefault();
        if (!searchMapQuery) return;

        setIsSearchingMap(true);
        try {
            const response = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(searchMapQuery + ' Semarang')}`);
            const data = await response.json();

            if (data && data.length > 0) {
                const { lat, lon } = data[0];
                setForm(prev => ({
                    ...prev,
                    lat: parseFloat(lat),
                    lng: parseFloat(lon)
                }));
            } else {
                alert('Lokasi tidak ditemukan di peta.');
            }
        } catch (error) {
            console.error("Map search error:", error);
            alert('Gagal mencari lokasi.');
        } finally {
            setIsSearchingMap(false);
        }
    };

    const handleChange = (field, value) => {
        setForm(prev => {
            const updated = { ...prev, [field]: value };

            return updated;
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(form);
    };

    const inputClass = "w-full px-4 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all bg-white";
    const labelClass = "block text-sm font-semibold text-slate-700 mb-1.5";

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            {/* Basic Info */}
            <div className="space-y-4">
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider border-b border-slate-100 pb-2">
                    Informasi Kegiatan
                </h3>

                <div>
                    <label className={labelClass}>Nama Kegiatan *</label>
                    <input
                        type="text"
                        required
                        value={form.title}
                        onChange={(e) => handleChange('title', e.target.value)}
                        className={inputClass}
                        placeholder="Masukkan nama kegiatan"
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className={labelClass}>Tanggal *</label>
                        <input
                            type="date"
                            required
                            value={form.date}
                            onChange={(e) => handleChange('date', e.target.value)}
                            className={inputClass}
                        />
                    </div>
                    <div>
                        <label className={labelClass}>Waktu *</label>
                        <input
                            type="text"
                            required
                            value={form.time}
                            onChange={(e) => handleChange('time', e.target.value)}
                            className={inputClass}
                            placeholder="08:00 - 10:00"
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className={labelClass}>Lokasi *</label>
                        <input
                            type="text"
                            required
                            value={form.location}
                            onChange={(e) => handleChange('location', e.target.value)}
                            className={inputClass}
                            placeholder="Masukkan lokasi"
                        />
                    </div>
                    <div>
                        <label className={labelClass}>OPD / Instansi</label>
                        <input
                            type="text"
                            value={form.opd}
                            onChange={(e) => handleChange('opd', e.target.value)}
                            className={inputClass}
                            placeholder="Dinas / Badan / OPD"
                        />
                    </div>
                </div>

                <div>
                    <label className={labelClass}>Kategori</label>
                    <select
                        value={form.category}
                        onChange={(e) => handleChange('category', e.target.value)}
                        className={inputClass}
                    >
                        {categories.map(cat => (
                            <option key={cat} value={cat}>{cat}</option>
                        ))}
                    </select>
                </div>

                <div>
                    <label className={labelClass}>Deskripsi *</label>
                    <textarea
                        required
                        rows={3}
                        value={form.description}
                        onChange={(e) => handleChange('description', e.target.value)}
                        className={inputClass + " resize-none"}
                        placeholder="Deskripsi singkat kegiatan"
                    />
                </div>

                <div>
                    <label className={labelClass}>URL Gambar</label>
                    <input
                        type="url"
                        value={form.image}
                        onChange={(e) => handleChange('image', e.target.value)}
                        className={inputClass}
                        placeholder="https://..."
                    />
                </div>

                {/* Map Integration */}
                <div className="space-y-3">
                    <label className={labelClass}>
                        Lokasi Peta (Koordinat: {form.lat?.toFixed(4)}, {form.lng?.toFixed(4)})
                    </label>

                    {/* Map Search Bar */}
                    <div className="flex gap-2">
                        <input
                            type="text"
                            placeholder="Cari lokasi (contoh: Simpang Lima)..."
                            className="flex-1 px-3 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
                            value={searchMapQuery}
                            onChange={(e) => setSearchMapQuery(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleSearchLocation(e)}
                        />
                        <Button
                            type="button"
                            onClick={handleSearchLocation}
                            disabled={isSearchingMap}
                            variant="outline"
                            className="shrink-0"
                        >
                            {isSearchingMap ? <Loader2 size={16} className="animate-spin" /> : <Search size={16} />}
                        </Button>
                    </div>

                    <div className="h-64 w-full rounded-md overflow-hidden border border-slate-300 z-0 relative">
                        <MapContainer
                            center={[form.lat || -6.9932, form.lng || 110.4203]}
                            zoom={13}
                            style={{ height: '100%', width: '100%' }}
                        >
                            <TileLayer
                                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                                attribution='&copy; OpenStreetMap contributors'
                            />
                            <MapLocationPicker
                                position={form.lat && form.lng ? { lat: form.lat, lng: form.lng } : null}
                                onLocationSelect={(pos) => setForm(prev => ({ ...prev, lat: pos.lat, lng: pos.lng }))}
                            />
                        </MapContainer>
                    </div>
                    <p className="text-xs text-slate-500">Klik pada peta untuk menyesuaikan lokasi tepat.</p>
                </div>




            </div>



            {/* Toggles */}
            <div className="space-y-4">
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider border-b border-slate-100 pb-2">
                    Notifikasi & Kalender
                </h3>

                <div className="space-y-3">
                    <label className="flex items-center gap-3 cursor-pointer group">
                        <div className="relative">
                            <input
                                type="checkbox"
                                checked={form.send_notification}
                                onChange={(e) => handleChange('send_notification', e.target.checked)}
                                className="sr-only peer"
                            />
                            <div className="w-10 h-6 bg-slate-200 rounded-full peer-checked:bg-primary transition-colors" />
                            <div className="absolute left-0.5 top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform peer-checked:translate-x-4" />
                        </div>
                        <div>
                            <p className="text-sm font-medium text-slate-700 group-hover:text-slate-900">Kirim Notifikasi Eksekutif</p>
                            <p className="text-xs text-slate-500">Notifikasi otomatis ke pimpinan daerah terkait</p>
                        </div>
                    </label>

                    <label className="flex items-center gap-3 cursor-pointer group">
                        <div className="relative">
                            <input
                                type="checkbox"
                                checked={form.sync_calendar}
                                onChange={(e) => handleChange('sync_calendar', e.target.checked)}
                                className="sr-only peer"
                            />
                            <div className="w-10 h-6 bg-slate-200 rounded-full peer-checked:bg-primary transition-colors" />
                            <div className="absolute left-0.5 top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform peer-checked:translate-x-4" />
                        </div>
                        <div>
                            <p className="text-sm font-medium text-slate-700 group-hover:text-slate-900">Sinkronisasi Kalender</p>
                            <p className="text-xs text-slate-500">Auto-add ke kalender pribadi pimpinan (.ics)</p>
                        </div>
                    </label>
                </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 pt-4 border-t border-slate-100">
                <Button type="submit" className="flex-1 gap-2">
                    <Save size={16} />
                    {event ? 'Update Kegiatan' : 'Simpan Kegiatan'}
                </Button>
                <Button type="button" variant="outline" onClick={onCancel} className="gap-2">
                    <X size={16} />
                    Batal
                </Button>
            </div>
        </form>
    );
};

export default EventForm;
