import React, { useState } from 'react';
import { Sidebar } from './Sidebar';
import { Outlet, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

export function Layout() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const location = useLocation();

    // Close mobile menu on route change
    React.useEffect(() => {
        setMobileMenuOpen(false);
    }, [location.pathname]);

    return (
        <div className="flex min-h-screen bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50 font-sans">
            <Sidebar />

            {/* Mobile Header */}
            <div className="md:hidden fixed top-0 left-0 right-0 h-16 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 flex items-center justify-between px-4 z-50">
                <span className="font-bold tracking-tight">HASHIRI WORKS</span>
                <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="p-2">
                    {mobileMenuOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Menu Overlay */}
            {mobileMenuOpen && (
                <div className="fixed inset-0 top-16 z-40 bg-zinc-50 dark:bg-zinc-950 p-4 md:hidden overflow-y-auto">
                    {/* Re-using logic from Sidebar would be better, but for now simple duplication or rendering Sidebar with different classes */}
                    {/* Ideally Sidebar should be reusable or we just show the sidebar component with different classes. 
                 But Sidebar component has fixed positioning. Let's simpler: just show a list here or adjust Sidebar component to take props.
                 For speed/simplicity: I will just instantiate Sidebar but we need to override classes? No, Sidebar is fixed.
                 
                 Actually, let's just make Sidebar accept a prop or just inline the navigation here/clone it.
                 Or better: Use a Sheet component if we had one.
                 
                 Let's just put the navigation links here.
              */}
                    <nav className="space-y-4">
                        <a href="/" className="block p-2 text-lg font-medium">Overview</a>
                        <a href="/colors" className="block p-2 text-lg font-medium">Colors</a>
                        <a href="/typography" className="block p-2 text-lg font-medium">Typography</a>
                        <a href="/tokens" className="block p-2 text-lg font-medium">Tokens</a>
                        <a href="/components" className="block p-2 text-lg font-medium">Components</a>
                        <a href="/libraries" className="block p-2 text-lg font-medium">Libraries</a>
                    </nav>
                </div>
            )}

            <main className="flex-1 md:ml-64 p-8 max-w-5xl mx-auto w-full pt-24 md:pt-8">
                <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <Outlet />
                </div>
            </main>
        </div>
    );
}
