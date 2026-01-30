import { getTokens } from '../utils/tokens';

const tokens = getTokens();

function SpacingSection() {
    return (
        <div className="space-y-6">
            <h3 className="text-xl font-bold">Spacing</h3>
            <div className="grid gap-4">
                {Object.entries(tokens.spacing).map(([key, token]) => (
                    <div key={key} className="flex items-center gap-4">
                        <div className="w-16 text-sm font-mono text-zinc-500">{key}</div>
                        <div
                            className="bg-copper-500/20 border border-copper-500 h-6"
                            style={{ width: token.value }}
                        />
                        <div className="text-xs text-zinc-400 font-mono">{token.value}</div>
                    </div>
                ))}
            </div>
        </div>
    );
}

function BorderRadiusSection() {
    return (
        <div className="space-y-6">
            <h3 className="text-xl font-bold">Border Radius</h3>
            <div className="flex flex-wrap gap-8">
                {Object.entries(tokens.borderRadius).map(([key, token]) => (
                    <div key={key} className="flex flex-col items-center gap-3">
                        <div
                            className="w-24 h-24 bg-zinc-100 dark:bg-zinc-800 border-2 border-copper-500"
                            style={{ borderRadius: token.value }}
                        />
                        <div className="text-center">
                            <div className="font-medium text-sm">{key}</div>
                            <div className="text-xs text-zinc-500">{token.value}</div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

function ShadowSection() {
    // shadows structure is slightly different (some have objects as values if complex, or string 'none')
    // But in the provided tokens.json, simple shadows seem to be objects with x, y, blur, spread, color
    const renderShadow = (value: any) => {
        if (typeof value === 'string') return value;
        return `${value.x} ${value.y} ${value.blur} ${value.spread} ${value.color}`;
    };

    return (
        <div className="space-y-6">
            <h3 className="text-xl font-bold">Shadows</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {Object.entries(tokens.shadows).map(([key, token]) => (
                    <div key={key} className="flex flex-col gap-3">
                        <div
                            className="w-full h-32 bg-white dark:bg-zinc-900 rounded-lg border border-zinc-100 dark:border-zinc-800 flex items-center justify-center"
                            style={{ boxShadow: renderShadow(token.value) }}
                        >
                            <span className="text-sm font-medium text-zinc-500">{key}</span>
                        </div>
                        <div className="text-xs text-zinc-500 font-mono break-all opacity-0 hover:opacity-100 transition-opacity">
                            {renderShadow(token.value)}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export function TokensPage() {
    return (
        <div className="space-y-12">
            <div>
                <h1 className="text-3xl font-bold tracking-tight mb-4">Tokens</h1>
                <p className="text-zinc-600 dark:text-zinc-400 text-lg">
                    Core design values for spacing, shape, and depth that define the spatial system.
                </p>
            </div>

            <div className="grid gap-16">
                <SpacingSection />
                <BorderRadiusSection />
                <ShadowSection />
            </div>
        </div>
    );
}
