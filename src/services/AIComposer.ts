// services/AIComposer.ts
interface AIQuoteContent {
  executiveSummary: string;
  scopeOfWork: string;
  assumptions: string;
  exclusions: string;
  schedule: string;
  warranty: string;
  nextSteps: string;
}

interface AIComposerInput {
  serviceType: string;
  scope: string;
  timeline: string;
  measurements: string;
  addOns: string[];
  specialRequirements: string;
  urgency: string;
}

export class AIComposer {
  private openAIApiKey: string;
  
  constructor() {
    this.openAIApiKey = process.env.OPENAI_API_KEY || '';
  }

  async generateQuoteContent(input: AIComposerInput): Promise<AIQuoteContent> {
    // If no API key, return template content
    if (!this.openAIApiKey) {
      return this.getTemplateContent(input);
    }

    try {
      // In production, you would call OpenAI API here
      // For now, return enhanced template content
      return this.getEnhancedTemplateContent(input);
    } catch (error) {
      console.error('AI generation failed, falling back to templates:', error);
      return this.getTemplateContent(input);
    }
  }

  private getTemplateContent(input: AIComposerInput): AIQuoteContent {
    const serviceLabels: Record<string, string> = {
      renovation: 'renovation',
      repair: 'repair',
      maintenance: 'maintenance service',
      installation: 'installation',
      cleaning: 'cleaning service',
      inspection: 'inspection'
    };

    const serviceLabel = serviceLabels[input.serviceType] || 'service';

    return {
      executiveSummary: `This quote outlines the proposed ${serviceLabel} work at the specified property. The total investment of $[PRICE] includes all labor, materials, and applicable taxes.`,
      scopeOfWork: input.scope || `Complete ${serviceLabel} including all necessary work as discussed.`,
      assumptions: `This quote assumes: 1) Standard site conditions, 2) No hazardous materials present, 3) Client will provide necessary access, 4) All required utilities are available and functional.`,
      exclusions: `Excluded from this quote: 1) Any work not explicitly listed above, 2) Structural modifications, 3) Electrical work beyond scope, 4) Permit fees (unless specified), 5) Unforeseen conditions requiring additional work.`,
      schedule: `Work to commence within ${input.urgency === 'urgent' ? '24-48 hours' : input.urgency === 'high' ? '3-5 business days' : '7-10 business days'} of acceptance. Project duration: ${input.timeline || '2-3 weeks'}.`,
      warranty: `All workmanship guaranteed for 12 months from completion date. Materials carry manufacturer warranties.`,
      nextSteps: `To proceed: 1) Sign and return this quote, 2) Provide 50% deposit, 3) Schedule start date, 4) Ensure site accessibility.`
    };
  }

  private getEnhancedTemplateContent(input: AIComposerInput): AIQuoteContent {
    const template = this.getTemplateContent(input);
    
    // Add urgency-specific enhancements
    if (input.urgency === 'urgent') {
      template.executiveSummary = `URGENT SERVICE REQUEST: This quote outlines expedited ${input.serviceType} work. Priority scheduling has been applied.`;
      template.nextSteps = `URGENT: To proceed immediately: 1) Sign quote electronically, 2) Provide deposit via e-transfer, 3) Confirm site access within 24 hours.`;
    }

    // Add add-on specific content
    if (input.addOns.includes('rush_fee')) {
      template.assumptions += ` Rush service fee applied for expedited scheduling.`;
    }

    if (input.addOns.includes('extended_warranty')) {
      template.warranty = `All workmanship guaranteed for 24 months. Extended warranty coverage includes labor and materials.`;
    }

    // Enhance scope with measurements if provided
    if (input.measurements) {
      template.scopeOfWork += ` Dimensions: ${input.measurements}.`;
    }

    // Add special requirements
    if (input.specialRequirements) {
      template.assumptions += ` Special requirements noted: ${input.specialRequirements}`;
    }

    return template;
  }
}