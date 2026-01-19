import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

interface Params {
  params: { id: string };
}

// GET: Single category with services
export async function GET(request: NextRequest, { params }: Params) {
  try {
    const category = await db.serviceCategory.findUnique({
      where: { id: params.id },
      include: {
        services: {
          orderBy: { sortOrder: 'asc' }
        }
      }
    });
    
    if (!category) {
      return NextResponse.json(
        { error: 'Category not found' },
        { status: 404 }
      );
    }
    
    return NextResponse.json(category);
  } catch (error) {
    console.error('Error fetching category:', error);
    return NextResponse.json(
      { error: 'Failed to fetch category' },
      { status: 500 }
    );
  }
}

// PUT: Update category
export async function PUT(request: NextRequest, { params }: Params) {
  try {
    const body = await request.json();
    
    const category = await db.serviceCategory.update({
      where: { id: params.id },
      data: {
        name: body.name,
        description: body.description,
        icon: body.icon,
        color: body.color,
        isActive: body.isActive,
        sortOrder: body.sortOrder
      }
    });
    
    return NextResponse.json(category);
  } catch (error) {
    console.error('Error updating category:', error);
    return NextResponse.json(
      { error: 'Failed to update category' },
      { status: 500 }
    );
  }
}

// DELETE: Delete category (soft delete by setting inactive)
export async function DELETE(request: NextRequest, { params }: Params) {
  try {
    // Check if category has services
    const servicesCount = await db.service.count({
      where: { categoryId: params.id, isActive: true }
    });
    
    if (servicesCount > 0) {
      return NextResponse.json(
        { error: 'Cannot delete category with active services' },
        { status: 400 }
      );
    }
    
    // Soft delete by setting inactive
    const category = await db.serviceCategory.update({
      where: { id: params.id },
      data: { isActive: false }
    });
    
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting category:', error);
    return NextResponse.json(
      { error: 'Failed to delete category' },
      { status: 500 }
    );
  }
}