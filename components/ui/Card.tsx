import React from 'react';
import { cn } from '../../lib/utils';

export interface CardProps {
    children: React.ReactNode;
    className?: string;
    variant?: 'default' | 'glass' | 'glow';
    padding?: 'none' | 'sm' | 'md' | 'lg';
}

export const Card: React.FC<CardProps> = ({
    children,
    className,
    variant = 'default',
    padding = 'md'
}) => {
    const variants = {
        default: 'bg-white/5 border border-white/10',
        glass: 'glass',
        glow: 'glass glow-border',
    };

    const paddings = {
        none: '',
        sm: 'p-4',
        md: 'p-6',
        lg: 'p-8',
    };

    return (
        <div className={cn('rounded-xl', variants[variant], paddings[padding], className)}>
            {children}
        </div>
    );
};

export const CardHeader: React.FC<{ children: React.ReactNode; className?: string }> = ({
    children,
    className
}) => {
    return <div className={cn('mb-4', className)}>{children}</div>;
};

export const CardTitle: React.FC<{ children: React.ReactNode; className?: string }> = ({
    children,
    className
}) => {
    return <h3 className={cn('text-xl font-semibold text-white', className)}>{children}</h3>;
};

export const CardDescription: React.FC<{ children: React.ReactNode; className?: string }> = ({
    children,
    className
}) => {
    return <p className={cn('text-gray-400', className)}>{children}</p>;
};

export const CardContent: React.FC<{ children: React.ReactNode; className?: string }> = ({
    children,
    className
}) => {
    return <div className={className}>{children}</div>;
};
