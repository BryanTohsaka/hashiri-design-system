import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { AlertTriangle, Info, CheckCircle } from 'lucide-react';

export interface AlertProps extends React.HTMLAttributes<HTMLDivElement> {
    variant?: 'default' | 'destructive' | 'success' | 'warning';
}

export function Alert({ className, variant = 'default', ...props }: AlertProps) {
    const variants = {
        default: "bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-50 border-zinc-200 dark:border-zinc-700",
        destructive: "bg-red-50 text-red-900 dark:bg-red-900/20 dark:text-red-200 border-red-200 dark:border-red-800",
        success: "bg-green-50 text-green-900 dark:bg-green-900/20 dark:text-green-200 border-green-200 dark:border-green-800",
        warning: "bg-amber-50 text-amber-900 dark:bg-amber-900/20 dark:text-amber-200 border-amber-200 dark:border-amber-800",
    };

    const icons = {
        default: Info,
        destructive: AlertTriangle,
        success: CheckCircle,
        warning: AlertTriangle, // Or a specific warning icon if needed
    };

    const Icon = icons[variant];

    return (
        <div
            role="alert"
            className={twMerge(clsx("relative w-full rounded-lg border p-4 [&>svg]:absolute [&>svg]:left-4 [&>svg]:top-4 [&>svg]:text-current [&>svg~*]:pl-7", variants[variant], className))}
            {...props}
        >
            <Icon className="h-4 w-4" />
            {props.children}
        </div>
    );
}

export function AlertTitle({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) {
    return (
        <h5
            className={twMerge(clsx("mb-1 font-medium leading-none tracking-tight", className))}
            {...props}
        />
    );
}

export function AlertDescription({ className, ...props }: React.HTMLAttributes<HTMLParagraphElement>) {
    return (
        <div
            className={twMerge(clsx("text-sm [&_p]:leading-relaxed opacity-90", className))}
            {...props}
        />
    );
}
