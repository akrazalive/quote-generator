import { Quote } from '@/generated/prisma';

export class PDFGenerator {
  async generateQuotePDF(quote: Quote, companyInfo?: any): Promise<Buffer> {
    const html = this.generateHTML(quote, companyInfo);
    return this.htmlToPDF(html);
  }

  private generateHTML(quote: any, companyInfo?: any): string {
  // Format dates
  const createdAt = new Date(quote.createdAt).toLocaleDateString();
  const expiresAt = quote.expiresAt ? new Date(quote.expiresAt).toLocaleDateString() : 'N/A';
  
  // Calculate add-ons total
  const addOnsTotal = quote.addOns && Array.isArray(quote.addOns) 
    ? quote.addOns.reduce((sum: number, addOn: any) => sum + (addOn.price || 0), 0)
    : 0;

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <style>
        body { 
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; 
          margin: 0; 
          padding: 40px; 
          color: #2d3748;
          background: #f8fafc;
        }
        
        .container {
          max-width: 900px;
          margin: 0 auto;
          background: white;
          border-radius: 12px;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
          padding: 50px;
        }
        
        .header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 40px;
          padding-bottom: 25px;
          border-bottom: 2px solid #e2e8f0;
        }
        
        .logo-section {
          flex: 1;
        }
        
        .company-logo {
          font-size: 28px;
          font-weight: 800;
          color: #1e40af;
          margin-bottom: 5px;
          letter-spacing: -0.5px;
        }
        
        .company-tagline {
          font-size: 14px;
          color: #64748b;
        }
        
        .quote-info {
          text-align: right;
        }
        
        .quote-number {
          font-size: 22px;
          font-weight: 700;
          color: #1e293b;
          margin-bottom: 8px;
        }
        
        .quote-date {
          font-size: 14px;
          color: #64748b;
        }
        
        .status-badge {
          display: inline-block;
          padding: 6px 16px;
          background: linear-gradient(135deg, #3b82f6, #1d4ed8);
          color: white;
          border-radius: 20px;
          font-weight: 600;
          font-size: 13px;
          margin-top: 10px;
          box-shadow: 0 2px 5px rgba(59, 130, 246, 0.3);
        }
        
        .section {
          margin-bottom: 35px;
        }
        
        .section-title {
          font-size: 18px;
          font-weight: 700;
          color: #1e293b;
          margin-bottom: 20px;
          padding-bottom: 10px;
          border-bottom: 1px solid #e2e8f0;
          display: flex;
          align-items: center;
        }
        
        .section-title::before {
          content: "▸";
          margin-right: 10px;
          color: #3b82f6;
        }
        
        .grid-2col {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 30px;
          margin-bottom: 25px;
        }
        
        .info-card {
          background: #f8fafc;
          padding: 22px;
          border-radius: 10px;
          border-left: 4px solid #3b82f6;
        }
        
        .info-card h3 {
          margin-top: 0;
          margin-bottom: 15px;
          color: #334155;
          font-size: 16px;
          font-weight: 600;
        }
        
        .info-card p {
          margin: 8px 0;
          font-size: 14px;
          line-height: 1.5;
        }
        
        .info-card strong {
          color: #475569;
          display: inline-block;
          width: 100px;
        }
        
        .property-image {
          margin: 25px 0;
          text-align: center;
        }
        
        .property-image img {
          max-width: 100%;
          max-height: 350px;
          border-radius: 10px;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
          object-fit: cover;
        }
        
        .image-source {
          font-size: 12px;
          color: #94a3b8;
          margin-top: 8px;
          font-style: italic;
        }
        
        .details-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 25px;
        }
        
        .detail-box {
          background: #f1f5f9;
          padding: 20px;
          border-radius: 8px;
          border: 1px solid #e2e8f0;
        }
        
        .detail-box h4 {
          margin-top: 0;
          margin-bottom: 12px;
          color: #475569;
          font-size: 15px;
          font-weight: 600;
        }
        
        .detail-box p {
          margin: 0;
          font-size: 14px;
          line-height: 1.6;
          color: #475569;
        }
        
        .addons-section {
          margin: 30px 0;
        }
        
        .addon-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 15px;
          background: white;
          border: 1px solid #e2e8f0;
          border-radius: 8px;
          margin-bottom: 10px;
          transition: all 0.2s;
        }
        
        .addon-item:hover {
          border-color: #3b82f6;
          box-shadow: 0 2px 8px rgba(59, 130, 246, 0.1);
        }
        
        .addon-name {
          font-weight: 500;
          color: #334155;
        }
        
        .addon-price {
          font-weight: 600;
          color: #059669;
        }
        
        .price-summary {
          background: linear-gradient(135deg, #f0f9ff, #e0f2fe);
          padding: 30px;
          border-radius: 12px;
          margin: 30px 0;
          border: 1px solid #bae6fd;
        }
        
        .price-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 12px 0;
          border-bottom: 1px dashed #cbd5e1;
        }
        
        .price-row:last-child {
          border-bottom: none;
        }
        
        .price-label {
          color: #475569;
          font-size: 15px;
        }
        
        .price-value {
          font-weight: 500;
          color: #1e293b;
        }
        
        .total-row {
          margin-top: 15px;
          padding-top: 20px;
          border-top: 2px solid #3b82f6;
        }
        
        .total-label {
          font-size: 20px;
          font-weight: 700;
          color: #1e293b;
        }
        
        .total-value {
          font-size: 28px;
          font-weight: 800;
          color: #1d4ed8;
        }
        
        .urgency-badge {
          display: inline-block;
          padding: 4px 12px;
          border-radius: 6px;
          font-size: 12px;
          font-weight: 600;
          margin-left: 10px;
        }
        
        .urgency-low { background: #dcfce7; color: #166534; }
        .urgency-normal { background: #dbeafe; color: #1e40af; }
        .urgency-high { background: #fef3c7; color: #92400e; }
        .urgency-urgent { background: #fee2e2; color: #991b1b; }
        
        .ai-content {
          background: #f0f9ff;
          border-left: 4px solid #3b82f6;
          padding: 20px;
          border-radius: 8px;
          margin: 20px 0;
        }
        
        .ai-label {
          display: inline-flex;
          align-items: center;
          background: #3b82f6;
          color: white;
          padding: 4px 10px;
          border-radius: 4px;
          font-size: 11px;
          font-weight: 600;
          margin-bottom: 10px;
        }
        
        .footer {
          margin-top: 50px;
          padding-top: 25px;
          border-top: 1px solid #e2e8f0;
          text-align: center;
          color: #64748b;
          font-size: 13px;
        }
        
        .footer strong {
          color: #475569;
        }
        
        .contact-info {
          margin-top: 10px;
          font-size: 12px;
          color: #94a3b8;
        }
        
        .terms {
          background: #f8fafc;
          padding: 25px;
          border-radius: 10px;
          margin-top: 30px;
          font-size: 13px;
          color: #64748b;
          border: 1px solid #e2e8f0;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <!-- Header -->
        <div class="header">
          <div class="logo-section">
            <div class="company-logo">${companyInfo?.companyName || 'Northern Touch Property Care'}</div>
            <div class="company-tagline">Professional Property Services & Renovations</div>
          </div>
          <div class="quote-info">
            <div class="quote-number">QUOTE #${quote.quoteNumber}</div>
            <div class="quote-date">Issued: ${createdAt} | Valid Until: ${expiresAt}</div>
            <div class="status-badge">${quote.status.toUpperCase()}</div>
          </div>
        </div>

        <!-- Customer & Property -->
        <div class="section">
          <div class="section-title">Customer & Property Information</div>
          <div class="grid-2col">
            <div class="info-card">
              <h3>👤 Customer Details</h3>
              ${quote.customerName ? `<p><strong>Name:</strong> ${quote.customerName}</p>` : ''}
              ${quote.customerEmail ? `<p><strong>Email:</strong> ${quote.customerEmail}</p>` : ''}
              ${quote.customerPhone ? `<p><strong>Phone:</strong> ${quote.customerPhone}</p>` : ''}
            </div>
            
            <div class="info-card">
              <h3>📍 Property Address</h3>
              <p><strong>Address:</strong> ${quote.addressRaw}</p>
              ${quote.addressUnit ? `<p><strong>Unit:</strong> ${quote.addressUnit}</p>` : ''}
              ${quote.addressCity ? `<p><strong>City:</strong> ${quote.addressCity}</p>` : ''}
              ${quote.addressPostal ? `<p><strong>Postal Code:</strong> ${quote.addressPostal}</p>` : ''}
            </div>
          </div>
        </div>

        <!-- NEW: Job Details -->
        ${(quote.serviceType || quote.measurements || quote.urgency) ? `
        <div class="section">
          <div class="section-title">Job Details</div>
          <div class="details-grid">
            ${quote.serviceType ? `
            <div class="detail-box">
              <h4>Service Type</h4>
              <p>${quote.serviceType.charAt(0).toUpperCase() + quote.serviceType.slice(1)}</p>
            </div>
            ` : ''}
            
            ${quote.measurements ? `
            <div class="detail-box">
              <h4>Measurements / Dimensions</h4>
              <p>${quote.measurements}</p>
            </div>
            ` : ''}
            
            ${quote.urgency ? `
            <div class="detail-box">
              <h4>Urgency Level</h4>
              <p>
                ${quote.urgency === 'urgent' ? '⚡ Urgent' :
                  quote.urgency === 'high' ? '🚀 High Priority' :
                  quote.urgency === 'low' ? '🐢 Low Priority' : '🕐 Normal Priority'}
                <span class="urgency-badge urgency-${quote.urgency}">
                  ${quote.urgency.toUpperCase()}
                </span>
              </p>
            </div>
            ` : ''}
          </div>
        </div>
        ` : ''}

        <!-- NEW: Special Requirements -->
        ${quote.specialRequirements ? `
        <div class="section">
          <div class="section-title">Special Requirements</div>
          <div class="detail-box">
            <p>${quote.specialRequirements}</p>
          </div>
        </div>
        ` : ''}

        <!-- NEW: Add-ons Section -->
        ${quote.addOns && Array.isArray(quote.addOns) && quote.addOns.length > 0 ? `
        <div class="section">
          <div class="section-title">Selected Add-ons</div>
          <div class="addons-section">
            ${quote.addOns.map((addOn: any) => `
              <div class="addon-item">
                <span class="addon-name">${addOn.name || addOn.id}</span>
                <span class="addon-price">+$${(addOn.price || 0).toFixed(2)}</span>
              </div>
            `).join('')}
            
            <div class="addon-item" style="background: #f0f9ff; border: 2px solid #3b82f6;">
              <span class="addon-name" style="font-weight: 700;">Add-ons Total</span>
              <span class="addon-price" style="color: #1d4ed8; font-size: 16px;">+$${addOnsTotal.toFixed(2)}</span>
            </div>
          </div>
        </div>
        ` : ''}

        <!-- Building Image -->
        ${quote.buildingImageUrl ? `
        <div class="section">
          <div class="section-title">Property Preview</div>
          <div class="property-image">
            <img src="${quote.buildingImageUrl}" alt="Property Image" />
            ${quote.buildingImageSource ? `
            <div class="image-source">Image source: ${quote.buildingImageSource}</div>
            ` : ''}
          </div>
        </div>
        ` : ''}

        <!-- Quote Details -->
        <div class="section">
          <div class="section-title">Project Scope & Details</div>
          <div class="details-grid">
            ${quote.scope ? `
            <div class="detail-box">
              <h4>Scope of Work</h4>
              <p>${quote.scope}</p>
            </div>
            ` : ''}
            
            ${quote.timeline ? `
            <div class="detail-box">
              <h4>Timeline</h4>
              <p>${quote.timeline}</p>
            </div>
            ` : ''}
          </div>
        </div>

        <!-- NEW: AI Generated Content -->
        ${quote.executiveSummary || quote.scopeOfWork || quote.assumptions || quote.exclusions || quote.schedule || quote.warranty || quote.nextSteps ? `
        <div class="section">
          <div class="section-title">AI-Generated Details</div>
          <div class="ai-content">
            <span class="ai-label">🤖 AI ENHANCED CONTENT</span>
            
            ${quote.executiveSummary ? `
            <div style="margin-bottom: 20px;">
              <h4 style="margin: 0 0 8px 0; color: #334155; font-size: 15px;">Executive Summary</h4>
              <p style="margin: 0; line-height: 1.6;">${quote.executiveSummary}</p>
            </div>
            ` : ''}
            
            ${quote.scopeOfWork ? `
            <div style="margin-bottom: 20px;">
              <h4 style="margin: 0 0 8px 0; color: #334155; font-size: 15px;">Detailed Scope of Work</h4>
              <p style="margin: 0; line-height: 1.6;">${quote.scopeOfWork}</p>
            </div>
            ` : ''}
            
            ${quote.assumptions ? `
            <div style="margin-bottom: 20px;">
              <h4 style="margin: 0 0 8px 0; color: #334155; font-size: 15px;">Assumptions</h4>
              <p style="margin: 0; line-height: 1.6;">${quote.assumptions}</p>
            </div>
            ` : ''}
            
            ${quote.exclusions ? `
            <div style="margin-bottom: 20px;">
              <h4 style="margin: 0 0 8px 0; color: #334155; font-size: 15px;">Exclusions</h4>
              <p style="margin: 0; line-height: 1.6;">${quote.exclusions}</p>
            </div>
            ` : ''}
            
            ${quote.schedule ? `
            <div style="margin-bottom: 20px;">
              <h4 style="margin: 0 0 8px 0; color: #334155; font-size: 15px;">Schedule</h4>
              <p style="margin: 0; line-height: 1.6;">${quote.schedule}</p>
            </div>
            ` : ''}
            
            ${quote.warranty ? `
            <div style="margin-bottom: 20px;">
              <h4 style="margin: 0 0 8px 0; color: #334155; font-size: 15px;">Warranty</h4>
              <p style="margin: 0; line-height: 1.6;">${quote.warranty}</p>
            </div>
            ` : ''}
            
            ${quote.nextSteps ? `
            <div>
              <h4 style="margin: 0 0 8px 0; color: #334155; font-size: 15px;">Next Steps</h4>
              <p style="margin: 0; line-height: 1.6;">${quote.nextSteps}</p>
            </div>
            ` : ''}
          </div>
        </div>
        ` : ''}

        <!-- Price Summary -->
        <div class="section">
          <div class="section-title">Price Summary</div>
          <div class="price-summary">
            <div class="price-row">
              <span class="price-label">Base Price</span>
              <span class="price-value">$${quote.price.toFixed(2)}</span>
            </div>
            
            ${addOnsTotal > 0 ? `
            <div class="price-row">
              <span class="price-label">Add-ons</span>
              <span class="price-value" style="color: #059669;">+$${addOnsTotal.toFixed(2)}</span>
            </div>
            ` : ''}
            
            <div class="price-row">
              <span class="price-label">Subtotal</span>
              <span class="price-value">$${quote.subtotal.toFixed(2)}</span>
            </div>
            
            <div class="price-row">
              <span class="price-label">Tax (13% HST)</span>
              <span class="price-value">$${quote.tax.toFixed(2)}</span>
            </div>
            
            <div class="price-row total-row">
              <span class="total-label">TOTAL</span>
              <span class="total-value">$${quote.total.toFixed(2)}</span>
            </div>
          </div>
        </div>

        <!-- Terms & Conditions -->
        <div class="section">
          <div class="section-title">Terms & Conditions</div>
          <div class="terms">
            <p><strong>Validity:</strong> This quote is valid for 30 days from the date of issue.</p>
            <p><strong>Deposit:</strong> A 50% deposit is required to secure your booking date.</p>
            <p><strong>Payment:</strong> Balance due upon completion. Payment terms: Net 15 days.</p>
            <p><strong>Warranty:</strong> All workmanship is guaranteed for 12 months from completion.</p>
            <p><strong>Insurance:</strong> Fully insured and licensed. WSIB covered.</p>
            <p><strong>Changes:</strong> Any changes to scope must be approved in writing.</p>
          </div>
        </div>

        <!-- Footer -->
        <div class="footer">
          <div><strong>${companyInfo?.companyName || 'Northern Touch Property Care'}</strong></div>
          <div>${companyInfo?.address || '639 Dupont Street, Toronto, ON'}</div>
          <div class="contact-info">
            📞 ${companyInfo?.phone || '416-688-6273'} | 
            ✉️ ${companyInfo?.email || 'info@northerntouch.com'}
          </div>
          <div style="margin-top: 15px; font-size: 12px; color: #94a3b8;">
            Thank you for considering our services. We look forward to working with you!
          </div>
        </div>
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