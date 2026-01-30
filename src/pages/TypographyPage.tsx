import { getTokens, resolveColor, copyToClipboard } from '../utils/tokens';
import { Check, Copy } from 'lucide-react';

const tokens = getTokens();

function TypographyCard({ name, style }: { name: string, style: any }) {
    const [copied, setCopied] = useState(false);

    // Resolve values for display (removing {} references if needed)
    const resolvedStyle = {
        fontFamily: resolveColor(style.value.fontFamily).replace(/"/g, ''),
        fontWeight: resolveColor(style.value.fontWeight),
        fontSize: resolveColor(style.value.fontSize),
        lineHeight: resolveColor(style.value.lineHeight),
        letterSpacing: resolveColor(style.value.letterSpacing),
        textTransform: style.value.textTransform as any || 'none'
    };

    const handleCopy = () => {
        // Copy the style as CSS
        const css = `
font-family: ${resolvedStyle.fontFamily};
font-weight: ${resolvedStyle.fontWeight};
font-size: ${resolvedStyle.fontSize};
line-height: ${resolvedStyle.lineHeight};
letter-spacing: ${resolvedStyle.letterSpacing};
text-transform: ${resolvedStyle.textTransform};
    `.trim();

        copyToClipboard(css);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-hidden bg-white dark:bg-zinc-900/50">
            <div className="p-8 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
                <div style={resolvedStyle as any} className="text-zinc-900 dark:text-zinc-50 truncate max-w-2xl">
                    The quick brown fox jumps over the lazy dog.
                </div>
            </div>
            <div className="p-4 bg-zinc-50 dark:bg-zinc-950 flex items-center justify-between">
                <div className="flex flex-col gap-1">
                    <span className="font-semibold text-zinc-900 dark:text-zinc-100 text-sm capitalize">{name.replace(/-/g, ' ')}</span>
                    <div className="flex gap-3 text-xs text-zinc-500 font-mono">
                        <span>{resolvedStyle.fontSize} / {resolvedStyle.lineHeight}</span>
                        <span>{resolvedStyle.fontWeight}</span>
                    </div>
                </div>
                <button
                    onClick={handleCopy}
                    className="p-2 text-zinc-500 hover:text-copper-500 dark:hover:text-copper-400 transition-colors"
                    title="Copy CSS"
                >
                    {copied ? <Check size={16} /> : <Copy size={16} />}
                </button>
            </div>
        </div>
    );
}

import { useState } from 'react';

export function TypographyPage() {
    const textStyles = tokens.typography.textStyles;

    // Group by category if possible, otherwise just list
    // tokens.json structure: display-hero, display-large, heading-large, body-base, etc.

    const categories = {
        Display: Object.entries(textStyles).filter(([key]) => key.startsWith('display')),
        Heading: Object.entries(textStyles).filter(([key]) => key.startsWith('heading')),
        Body: Object.entries(textStyles).filter(([key]) => key.startsWith('body')),
        Paragraph: Object.entries(textStyles).filter(([key]) => key.startsWith('paragraph')),
        Other: Object.entries(textStyles).filter(([key]) =>
            !key.startsWith('display') &&
            !key.startsWith('heading') &&
            !key.startsWith('body') &&
            !key.startsWith('paragraph')
        ),
    };

    return (
        <div className="space-y-12">
            <div>
                <h1 className="text-3xl font-bold tracking-tight mb-4">Typography</h1>
                <p className="text-zinc-600 dark:text-zinc-400 text-lg">
                    Typography scales are designed for readability and hierarchy. <span className="font-mono text-sm bg-zinc-100 dark:bg-zinc-800 px-1 rounded">Inter</span> is used for UI elements and functional text, while <span className="font-mono text-sm bg-zinc-100 dark:bg-zinc-800 px-1 rounded">Special Elite</span> brings character to narrative paragraphs and quotes.
                </p>
            </div>

            <div className="space-y-16">
                {Object.entries(categories).map(([category, styles]) => (
                    <section key={category} className="space-y-6">
                        <h2 className="text-xl font-bold pb-2 border-b border-zinc-200 dark:border-zinc-800">{category}</h2>
                        <div className="grid gap-6">
                            {styles.map(([key, token]) => (
                                <TypographyCard key={key} name={key} style={token} />
                            ))}
                        </div>
                    </section>
                ))}
            </div>
        </div>
    );
}
