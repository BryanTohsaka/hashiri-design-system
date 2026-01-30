import React, { useState, useRef, useEffect } from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { Button } from './Button';

export function Popover({ children }: { children: React.ReactNode }) {
    return <div className="relative inline-block">{children}</div>;
}

export function PopoverTrigger({ children, onClick }: { children: React.ReactNode, onClick: () => void }) {
    return <div onClick={onClick} className="cursor-pointer inline-flex">{children}</div>;
}

export function PopoverContent({ children, isOpen, onClose, className }: { children: React.ReactNode, isOpen: boolean, onClose: () => void, className?: string }) {
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (ref.current && !ref.current.contains(event.target as Node)) {
                onClose();
            }
        };
        if (isOpen) {
            document.addEventListener('mousedown', handleClickOutside);
        }
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    return (
        <div
            ref={ref}
            className={twMerge(clsx(
                "absolute z-50 mt-2 w-72 rounded-md border border-zinc-200 bg-white p-4 text-zinc-950 shadow-md outline-none animate-in fade-in-0 zoom-in-95 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50",
                className
            ))}
        >
            {children}
        </div>
    );
}

export function PopoverDemo() {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <div className="relative inline-block">
            <Button variant="outline" onClick={() => setIsOpen(!isOpen)}>Open Popover</Button>
            <PopoverContent isOpen={isOpen} onClose={() => setIsOpen(false)}>
                <div className="grid gap-4">
                    <div className="space-y-2">
                        <h4 className="font-medium leading-none">Dimensions</h4>
                        <p className="text-sm text-zinc-500 dark:text-zinc-400">Set the dimensions for the layer.</p>
                    </div>
                </div>
            </PopoverContent>
        </div>
    )
}
