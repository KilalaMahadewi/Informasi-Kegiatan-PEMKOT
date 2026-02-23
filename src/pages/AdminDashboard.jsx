import React, { useState } from 'react';
import { useEvents } from '../context/EventsContext';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Modal } from '../components/ui/Modal';
import EventForm from '../components/features/EventForm';
import PriorityBadge from '../components/features/PriorityBadge';
import {
    Plus, Trash2, Edit3, CheckCircle, Clock, Calendar, Search,
    Bell, CalendarCheck, BarChart3, Filter, Eye
} from 'lucide-react';
import { Link } from 'react-router-dom';

const AdminDashboard = () => {
    const {
        events, addEvent, updateEvent, deleteEvent, verifyEvent, calendarSyncLog
    } = useEvents();

    const [showForm, setShowForm] = useState(false);
    const [editingEvent, setEditingEvent] = useState(null);
    const [filterStatus, setFilterStatus] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');

    const filteredEvents = events.filter(e => {
        if (filterStatus !== 'all' && e.status !== filterStatus) return false;
        if (searchQuery) {
            const q = searchQuery.toLowerCase();
            return (e.title || '').toLowerCase().includes(q) || (e.opd || '').toLowerCase().includes(q);
        }
        return true;
    });

    const stats = {
        total: events.length,
        verified: events.filter(e => e.status === 'verified').length,
        pending: events.filter(e => e.status === 'pending').length,
        strategic: events.filter(e => e.priority_level === 'strategis').length,
        notifSent: events.filter(e => e.send_notification).length,
        calendarSynced: events.filter(e => e.sync_calendar).length,
    };

    const handleSubmit = (formData) => {
        if (editingEvent) {
            updateEvent(editingEvent.id, formData);
        } else {
            // Auto-verify events created by admin so they appear on Home immediately
            addEvent({ ...formData, status: 'verified' });
        }
        setShowForm(false);
        setEditingEvent(null);
    };

    const handleEdit = (event) => {
        setEditingEvent(event);
        setShowForm(true);
    };

    const handleDelete = (id) => {
        if (confirm('Yakin hapus kegiatan ini?')) {
            deleteEvent(id);
        }
    };

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900">⚙️ Dashboard Admin</h1>
                    <p className="text-slate-600 mt-1">Kelola kegiatan, verifikasi, dan monitoring notifikasi.</p>
                </div>
                <Button onClick={() => { setEditingEvent(null); setShowForm(true); }} className="gap-2">
                    <Plus size={18} />
                    Tambah Kegiatan
                </Button>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {[
                    { label: 'Total', value: stats.total, icon: <BarChart3 size={20} />, color: 'text-slate-600 bg-slate-100' },
                    { label: 'Terverifikasi', value: stats.verified, icon: <CheckCircle size={20} />, color: 'text-emerald-600 bg-emerald-50' },
                    { label: 'Pending', value: stats.pending, icon: <Clock size={20} />, color: 'text-amber-600 bg-amber-50' },
                    { label: 'Strategis', value: stats.strategic, icon: <Calendar size={20} />, color: 'text-primary bg-primary/10' },
                    { label: 'Notifikasi', value: stats.notifSent, icon: <Bell size={20} />, color: 'text-blue-600 bg-blue-50' },
                    { label: 'Kalender', value: stats.calendarSynced, icon: <CalendarCheck size={20} />, color: 'text-accent-dark bg-accent/10' },
                ].map(stat => (
                    <Card key={stat.label} className="p-4">
                        <div className={`inline-flex p-2 rounded-lg mb-2 ${stat.color}`}>
                            {stat.icon}
                        </div>
                        <h4 className="text-2xl font-bold">{stat.value}</h4>
                        <p className="text-xs text-slate-500 font-medium">{stat.label}</p>
                    </Card>
                ))}
            </div>



            {/* Filter Bar */}
            <div className="flex flex-col md:flex-row gap-4">
                <div className="relative flex-1">
                    <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                        placeholder="Cari kegiatan atau OPD..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-primary/30 focus:border-primary outline-none"
                    />
                </div>
                <div className="flex items-center gap-2">
                    <Filter size={16} className="text-slate-400" />
                    {['all', 'verified', 'pending'].map(status => (
                        <button
                            key={status}
                            onClick={() => setFilterStatus(status)}
                            className={`px-3 py-1.5 text-xs font-medium rounded-full border transition-all ${filterStatus === status
                                ? 'bg-primary text-white border-primary'
                                : 'bg-white text-slate-600 border-slate-200 hover:border-primary'
                                }`}
                        >
                            {status === 'all' ? 'Semua' : status === 'verified' ? '✅ Verified' : '⏳ Pending'}
                        </button>
                    ))}
                </div>
            </div>

            {/* Events Table */}
            <Card className="overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-slate-100 bg-slate-50/50">
                                <th className="text-left px-6 py-3 text-xs font-semibold text-slate-500 uppercase">Kegiatan</th>
                                <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase">Target</th>
                                <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase">Prioritas</th>
                                <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase">Status</th>
                                <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase">Notif</th>
                                <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase">Kalender</th>
                                <th className="text-right px-6 py-3 text-xs font-semibold text-slate-500 uppercase">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {filteredEvents.map(event => (
                                <tr key={event.id} className="hover:bg-slate-50/50 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <img src={event.image} alt="" className="w-10 h-10 rounded-lg object-cover" />
                                            <div>
                                                <p className="font-semibold text-slate-900 text-sm">{event.title}</p>
                                                <p className="text-xs text-slate-500">{event.date} • {event.opd}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-4 py-4">
                                        <Badge variant={event.target_role} size="sm">
                                            {event.target_role === 'admin' ? 'Internal' : 'Umum'}
                                        </Badge>
                                    </td>
                                    <td className="px-4 py-4">
                                        <PriorityBadge level={event.priority_level} />
                                    </td>
                                    <td className="px-4 py-4">
                                        <Badge variant={event.status} size="sm">
                                            {event.status === 'verified' ? '✅ Verified' : '⏳ Pending'}
                                        </Badge>
                                    </td>
                                    <td className="px-4 py-4 text-center">
                                        {event.send_notification ? (
                                            <span className="text-emerald-500">✓</span>
                                        ) : (
                                            <span className="text-slate-300">—</span>
                                        )}
                                    </td>
                                    <td className="px-4 py-4 text-center">
                                        {event.sync_calendar ? (
                                            <span className="text-emerald-500">✓</span>
                                        ) : (
                                            <span className="text-slate-300">—</span>
                                        )}
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center justify-end gap-1">
                                            <Link to={`/event/${event.id}`}>
                                                <button className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-500 hover:text-primary transition-colors">
                                                    <Eye size={16} />
                                                </button>
                                            </Link>
                                            {event.status === 'pending' && (
                                                <button
                                                    onClick={() => verifyEvent(event.id)}
                                                    className="p-1.5 hover:bg-emerald-50 rounded-lg text-slate-500 hover:text-emerald-600 transition-colors"
                                                    title="Verifikasi"
                                                >
                                                    <CheckCircle size={16} />
                                                </button>
                                            )}
                                            <button
                                                onClick={() => handleEdit(event)}
                                                className="p-1.5 hover:bg-blue-50 rounded-lg text-slate-500 hover:text-blue-600 transition-colors"
                                                title="Edit"
                                            >
                                                <Edit3 size={16} />
                                            </button>
                                            <button
                                                onClick={() => handleDelete(event.id)}
                                                className="p-1.5 hover:bg-primary/10 rounded-lg text-slate-500 hover:text-primary transition-colors"
                                                title="Hapus"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>

            {/* Calendar Sync Log */}
            {calendarSyncLog.length > 0 && (
                <Card className="p-6">
                    <h3 className="font-bold text-lg mb-4">📅 Log Sinkronisasi Kalender</h3>
                    <div className="space-y-2">
                        {calendarSyncLog.slice(0, 5).map(log => (
                            <div key={log.id} className="flex items-center gap-3 text-sm bg-slate-50 rounded-lg p-3">
                                <CalendarCheck size={16} className="text-accent shrink-0" />
                                <span className="font-medium">{log.eventTitle}</span>
                                <Badge variant={log.target} size="xs">{log.target}</Badge>
                                <span className="text-slate-400 ml-auto text-xs">
                                    {new Date(log.timestamp).toLocaleString('id-ID')}
                                </span>
                            </div>
                        ))}
                    </div>
                </Card>
            )}

            {/* Event Form Modal */}
            <Modal
                isOpen={showForm}
                onClose={() => { setShowForm(false); setEditingEvent(null); }}
                title={editingEvent ? '✏️ Edit Kegiatan' : '➕ Tambah Kegiatan Baru'}
                size="lg"
            >
                <EventForm
                    event={editingEvent}
                    onSubmit={handleSubmit}
                    onCancel={() => { setShowForm(false); setEditingEvent(null); }}
                />
            </Modal>
        </div>
    );
};

export default AdminDashboard;
