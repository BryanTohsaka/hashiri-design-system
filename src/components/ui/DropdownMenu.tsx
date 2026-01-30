import React, { useState, useRef, useEffect } from 'react';
import { Button } from './Button';

export interface DropdownMenuProps {
    children?: React.ReactNode;
}

// Simplified for demo: Just a trigger and content
export function DropdownMenuDemo() {
    const [isOpen, setIsOpen] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (ref.current && !ref.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        if (isOpen) {
            document.addEventListener('mousedown', handleClickOutside);
        }
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isOpen]);

    return (
        <div className="relative inline-block text-left" ref={ref}>
            <Button variant="outline" onClick={() => setIsOpen(!isOpen)}>Open Menu</Button>

            {isOpen && (
                <div className="absolute right-0 z-10 mt-2 w-56 origin-top-right rounded-md border border-zinc-200 bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none dark:bg-zinc-950 dark:border-zinc-800 animate-in fade-in-0 zoom-in-95">
                    <div className="py-1" role="menu" aria-orientation="vertical" aria-labelledby="options-menu">
                        <div className="px-4 py-2 text-sm text-zinc-700 font-semibold border-b border-zinc-100 dark:border-zinc-800 dark:text-zinc-200">
                            My Account
                        </div>
                        <a href="#" className="block px-4 py-2 text-sm text-zinc-700 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-zinc-50" role="menuitem">Profile</a>
                        <a href="#" className="block px-4 py-2 text-sm text-zinc-700 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-zinc-50" role="menuitem">Billing</a>
                        <a href="#" className="block px-4 py-2 text-sm text-zinc-700 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-zinc-50" role="menuitem">Settings</a>
                        <div className="border-t border-zinc-100 dark:border-zinc-800"></div>
                        <a href="#" className="block px-4 py-2 text-sm text-red-600 hover:bg-red-50 hover:text-red-700 dark:text-red-400 dark:hover:bg-red-950/20" role="menuitem">Log out</a>
                    </div>
                </div>
            )}
        </div>
    );
}
