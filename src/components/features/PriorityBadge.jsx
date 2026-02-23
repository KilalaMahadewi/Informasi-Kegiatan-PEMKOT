import React from 'react';
import { Badge } from '../ui/Badge';
import { AlertTriangle, Star, Minus } from 'lucide-react';

const PriorityBadge = ({ level, size = 'sm' }) => {
    const config = {
        strategis: {
            variant: 'strategis',
            icon: <AlertTriangle size={12} />,
            label: 'Strategis',
        },
        penting: {
            variant: 'penting',
            icon: <Star size={12} />,
            label: 'Penting',
        },
        umum: {
            variant: 'umum',
            icon: <Minus size={12} />,
            label: 'Umum',
        },
    };

    const c = config[level] || config.umum;

    return (
        <Badge variant={c.variant} size={size} className="gap-1 inline-flex items-center">
            {c.icon} {c.label}
        </Badge>
    );
};

export default PriorityBadge;
