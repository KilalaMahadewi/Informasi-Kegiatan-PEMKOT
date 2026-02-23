import React, { useMemo } from 'react';
import { useEvents } from '../../context/EventsContext';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const CalendarView = ({ onDateClick }) => {
    const { events, userRole } = useEvents();
    const [currentMonth, setCurrentMonth] = React.useState(new Date());

    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();

    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const firstDayOfWeek = new Date(year, month, 1).getDay();

    const monthNames = [
        'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
        'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
    ];

    const dayNames = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];

    const eventsMap = useMemo(() => {
        const map = {};
        events.forEach(event => {
            if (event.status === 'verified' || userRole === 'admin') {
                if (!map[event.date]) map[event.date] = [];
                map[event.date].push(event);
            }
        });
        return map;
    }, [events, userRole]);

    const today = new Date().toISOString().split('T')[0];

    const prevMonth = () => setCurrentMonth(new Date(year, month - 1, 1));
    const nextMonth = () => setCurrentMonth(new Date(year, month + 1, 1));

    const days = [];
    // Empty cells for days before the 1st
    for (let i = 0; i < firstDayOfWeek; i++) {
        days.push(<div key={`empty-${i}`} className="h-12 md:h-16" />);
    }

    for (let day = 1; day <= daysInMonth; day++) {
        const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
        const dayEvents = eventsMap[dateStr] || [];
        const isToday = dateStr === today;
        const hasStrategic = dayEvents.some(e => e.priority_level === 'strategis');
        const hasImportant = dayEvents.some(e => e.priority_level === 'penting');

        days.push(
            <button
                key={day}
                onClick={() => onDateClick && onDateClick(dateStr, dayEvents)}
                className={`h-12 md:h-16 relative rounded-lg transition-all text-sm font-medium hover:bg-slate-100 ${isToday ? 'bg-primary text-white hover:bg-primary-dark' : ''
                    } ${dayEvents.length > 0 ? 'cursor-pointer' : ''}`}
            >
                <span className="relative z-10">{day}</span>
                {dayEvents.length > 0 && (
                    <div className="absolute bottom-1 left-1/2 -translate-x-1/2 flex gap-0.5">
                        {hasStrategic && <div className="w-1.5 h-1.5 rounded-full bg-primary" />}
                        {hasImportant && <div className="w-1.5 h-1.5 rounded-full bg-accent" />}
                        {!hasStrategic && !hasImportant && <div className="w-1.5 h-1.5 rounded-full bg-blue-400" />}
                    </div>
                )}
            </button>
        );
    }

    return (
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-slate-100">
                <button onClick={prevMonth} className="p-1.5 hover:bg-slate-100 rounded-lg transition-colors">
                    <ChevronLeft size={20} />
                </button>
                <h3 className="font-bold text-lg">
                    {monthNames[month]} {year}
                </h3>
                <button onClick={nextMonth} className="p-1.5 hover:bg-slate-100 rounded-lg transition-colors">
                    <ChevronRight size={20} />
                </button>
            </div>

            {/* Day names */}
            <div className="grid grid-cols-7 border-b border-slate-100">
                {dayNames.map(d => (
                    <div key={d} className="text-center text-xs font-semibold text-slate-500 py-2">
                        {d}
                    </div>
                ))}
            </div>

            {/* Day grid */}
            <div className="grid grid-cols-7 gap-px p-2">
                {days}
            </div>

            {/* Legend */}
            <div className="flex items-center gap-4 px-4 py-3 border-t border-slate-100 text-xs text-slate-500">
                <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                    <span>Strategis</span>
                </div>
                <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 rounded-full bg-accent" />
                    <span>Penting</span>
                </div>
                <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 rounded-full bg-blue-400" />
                    <span>Umum</span>
                </div>
            </div>
        </div>
    );
};

export default CalendarView;
