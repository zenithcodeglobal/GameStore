'use client';

import { Package } from '@/lib/games';

interface PackageCardProps {
    pkg: Package;
    isSelected: boolean;
    onSelect: (pkg: Package) => void;
}

export default function PackageCard({ pkg, isSelected, onSelect }: PackageCardProps) {
    return (
        <button
            onClick={() => onSelect(pkg)}
            className={`
        w-full p-4 rounded-xl border-2 transition-all duration-200 text-left
        ${isSelected
                    ? 'border-violet-500 bg-violet-500/10 shadow-lg shadow-violet-500/20'
                    : 'border-slate-700 bg-slate-800/50 hover:border-slate-600 hover:bg-slate-800'
                }
      `}
        >
            <div className="flex items-center justify-between">
                <div>
                    <h4 className={`font-semibold ${isSelected ? 'text-violet-400' : 'text-white'}`}>
                        {pkg.name}
                    </h4>
                </div>
                <div className="text-right">
                    <span className={`text-lg font-bold ${isSelected ? 'text-violet-400' : 'text-white'}`}>
                        ${pkg.price.toFixed(2)}
                    </span>
                    <span className="text-slate-500 text-xs block">{pkg.currency}</span>
                </div>
            </div>

            {/* Selection Indicator */}
            <div className={`
        mt-3 flex items-center gap-2 text-xs
        ${isSelected ? 'text-violet-400' : 'text-slate-500'}
      `}>
                <div className={`
          w-4 h-4 rounded-full border-2 flex items-center justify-center
          ${isSelected ? 'border-violet-500 bg-violet-500' : 'border-slate-600'}
        `}>
                    {isSelected && (
                        <svg className="w-2.5 h-2.5 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                    )}
                </div>
                {isSelected ? 'Selected' : 'Click to select'}
            </div>
        </button>
    );
}
