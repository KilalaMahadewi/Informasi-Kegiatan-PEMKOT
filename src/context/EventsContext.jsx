import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { events as initialEvents } from '../data/events';
import { downloadICS } from '../utils/calendar';

const EventsContext = createContext();

// Helper: get today's date string
const getTodayStr = () => {
    const now = new Date();
    return now.toISOString().split('T')[0];
};

export function EventsProvider({ children }) {
    // 1. Load initial events
    const [events, setEvents] = useState(() => {
        try {
            const saved = localStorage.getItem('infokegiatan_events');
            return saved ? JSON.parse(saved) : initialEvents;
        } catch (e) {
            console.error(e);
            return initialEvents;
        }
    });

    // 2. Load initial notifications
    const [notifications, setNotifications] = useState(() => {
        try {
            const saved = localStorage.getItem('infokegiatan_notifications');
            return saved ? JSON.parse(saved) : [];
        } catch (e) {
            return [];
        }
    });

    // 3. User Role Persistence
    const [userRole, setUserRole] = useState(() => {
        return localStorage.getItem('infokegiatan_role') || 'public';
    });

    // Other state
    const [calendarSyncLog, setCalendarSyncLog] = useState([]); // In-memory log for demo
    const [searchQuery, setSearchQuery] = useState('');
    const [filterCategory, setFilterCategory] = useState('all');

    // Persistence Effects
    useEffect(() => {
        localStorage.setItem('infokegiatan_events', JSON.stringify(events));
    }, [events]);

    useEffect(() => {
        localStorage.setItem('infokegiatan_notifications', JSON.stringify(notifications));
    }, [notifications]);

    useEffect(() => {
        localStorage.setItem('infokegiatan_role', userRole);
    }, [userRole]);

    // Role Management
    const cycleRole = () => {
        setUserRole(prev => {
            const roles = ['public', 'admin', 'walikota', 'sekda']; // Added executives for cycling in demo
            const idx = roles.indexOf(prev);
            const next = roles[(idx + 1) % roles.length];
            return next;
        });
    };

    const switchRole = (role) => setUserRole(role);

    // ===== LOGIC ENGINE =====
    // Triggered when event is added/updated
    const triggerEventLogic = useCallback((event) => {
        // If "Send Notification" is checked, we notify PUBLIC (Everyone)
        if (event.send_notification) {
            // Create a single notification for 'public' target
            const newNotif = {
                id: Date.now() + Math.random(),
                eventId: event.id,
                message: `[INFO] ${event.title} - ${event.date} ${event.time}`,
                type: 'info',
                target: 'public', // Simplified to public per request
                read: false,
                timestamp: new Date().toISOString(),
            };
            setNotifications(prev => [newNotif, ...prev]);
        }

        // If "Sync Calendar" is checked, we log it (simulated sync)
        if (event.sync_calendar) {
            setCalendarSyncLog(prev => [{
                id: Date.now(),
                eventId: event.id,
                eventTitle: event.title,
                action: 'auto_sync',
                target: 'public',
                timestamp: new Date().toISOString(),
                status: 'synced'
            }, ...prev]);
        }
    }, []);

    // ===== ADMIN NOTIFICATIONS REMOVED =====
    // useEffect(() => {
    //     // Admin notification logic disabled per request
    // }, [userRole, events]);

    // ===== CRUD =====
    const addEvent = (eventData) => {
        const newEvent = {
            ...eventData,
            id: Date.now(),
            // Auto-official if user is admin/executive or explicitly set
            is_official: eventData.isOfficial || (userRole !== 'public'),
            created_at: new Date().toISOString(),
            status: (userRole === 'admin' || userRole === 'walikota') ? 'verified' : 'pending',
        };

        const updatedEvents = [...events, newEvent];
        setEvents(updatedEvents);

        // Trigger logic (notifications, etc)
        triggerEventLogic(newEvent);

        return newEvent;
    };

    const updateEvent = (id, eventData) => {
        const updatedEvents = events.map(e => e.id === id ? { ...e, ...eventData } : e);
        setEvents(updatedEvents);

        const updated = { ...events.find(e => e.id === id), ...eventData };
        triggerEventLogic(updated); // Re-trigger logic on update? Optional.
    };

    const deleteEvent = (id) => {
        setEvents(prev => prev.filter(e => e.id !== id));
    };

    const verifyEvent = (id) => {
        const updatedEvents = events.map(e => e.id === id ? { ...e, status: 'verified' } : e);
        setEvents(updatedEvents);

        const event = events.find(e => e.id === id);
        if (event) triggerEventLogic({ ...event, status: 'verified' });
    };

    // ===== GETTERS & FILTERS =====
    // Filter notifications by current role
    const getVisibleNotifications = useCallback(() => {
        // If Admin, show NO notifications
        if (userRole === 'admin') return [];
        // Otherwise show notifications targeted to 'public'
        return notifications.filter(n => n.target === 'public');
    }, [notifications, userRole]);

    const getFilteredEvents = useCallback(() => {
        let filtered = [...events];

        // Public sees only verified public events
        if (userRole === 'public') {
            filtered = filtered.filter(e => e.target_role === 'public' && e.status === 'verified');
        }
        // Executive sees their role + public? Or primarily theirs?
        // Let's say Executives see All Verified events for now, or events targeted to them + public.
        // For this demo, let's let Executives see everything like Admin but maybe read-only in UI.

        // Search & Category
        if (searchQuery) {
            const q = searchQuery.toLowerCase();
            filtered = filtered.filter(e =>
                (e.title || '').toLowerCase().includes(q) ||
                (e.description || '').toLowerCase().includes(q) ||
                (e.location || '').toLowerCase().includes(q)
            );
        }
        if (filterCategory !== 'all') {
            filtered = filtered.filter(e => e.category === filterCategory);
        }

        return filtered;
    }, [events, userRole, searchQuery, filterCategory]);

    const getTodayAgenda = useCallback(() => {
        const today = getTodayStr();
        return events.filter(e => e.date === today && e.status === 'verified');
    }, [events]);

    const handleCalendarSync = (event) => {
        downloadICS(event);
    };

    const markNotificationRead = (id) => {
        setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
    };

    const clearNotifications = () => {
        setNotifications(prev => prev.filter(n => n.target !== userRole));
    };

    const value = {
        events,
        userRole,
        setUserRole: switchRole,
        cycleRole,
        // Expose filtered notifications directly
        notifications: getVisibleNotifications(),
        unreadCount: getVisibleNotifications().filter(n => !n.read).length,
        markNotificationRead,
        clearNotifications,
        searchQuery,
        setSearchQuery,
        filterCategory,
        setFilterCategory,
        calendarSyncLog,
        addEvent,
        updateEvent,
        deleteEvent,
        verifyEvent,
        getFilteredEvents,
        getTodayAgenda,
        handleCalendarSync,
        resetData: () => {
            if (confirm('Reset data?')) {
                localStorage.clear();
                window.location.reload();
            }
        }
    };

    return (
        <EventsContext.Provider value={value}>
            {children}
        </EventsContext.Provider>
    );
}

export function useEvents() {
    const context = useContext(EventsContext);
    if (context === undefined) {
        throw new Error('useEvents must be used within an EventsProvider');
    }
    return context;
}
