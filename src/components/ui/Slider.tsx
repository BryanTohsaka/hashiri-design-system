import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export interface SliderProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
}

export function Slider({ className, label, id, ...props }: SliderProps) {
    return (
        <div className="space-y-2">
            {label && <label htmlFor={id} className="text-sm font-medium text-zinc-900 dark:text-zinc-100">{label}</label>}
            <input
                type="range"
                id={id}
                className={twMerge(clsx(
                    "w-full h-2 bg-zinc-200 rounded-lg appearance-none cursor-pointer dark:bg-zinc-700 accent-copper-600 dark:accent-copper-500",
                    className
                ))}
                {...props}
            />
        </div>
    );
}
