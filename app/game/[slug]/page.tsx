'use client';

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { getGameBySlug, Package } from '@/lib/games';
import PackageCard from '@/components/PackageCard';

export default function GameTopUpPage() {
    const params = useParams();
    const router = useRouter();
    const slug = params.slug as string;
    const game = getGameBySlug(slug);

    const [playerId, setPlayerId] = useState('');
    const [selectedPackage, setSelectedPackage] = useState<Package | null>(null);
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    if (!game) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <h1 className="text-2xl font-bold text-white mb-4">Game Not Found</h1>
                    <p className="text-slate-400 mb-6">The game you&apos;re looking for doesn&apos;t exist.</p>
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 text-violet-400 hover:text-violet-300"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                        </svg>
                        Back to Home
                    </Link>
                </div>
            </div>
        );
    }

    const handleProceed = async () => {
        setError('');

        if (game.requiresPlayerId && !playerId.trim()) {
            setError(`Please enter your ${game.playerIdLabel}`);
            return;
        }

        if (!selectedPackage) {
            setError('Please select a package');
            return;
        }

        setIsLoading(true);

        try {
            // Call API to create order
            const response = await fetch('/api/orders', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    gameSlug: game.slug,
                    packageId: selectedPackage.id,
                    playerId: playerId.trim() || undefined,
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Failed to create order');
            }

            console.log('[GameTopUp] Order created:', data.orderId);

            // Redirect to order page
            router.push(`/order/${data.orderId}`);
        } catch (err) {
            console.error('[GameTopUp] Error creating order:', err);
            setError(err instanceof Error ? err.message : 'Failed to create order. Please try again.');
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen py-8">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Breadcrumb */}
                <nav className="mb-6">
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors text-sm"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                        </svg>
                        Back to Games
                    </Link>
                </nav>

                {/* Game Header */}
                <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700/50 mb-8">
                    <div className="flex items-start gap-4">
                        <div className="w-20 h-20 bg-gradient-to-br from-slate-700 to-slate-800 rounded-xl flex items-center justify-center flex-shrink-0">
                            <span className="text-3xl font-bold text-slate-500">{game.name.charAt(0)}</span>
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold text-white mb-1">{game.name}</h1>
                            <p className="text-slate-400 text-sm mb-2">{game.description}</p>
                            <span className="text-xs text-slate-500">{game.publisher}</span>
                        </div>
                    </div>
                </div>

                {/* Player ID Input */}
                {game.requiresPlayerId && (
                    <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700/50 mb-8">
                        <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                            <span className="w-6 h-6 bg-violet-500/20 text-violet-400 rounded-full flex items-center justify-center text-sm font-bold">1</span>
                            Enter {game.playerIdLabel}
                        </h2>
                        <input
                            type="text"
                            value={playerId}
                            onChange={(e) => setPlayerId(e.target.value)}
                            placeholder={game.playerIdPlaceholder}
                            disabled={isLoading}
                            className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-violet-500 transition-colors disabled:opacity-50"
                        />
                        <p className="text-slate-500 text-xs mt-2">
                            Make sure your {game.playerIdLabel} is correct. Wrong ID may result in failed delivery.
                        </p>
                    </div>
                )}

                {/* Package Selection */}
                <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700/50 mb-8">
                    <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                        <span className="w-6 h-6 bg-violet-500/20 text-violet-400 rounded-full flex items-center justify-center text-sm font-bold">
                            {game.requiresPlayerId ? '2' : '1'}
                        </span>
                        Select Package
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {game.packages.map((pkg) => (
                            <PackageCard
                                key={pkg.id}
                                pkg={pkg}
                                isSelected={selectedPackage?.id === pkg.id}
                                onSelect={setSelectedPackage}
                            />
                        ))}
                    </div>
                </div>

                {/* Order Summary & Proceed */}
                <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700/50">
                    <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                        <span className="w-6 h-6 bg-violet-500/20 text-violet-400 rounded-full flex items-center justify-center text-sm font-bold">
                            {game.requiresPlayerId ? '3' : '2'}
                        </span>
                        Complete Order
                    </h2>

                    {/* Order Summary */}
                    {selectedPackage && (
                        <div className="bg-slate-900/50 rounded-lg p-4 mb-4">
                            <div className="flex justify-between items-center mb-2">
                                <span className="text-slate-400">Game</span>
                                <span className="text-white">{game.name}</span>
                            </div>
                            {game.requiresPlayerId && playerId && (
                                <div className="flex justify-between items-center mb-2">
                                    <span className="text-slate-400">{game.playerIdLabel}</span>
                                    <span className="text-white">{playerId}</span>
                                </div>
                            )}
                            <div className="flex justify-between items-center mb-2">
                                <span className="text-slate-400">Package</span>
                                <span className="text-white">{selectedPackage.name}</span>
                            </div>
                            <div className="border-t border-slate-700 my-3" />
                            <div className="flex justify-between items-center">
                                <span className="text-white font-semibold">Total</span>
                                <span className="text-xl font-bold text-violet-400">
                                    ${selectedPackage.price.toFixed(2)} {selectedPackage.currency}
                                </span>
                            </div>
                        </div>
                    )}

                    {/* Error Message */}
                    {error && (
                        <div className="bg-red-500/10 border border-red-500/50 rounded-lg p-3 mb-4">
                            <p className="text-red-400 text-sm">{error}</p>
                        </div>
                    )}

                    {/* Proceed Button */}
                    <button
                        onClick={handleProceed}
                        disabled={isLoading}
                        className="w-full bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white py-4 rounded-lg font-semibold hover:from-violet-500 hover:to-fuchsia-500 transition-all shadow-lg shadow-violet-500/25 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {isLoading ? (
                            <>
                                <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                </svg>
                                Creating Order...
                            </>
                        ) : (
                            <>
                                Proceed to Payment
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                </svg>
                            </>
                        )}
                    </button>

                    <p className="text-slate-500 text-xs text-center mt-4">
                        By proceeding, you agree to our Terms of Service and Privacy Policy.
                    </p>
                </div>
            </div>
        </div>
    );
}
