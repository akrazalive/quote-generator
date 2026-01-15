import { Quote } from '@/generated/prisma';

export class PDFGenerator {
  async generateQuotePDF(quote: Quote, companyInfo?: any): Promise<Buffer> {
    const html = this.generateHTML(quote, companyInfo);
    return this.htmlToPDF(html);
  }

  private generateHTML(quote: Quote, companyInfo?: any): string {
    // Format dates
    const createdAt = new Date(quote.createdAt).toLocaleDateString();
    const expiresAt = quote.expiresAt ? new Date(quote.expiresAt).toLocaleDateString() : 'N/A';

    return `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8">
        <style>
          body { font-family: Arial, sans-serif; margin: 40px; color: #333; }
          .header { display: flex; justify-content: space-between; margin-bottom: 30px; }
          .logo { font-size: 24px; font-weight: bold; color: #2563eb; }
          .quote-number { font-size: 18px; color: #666; }
          .section { margin-bottom: 30px; }
          .section-title { font-size: 20px; font-weight: bold; margin-bottom: 15px; border-bottom: 2px solid #2563eb; padding-bottom: 5px; }
          .customer-info, .property-info { display: inline-block; vertical-align: top; width: 48%; }
          .price-summary { background: #f0f9ff; padding: 20px; border-radius: 8px; margin: 20px 0; }
          .price-row { display: flex; justify-content: space-between; margin: 10px 0; }
          .total { font-size: 24px; font-weight: bold; color: #2563eb; margin-top: 20px; }
          .footer { margin-top: 50px; padding-top: 20px; border-top: 1px solid #ccc; font-size: 12px; color: #666; }
          .status-badge { display: inline-block; padding: 5px 10px; background: #dbeafe; color: #1e40af; border-radius: 4px; font-weight: bold; }
        </style>
      </head>
      <body>
        <!-- Header -->
        <div class="header">
          <div>
            <div class="logo">${companyInfo?.companyName || 'Your Company'}</div>
            <div class="quote-number">Quote #${quote.quoteNumber}</div>
          </div>
          <div>
            <div><strong>Date:</strong> ${createdAt}</div>
            <div><strong>Valid Until:</strong> ${expiresAt}</div>
            <div class="status-badge">${quote.status.toUpperCase()}</div>
          </div>
        </div>

        <!-- Customer & Property -->
        <div class="section">
          <div class="section-title">Customer & Property Information</div>
          <div class="customer-info">
            <h3>Customer</h3>
            ${quote.customerName ? `<p><strong>Name:</strong> ${quote.customerName}</p>` : ''}
            ${quote.customerEmail ? `<p><strong>Email:</strong> ${quote.customerEmail}</p>` : ''}
            ${quote.customerPhone ? `<p><strong>Phone:</strong> ${quote.customerPhone}</p>` : ''}
          </div>
          <div class="property-info">
            <h3>Property Address</h3>
            <p>${quote.addressRaw}</p>
            ${quote.addressUnit ? `<p><strong>Unit:</strong> ${quote.addressUnit}</p>` : ''}
            ${quote.addressCity ? `<p><strong>City:</strong> ${quote.addressCity}</p>` : ''}
            ${quote.addressPostal ? `<p><strong>Postal Code:</strong> ${quote.addressPostal}</p>` : ''}
          </div>
        </div>

        <!-- Building Image -->
        ${quote.buildingImageUrl ? `
          <div class="section">
            <div class="section-title">Property Image</div>
            <img src="${quote.buildingImageUrl}" style="max-width: 600px; max-height: 300px; object-fit: cover;" />
          </div>
        ` : ''}

        <!-- Quote Details -->
        <div class="section">
          <div class="section-title">Quote Details</div>
          ${quote.scope ? `<p><strong>Scope:</strong> ${quote.scope}</p>` : ''}
          ${quote.timeline ? `<p><strong>Timeline:</strong> ${quote.timeline}</p>` : ''}
          ${quote.executiveSummary ? `<p><strong>Summary:</strong> ${quote.executiveSummary}</p>` : ''}
        </div>

        <!-- Price Summary -->
        <div class="section">
          <div class="section-title">Price Summary</div>
          <div class="price-summary">
            <div class="price-row">
              <span>Base Price:</span>
              <span>$${quote.price.toFixed(2)}</span>
            </div>
            <div class="price-row">
              <span>Subtotal:</span>
              <span>$${quote.subtotal.toFixed(2)}</span>
            </div>
            <div class="price-row">
              <span>Tax:</span>
              <span>$${quote.tax.toFixed(2)}</span>
            </div>
            <div class="price-row total">
              <span>TOTAL:</span>
              <span>$${quote.total.toFixed(2)}</span>
            </div>
          </div>
        </div>

        <!-- Terms -->
        <div class="section">
          <div class="section-title">Terms & Conditions</div>
          <p>This quote is valid for 30 days from the date of issue. A 50% deposit is required to secure your booking.</p>
          <p>All work is covered by our liability insurance. Payment terms: Net 15 days.</p>
        </div>

        <!-- Footer -->
        <div class="footer">
          <p>${companyInfo?.companyName || 'Your Company'} | ${companyInfo?.address || 'Address'} | ${companyInfo?.phone || 'Phone'} | ${companyInfo?.email || 'Email'}</p>
          <p>Thank you for your business!</p>
        </div>
      </body>
      </html>
    `;
  }

  private async htmlToPDF(html: string): Promise<Buffer> {
    console.log('Generating PDF with HTML length:', html.length);
    try {
      // Check if we have PDFSHIFT_API_KEY
      const apiKey = process.env.PDFSHIFT_API_KEY;
      console.log( apiKey);
      
      if (!apiKey) {
        // Fallback to jsPDF if no API key (for local development)
        console.warn('PDFSHIFT_API_KEY not found, using jsPDF fallback');
        return this.htmlToPDFFallback(html);
      }

     const response = await fetch('https://api.pdfshift.io/v3/convert/pdf', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-API-Key': apiKey  // Correct header
    },
    body: JSON.stringify({
      source: html,  // Direct HTML content
     
      // Add these for better compatibility:
      landscape: false,
      use_print: false,
    
    })
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`PDFShift API error: ${response.status} - ${errorText}`);
  }

  const pdfBuffer = await response.arrayBuffer();
  return Buffer.from(pdfBuffer);


    } catch (error) {
      console.error('PDFShift failed, using fallback:', error);
      // Fallback to jsPDF
      return this.htmlToPDFFallback(html);
    }
  }

  private async htmlToPDFFallback(html: string): Promise<Buffer> {
    // Local fallback using jsPDF (for when API fails or no API key)
    const { jsPDF } = await import('jspdf');
    
    const doc = new jsPDF();
    
    // Simple fallback - extract text and create basic PDF
    const textContent = html
      .replace(/<[^>]*>/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    
    const lines = doc.splitTextToSize(textContent, 180);
    doc.text(lines, 10, 10);
    
    const pdfOutput = doc.output('arraybuffer');
    return Buffer.from(pdfOutput);
  }
}