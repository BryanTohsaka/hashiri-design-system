import React, { useState } from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function Tooltip({ children, content }: { children: React.ReactNode, content: string }) {
    const [isVisible, setIsVisible] = useState(false);

    return (
        <div
            className="relative inline-block"
            onMouseEnter={() => setIsVisible(true)}
            onMouseLeave={() => setIsVisible(false)}
        >
            {children}
            {isVisible && (
                <div className={twMerge(clsx(
                    "absolute z-50 overflow-hidden rounded-md border border-zinc-200 bg-zinc-900 px-3 py-1.5 text-xs text-zinc-50 animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 dark:border-zinc-800 dark:bg-zinc-50 dark:text-zinc-900",
                    "bottom-full left-1/2 -translate-x-1/2 mb-2 w-max"
                ))}>
                    {content}
                </div>
            )}
        </div>
    );
}
