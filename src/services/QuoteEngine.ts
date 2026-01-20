import { db } from '@/lib/db';

export class QuoteEngine {
  async generateQuoteNumber(): Promise<string> {
    const year = new Date().getFullYear();
    const month = (new Date().getMonth() + 1).toString().padStart(2, '0');
    
    const count = await db.quote.count({
      where: {
        createdAt: {
          gte: new Date(`${year}-${month}-01`),
          lt: new Date(`${year}-${parseInt(month) + 1}-01`)
        }
      }
    });

    return `QT-${year}${month}-${(count + 1).toString().padStart(4, '0')}`;
  }

 async calculateTotals(basePrice: number, addOns: any[] = [], taxRate: number = 0.13) {
    const addOnsTotal = addOns.reduce((sum, addOn) => sum + (addOn.price || 0), 0);
    const subtotal = basePrice + addOnsTotal;
    const tax = subtotal * taxRate;
    const total = subtotal + tax;

    return {
      subtotal: Math.round(subtotal * 100) / 100,
      tax: Math.round(tax * 100) / 100,
      total: Math.round(total * 100) / 100
    };
  }

  async generateQuote(data: {
    userId: string;
    addressRaw: string;
    addressUnit?: string;
    addressCity?: string;
    addressPostal?: string;
    price: number;
    scope?: string;
    timeline?: string;
    addOns?: any[];
    measurements?: string;
    serviceId?: string;
    categoryId?: string;
    specialRequirements?: string;
    urgency?: string;
    customerName?: string;
    customerEmail?: string;
    customerPhone?: string;
    aiGeneratedContent?: any;
  }) {
    // Generate quote number
    const quoteNumber = await this.generateQuoteNumber();
    
    // Calculate totals
    const totals = await this.calculateTotals(data.price, data.addOns);
    
    // Create quote in database
    const quote = await db.quote.create({
      data: {
        quoteNumber,
        userId: data.userId,
        
        // Customer info
        customerName: data.customerName,
        customerEmail: data.customerEmail,
        customerPhone: data.customerPhone,
        
        // Address
        addressRaw: data.addressRaw,
        addressUnit: data.addressUnit,
        addressCity: data.addressCity,
        addressPostal: data.addressPostal,
        
        // Quote details
        price: data.price,
        scope: data.scope,
        timeline: data.timeline,
        addOns: data.addOns || [],

        //serviceName: data.serviceName,  // Use serviceName instead
// Or if you have service relation:
        serviceId: data.serviceId,
        categoryId: data.categoryId, 
        measurements: data.measurements,
        specialRequirements: data.specialRequirements,
        urgency: data.urgency || 'normal',

        //AI Generated Content
          executiveSummary : data.aiGeneratedContent?.executiveSummary || null,
          scopeOfWork : data.aiGeneratedContent?.scopeOfWork || null,
          assumptions : data.aiGeneratedContent?.assumptions || null,
          exclusions : data.aiGeneratedContent?.exclusions || null,
          schedule : data.aiGeneratedContent?.schedule || null,
          warranty : data.aiGeneratedContent?.warranty || null,
          nextSteps : data.aiGeneratedContent?.nextSteps || null,

        // Totals
        subtotal: totals.subtotal,
        tax: totals.tax,
        total: totals.total,
        
        // Validity
        validityDays: 30,
        expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
      }
    });

    return quote;
  }
}