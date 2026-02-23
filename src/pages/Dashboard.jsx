import React from 'react';
import { useEvents } from '../context/EventsContext';
import { Card } from '../components/ui/Card';
import { Calendar, AlertCircle, CheckCircle } from 'lucide-react';

const Dashboard = () => {
    const { events, unreadCount } = useEvents();

    const officialEvents = events.filter(e => e.isOfficial);
    const totalEvents = officialEvents.length;
    const todayEvents = officialEvents.filter(e => e.date === '2026-02-04').length;

    return (
        <div className="space-y-8">
            <div className="flex flex-col gap-2">
                <h1 className="text-3xl font-bold text-slate-900">Official Dashboard</h1>
                <p className="text-slate-600">Overview of your agenda and city activities.</p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="p-6 flex items-center gap-4 border-l-4 border-l-primary">
                    <div className="p-3 bg-primary/10 rounded-full text-primary">
                        <Calendar size={24} />
                    </div>
                    <div>
                        <p className="text-sm text-slate-500 font-medium">Total Agenda</p>
                        <h3 className="text-2xl font-bold">{totalEvents}</h3>
                    </div>
                </Card>

                <Card className="p-6 flex items-center gap-4 border-l-4 border-l-accent">
                    <div className="p-3 bg-accent/10 rounded-full text-accent">
                        <AlertCircle size={24} />
                    </div>
                    <div>
                        <p className="text-sm text-slate-500 font-medium">Urgent Today</p>
                        <h3 className="text-2xl font-bold">{todayEvents}</h3>
                    </div>
                </Card>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                <div className="p-6 border-b border-slate-100">
                    <h2 className="font-bold text-lg">Upcoming Official Agenda</h2>
                </div>
                <div className="divide-y divide-slate-100">
                    {officialEvents.map(event => (
                        <div key={event.id} className="p-6 hover:bg-slate-50 transition-colors flex items-center justify-between group">
                            <div className="flex gap-4">
                                <div className="w-16 h-16 rounded-lg bg-slate-200 overflow-hidden">
                                    <img src={event.image} alt="" className="w-full h-full object-cover" />
                                </div>
                                <div>
                                    <h4 className="font-semibold text-slate-900 group-hover:text-primary transition-colors">{event.title}</h4>
                                    <p className="text-sm text-slate-500">{event.date} • {event.time}</p>
                                    <span className="inline-block px-2 py-0.5 bg-slate-100 text-slate-600 text-xs rounded-full mt-1">
                                        {event.location}
                                    </span>
                                </div>
                            </div>
                            <button className="text-primary font-medium text-sm hover:underline">View</button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
