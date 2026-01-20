import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(request: NextRequest) {
  let body: any;
  try {
    body = await request.json();
    const { serviceCategory, serviceName, address, city, price, scope, timeline, measurements } = body;

    if (!serviceName || !address) {
      return NextResponse.json(
        { error: 'Missing required parameters' },
        { status: 400 }
      );
    }

    const prompt = `You are a professional quote generator for a contracting company.
  
Based on this job:
- Service Category: ${serviceCategory}
- Service: ${serviceName}
- Location: ${address}, ${city}
- Price: $${price}
- Scope: ${scope || 'Not specified'}
- Timeline: ${timeline || 'Not specified'}
- Measurements: ${measurements || 'Not specified'}

Generate a professional quote with these sections. Return ONLY valid JSON with these exact keys:
{
  "executiveSummary": "string (1-2 sentences overview)",
  "scopeOfWork": "string (detailed scope with bullet points or paragraphs)",
  "assumptions": "string (list of assumptions made)",
  "exclusions": "string (what's not included)",
  "schedule": "string (timeline and milestones)",
  "warranty": "string (warranty details)",
  "nextSteps": "string (what happens next)"
}

Make it professional, clear, and tailored to this specific service and location.`;

    const response = await openai.chat.completions.create({
      model: "gpt-4.1-mini",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.7,
      response_format: { type: "json_object" },
    });

    const content = response.choices[0]?.message?.content;
    if (!content) throw new Error('No content generated');
    
    const generatedContent = JSON.parse(content);

    return NextResponse.json({ 
      success: true,
      content: generatedContent 
    });
    
  } catch (error: any) {
    console.error('Error generating quote content:', error);
    
    // Return fallback content with proper JSON
    return NextResponse.json({
      success: false,
      content: {
        executiveSummary: `Professional ${body?.serviceName || 'service'} at ${body?.address || 'location'}.`,
        scopeOfWork: body?.scope || `Complete ${body?.serviceName || 'service'} including materials and labor.`,
        assumptions: 'Standard site conditions, access during business hours, existing utilities.',
        exclusions: 'Structural modifications, permit fees, unforeseen conditions.',
        schedule: body?.timeline || '2-3 weeks from acceptance.',
        warranty: '1-year labor warranty on all work performed.',
        nextSteps: 'Review quote, sign acceptance, 50% deposit to schedule.'
      }
    });
  }
}

export const runtime = 'edge'; // Optional: for better performance