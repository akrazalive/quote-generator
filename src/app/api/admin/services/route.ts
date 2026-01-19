import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

// GET: List all services with category info
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const categoryId = searchParams.get('categoryId');
    
    const where = {
      ...(categoryId && { categoryId }),
      isActive: true
    };
    
    const services = await db.service.findMany({
      where,
      include: {
        category: {
          select: {
            id: true,
            name: true,
            icon: true
          }
        }
      },
      orderBy: { sortOrder: 'asc' }
    });
    
    return NextResponse.json(services);
  } catch (error) {
    console.error('Error fetching services:', error);
    return NextResponse.json(
      { error: 'Failed to fetch services' },
      { status: 500 }
    );
  }
}

// POST: Create new service
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validate category exists
    const category = await db.serviceCategory.findUnique({
      where: { id: body.categoryId }
    });
    
    if (!category) {
      return NextResponse.json(
        { error: 'Category not found' },
        { status: 404 }
      );
    }
    
    // Get max sortOrder in this category
    const maxSortOrder = await db.service.aggregate({
      where: { categoryId: body.categoryId },
      _max: { sortOrder: true }
    });
    
    const service = await db.service.create({
      data: {
        name: body.name,
        description: body.description,
        basePrice: parseFloat(body.basePrice),
        unitType: body.unitType || 'fixed',
        minPrice: body.minPrice ? parseFloat(body.minPrice) : null,
        maxPrice: body.maxPrice ? parseFloat(body.maxPrice) : null,
        estimatedTime: body.estimatedTime,
        defaultScope: body.defaultScope,
        categoryId: body.categoryId,
        sortOrder: (maxSortOrder._max.sortOrder || 0) + 1
      }
    });
    
    return NextResponse.json(service);
  } catch (error) {
    console.error('Error creating service:', error);
    return NextResponse.json(
      { error: 'Failed to create service' },
      { status: 500 }
    );
  }
}