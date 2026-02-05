import Link from 'next/link';
import prisma from '@/lib/prisma';
import { notFound } from 'next/navigation';

interface OrderPageProps {
    params: Promise<{ orderId: string }>;
}

const statusConfig = {
    CREATED: {
        title: 'Order Created',
        description: 'Your order has been created. Awaiting payment.',
        color: 'text-blue-500',
        bgColor: 'bg-blue-500/10',
        borderColor: 'border-blue-500/50',
        icon: 'clock',
    },
    PAID: {
        title: 'Payment Received',
        description: 'We have received your payment. Processing your order.',
        color: 'text-yellow-500',
        bgColor: 'bg-yellow-500/10',
        borderColor: 'border-yellow-500/50',
        icon: 'check',
    },
    PROCESSING: {
        title: 'Processing',
        description: 'Your top-up is being processed. This may take a few moments.',
        color: 'text-orange-500',
        bgColor: 'bg-orange-500/10',
        borderColor: 'border-orange-500/50',
        icon: 'spinner',
    },
    SUCCESS: {
        title: 'Delivery Successful!',
        description: 'Your top-up has been delivered to your account.',
        color: 'text-green-500',
        bgColor: 'bg-green-500/10',
        borderColor: 'border-green-500/50',
        icon: 'success',
    },
    FAILED: {
        title: 'Order Failed',
        description: 'Something went wrong. Please try again or contact support.',
        color: 'text-red-500',
        bgColor: 'bg-red-500/10',
        borderColor: 'border-red-500/50',
        icon: 'error',
    },
};

function StatusIcon({ type, className }: { type: string; className?: string }) {
    switch (type) {
        case 'clock':
            return (
                <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            );
        case 'check':
            return (
                <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            );
        case 'spinner':
            return (
                <svg className={`${className} animate-spin`} fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
            );
        case 'success':
            return (
                <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            );
        case 'error':
            return (
                <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            );
        default:
            return null;
    }
}

export default async function OrderStatusPage({ params }: OrderPageProps) {
    const { orderId } = await params;

    // Fetch order from database
    let order;
    try {
        order = await prisma.order.findUnique({
            where: { id: orderId },
        });
        console.log('[OrderPage] Order fetched:', orderId, 'Status:', order?.status);
    } catch (error) {
        console.error('[OrderPage] Error fetching order:', error);
    }

    if (!order) {
        notFound();
    }

    const currentStatus = statusConfig[order.status];

    return (
        <div className="min-h-screen py-8">
            <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Status Card */}
                <div className={`${currentStatus.bgColor} ${currentStatus.borderColor} border rounded-xl p-8 text-center mb-8`}>
                    <div className={`${currentStatus.color} mb-4 flex justify-center`}>
                        <StatusIcon type={currentStatus.icon} className="w-16 h-16" />
                    </div>
                    <h1 className={`text-2xl font-bold ${currentStatus.color} mb-2`}>
                        {currentStatus.title}
                    </h1>
                    <p className="text-slate-400">
                        {currentStatus.description}
                    </p>
                </div>

                {/* Order Details */}
                <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700/50 mb-8">
                    <h2 className="text-lg font-semibold text-white mb-4">Order Details</h2>

                    <div className="space-y-3">
                        <div className="flex justify-between items-center">
                            <span className="text-slate-400">Order ID</span>
                            <span className="text-white font-mono text-sm">{order.id}</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-slate-400">Status</span>
                            <span className={`${currentStatus.color} font-medium text-sm px-2 py-1 rounded ${currentStatus.bgColor}`}>
                                {order.status}
                            </span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-slate-400">Game</span>
                            <span className="text-white">{order.gameName}</span>
                        </div>
                        {order.playerId && (
                            <div className="flex justify-between items-center">
                                <span className="text-slate-400">Player ID</span>
                                <span className="text-white">{order.playerId}</span>
                            </div>
                        )}
                        <div className="flex justify-between items-center">
                            <span className="text-slate-400">Package</span>
                            <span className="text-white">{order.packageName}</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-slate-400">Date</span>
                            <span className="text-white text-sm">
                                {new Date(order.createdAt).toLocaleString()}
                            </span>
                        </div>
                        {order.paymentGateway && (
                            <div className="flex justify-between items-center">
                                <span className="text-slate-400">Payment Method</span>
                                <span className="text-white">{order.paymentGateway}</span>
                            </div>
                        )}
                        {order.paymentId && (
                            <div className="flex justify-between items-center">
                                <span className="text-slate-400">Payment ID</span>
                                <span className="text-white font-mono text-sm">{order.paymentId}</span>
                            </div>
                        )}
                        <div className="border-t border-slate-700 my-3" />
                        <div className="flex justify-between items-center">
                            <span className="text-white font-semibold">Total Amount</span>
                            <span className="text-xl font-bold text-violet-400">
                                ${order.amount.toFixed(2)} USD
                            </span>
                        </div>
                    </div>
                </div>

                {/* Actions */}
                <div className="space-y-4">
                    {order.status === 'CREATED' && (
                        <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700/50">
                            <h3 className="text-white font-semibold mb-2">Complete Your Payment</h3>
                            <p className="text-slate-400 text-sm mb-4">
                                Payment integration coming soon. Your order has been saved.
                            </p>
                            <div className="bg-yellow-500/10 border border-yellow-500/50 rounded-lg p-3">
                                <p className="text-yellow-400 text-sm">
                                    ⚠️ Payment gateway integration is not yet implemented.
                                </p>
                            </div>
                        </div>
                    )}

                    {order.status === 'FAILED' && (
                        <Link
                            href={`/game/${order.gameSlug}`}
                            className="block w-full bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white py-4 rounded-lg font-semibold hover:from-violet-500 hover:to-fuchsia-500 transition-all shadow-lg shadow-violet-500/25 text-center"
                        >
                            Try Again
                        </Link>
                    )}

                    <Link
                        href="/"
                        className="block w-full bg-slate-700 text-white py-4 rounded-lg font-semibold hover:bg-slate-600 transition-colors text-center"
                    >
                        Back to Home
                    </Link>
                </div>

                {/* Support Notice */}
                <div className="mt-8 text-center">
                    <p className="text-slate-500 text-sm">
                        Need help? Contact our support team for assistance.
                    </p>
                </div>
            </div>
        </div>
    );
}
