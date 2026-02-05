import Link from 'next/link';

export default function Footer() {
    return (
        <footer className="bg-slate-900 border-t border-slate-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* Brand */}
                    <div className="col-span-1 md:col-span-2">
                        <Link href="/" className="flex items-center gap-2 mb-4">
                            <div className="w-10 h-10 bg-gradient-to-br from-violet-500 to-fuchsia-500 rounded-lg flex items-center justify-center">
                                <span className="text-white font-bold text-xl">G</span>
                            </div>
                            <span className="text-white font-bold text-xl">GameStore</span>
                        </Link>
                        <p className="text-slate-400 text-sm max-w-md">
                            Your trusted platform for instant game top-ups. Fast, secure, and reliable
                            service for all your favorite games.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-white font-semibold mb-4">Quick Links</h3>
                        <ul className="space-y-2">
                            <li>
                                <Link href="/" className="text-slate-400 hover:text-white transition-colors text-sm">
                                    Home
                                </Link>
                            </li>
                            <li>
                                <Link href="/#games" className="text-slate-400 hover:text-white transition-colors text-sm">
                                    All Games
                                </Link>
                            </li>
                            <li>
                                <Link href="/#how-it-works" className="text-slate-400 hover:text-white transition-colors text-sm">
                                    How It Works
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Support */}
                    <div>
                        <h3 className="text-white font-semibold mb-4">Support</h3>
                        <ul className="space-y-2">
                            <li>
                                <span className="text-slate-400 text-sm">FAQ</span>
                            </li>
                            <li>
                                <span className="text-slate-400 text-sm">Contact Us</span>
                            </li>
                            <li>
                                <span className="text-slate-400 text-sm">Terms of Service</span>
                            </li>
                            <li>
                                <span className="text-slate-400 text-sm">Privacy Policy</span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="mt-12 pt-8 border-t border-slate-800">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        <p className="text-slate-500 text-sm">
                            © {new Date().getFullYear()} GameStore. All rights reserved.
                        </p>
                        <div className="flex items-center gap-6">
                            <span className="text-slate-500 text-xs flex items-center gap-1">
                                <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                </svg>
                                Secure Payments
                            </span>
                            <span className="text-slate-500 text-xs flex items-center gap-1">
                                <svg className="w-4 h-4 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
                                </svg>
                                Instant Delivery
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
