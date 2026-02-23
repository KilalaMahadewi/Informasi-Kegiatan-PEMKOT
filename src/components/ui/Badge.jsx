import React from 'react';
import { cn } from '../../utils/cn';

const Badge = ({ children, variant = 'default', size = 'sm', className }) => {
    const variants = {
        default: 'bg-slate-100 text-slate-600',
        primary: 'bg-primary/10 text-primary',
        accent: 'bg-accent-light text-accent-dark',
        success: 'bg-emerald-100 text-emerald-700',
        warning: 'bg-amber-100 text-amber-700',
        danger: 'bg-primary/10 text-primary-dark',
        info: 'bg-blue-100 text-blue-700',
        strategis: 'bg-primary text-white',
        penting: 'bg-accent text-white',
        umum: 'bg-slate-200 text-slate-700',
        // Status badges
        verified: 'bg-emerald-100 text-emerald-700',
        pending: 'bg-amber-100 text-amber-700',
        // Target role badges
        walikota: 'bg-primary/10 text-primary font-bold',
        sekda: 'bg-blue-100 text-blue-700 font-bold',
        public: 'bg-slate-100 text-slate-600',
    };

    const sizes = {
        xs: 'px-1.5 py-0.5 text-[10px]',
        sm: 'px-2.5 py-0.5 text-xs',
        md: 'px-3 py-1 text-sm',
    };

    return (
        <span className={cn(
            'inline-flex items-center font-semibold rounded-full',
            variants[variant] || variants.default,
            sizes[size],
            className
        )}>
            {children}
        </span>
    );
};

export { Badge };
