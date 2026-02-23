import React, { useState } from 'react';
import { useEvents } from '../context/EventsContext';
import EventCard from '../components/features/EventCard';
import SearchBar from '../components/features/SearchBar';
import CalendarView from '../components/features/CalendarView';
import { motion } from 'framer-motion';
import { Calendar, Grid3X3, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
    const { getFilteredEvents, userRole, events } = useEvents();
    const [viewMode, setViewMode] = useState('grid');
    const [selectedDate, setSelectedDate] = useState(null);
    const [selectedDateEvents, setSelectedDateEvents] = useState([]);

    // If user is admin, they might want to see how it looks for public, or see everything.
    // The current logic in Context: if role is admin, returns ALL events.
    // Let's stick to that.
    const visibleEvents = getFilteredEvents();

    const handleDateClick = (dateStr, dayEvents) => {
        setSelectedDate(dateStr);
        setSelectedDateEvents(dayEvents);
    };

    return (
        <div className="space-y-10">
            {/* Hero Section */}
            <section className="relative py-16 md:py-20 px-6 rounded-3xl overflow-hidden text-white h-[400px] flex items-center">

                {/* Dynamic Animated Background */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#8E0E12] via-[#B31317] to-[#5e0a0c] z-0 overflow-hidden">
                    {/* Animated Orbs */}
                    <motion.div
                        animate={{
                            scale: [1, 1.2, 1],
                            opacity: [0.3, 0.5, 0.3],
                            rotate: [0, 90, 0],
                        }}
                        transition={{
                            duration: 15,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                        className="absolute -top-20 -right-20 w-96 h-96 bg-[#D4AF37] rounded-full blur-[100px] opacity-30"
                    />
                    <motion.div
                        animate={{
                            x: [0, 50, 0],
                            y: [0, 30, 0],
                            scale: [1, 1.1, 1],
                        }}
                        transition={{
                            duration: 20,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                        className="absolute top-1/2 -left-20 w-72 h-72 bg-primary-light rounded-full blur-[80px] opacity-20"
                    />
                    <motion.div
                        animate={{
                            x: [0, -30, 0],
                            y: [0, -50, 0],
                            opacity: [0.2, 0.4, 0.2],
                        }}
                        transition={{
                            duration: 18,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                        className="absolute bottom-0 right-1/3 w-64 h-64 bg-accent rounded-full blur-[90px] opacity-20"
                    />

                    {/* Grid Pattern Overlay */}
                    <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
                    <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:30px_30px]" />
                </div>

                {/* Content */}
                <div className="relative z-10 w-full">
                    <div className="absolute inset-0 bg-gradient-to-tr from-primary-dark/40 via-transparent to-accent/30 z-0" />

                    {/* Logo Diskominfo di pojok kanan atas */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2 }}
                        className="absolute -top-10 right-0 md:top-0 md:right-0 z-10"
                    >
                        <div className="bg-white/15 backdrop-blur-md rounded-2xl p-3 md:p-4 shadow-lg border border-white/20">
                            <img
                                src="/logo-diskominfo.png"
                                alt="Diskominfo Kota Semarang"
                                className="h-12 md:h-16 w-auto object-contain drop-shadow-lg"
                            />
                        </div>
                    </motion.div>

                    <div className="relative z-10 max-w-2xl">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-1.5 mb-6 border border-white/10"
                        >
                            <div className="w-2 h-2 bg-accent rounded-full animate-pulse" />
                            <span className="text-xs font-semibold text-white/90">Sistem Informasi Kegiatan Kota Semarang</span>
                        </motion.div>

                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.05 }}
                            className="text-3xl md:text-5xl font-bold mb-4 leading-tight drop-shadow-lg"
                        >
                            Info<span className="text-accent">Kegiatan</span> <br />
                            Kota Semarang
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="text-base md:text-lg text-white/90 mb-6 max-w-lg drop-shadow-md font-medium"
                        >
                            Sistem proaktif yang otomatis memberi notifikasi dan sinkronisasi kalender kepada pimpinan daerah.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.15 }}
                            className="flex flex-wrap gap-3 text-xs text-white/80"
                        >
                            <div className="flex items-center gap-1.5 bg-black/30 backdrop-blur-sm rounded-full px-3 py-1 border border-white/10">
                                📊 Event Detection Engine
                            </div>
                            <div className="flex items-center gap-1.5 bg-black/30 backdrop-blur-sm rounded-full px-3 py-1 border border-white/10">
                                🔔 Notifikasi Otomatis
                            </div>
                            <div className="flex items-center gap-1.5 bg-black/30 backdrop-blur-sm rounded-full px-3 py-1 border border-white/10">
                                📅 Calendar Sync
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Agenda Recap Section */}
            <section>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Hari Ini */}
                    <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                                <span className="w-2 h-6 bg-red-600 rounded-full"></span>
                                Agenda Hari Ini
                            </h2>
                            <span className="text-sm font-medium text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
                                {new Date().toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long' })}
                            </span>
                        </div>

                        <div className="space-y-4">
                            {events.filter(e => e.date === new Date().toISOString().split('T')[0]).slice(0, 4).map((event, idx) => (
                                <motion.div
                                    key={event.id}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: idx * 0.1 }}
                                >
                                    <Link
                                        to={`/event/${event.id}`}
                                        className="flex items-start gap-4 p-3 hover:bg-slate-50 rounded-xl transition-colors group cursor-pointer block"
                                    >
                                        <div className="shrink-0 w-16 text-center">
                                            <div className="text-sm font-bold text-slate-800">{event.time.split(' - ')[0]}</div>
                                            <div className="text-xs text-slate-400">WIB</div>
                                        </div>
                                        <div className="flex-1 min-w-0 border-l border-slate-200 pl-4">
                                            <h3 className="font-semibold text-slate-700 truncate group-hover:text-primary transition-colors">{event.title}</h3>
                                            <div className="flex items-center gap-2 text-xs text-slate-500 mt-1">
                                                <MapPin size={12} />
                                                <span className="truncate">{event.location}</span>
                                            </div>
                                        </div>
                                    </Link>
                                </motion.div>
                            ))}
                            {events.filter(e => e.date === new Date().toISOString().split('T')[0]).length === 0 && (
                                <div className="text-center py-8 text-slate-400 italic text-sm">
                                    Tidak ada agenda kegiatan hari ini.
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Besok */}
                    <div className="bg-white/60 rounded-2xl p-6 border border-slate-100 backdrop-blur-sm">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-xl font-bold text-slate-700 flex items-center gap-2">
                                <span className="w-2 h-6 bg-amber-500 rounded-full"></span>
                                Agenda Besok
                            </h2>
                            <span className="text-sm font-medium text-slate-500 bg-white px-3 py-1 rounded-full shadow-sm">
                                {(() => {
                                    const d = new Date();
                                    d.setDate(d.getDate() + 1);
                                    return d.toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long' });
                                })()}
                            </span>
                        </div>

                        <div className="space-y-4">
                            {events.filter(e => {
                                const d = new Date();
                                d.setDate(d.getDate() + 1);
                                return e.date === d.toISOString().split('T')[0];
                            }).slice(0, 4).map((event, idx) => (
                                <motion.div
                                    key={event.id}
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: idx * 0.1 }}
                                >
                                    <Link
                                        to={`/event/${event.id}`}
                                        className="flex items-start gap-4 p-3 hover:bg-white rounded-xl transition-colors group cursor-pointer block"
                                    >
                                        <div className="shrink-0 w-16 text-center">
                                            <div className="text-sm font-bold text-slate-700">{event.time.split(' - ')[0]}</div>
                                            <div className="text-xs text-slate-400">WIB</div>
                                        </div>
                                        <div className="flex-1 min-w-0 border-l border-slate-200 pl-4">
                                            <h3 className="font-semibold text-slate-700 truncate group-hover:text-primary transition-colors">{event.title}</h3>
                                            <div className="flex items-center gap-2 text-xs text-slate-500 mt-1">
                                                <MapPin size={12} />
                                                <span className="truncate">{event.location}</span>
                                            </div>
                                        </div>
                                    </Link>
                                </motion.div>
                            ))}
                            {events.filter(e => {
                                const d = new Date();
                                d.setDate(d.getDate() + 1);
                                return e.date === d.toISOString().split('T')[0];
                            }).length === 0 && (
                                    <div className="text-center py-8 text-slate-400 italic text-sm">
                                        Belum ada agenda kegiatan untuk besok.
                                    </div>
                                )}
                        </div>
                    </div>
                </div>

            </section>

            {/* Search & Filter */}
            <section>
                <SearchBar />
            </section>

            {/* View Toggle + Events */}
            <section>
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold text-slate-800">
                        {userRole === 'public' ? 'Kegiatan Publik' : 'Semua Kegiatan'}
                    </h2>
                    <div className="flex items-center gap-1 bg-slate-100 rounded-lg p-1">
                        <button
                            onClick={() => setViewMode('grid')}
                            className={`p-2 rounded-md transition-colors ${viewMode === 'grid' ? 'bg-white shadow-sm text-primary' : 'text-slate-500'}`}
                        >
                            <Grid3X3 size={18} />
                        </button>
                        <button
                            onClick={() => setViewMode('calendar')}
                            className={`p-2 rounded-md transition-colors ${viewMode === 'calendar' ? 'bg-white shadow-sm text-primary' : 'text-slate-500'}`}
                        >
                            <Calendar size={18} />
                        </button>
                    </div>
                </div>

                {viewMode === 'grid' ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {visibleEvents.map((event, index) => (
                            <motion.div
                                key={event.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.05 }}
                            >
                                <EventCard event={event} />
                            </motion.div>
                        ))}
                        {visibleEvents.length === 0 && (
                            <div className="col-span-full text-center py-12 text-slate-500">
                                <p className="text-lg font-medium">Tidak ada kegiatan ditemukan.</p>
                                <p className="text-sm mt-1">Coba ubah filter atau kata kunci pencarian.</p>
                            </div>
                        )}
                    </div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        <div className="lg:col-span-2">
                            <CalendarView onDateClick={handleDateClick} />
                        </div>
                        <div className="space-y-4">
                            <h3 className="font-bold text-lg text-slate-800">
                                {selectedDate ? `Kegiatan ${selectedDate}` : 'Pilih tanggal di kalender'}
                            </h3>
                            {selectedDateEvents.length > 0 ? (
                                selectedDateEvents.map(evt => (
                                    <EventCard key={evt.id} event={evt} />
                                ))
                            ) : selectedDate ? (
                                <p className="text-slate-500 text-sm">Tidak ada kegiatan pada tanggal ini.</p>
                            ) : (
                                <p className="text-slate-500 text-sm">Klik pada tanggal untuk melihat kegiatan.</p>
                            )}
                        </div>
                    </div>
                )}
            </section>
        </div>
    );
};

export default Home;
