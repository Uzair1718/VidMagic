import React from 'react';
import { cn } from '../../lib/utils';

export interface ProgressProps {
    value: number;
    max?: number;
    className?: string;
    showLabel?: boolean;
    variant?: 'default' | 'gradient';
}

export const Progress: React.FC<ProgressProps> = ({
    value,
    max = 100,
    className,
    showLabel = false,
    variant = 'gradient'
}) => {
    const percentage = Math.min(Math.max((value / max) * 100, 0), 100);

    return (
        <div className="w-full">
            <div className={cn('w-full h-2 bg-white/10 rounded-full overflow-hidden', className)}>
                <div
                    className={cn(
                        'h-full transition-all duration-300 ease-out',
                        variant === 'gradient'
                            ? 'bg-gradient-to-r from-brand-primary to-brand-secondary'
                            : 'bg-brand-primary'
                    )}
                    style={{ width: `${percentage}%` }}
                />
            </div>
            {showLabel && (
                <p className="text-sm text-gray-400 mt-1">{Math.round(percentage)}%</p>
            )}
        </div>
    );
};
