import Link from 'next/link';
import { Game } from '@/lib/games';

interface GameCardProps {
    game: Game;
}

export default function GameCard({ game }: GameCardProps) {
    return (
        <Link
            href={`/game/${game.slug}`}
            className="group block bg-slate-800/50 rounded-xl overflow-hidden border border-slate-700/50 hover:border-violet-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-violet-500/10"
        >
            {/* Game Image */}
            <div className="aspect-[4/3] bg-gradient-to-br from-slate-700 to-slate-800 relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-4xl font-bold text-slate-600 group-hover:text-slate-500 transition-colors">
                        {game.name.charAt(0)}
                    </span>
                </div>
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>

            {/* Game Info */}
            <div className="p-4">
                <h3 className="text-white font-semibold text-lg mb-1 group-hover:text-violet-400 transition-colors">
                    {game.name}
                </h3>
                <p className="text-slate-400 text-sm mb-3 line-clamp-2">
                    {game.description}
                </p>
                <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-500">{game.publisher}</span>
                    <span className="text-xs text-violet-400 font-medium flex items-center gap-1">
                        Top Up Now
                        <svg className="w-3 h-3 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </span>
                </div>
            </div>
        </Link>
    );
}
