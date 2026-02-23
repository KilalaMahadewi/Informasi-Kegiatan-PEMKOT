import React, { useEffect } from 'react';
import { useEvents } from '../../context/EventsContext';
import { X, Bell, AlertTriangle, Info, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const NotificationToast = () => {
    const { notifications, markNotificationRead, userRole } = useEvents();
    const [visibleNotifs, setVisibleNotifs] = React.useState([]);

    useEffect(() => {
        const unread = notifications.filter(n => !n.read).slice(0, 3);
        setVisibleNotifs(unread);
    }, [notifications]);

    const getIcon = (type) => {
        switch (type) {
            case 'urgent': return <AlertTriangle size={18} className="text-primary" />;
            case 'reminder': return <Clock size={18} className="text-accent" />;
            case 'info': return <Info size={18} className="text-blue-500" />;
            default: return <Bell size={18} className="text-primary" />;
        }
    };

    const getAccentColor = (type) => {
        switch (type) {
            case 'urgent': return 'border-l-primary bg-primary/5';
            case 'reminder': return 'border-l-accent bg-accent/5';
            case 'info': return 'border-l-blue-500 bg-blue-50';
            default: return 'border-l-primary bg-primary/5';
        }
    };



    return (
        <div className="fixed bottom-6 right-6 z-50 space-y-3 max-w-md w-full pointer-events-none">
            <AnimatePresence>
                {visibleNotifs.map((notif) => (
                    <motion.div
                        key={notif.id}
                        initial={{ opacity: 0, y: 50, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, x: 100, scale: 0.9 }}
                        className="pointer-events-auto"
                    >
                        <div className={`border-l-4 shadow-lg rounded-r-lg p-4 flex gap-3 items-start bg-white ${getAccentColor(notif.type)}`}>
                            <div className="shrink-0 mt-0.5">
                                {getIcon(notif.type)}
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 mb-1">
                                    <span className="text-xs font-bold uppercase text-slate-400">
                                        {notif.type === 'urgent' ? '🔴 Urgent' : notif.type === 'reminder' ? '⏰ Reminder' : '📌 Info'}
                                    </span>
                                </div>
                                <p className="text-slate-700 text-sm font-medium">{notif.message}</p>
                            </div>
                            <button
                                onClick={() => markNotificationRead(notif.id)}
                                className="text-slate-400 hover:text-slate-600 transition-colors shrink-0"
                            >
                                <X size={16} />
                            </button>
                        </div>
                    </motion.div>
                ))}
            </AnimatePresence>
        </div>
    );
};

export default NotificationToast;
