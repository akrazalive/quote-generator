import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

// GET: List all categories with their services
export async function GET() {
  try {
    const categories = await db.serviceCategory.findMany({
      include: {
        services: {
          where: { isActive: true },
          orderBy: { sortOrder: 'asc' }
        }
      },
      orderBy: { sortOrder: 'asc' }
    });
    
    return NextResponse.json(categories);
  } catch (error) {
    console.error('Error fetching categories:', error);
    return NextResponse.json(
      { error: 'Failed to fetch categories' },
      { status: 500 }
    );
  }
}

// POST: Create new category
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Get max sortOrder to place at the end
    const maxSortOrder = await db.serviceCategory.aggregate({
      _max: { sortOrder: true }
    });
    
    const category = await db.serviceCategory.create({
      data: {
        name: body.name,
        description: body.description,
        icon: body.icon || '🏠',
        color: body.color || '#3B82F6',
        sortOrder: (maxSortOrder._max.sortOrder || 0) + 1
      }
    });
    
    return NextResponse.json(category);
  } catch (error) {
    console.error('Error creating category:', error);
    return NextResponse.json(
      { error: 'Failed to create category' },
      { status: 500 }
    );
  }
}