import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from './Button';

export function Calendar({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
    // Static calendar for design system showcase
    const days = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
    const dates = Array.from({ length: 31 }, (_, i) => i + 1);
    const startOffset = 2; // Starts on Tuesday for demo

    return (
        <div className={twMerge(clsx("p-3 border border-zinc-200 dark:border-zinc-800 rounded-lg max-w-[300px] bg-white dark:bg-zinc-950", className))} {...props}>
            <div className="flex items-center justify-between mb-4">
                <Button variant="ghost" size="sm" className="h-7 w-7 p-0"><ChevronLeft className="h-4 w-4" /></Button>
                <span className="text-sm font-medium">January 2026</span>
                <Button variant="ghost" size="sm" className="h-7 w-7 p-0"><ChevronRight className="h-4 w-4" /></Button>
            </div>
            <div className="grid grid-cols-7 gap-1 text-center mb-2">
                {days.map(day => (
                    <span key={day} className="text-[0.8rem] text-zinc-500 font-medium">{day}</span>
                ))}
            </div>
            <div className="grid grid-cols-7 gap-1 text-center">
                {Array.from({ length: startOffset }).map((_, i) => (
                    <div key={`empty-${i}`} />
                ))}
                {dates.map(date => (
                    <button
                        key={date}
                        className={clsx(
                            "h-8 w-8 text-sm p-0 rounded-md hover:bg-zinc-100 dark:hover:bg-zinc-800 flex items-center justify-center transition-colors",
                            date === 27 ? "bg-copper-600 text-white hover:bg-copper-600 dark:bg-copper-600 dark:text-white" : "text-zinc-900 dark:text-zinc-100"
                        )}
                    >
                        {date}
                    </button>
                ))}
            </div>
        </div>
    );
}
