import { useState } from 'react';
import { getTokens, resolveColor, copyToClipboard } from '../utils/tokens';
import { Check, Copy } from 'lucide-react';
import { clsx } from 'clsx';

const tokens = getTokens();

function ColorCard({ name, value, className }: { name: string, value: string, className?: string }) {
    const [copied, setCopied] = useState(false);
    const resolvedValue = resolveColor(value);

    const handleCopy = () => {
        copyToClipboard(resolvedValue);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="group flex flex-col space-y-2">
            <button
                onClick={handleCopy}
                className={clsx(
                    "h-24 w-full rounded-lg border border-zinc-200 dark:border-zinc-800 shadow-sm transition-all duration-200 group-hover:shadow-md relative",
                    className
                )}
                style={{ backgroundColor: resolvedValue }}
            >
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/10 dark:bg-black/40 rounded-lg">
                    {copied ? <Check className="text-white" /> : <Copy className="text-white" />}
                </div>
            </button>
            <div className="space-y-1 px-1">
                <p className="font-medium text-sm text-zinc-900 dark:text-zinc-100 truncate">{name}</p>
                <p className="text-xs text-zinc-500 font-mono">{resolvedValue}</p>
            </div>
        </div>
    );
}

export function ColorsPage() {
    const primitives = tokens.colors.primitives;
    const semantic = tokens.colors.semantic;

    return (
        <div className="space-y-12">
            <div>
                <h1 className="text-3xl font-bold tracking-tight mb-4">Colors</h1>
                <p className="text-zinc-600 dark:text-zinc-400 text-lg">
                    Our color palette is designed to be minimal yet expressive, featuring earthy copper tones against a strict monochromatic scale.
                </p>
            </div>

            <section>
                <h2 className="text-xl font-bold mb-6 pb-2 border-b border-zinc-200 dark:border-zinc-800">Primitives</h2>

                <div className="space-y-8">
                    {/* Copper */}
                    <div>
                        <h3 className="text-sm font-semibold text-zinc-500 uppercase tracking-wider mb-4">Copper</h3>
                        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                            {Object.entries(primitives.copper).map(([key, token]) => (
                                <ColorCard key={key} name={`copper-${key}`} value={token.value} />
                            ))}
                        </div>
                    </div>

                    {/* Zinc */}
                    <div>
                        <h3 className="text-sm font-semibold text-zinc-500 uppercase tracking-wider mb-4">Zinc</h3>
                        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                            {Object.entries(primitives.zinc).map(([key, token]) => (
                                <ColorCard key={key} name={`zinc-${key}`} value={token.value} />
                            ))}
                        </div>
                    </div>

                    {/* Base */}
                    <div>
                        <h3 className="text-sm font-semibold text-zinc-500 uppercase tracking-wider mb-4">Base</h3>
                        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                            <ColorCard name="black" value={primitives.black.value} />
                            <ColorCard name="white" value={primitives.white.value} />
                        </div>
                    </div>
                </div>
            </section>

            <section>
                <h2 className="text-xl font-bold mb-6 pb-2 border-b border-zinc-200 dark:border-zinc-800">Semantic</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
                    {Object.entries(semantic).map(([key, token]) => (
                        <ColorCard key={key} name={key} value={token.value} />
                    ))}
                </div>
            </section>
        </div>
    );
}
