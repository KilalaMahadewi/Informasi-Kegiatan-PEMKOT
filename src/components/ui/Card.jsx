import React from 'react';
import { cn } from '../../utils/cn';

const Card = React.forwardRef(({ className, children, hoverEffect = false, ...props }, ref) => {
    return (
        <div
            ref={ref}
            className={cn(
                'bg-white rounded-xl overflow-hidden border border-slate-100 shadow-sm',
                hoverEffect && 'transition-all duration-300 hover:shadow-lg hover:-translate-y-1',
                className
            )}
            {...props}
        >
            {children}
        </div>
    );
});

Card.displayName = 'Card';

export { Card };
