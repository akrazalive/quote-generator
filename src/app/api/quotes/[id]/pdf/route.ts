// app/api/quotes/[id]/pdf/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { PDFGenerator } from '@/services/PDFGenerator';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    
    const quote = await db.quote.findUnique({
      where: { id },
      include: {
        user: {
          include: {
            companyConfig: true
          }
        }
      }
    });

    if (!quote) {
      return NextResponse.json(
        { error: 'Quote not found' },
        { status: 404 }
      );
    }

    const pdfGenerator = new PDFGenerator();
    const companyInfo = quote.user.companyConfig || {
      companyName: quote.user.companyName || 'Northern Touch Property Care',
      address: '639 Dupont Street, Toronto, ON',
      phone: '416-688-6273',
      email: 'info@northerntouch.com'
    };

    const pdfBuffer = await pdfGenerator.generateQuotePDF(quote, companyInfo);

    // Create response with PDF
    const response = new NextResponse(pdfBuffer as unknown as ArrayBuffer, {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="quote-${quote.quoteNumber}.pdf"`
      }
    });
    
    return response;

  } catch (error) {
    console.error('Error generating PDF:', error);
    return NextResponse.json(
      { error: 'Failed to generate PDF' },
      { status: 500 }
    );
  }
}