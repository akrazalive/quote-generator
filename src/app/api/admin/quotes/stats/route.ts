import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-this';

async function verifyAdmin(request: NextRequest) {
  const token = request.cookies.get('auth_token')?.value;
  if (!token) return null;
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as { userId: string };
    return decoded.userId;
  } catch {
    return null;
  }
}

export async function GET(request: NextRequest) {
  try {
    const userId = await verifyAdmin(request);
    if (!userId) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    // Get date ranges
    const now = new Date();
    const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
    const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    const yesterday = new Date(now.getTime() - 24 * 60 * 60 * 1000);
    yesterday.setHours(0, 0, 0, 0);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Run all stats queries in parallel
    const [
      totalQuotes,
      totalValue,
      recentQuotes,
      quotesToday,
      quotesYesterday,
      statusCounts,
      recentActivity
    ] = await Promise.all([
      // Total quotes
      db.quote.count(),
      
      // Total value
      db.quote.aggregate({
        _sum: { total: true }
      }),
      
      // Recent quotes (last 7 days)
      db.quote.count({
        where: {
          createdAt: { gte: sevenDaysAgo }
        }
      }),
      
      // Quotes created today
      db.quote.count({
        where: {
          createdAt: { gte: today }
        }
      }),
      
      // Quotes created yesterday
      db.quote.count({
        where: {
          createdAt: { gte: yesterday, lt: today }
        }
      }),
      
      // Quotes by status
      db.quote.groupBy({
        by: ['status'],
        _count: true,
        _sum: { total: true }
      }),
      
      // Recent quotes with details for dashboard
      db.quote.findMany({
        take: 10,
        orderBy: { createdAt: 'desc' },
        include: {
          user: {
            select: {
              name: true,
              companyName: true
            }
          }
        }
      })
    ]);

    // Calculate percentage change
    const yesterdayChange = quotesYesterday > 0 
      ? ((quotesToday - quotesYesterday) / quotesYesterday) * 100 
      : 0;

    // Format status counts
    const statusStats = statusCounts.map(stat => ({
      status: stat.status,
      count: stat._count,
      value: stat._sum.total || 0
    }));

    return NextResponse.json({
      success: true,
      stats: {
        totalQuotes,
        totalValue: totalValue._sum.total || 0,
        recentQuotes,
        quotesToday,
        quotesYesterday,
        yesterdayChange: Math.round(yesterdayChange * 10) / 10,
        statusStats,
        recentActivity
      }
    });

  } catch (error) {
    console.error('Get stats error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}