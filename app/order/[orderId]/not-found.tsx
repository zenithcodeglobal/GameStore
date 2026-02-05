import Link from 'next/link';

export default function OrderNotFound() {
    return (
        <div className="min-h-screen flex items-center justify-center">
            <div className="text-center max-w-md mx-auto px-4">
                <div className="text-red-500 mb-4">
                    <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                </div>
                <h1 className="text-2xl font-bold text-white mb-4">Order Not Found</h1>
                <p className="text-slate-400 mb-6">
                    The order you&apos;re looking for doesn&apos;t exist or may have expired.
                    Please check the order ID and try again.
                </p>
                <Link
                    href="/"
                    className="inline-flex items-center gap-2 bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-violet-500 hover:to-fuchsia-500 transition-all"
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
