import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function Sidebar({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) {
    return (
        <div
            className={twMerge(clsx("flex flex-col h-full bg-zinc-50 border-r border-zinc-200 dark:bg-zinc-950 dark:border-zinc-800 w-64", className))}
            {...props}
        >
            {children}
        </div>
    );
}

export function SidebarHeader({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) {
    return (
        <div className={twMerge(clsx("p-4 border-b border-zinc-200 dark:border-zinc-800", className))} {...props}>
            {children}
        </div>
    );
}

export function SidebarContent({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) {
    return (
        <div className={twMerge(clsx("flex-1 overflow-y-auto p-4", className))} {...props}>
            {children}
        </div>
    );
}

export function SidebarFooter({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) {
    return (
        <div className={twMerge(clsx("p-4 border-t border-zinc-200 dark:border-zinc-800", className))} {...props}>
            {children}
        </div>
    );
}

export function SidebarItem({ className, isActive, children, ...props }: React.HTMLAttributes<HTMLDivElement> & { isActive?: boolean }) {
    return (
        <div
            className={twMerge(clsx(
                "flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors cursor-pointer",
                isActive
                    ? "bg-copper-100 text-copper-900 dark:bg-copper-900/20 dark:text-copper-100"
                    : "text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800 hover:text-zinc-900 dark:hover:text-zinc-50",
                className
            ))}
            {...props}
        >
            {children}
        </div>
    )
}
