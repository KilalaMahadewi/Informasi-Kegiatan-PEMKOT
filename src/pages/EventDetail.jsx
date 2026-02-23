import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useEvents } from '../context/EventsContext';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import PriorityBadge from '../components/features/PriorityBadge';
import MapEmbed from '../components/features/MapEmbed';
import { ArrowLeft, Calendar, Clock, MapPin, Download, Building2, User } from 'lucide-react';

const EventDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { events, handleCalendarSync, userRole } = useEvents();

    const event = events.find(e => e.id === parseInt(id));

    if (!event) {
        return (
            <div className="min-h-[50vh] flex flex-col items-center justify-center gap-4">
                <h2 className="text-2xl font-bold">Kegiatan tidak ditemukan</h2>
                <Button onClick={() => navigate('/')} variant="outline">Kembali</Button>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
            {/* Image Header */}
            <div className="h-64 md:h-96 w-full relative">
                <img src={event.image} alt={event.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <Button
                    variant="secondary"
                    className="absolute top-4 left-4 gap-2"
                    onClick={() => navigate(-1)}
                >
                    <ArrowLeft size={16} /> Kembali
                </Button>

                {/* Badges on Image */}
                <div className="absolute bottom-4 left-4 flex gap-2 flex-wrap">
                    <Badge variant="info" size="md">{event.category}</Badge>
                    <PriorityBadge level={event.priority_level} size="md" />
                    {event.target_role !== 'public' && (
                        <Badge variant={event.target_role} size="md">
                            {event.target_role === 'walikota' ? '👔 Walikota' : '📋 Sekda'}
                        </Badge>
                    )}
                    {event.isOfficial && (
                        <Badge variant="accent" size="md">OFFICIAL</Badge>
                    )}
                </div>
            </div>

            <div className="p-6 md:p-8">
                {/* Status Bar */}
                <div className="flex items-center gap-3 mb-4">
                    <Badge variant={event.status} size="sm">
                        {event.status === 'verified' ? '✅ Terverifikasi' : '⏳ Menunggu Verifikasi'}
                    </Badge>
                    {event.send_notification && (
                        <span className="text-xs text-emerald-600 font-medium">🔔 Notifikasi Aktif</span>
                    )}
                    {event.sync_calendar && (
                        <span className="text-xs text-accent-dark font-medium">📅 Kalender Sync</span>
                    )}
                </div>

                <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">{event.title}</h1>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                    {/* Description */}
                    <div className="col-span-2 space-y-6">
                        <div>
                            <h3 className="text-lg font-semibold mb-2">Tentang Kegiatan</h3>
                            <p className="text-slate-600 leading-relaxed text-lg">
                                {event.description}
                            </p>
                        </div>

                        {/* Map */}
                        {event.lat && event.lng && (
                            <div>
                                <h3 className="text-lg font-semibold mb-2">📍 Lokasi</h3>
                                <MapEmbed lat={event.lat} lng={event.lng} location={event.location} />
                            </div>
                        )}
                    </div>

                    {/* Sidebar Info */}
                    <div className="space-y-4">
                        <div className="bg-slate-50 p-6 rounded-xl space-y-4">
                            <div className="flex items-start gap-3">
                                <Calendar className="text-primary mt-1 shrink-0" size={20} />
                                <div>
                                    <p className="text-sm text-slate-500 font-medium">Tanggal</p>
                                    <p className="font-semibold">{event.date}</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <Clock className="text-primary mt-1 shrink-0" size={20} />
                                <div>
                                    <p className="text-sm text-slate-500 font-medium">Waktu</p>
                                    <p className="font-semibold">{event.time}</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <MapPin className="text-primary mt-1 shrink-0" size={20} />
                                <div>
                                    <p className="text-sm text-slate-500 font-medium">Lokasi</p>
                                    <p className="font-semibold">{event.location}</p>
                                </div>
                            </div>
                            {event.opd && (
                                <div className="flex items-start gap-3">
                                    <Building2 className="text-primary mt-1 shrink-0" size={20} />
                                    <div>
                                        <p className="text-sm text-slate-500 font-medium">OPD / Instansi</p>
                                        <p className="font-semibold">{event.opd}</p>
                                    </div>
                                </div>
                            )}
                            <div className="flex items-start gap-3">
                                <User className="text-primary mt-1 shrink-0" size={20} />
                                <div>
                                    <p className="text-sm text-slate-500 font-medium">Target</p>
                                    <p className="font-semibold capitalize">{event.target_role}</p>
                                </div>
                            </div>
                        </div>

                        {/* Calendar Download */}
                        {(userRole === 'walikota' || userRole === 'sekda' || userRole === 'admin') && (
                            <Button
                                className="w-full gap-2"
                                onClick={() => handleCalendarSync(event)}
                            >
                                <Download size={16} />
                                Download .ics Kalender
                            </Button>
                        )}

                        {userRole === 'public' && (
                            <Button className="w-full">Daftar Kegiatan</Button>
                        )}

                        {/* Event-Driven Logic Info */}
                        {event.target_role !== 'public' && event.priority_level === 'strategis' && (
                            <div className="bg-primary/5 border border-primary/20 rounded-xl p-4 text-sm">
                                <p className="font-bold text-primary mb-1">⚡ Event-Driven Active</p>
                                <p className="text-slate-600 text-xs">
                                    Kegiatan ini secara otomatis mengirim notifikasi dan sinkronisasi kalender kepada{' '}
                                    <strong>{event.target_role === 'walikota' ? 'Walikota' : 'Sekda'}</strong>.
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EventDetail;
