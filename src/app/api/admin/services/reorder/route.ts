import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { items } = body;
    
    // Update sortOrder for each item
    const updates = items.map((item: { id: string; sortOrder: number }) =>
      db.service.update({
        where: { id: item.id },
        data: { sortOrder: item.sortOrder }
      })
    );
    
    await db.$transaction(updates);
    
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error reordering services:', error);
    return NextResponse.json(
      { error: 'Failed to reorder services' },
      { status: 500 }
    );
  }
}