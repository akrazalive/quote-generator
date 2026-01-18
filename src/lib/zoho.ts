// lib/zoho.ts
import {db} from '@/lib/db';

export interface ZohoContact {
  First_Name: string;
  Last_Name?: string;
  Email: string;
  Phone?: string;
}

export interface ZohoDeal {
  Deal_Name: string;
  Amount: number;
  Stage: string; // e.g., "Qualification"
  Contact_Name?: string;
}

export interface ZohoQuote {
  Subject: string;
  Quote_Stage: string;
  Deal_Name?: string;
  Contact_Name?: string;
  Grand_Total: number;
  AddOns?: any; // Add this line
}

class ZohoCRM {
 
  private readonly clientId = process.env.ZOHO_CLIENT_ID!;
  private readonly clientSecret = process.env.ZOHO_CLIENT_SECRET!;
  private readonly redirectUri = process.env.ZOHO_REDIRECT_URI!;
  private readonly accountsUrl = 'https://accounts.zoho.com';
  private readonly crmUrl = 'https://www.zohoapis.com/crm/v2';

  async getAccessToken(): Promise<string> {
    // Fetch from database instead of env/memory
    const tokenRecord = await db.zohoToken.findFirst();
    
    if (!tokenRecord) {
      throw new Error('Zoho tokens not found. Please authorize first.');
    }
    
    // Check if token needs refresh
    if (new Date() >= tokenRecord.expiresAt) {
      return await this.refreshAccessToken(tokenRecord);
    }
    
    return tokenRecord.accessToken;
  }

  private async refreshAccessToken(tokenRecord: any): Promise<string> {
    const response = await fetch(`${this.accountsUrl}/oauth/v2/token`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        refresh_token: tokenRecord.refreshToken,
        client_id: this.clientId,
        client_secret: this.clientSecret,
        grant_type: 'refresh_token',
      }),
    });
    
    const data = await response.json();
    
    // Update database with new tokens
    await db.zohoToken.update({
      where: { id: tokenRecord.id },
      data: {
        accessToken: data.access_token,
        expiresAt: new Date(Date.now() + (data.expires_in * 1000)),
      },
    });
    
    return data.access_token;
  }

  // Add method to save tokens after OAuth callback
  async saveTokens(accessToken: string, refreshToken: string, expiresIn: number) {
    // Clear existing tokens (only one record needed)
    await db.zohoToken.deleteMany({});
    
    // Create new token record
    await db.zohoToken.create({
      data: {
        accessToken,
        refreshToken,
        expiresAt: new Date(Date.now() + (expiresIn * 1000)),
      },
    });
  }

  async createContact(contact: ZohoContact): Promise<string> {
    const token = await this.getAccessToken();
    const response = await fetch(`${this.crmUrl}/Contacts`, {
      method: 'POST',
      headers: {
        'Authorization': `Zoho-oauthtoken ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ data: [contact] }),
    });
    
    const result = await response.json();
    return result.data[0].details.id;
  }

  async createDeal(deal: ZohoDeal): Promise<string> {
    const token = await this.getAccessToken();
    const response = await fetch(`${this.crmUrl}/Deals`, {
      method: 'POST',
      headers: {
        'Authorization': `Zoho-oauthtoken ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ data: [deal] }),
    });
    
    const result = await response.json();
    return result.data[0].details.id;
  }

  // Update the createQuote method
async createQuote(quote: ZohoQuote): Promise<string> {
  const token = await this.getAccessToken();
  
  // Prepare data with Product_Details if AddOns exist
  const quoteData: any = {
    Subject: quote.Subject,
    Quote_Stage: quote.Quote_Stage,
    Deal_Name: quote.Deal_Name,
    Contact_Name: quote.Contact_Name,
    Grand_Total: quote.Grand_Total,
  };
  
  // Add line items if AddOns provided
  if (quote.AddOns && Array.isArray(quote.AddOns)) {
    quoteData.Product_Details = quote.AddOns.map((item: any) => ({
      product: {
        name: item.name || 'Service Item',
        unit_price: item.price || item.unit_price || 0,
        quantity: item.quantity || 1,
        total: (item.price || 0) * (item.quantity || 1)
      }
    }));
  }
  
  const response = await fetch(`${this.crmUrl}/Quotes`, {
    method: 'POST',
    headers: {
      'Authorization': `Zoho-oauthtoken ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ data: [quoteData] }),
  });
  
  const result = await response.json();
  return result.data[0].details.id;
}

}

export const zohoCRM = new ZohoCRM();