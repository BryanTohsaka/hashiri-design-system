import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export interface SwitchProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
}

export function Switch({ className, label, id, ...props }: SwitchProps) {
    // Using a checkbox under the hood for simplicity and accessibility, styled as a switch
    return (
        <div className="flex items-center gap-2">
            <label className={twMerge(clsx("relative inline-flex items-center cursor-pointer", className))}>
                <input type="checkbox" className="sr-only peer" id={id} {...props} />
                <div className="w-11 h-6 bg-zinc-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-copper-500 rounded-full peer dark:bg-zinc-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-copper-600"></div>
            </label>
            {label && <label htmlFor={id} className="text-sm font-medium text-zinc-900 dark:text-zinc-100 cursor-pointer">{label}</label>}
        </div>
    );
}
