import { Package, ExternalLink } from 'lucide-react';

const libraries = [
    { name: 'React', version: '19.0.0', description: 'Library for web and native user interfaces', url: 'https://react.dev' },
    { name: 'Tailwind CSS', version: '4.0.0', description: 'Utility-first CSS framework', url: 'https://tailwindcss.com' },
    { name: 'Lucide React', version: '0.469.0', description: 'Beautiful & consistent icons', url: 'https://lucide.dev' },
    { name: 'Framer Motion', version: '11.0.0', description: 'Production-ready motion library', url: 'https://www.framer.com/motion/' },
];

export function LibrariesPage() {
    return (
        <div className="space-y-12">
            <div>
                <h1 className="text-3xl font-bold tracking-tight mb-4">Libraries</h1>
                <p className="text-zinc-600 dark:text-zinc-400 text-lg">
                    Core technologies and dependencies powering the Hashiri Design System.
                </p>
            </div>

            <div className="grid gap-4">
                {libraries.map((lib) => (
                    <div key={lib.name} className="flex items-center justify-between p-6 border border-zinc-200 dark:border-zinc-800 rounded-lg hover:border-copper-500/50 transition-colors bg-white dark:bg-zinc-900/50">
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-zinc-100 dark:bg-zinc-800 rounded-md text-zinc-600 dark:text-zinc-400">
                                <Package size={24} />
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">{lib.name}</h3>
                                <p className="text-sm text-zinc-500">{lib.description}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-6">
                            <span className="text-sm font-mono text-zinc-500 bg-zinc-100 dark:bg-zinc-800 px-2 py-1 rounded">v{lib.version}</span>
                            <a href={lib.url} target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-copper-500 transition-colors">
                                <ExternalLink size={20} />
                            </a>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
