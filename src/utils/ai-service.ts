import OpenAI from 'openai';

// REMOVE THESE LINES - they cause the error
// const openai = new OpenAI({
//   apiKey: process.env.OPENAI_API_KEY,
// });

interface GenerateQuoteContentInput {
  serviceCategory: string;
  serviceName: string;
  address: string;
  city: string;
  price: string;
  scope?: string;
  timeline?: string;
  measurements?: string;
}

interface GeneratedContent {
  executiveSummary: string;
  scopeOfWork: string;
  assumptions: string;
  exclusions: string;
  schedule: string;
  warranty: string;
  nextSteps: string;
}

interface AddOnSuggestion {
  id: string;
  name: string;
  description: string;
  price: number;
  relevanceScore: number;
}

export async function generateQuoteContent(
  input: GenerateQuoteContentInput
): Promise<GeneratedContent> {
  try {
    const response = await fetch('/api/ai/generate-content', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(input)
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    const data = await response.json();
    return data.content;
  } catch (error) {
    console.error('Error generating quote content:', error);
    return {
      executiveSummary: `Professional ${input.serviceName} service at ${input.address}, ${input.city}.`,
      scopeOfWork: input.scope || `Complete ${input.serviceName} including materials and labor.`,
      assumptions: 'Standard site conditions, access during business hours, existing utilities.',
      exclusions: 'Structural modifications, permit fees, unforeseen conditions.',
      schedule: input.timeline || '2-3 weeks from acceptance.',
      warranty: '1-year labor warranty on all work performed.',
      nextSteps: 'Review quote, sign acceptance, 50% deposit to schedule.'
    };
  }
}

export async function suggestAddOns(
  serviceCategory: string,
  serviceName: string,
  location: string
): Promise<AddOnSuggestion[]> {
  try {
    const response = await fetch('/api/ai/suggest-addons', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ serviceCategory, serviceName, location })
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    const data = await response.json();
    return data.addOns;
  } catch (error) {
    console.error('Error generating add-ons:', error);
    return [
      { id: 'site_prep', name: 'Site Preparation & Cleanup', description: 'Professional site setup and post-work cleanup', price: 250, relevanceScore: 0.8 },
      { id: 'material_delivery', name: 'Material Delivery', description: 'Delivery of all required materials to site', price: 150, relevanceScore: 0.6 },
      { id: 'extended_warranty', name: 'Extended Warranty (2 years)', description: 'Extended coverage on labor and materials', price: 300, relevanceScore: 0.7 }
    ];
  }
}