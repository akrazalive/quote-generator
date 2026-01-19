// services/ZohoQuoteSync.ts
import { zohoCRM } from '@/lib/zoho';
import {db} from '@/lib/db';

export class ZohoQuoteSync {
  async syncQuoteToZoho(quoteId: string) {
    const quote = await db.quote.findUnique({
      where: { id: quoteId },
      include: { user: true , service: true},
    });

    if (!quote) throw new Error('Quote not found');
    
    // 1. Create/Update Contact in Zoho
    let contactId = quote.zohoContactId;
    if (!contactId) {
      contactId = await zohoCRM.createContact({
        First_Name: quote.customerName?.split(' ')[0] || 'Customer',
        Last_Name: quote.customerName?.split(' ').slice(1).join(' ') || '',
        Email: quote.customerEmail || '',
        Phone: quote.customerPhone || '',
      });
    }

    // 2. Create Deal in Zoho
    let dealId = quote.zohoDealId;
    if (!dealId) {
      dealId = await zohoCRM.createDeal({
        Deal_Name: `Quote ${quote.quoteNumber} - ${quote.service?.name || ''}`,
        Amount: quote.total,
        Stage: 'Qualification',
        Contact_Name: contactId,
      });
    }

    // 3. Create Quote in Zoho
    let zohoQuoteId = quote.zohoQuoteId;
    if (!zohoQuoteId) {
      // In services/ZohoQuoteSync.ts, modify the createQuote call:
        zohoQuoteId = await zohoCRM.createQuote({
        Subject: `Quote ${quote.quoteNumber}`,
        Quote_Stage: 'Draft',
        Deal_Name: dealId,
        Contact_Name: contactId,
        Grand_Total: quote.total,
        // Add this line:
        AddOns: quote.addOns // This contains your line items
        });
    }

    // 4. Update Prisma with Zoho IDs
    await db.quote.update({
      where: { id: quoteId },
      data: {
        zohoContactId: contactId,
        zohoDealId: dealId,
        zohoQuoteId: zohoQuoteId,
      },
    });

    return { contactId, dealId, zohoQuoteId };
  }
}