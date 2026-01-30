import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { ChevronLeft, ChevronRight, MoreHorizontal } from 'lucide-react';
import { Button } from './Button';
import type { ButtonProps } from './Button';

export function Pagination({ className, ...props }: React.ComponentProps<'nav'>) {
    return (
        <nav
            role="navigation"
            aria-label="pagination"
            className={twMerge(clsx("mx-auto flex w-full justify-center", className))}
            {...props}
        />
    );
}

export function PaginationContent({ className, ...props }: React.HTMLAttributes<HTMLUListElement>) {
    return (
        <ul
            className={twMerge(clsx("flex flex-row items-center gap-1", className))}
            {...props}
        />
    );
}

export function PaginationItem({ className, ...props }: React.LiHTMLAttributes<HTMLLIElement>) {
    return (
        <li className={twMerge(clsx("", className))} {...props} />
    );
}

export function PaginationLink({ className, isActive, size = "md", ...props }: ButtonProps & { isActive?: boolean }) {
    return (
        <Button
            aria-current={isActive ? "page" : undefined}
            variant={isActive ? "outline" : "ghost"}
            size={size}
            className={twMerge(clsx(isActive && "border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 hover:bg-zinc-100 dark:hover:bg-zinc-800", className))}
            {...props}
        />
    );
}

export function PaginationPrevious({ className, ...props }: React.ComponentProps<typeof PaginationLink>) {
    return (
        <PaginationLink
            aria-label="Go to previous page"
            size="md"
            className={twMerge(clsx("gap-1 pl-2.5", className))}
            {...props}
        >
            <ChevronLeft className="h-4 w-4" />
            <span>Previous</span>
        </PaginationLink>
    );
}

export function PaginationNext({ className, ...props }: React.ComponentProps<typeof PaginationLink>) {
    return (
        <PaginationLink
            aria-label="Go to next page"
            size="md"
            className={twMerge(clsx("gap-1 pr-2.5", className))}
            {...props}
        >
            <span>Next</span>
            <ChevronRight className="h-4 w-4" />
        </PaginationLink>
    );
}

export function PaginationEllipsis({ className, ...props }: React.HTMLAttributes<HTMLSpanElement>) {
    return (
        <span
            className={twMerge(clsx("flex h-9 w-9 items-center justify-center", className))}
            {...props}
        >
            <MoreHorizontal className="h-4 w-4" />
            <span className="sr-only">More pages</span>
        </span>
    );
}
