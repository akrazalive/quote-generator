// app/api/quotes/[id]/sync/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { ZohoQuoteSync } from '@/services/ZohoQuoteSync';

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const syncService = new ZohoQuoteSync();
    const result = await syncService.syncQuoteToZoho(params.id);
    
    return NextResponse.json({
      success: true,
      message: 'Quote synced to Zoho CRM',
      data: result,
    });
  } catch (error) {
    console.error('Zoho sync error:', error);
    return NextResponse.json(
      { error: 'Failed to sync to Zoho CRM' },
      { status: 500 }
    );
  }
}