import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getGameBySlug, getPackageById } from '@/lib/games';

interface CreateOrderRequest {
    gameSlug: string;
    packageId: string;
    playerId?: string;
}

export async function POST(request: NextRequest) {
    try {
        const body: CreateOrderRequest = await request.json();
        const { gameSlug, packageId, playerId } = body;

        // Validate required fields
        if (!gameSlug || !packageId) {
            console.log('[Orders API] Missing required fields:', { gameSlug, packageId });
            return NextResponse.json(
                { error: 'gameSlug and packageId are required' },
                { status: 400 }
            );
        }

        // Validate game exists
        const game = getGameBySlug(gameSlug);
        if (!game) {
            console.log('[Orders API] Game not found:', gameSlug);
            return NextResponse.json(
                { error: 'Game not found' },
                { status: 404 }
            );
        }

        // Validate package exists and get details
        const pkg = getPackageById(game, packageId);
        if (!pkg) {
            console.log('[Orders API] Package not found:', packageId);
            return NextResponse.json(
                { error: 'Package not found' },
                { status: 404 }
            );
        }

        // Validate playerId if game requires it
        if (game.requiresPlayerId && !playerId?.trim()) {
            console.log('[Orders API] Player ID required but not provided');
            return NextResponse.json(
                { error: `${game.playerIdLabel} is required for this game` },
                { status: 400 }
            );
        }

        // Create order in database
        const order = await prisma.order.create({
            data: {
                gameSlug: game.slug,
                gameName: game.name,
                packageId: pkg.id,
                packageName: pkg.name,
                amount: pkg.price,
                playerId: playerId?.trim() || null,
                status: 'CREATED',
            },
        });

        console.log('[Orders API] Order created successfully:', order.id);

        return NextResponse.json({
            success: true,
            orderId: order.id,
            order: {
                id: order.id,
                gameSlug: order.gameSlug,
                gameName: order.gameName,
                packageName: order.packageName,
                amount: order.amount,
                playerId: order.playerId,
                status: order.status,
                createdAt: order.createdAt,
            },
        });
    } catch (error) {
        console.error('[Orders API] Error creating order:', error);
        return NextResponse.json(
            { error: 'Failed to create order' },
            { status: 500 }
        );
    }
}

export async function GET(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url);
        const orderId = searchParams.get('orderId');

        if (!orderId) {
            return NextResponse.json(
                { error: 'orderId is required' },
                { status: 400 }
            );
        }

        const order = await prisma.order.findUnique({
            where: { id: orderId },
        });

        if (!order) {
            console.log('[Orders API] Order not found:', orderId);
            return NextResponse.json(
                { error: 'Order not found' },
                { status: 404 }
            );
        }

        console.log('[Orders API] Order fetched:', order.id, 'Status:', order.status);

        return NextResponse.json({
            success: true,
            order: {
                id: order.id,
                gameSlug: order.gameSlug,
                gameName: order.gameName,
                packageId: order.packageId,
                packageName: order.packageName,
                amount: order.amount,
                playerId: order.playerId,
                status: order.status,
                paymentGateway: order.paymentGateway,
                paymentId: order.paymentId,
                providerOrderId: order.providerOrderId,
                createdAt: order.createdAt,
                updatedAt: order.updatedAt,
            },
        });
    } catch (error) {
        console.error('[Orders API] Error fetching order:', error);
        return NextResponse.json(
            { error: 'Failed to fetch order' },
            { status: 500 }
        );
    }
}
