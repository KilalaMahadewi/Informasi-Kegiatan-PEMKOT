import React, { useState } from 'react';
import { useEvents } from '../context/EventsContext';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import PriorityBadge from '../components/features/PriorityBadge';
import CalendarView from '../components/features/CalendarView';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
    Calendar, Clock, MapPin, AlertTriangle, Bell, CalendarCheck,
    CheckCircle, Download, ChevronRight, Star, Shield
} from 'lucide-react';

const ExecutiveDashboard = () => {
    const {
        userRole, events, getTodayAgenda, getStrategicAgenda, getUpcomingAgenda,
        notifications, handleCalendarSync, clearNotifications
    } = useEvents();

    const todayAgenda = getTodayAgenda();
    const strategicAgenda = getStrategicAgenda();
    const upcomingAgenda = getUpcomingAgenda();

    const today = new Date();
    const dateOpts = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const todayFormatted = today.toLocaleDateString('id-ID', dateOpts);

    const roleName = userRole === 'walikota' ? 'Walikota' : 'Sekretaris Daerah';
    const roleIcon = userRole === 'walikota' ? '👔' : '📋';

    // Count events with reminders (tomorrow)
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const tomorrowStr = tomorrow.toISOString().split('T')[0];
    const tomorrowAgenda = events.filter(e =>
        e.target_role === userRole && e.date === tomorrowStr && e.status === 'verified'
    );

    return (
        <div className="space-y-8">
            {/* Executive Header */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="relative bg-gradient-to-br from-primary-dark via-primary to-primary-header rounded-2xl p-8 text-white overflow-hidden"
            >
                <div className="absolute top-0 right-0 w-32 h-32 bg-accent/10 rounded-full blur-2xl" />
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full blur-xl" />

                <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center text-2xl">
                            {roleIcon}
                        </div>
                        <div>
                            <h1 className="text-2xl md:text-3xl font-bold">Dashboard {roleName}</h1>
                            <p className="text-white/70 text-sm">{todayFormatted}</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
                        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                            <p className="text-white/60 text-xs font-medium mb-1">Agenda Hari Ini</p>
                            <p className="text-3xl font-bold">{todayAgenda.length}</p>
                        </div>
                        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                            <p className="text-white/60 text-xs font-medium mb-1">Strategis</p>
                            <p className="text-3xl font-bold text-accent">{strategicAgenda.length}</p>
                        </div>
                        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                            <p className="text-white/60 text-xs font-medium mb-1">Notifikasi</p>
                            <p className="text-3xl font-bold">{notifications.length}</p>
                        </div>
                        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                            <p className="text-white/60 text-xs font-medium mb-1">Agenda Besok</p>
                            <p className="text-3xl font-bold">{tomorrowAgenda.length}</p>
                        </div>
                    </div>
                </div>
            </motion.div>

            {/* Today's Agenda - Priority Section */}
            <section>
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                        <AlertTriangle size={20} className="text-primary" />
                        Agenda Hari Ini
                    </h2>
                    {todayAgenda.length > 0 && (
                        <Badge variant="strategis" size="md">{todayAgenda.length} Kegiatan</Badge>
                    )}
                </div>

                {todayAgenda.length > 0 ? (
                    <div className="space-y-3">
                        {todayAgenda.map((event, i) => (
                            <motion.div
                                key={event.id}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.1 }}
                            >
                                <Card className="p-5 flex items-center gap-4 border-l-4 border-l-primary hover:shadow-md transition-all">
                                    <img src={event.image} alt="" className="w-16 h-16 rounded-xl object-cover shrink-0" />
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-2 mb-1 flex-wrap">
                                            <PriorityBadge level={event.priority_level} />
                                            <Badge variant="info" size="xs">{event.category}</Badge>
                                        </div>
                                        <h4 className="font-bold text-slate-900">{event.title}</h4>
                                        <div className="flex items-center gap-4 text-sm text-slate-500 mt-1">
                                            <span className="flex items-center gap-1">
                                                <Clock size={14} /> {event.time}
                                            </span>
                                            <span className="flex items-center gap-1">
                                                <MapPin size={14} /> {event.location}
                                            </span>
                                        </div>
                                        <p className="text-xs text-slate-400 mt-1">📌 {event.opd}</p>
                                    </div>
                                    <div className="flex flex-col gap-2 shrink-0">
                                        <Button
                                            size="sm"
                                            onClick={() => handleCalendarSync(event)}
                                            className="gap-1"
                                        >
                                            <Download size={14} /> .ics
                                        </Button>
                                        <Link to={`/event/${event.id}`}>
                                            <Button size="sm" variant="outline" className="w-full gap-1">
                                                Detail <ChevronRight size={14} />
                                            </Button>
                                        </Link>
                                    </div>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                ) : (
                    <Card className="p-8 text-center">
                        <CheckCircle size={48} className="mx-auto text-emerald-400 mb-3" />
                        <h3 className="font-bold text-lg text-slate-700">Tidak Ada Agenda Hari Ini</h3>
                        <p className="text-slate-500 text-sm mt-1">Anda tidak memiliki agenda terjadwal untuk hari ini.</p>
                    </Card>
                )}
            </section>

            {/* Two Column: Strategic Agenda + Calendar */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Strategic Agenda */}
                <section>
                    <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2 mb-4">
                        <Star size={20} className="text-accent" />
                        Agenda Strategis
                    </h2>
                    <div className="space-y-3">
                        {strategicAgenda.length > 0 ? strategicAgenda.map(event => (
                            <Card key={event.id} className="p-4 hover:shadow-md transition-all">
                                <div className="flex items-start gap-3">
                                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0">
                                        <AlertTriangle size={20} />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <h4 className="font-semibold text-slate-900 text-sm">{event.title}</h4>
                                        <p className="text-xs text-slate-500 mt-0.5">
                                            📅 {event.date} • ⏰ {event.time}
                                        </p>
                                        <p className="text-xs text-slate-500">📍 {event.location}</p>
                                        <div className="flex items-center gap-2 mt-2">
                                            {event.send_notification && (
                                                <span className="text-xs text-emerald-600 flex items-center gap-1">
                                                    <Bell size={12} /> Notified
                                                </span>
                                            )}
                                            {event.sync_calendar && (
                                                <span className="text-xs text-accent-dark flex items-center gap-1">
                                                    <CalendarCheck size={12} /> Synced
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                    <Button
                                        size="sm"
                                        variant="outline"
                                        onClick={() => handleCalendarSync(event)}
                                        className="shrink-0"
                                    >
                                        <Download size={14} />
                                    </Button>
                                </div>
                            </Card>
                        )) : (
                            <Card className="p-6 text-center text-slate-500 text-sm">
                                Tidak ada agenda strategis saat ini.
                            </Card>
                        )}
                    </div>
                </section>

                {/* Calendar */}
                <section>
                    <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2 mb-4">
                        <Calendar size={20} className="text-primary" />
                        Kalender Pribadi
                    </h2>
                    <CalendarView />
                </section>
            </div>

            {/* Reminder Section */}
            {tomorrowAgenda.length > 0 && (
                <section>
                    <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2 mb-4">
                        ⏰ Reminder H-1
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {tomorrowAgenda.map(event => (
                            <Card key={event.id} className="p-4 border-l-4 border-l-accent">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                                        <Clock size={18} className="text-accent" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <h4 className="font-semibold text-sm text-slate-900">{event.title}</h4>
                                        <p className="text-xs text-slate-500">{event.date} • {event.time}</p>
                                    </div>
                                    <PriorityBadge level={event.priority_level} size="xs" />
                                </div>
                            </Card>
                        ))}
                    </div>
                </section>
            )}

            {/* Upcoming Agenda List */}
            <section>
                <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2 mb-4">
                    <Shield size={20} className="text-blue-500" />
                    Agenda Mendatang
                </h2>
                <Card className="overflow-hidden">
                    <div className="divide-y divide-slate-50">
                        {upcomingAgenda.length > 0 ? upcomingAgenda.map(event => (
                            <div key={event.id} className="p-4 hover:bg-slate-50/50 transition-colors flex items-center gap-4 group">
                                <img src={event.image} alt="" className="w-12 h-12 rounded-lg object-cover shrink-0" />
                                <div className="flex-1 min-w-0">
                                    <h4 className="font-semibold text-sm text-slate-900 group-hover:text-primary transition-colors">{event.title}</h4>
                                    <p className="text-xs text-slate-500">{event.date} • {event.time} • {event.location}</p>
                                </div>
                                <PriorityBadge level={event.priority_level} size="xs" />
                                <Link to={`/event/${event.id}`}>
                                    <Button size="sm" variant="ghost">
                                        <ChevronRight size={16} />
                                    </Button>
                                </Link>
                            </div>
                        )) : (
                            <div className="p-8 text-center text-slate-500 text-sm">
                                Tidak ada agenda mendatang.
                            </div>
                        )}
                    </div>
                </Card>
            </section>

            {/* Notifications Panel */}
            {notifications.length > 0 && (
                <section>
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                            <Bell size={20} className="text-primary" />
                            Notifikasi
                        </h2>
                        <Button size="sm" variant="ghost" onClick={clearNotifications}>
                            Hapus Semua
                        </Button>
                    </div>
                    <div className="space-y-2">
                        {notifications.map(notif => (
                            <Card key={notif.id} className={`p-4 border-l-4 ${notif.type === 'urgent' ? 'border-l-primary' :
                                    notif.type === 'reminder' ? 'border-l-accent' : 'border-l-blue-400'
                                }`}>
                                <div className="flex items-center gap-3">
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${notif.type === 'urgent' ? 'bg-primary/10 text-primary' :
                                            notif.type === 'reminder' ? 'bg-accent/10 text-accent' : 'bg-blue-50 text-blue-500'
                                        }`}>
                                        {notif.type === 'urgent' ? <AlertTriangle size={16} /> :
                                            notif.type === 'reminder' ? <Clock size={16} /> : <Bell size={16} />}
                                    </div>
                                    <p className="text-sm text-slate-700 flex-1">{notif.message}</p>
                                    <span className="text-xs text-slate-400">
                                        {notif.type === 'urgent' ? '🔴' : notif.type === 'reminder' ? '⏰' : '📌'}
                                    </span>
                                </div>
                            </Card>
                        ))}
                    </div>
                </section>
            )}
        </div>
    );
};

export default ExecutiveDashboard;
