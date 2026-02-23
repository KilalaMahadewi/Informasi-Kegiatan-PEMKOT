import React from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { useEvents } from '../../context/EventsContext';
import { downloadICS } from '../../utils/calendar';
import PriorityBadge from './PriorityBadge';
import { Calendar, Clock, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

const EventCard = ({ event }) => {
    const { userRole, handleCalendarSync } = useEvents();

    const handleAddToCalendar = (e) => {
        e.preventDefault();
        handleCalendarSync(event);
    };

    return (
        <Card hoverEffect className="group h-full flex flex-col">
            <div className="relative h-48 overflow-hidden">
                <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4 flex gap-2 flex-wrap">
                    <Badge variant={event.isOfficial ? 'accent' : 'info'}>
                        {event.category}
                    </Badge>
                    {event.target_role !== 'public' && (
                        <Badge variant={event.target_role}>
                            {event.target_role === 'walikota' ? '👔 Walikota' : '📋 Sekda'}
                        </Badge>
                    )}
                </div>
                {/* Priority indicator */}
                <div className="absolute top-4 right-4">
                    <PriorityBadge level={event.priority_level} />
                </div>
            </div>

            <div className="p-5 flex-1 flex flex-col">
                <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors line-clamp-2">
                    {event.title}
                </h3>

                <div className="space-y-2 mb-4 text-sm text-slate-500">
                    <div className="flex items-center gap-2">
                        <Calendar size={16} className="text-primary" />
                        <span>{event.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Clock size={16} className="text-primary" />
                        <span>{event.time}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <MapPin size={16} className="text-primary" />
                        <span className="truncate">{event.location}</span>
                    </div>
                </div>

                {event.opd && (
                    <p className="text-xs text-slate-400 mb-2">📌 {event.opd}</p>
                )}

                <p className="text-slate-600 text-sm mb-6 line-clamp-3 flex-1">
                    {event.description}
                </p>

                <div className="flex gap-3 mt-auto">
                    <Link to={`/event/${event.id}`} className="flex-1">
                        <Button variant="outline" className="w-full">
                            Detail
                        </Button>
                    </Link>

                    <Button
                        className="flex-1"
                        onClick={handleAddToCalendar}
                    >
                        + Ingatkan Saya
                    </Button>
                </div>
            </div>
        </Card>
    );
};

export default EventCard;
