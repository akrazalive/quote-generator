import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(request: NextRequest) {
  try {
    const { serviceCategory, serviceName, location } = await request.json();

    if (!serviceName || !location) {
      return NextResponse.json(
        { error: 'Missing required parameters' },
        { status: 400 }
      );
    }

    const prompt = `Suggest relevant add-ons for a ${serviceCategory} service: ${serviceName} at ${location}.

Return ONLY valid JSON array with objects having these exact keys:
[
  {
    "id": "unique_slug_like_site_prep",
    "name": "Add-on Name",
    "description": "Brief description of what this includes",
    "price": 250,
    "relevanceScore": 0.9
  }
]

Suggest 3-6 relevant add-ons. Price should be realistic (100-500 range).
Common add-ons: site preparation, material delivery, permit acquisition, design consultation, extended warranty, rush service, cleanup/disposal, after-hours work, premium materials.`;

    const response = await openai.chat.completions.create({
      model: "gpt-4.1-mini",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.8,
      response_format: { type: "json_object" },
    });

    const content = response.choices[0]?.message?.content;
    if (!content) throw new Error('No content generated');
    
    const parsed = JSON.parse(content);
    const addOns = Array.isArray(parsed) ? parsed : parsed.addOns || parsed.suggestions || [];

    return NextResponse.json({ 
      success: true,
      addOns 
    });
    
  } catch (error: any) {
    console.error('Error generating add-ons:', error);
    // Return fallback add-ons with proper JSON
    return NextResponse.json({
      success: false,
      addOns: [
        { id: 'site_prep', name: 'Site Preparation & Cleanup', description: 'Professional site setup and post-work cleanup', price: 250, relevanceScore: 0.8 },
        { id: 'material_delivery', name: 'Material Delivery', description: 'Delivery of all required materials to site', price: 150, relevanceScore: 0.6 },
        { id: 'extended_warranty', name: 'Extended Warranty (2 years)', description: 'Extended coverage on labor and materials', price: 300, relevanceScore: 0.7 }
      ]
    });
  }
}

export const runtime = 'edge'; // Optional: for better performance