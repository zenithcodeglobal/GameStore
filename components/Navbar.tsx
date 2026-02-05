import Link from 'next/link';

export default function Navbar() {
    return (
        <nav className="sticky top-0 z-50 bg-slate-900/95 backdrop-blur-sm border-b border-slate-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2">
                        <div className="w-10 h-10 bg-gradient-to-br from-violet-500 to-fuchsia-500 rounded-lg flex items-center justify-center">
                            <span className="text-white font-bold text-xl">G</span>
                        </div>
                        <span className="text-white font-bold text-xl">GameStore</span>
                    </Link>

                    {/* Navigation Links */}
                    <div className="hidden md:flex items-center gap-6">
                        <Link
                            href="/"
                            className="text-slate-300 hover:text-white transition-colors text-sm font-medium"
                        >
                            Home
                        </Link>
                        <Link
                            href="/#games"
                            className="text-slate-300 hover:text-white transition-colors text-sm font-medium"
                        >
                            Games
                        </Link>
                        <Link
                            href="/#how-it-works"
                            className="text-slate-300 hover:text-white transition-colors text-sm font-medium"
                        >
                            How It Works
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <button className="md:hidden text-slate-300 hover:text-white p-2">
                        <svg
                            className="w-6 h-6"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M4 6h16M4 12h16M4 18h16"
                            />
                        </svg>
                    </button>
                </div>
            </div>
        </nav>
    );
}
