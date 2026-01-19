import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

interface Params {
  params: { id: string };
}

// GET: Single service
export async function GET(request: NextRequest, { params }: Params) {
  try {
    const service = await db.service.findUnique({
      where: { id: params.id },
      include: {
        category: true
      }
    });
    
    if (!service) {
      return NextResponse.json(
        { error: 'Service not found' },
        { status: 404 }
      );
    }
    
    return NextResponse.json(service);
  } catch (error) {
    console.error('Error fetching service:', error);
    return NextResponse.json(
      { error: 'Failed to fetch service' },
      { status: 500 }
    );
  }
}

// PUT: Update service
export async function PUT(request: NextRequest, { params }: Params) {
  try {
    const body = await request.json();
    
    const service = await db.service.update({
      where: { id: params.id },
      data: {
        name: body.name,
        description: body.description,
        basePrice: body.basePrice ? parseFloat(body.basePrice) : undefined,
        unitType: body.unitType,
        minPrice: body.minPrice ? parseFloat(body.minPrice) : null,
        maxPrice: body.maxPrice ? parseFloat(body.maxPrice) : null,
        estimatedTime: body.estimatedTime,
        defaultScope: body.defaultScope,
        isActive: body.isActive,
        sortOrder: body.sortOrder
      }
    });
    
    return NextResponse.json(service);
  } catch (error) {
    console.error('Error updating service:', error);
    return NextResponse.json(
      { error: 'Failed to update service' },
      { status: 500 }
    );
  }
}

// DELETE: Delete service (soft delete)
export async function DELETE(request: NextRequest, { params }: Params) {
  try {
    // Check if service is used in any quotes
    const quoteCount = await db.quote.count({
      where: { serviceId: params.id }
    });
    
    if (quoteCount > 0) {
      return NextResponse.json(
        { error: 'Cannot delete service used in existing quotes' },
        { status: 400 }
      );
    }
    
    // Soft delete by setting inactive
    await db.service.update({
      where: { id: params.id },
      data: { isActive: false }
    });
    
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting service:', error);
    return NextResponse.json(
      { error: 'Failed to delete service' },
      { status: 500 }
    );
  }
}