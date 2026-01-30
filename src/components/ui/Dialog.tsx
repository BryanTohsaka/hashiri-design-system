import React, { useState } from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { X } from 'lucide-react';
import { Button } from './Button';

export function Dialog({ children }: { children: React.ReactNode }) {
    // In a real app, this would use Context
    return <>{children}</>;
}

export function DialogTrigger({ children, onClick }: { children: React.ReactNode, onClick: () => void }) {
    return (
        <div onClick={onClick}>
            {children}
        </div>
    );
}

export function DialogContent({ children, isOpen, onClose, className, title, description }: { children: React.ReactNode, isOpen: boolean, onClose: () => void, className?: string, title?: string, description?: string }) {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
            {/* Backdrop */}
            <div
                className="fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity animate-in fade-in-0"
                onClick={onClose}
            />
            {/* Content */}
            <div
                className={twMerge(clsx(
                    "fixed z-50 grid w-full max-w-lg scale-100 gap-4 border border-zinc-200 bg-white p-6 opacity-100 shadow-lg animate-in fade-in-0 zoom-in-95 sm:rounded-lg dark:bg-zinc-950 dark:border-zinc-800",
                    className
                ))}
                role="dialog"
            >
                <div className="flex flex-col space-y-1.5 text-center sm:text-left">
                    {title && <h2 className="text-lg font-semibold leading-none tracking-tight">{title}</h2>}
                    {description && <p className="text-sm text-zinc-500 dark:text-zinc-400">{description}</p>}
                </div>
                {children}
                <button
                    className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-white transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-zinc-400 focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-zinc-100 data-[state=open]:text-zinc-500 dark:ring-offset-zinc-950 dark:focus:ring-zinc-800 dark:data-[state=open]:bg-zinc-800 dark:data-[state=open]:text-zinc-400"
                    onClick={onClose}
                >
                    <X className="h-4 w-4" />
                    <span className="sr-only">Close</span>
                </button>
            </div>
        </div>
    );
}

// Standalone Demo Component
export function DialogDemo() {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <>
            <Button onClick={() => setIsOpen(true)}>Open Dialog</Button>
            <DialogContent
                isOpen={isOpen}
                onClose={() => setIsOpen(false)}
                title="Edit Profile"
                description="Make changes to your profile here. Click save when you're done."
            >
                <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                        <label className="text-right text-sm font-medium">Name</label>
                        <input className="col-span-3 flex h-9 w-full rounded-md border border-zinc-200 bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-zinc-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-zinc-800 dark:placeholder:text-zinc-400 dark:focus-visible:ring-zinc-300" defaultValue="Takumi Fujiwara" />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <label className="text-right text-sm font-medium">Username</label>
                        <input className="col-span-3 flex h-9 w-full rounded-md border border-zinc-200 bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-zinc-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-zinc-800 dark:placeholder:text-zinc-400 dark:focus-visible:ring-zinc-300" defaultValue="@takumi86" />
                    </div>
                </div>
                <div className="flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2">
                    <Button variant="outline" onClick={() => setIsOpen(false)}>Cancel</Button>
                    <Button type="submit" onClick={() => setIsOpen(false)}>Save changes</Button>
                </div>
            </DialogContent>
        </>
    )
}
