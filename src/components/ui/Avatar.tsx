import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
    src?: string;
    alt?: string;
    fallback?: string;
}

export function Avatar({ className, src, alt, fallback, ...props }: AvatarProps) {
    const [imageError, setImageError] = React.useState(false);

    return (
        <div className={twMerge(clsx("relative flex h-10 w-10 shrink-0 overflow-hidden rounded-full", className))} {...props}>
            {src && !imageError ? (
                <img
                    src={src}
                    alt={alt}
                    className="aspect-square h-full w-full object-cover"
                    onError={() => setImageError(true)}
                />
            ) : (
                <div className="flex h-full w-full items-center justify-center rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400 font-medium text-xs">
                    {fallback || alt?.slice(0, 2).toUpperCase() || 'AV'}
                </div>
            )}
        </div>
    );
}
