import { NavLink } from 'react-router-dom';
import { LayoutGrid, Palette, Type, Box, Component, Book } from 'lucide-react';
import { clsx } from 'clsx';

const navItems = [
    { path: '/', label: 'Overview', icon: LayoutGrid },
    { path: '/colors', label: 'Colors', icon: Palette },
    { path: '/typography', label: 'Typography', icon: Type },
    { path: '/tokens', label: 'Tokens', icon: Box },
    { path: '/components', label: 'Components', icon: Component },
    { path: '/libraries', label: 'Libraries', icon: Book },
];

export function Sidebar() {
    return (
        <aside className="hidden md:flex w-64 h-screen border-r border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 flex-col fixed left-0 top-0 overflow-y-auto">
            <div className="p-6 border-b border-zinc-200 dark:border-zinc-800">
                <h1 className="text-xl font-bold tracking-tight bg-gradient-to-r from-copper-600 to-copper-400 bg-clip-text text-transparent">
                    HASHIRI WORKS
                </h1>
                <p className="text-xs text-zinc-500 mt-1 uppercase tracking-widest font-semibold">
                    Design System
                </p>
            </div>

            <nav className="flex-1 p-4 space-y-1">
                {navItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) =>
                            clsx(
                                'flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200',
                                isActive
                                    ? 'bg-copper-500/10 text-copper-600 dark:text-copper-400'
                                    : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-900 hover:text-zinc-900 dark:hover:text-zinc-100'
                            )
                        }
                    >
                        <item.icon size={18} />
                        {item.label}
                    </NavLink>
                ))}
            </nav>

            <div className="p-4 border-t border-zinc-200 dark:border-zinc-800">
                <div className="text-xs text-zinc-500 text-center">
                    v1.0.0
                </div>
            </div>
        </aside>
    );
}
