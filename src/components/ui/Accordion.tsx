import React, { useState } from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { ChevronDown } from 'lucide-react';

export interface AccordionProps extends React.HTMLAttributes<HTMLDivElement> {
    type?: 'single' | 'multiple';
}

export function Accordion({ className, children, ...props }: AccordionProps) {
    return (
        <div className={twMerge(clsx("space-y-1", className))} {...props}>
            {children}
        </div>
    );
}

export interface AccordionItemProps extends React.HTMLAttributes<HTMLDivElement> {
    value: string;
}

export function AccordionItem({ className, children, value, ...props }: AccordionItemProps) {
    return (
        <div className={twMerge(clsx("border-b border-zinc-200 dark:border-zinc-800", className))} {...props}>
            {children}
        </div>
    );
}

export function AccordionTrigger({ className, children, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement>) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className={twMerge(clsx("flex flex-1 items-center justify-between py-4 font-medium transition-all hover:underline [&[data-state=open]>svg]:rotate-180", className))}
            data-state={isOpen ? 'open' : 'closed'}
            {...props}
        >
            {children}
            <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-200" />
        </button>
    )
}

// Note: Simple implementation for design system showcase. 
// Ideally would use Context for coordinating open states between items.
export function AccordionContent({ className, children, isOpen, ...props }: React.HTMLAttributes<HTMLDivElement> & { isOpen?: boolean }) {
    // Basic trick to verify parent state in this simplified version, 
    // or we assume it's controlled by the button click in a real app.
    // For this purely visual demo, we'll rely on a simple toggle in the trigger or just show one open.
    // Actually, to make it work in a standalone showcase without context, let's keep it very simple or mock the interaction 
    // better.

    // Better approach for independent components without context:
    // User clicks Trigger -> Trigger toggles its own state (visual only)
    // But Trigger needs to toggle Content.
    // Let's make a SelfContainedAccordionItem for this demo.

    return (
        <div
            className={twMerge(clsx("overflow-hidden text-sm transition-all data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down", className))}
            {...props}
        >
            <div className="pb-4 pt-0">{children}</div>
        </div>
    )
}

// Redefining for a working standalone demo
export function SimpleAccordionItem({ title, children }: { title: string, children: React.ReactNode }) {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <div className="border-b border-zinc-200 dark:border-zinc-800">
            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className="flex flex-1 w-full items-center justify-between py-4 font-medium transition-all hover:text-copper-600 text-left"
            >
                {title}
                <ChevronDown className={clsx("h-4 w-4 shrink-0 transition-transform duration-200", isOpen && "rotate-180")} />
            </button>
            <div className={clsx("overflow-hidden text-sm transition-all", isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0")}>
                <div className="pb-4 pt-0 text-zinc-600 dark:text-zinc-400">{children}</div>
            </div>
        </div>
    )
}
