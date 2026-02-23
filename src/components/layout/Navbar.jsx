import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useEvents } from '../../context/EventsContext';
import { Button } from '../ui/Button';
import { Menu, X, Bell, User, Shield, Crown, Users, Settings } from 'lucide-react';
import { cn } from '../../utils/cn';

const roleConfig = {
    public: { label: '🌍 Umum', icon: Users, color: 'text-slate-600' },
    admin: { label: '⚙️ Admin', icon: Settings, color: 'text-accent-dark' },
};

const Navbar = () => {
    const { userRole, setUserRole, unreadCount, notifications, resetData } = useEvents();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [showRoleMenu, setShowRoleMenu] = useState(false);
    const [showNotifPanel, setShowNotifPanel] = useState(false);

    const navLinks = [
        { name: 'Beranda', path: '/' },
        ...(userRole === 'admin'
            ? [{ name: 'Admin', path: '/admin' }]
            : []),
    ];

    const rc = roleConfig[userRole];

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 glass">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                {/* Logo */}
                <NavLink to="/" className="flex items-center gap-2">
                    <img
                        src="/logo-diskominfo.png"
                        alt="Diskominfo Kota Semarang"
                        className="h-10 w-auto object-contain"
                    />
                </NavLink>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <NavLink
                            key={link.path}
                            to={link.path}
                            className={({ isActive }) =>
                                cn(
                                    "text-sm font-medium transition-colors hover:text-primary",
                                    isActive ? "text-primary" : "text-slate-600"
                                )
                            }
                        >
                            {link.name}
                        </NavLink>
                    ))}
                </div>

                {/* Actions */}
                <div className="hidden md:flex items-center gap-3">
                    {/* Notifications Bell */}
                    {userRole !== 'public' && (
                        <div className="relative">
                            <button
                                onClick={() => setShowNotifPanel(!showNotifPanel)}
                                className="relative p-2 text-slate-600 hover:text-primary transition-colors"
                            >
                                <Bell size={20} />
                                {unreadCount > 0 && (
                                    <span className="absolute top-0.5 right-0.5 min-w-[18px] h-[18px] bg-primary rounded-full border-2 border-white text-[10px] text-white font-bold flex items-center justify-center">
                                        {unreadCount}
                                    </span>
                                )}
                            </button>

                            {/* Notification Dropdown */}
                            {showNotifPanel && (
                                <div className="absolute right-0 top-12 w-80 bg-white rounded-xl border border-slate-200 shadow-xl overflow-hidden z-50">
                                    <div className="p-3 border-b border-slate-100 flex items-center justify-between">
                                        <h4 className="font-bold text-sm">Notifikasi</h4>
                                        <span className="text-xs text-slate-500">{notifications.length} notifikasi</span>
                                    </div>
                                    <div className="max-h-64 overflow-y-auto divide-y divide-slate-50">
                                        {notifications.length === 0 ? (
                                            <p className="p-4 text-sm text-slate-500 text-center">Tidak ada notifikasi</p>
                                        ) : (
                                            notifications.map(n => (
                                                <div key={n.id} className={`p-3 text-sm ${n.read ? 'opacity-60' : ''}`}>
                                                    <p className="text-slate-700">{n.message}</p>
                                                    <span className="text-xs text-slate-400 mt-1 block">
                                                        {n.type === 'urgent' ? '🔴 Urgent' : n.type === 'reminder' ? '⏰ Reminder' : '📌 Info'}
                                                    </span>
                                                </div>
                                            ))
                                        )}
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {/* Role Switcher */}
                    <div className="relative">
                        <Button
                            variant={userRole === 'public' ? 'outline' : 'primary'}
                            size="sm"
                            onClick={() => setShowRoleMenu(!showRoleMenu)}
                            className="flex items-center gap-2"
                        >
                            <User size={16} />
                            {rc.label}
                        </Button>

                        {showRoleMenu && (
                            <div className="absolute right-0 top-10 w-48 bg-white rounded-xl border border-slate-200 shadow-xl overflow-hidden z-50">
                                {Object.entries(roleConfig).map(([key, cfg]) => (
                                    <button
                                        key={key}
                                        onClick={() => { setUserRole(key); setShowRoleMenu(false); }}
                                        className={cn(
                                            "w-full px-4 py-2.5 text-sm font-medium text-left flex items-center gap-2 hover:bg-slate-50 transition-colors",
                                            userRole === key ? "bg-primary/5 text-primary" : "text-slate-600"
                                        )}
                                    >
                                        {cfg.label}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                {/* Mobile Menu Toggle */}
                <button
                    className="md:hidden p-2 text-slate-600"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                    {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="md:hidden absolute top-16 left-0 right-0 bg-white border-b border-slate-100 p-4 shadow-xl animate-slide-up">
                    <div className="flex flex-col gap-4">
                        {navLinks.map((link) => (
                            <NavLink
                                key={link.path}
                                to={link.path}
                                onClick={() => setIsMenuOpen(false)}
                                className={({ isActive }) =>
                                    cn(
                                        "block px-4 py-2 rounded-lg text-sm font-medium",
                                        isActive ? "bg-primary/10 text-primary" : "text-slate-600"
                                    )
                                }
                            >
                                {link.name}
                            </NavLink>
                        ))}
                        <div className="border-t border-slate-100 pt-4 space-y-2">
                            <p className="text-xs text-slate-500 font-semibold uppercase px-4">Switch Mode</p>
                            {Object.entries(roleConfig).map(([key, cfg]) => (
                                <button
                                    key={key}
                                    onClick={() => { setUserRole(key); setIsMenuOpen(false); }}
                                    className={cn(
                                        "w-full px-4 py-2 rounded-lg text-sm font-medium text-left",
                                        userRole === key ? "bg-primary/10 text-primary" : "text-slate-600"
                                    )}
                                >
                                    {cfg.label}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {/* Click outside to close dropdowns */}
            {(showRoleMenu || showNotifPanel) && (
                <div className="fixed inset-0 z-40" onClick={() => { setShowRoleMenu(false); setShowNotifPanel(false); }} />
            )}
        </nav>
    );
};

export default Navbar;
