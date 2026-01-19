// app/quotes/[id]/page.tsx
import { db } from '@/lib/db';
import GeneratePDFButton from './GeneratePDFButton';
import Footer from '@/components/Footer';
import Header from '@/components/Header';

interface QuoteDetailPageProps {
  params: Promise<{
    id: string;
   
  }>;
}

export default async function QuoteDetailPage({ params }: QuoteDetailPageProps) {
  const { id } = await params;

  console.log(`Fetching quote with ID: ${id}`);
  
  // Fetch the actual quote from your database
  const quote = await db.quote.findUnique({
    where: { id },
     include: {                // Add this
    service: true,          // Include the related service
    category: true          // Include the related category if needed
    }
  });

  if (!quote) {
    return (
      <div className="min-h-screen bg-gray-50 p-8">
        <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-8">
          <h1 className="text-2xl font-bold mb-6">Quote Not Found</h1>
          <p className="text-gray-600">The quote you're looking for doesn't exist or has been deleted.</p>
        </div>
      </div>
    );
  }

  // Format dates
  const createdAt = new Date(quote.createdAt).toLocaleDateString();
  const expiresAt = quote.expiresAt ? new Date(quote.expiresAt).toLocaleDateString() : 'N/A';

  return (
    <div>
    <Header/>
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto py-8 px-4">
        {/* Quote Header */}
        <div className="flex justify-between items-start mb-8">
          <div>
            <h1 className="text-3xl font-bold">Quote #{quote.quoteNumber}</h1>
            <div className="inline-flex items-center mt-2 px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
              {quote.status.toUpperCase()}
            </div>
          </div>
          <div className="text-right">
            <p className="text-gray-600">Created: {createdAt}</p>
            <p className="text-gray-600">Valid until: {expiresAt}</p>
          </div>
        </div>

        {/* Customer & Property Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* Customer Info Card */}
          <div className="bg-gray-50 p-4 rounded-lg">
            <h2 className="font-semibold text-lg text-gray-800 mb-3">Customer Information</h2>
            <div className="space-y-2">
              {quote.customerName && (
                <p className="flex items-center">
                  <span className="text-gray-500 mr-2">👤</span>
                  <span className="font-medium">{quote.customerName}</span>
                </p>
              )}
              {quote.customerEmail && (
                <p className="flex items-center">
                  <span className="text-gray-500 mr-2">📧</span>
                  <a href={`mailto:${quote.customerEmail}`} className="text-blue-600 hover:underline">
                    {quote.customerEmail}
                  </a>
                </p>
              )}
              {quote.customerPhone && (
                <p className="flex items-center">
                  <span className="text-gray-500 mr-2">📞</span>
                  <a href={`tel:${quote.customerPhone}`} className="text-blue-600 hover:underline">
                    {quote.customerPhone}
                  </a>
                </p>
              )}
            </div>
          </div>

          {/* Property Info Card */}
          <div className="bg-gray-50 p-4 rounded-lg">
            <h2 className="font-semibold text-lg text-gray-800 mb-3">Property Address</h2>
            <div className="space-y-1">
              <p className="font-medium">{quote.addressRaw}</p>
              {quote.addressUnit && <p className="text-gray-600">Unit: {quote.addressUnit}</p>}
              {(quote.addressCity || quote.addressPostal) && (
                <p className="text-gray-600">
                  {quote.addressCity}{quote.addressPostal ? `, ${quote.addressPostal}` : ''}
                </p>
              )}
              {quote.lat && quote.lng && (
                <p className="text-sm text-gray-500">
                  Coordinates: {quote.lat.toFixed(6)}, {quote.lng.toFixed(6)}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* NEW: Job Details Section */}
        {(quote.service?.name || quote.measurements) && (
          <div className="mb-8 bg-yellow-50 p-4 rounded-lg border border-yellow-100">
            <h2 className="font-semibold text-lg text-gray-800 mb-3">Job Details</h2>
            <div className="space-y-3">
              {quote.service?.name && (
                <div>
                  <h3 className="font-medium text-gray-700 mb-1">Service Type</h3>
                  <p className="text-gray-600 capitalize">{quote.service?.name}</p>
                </div>
              )}
              
              {quote.measurements && (
                <div>
                  <h3 className="font-medium text-gray-700 mb-1">Measurements</h3>
                  <p className="text-gray-600 whitespace-pre-line">{quote.measurements}</p>
                </div>
              )}
              
              {/* Urgency Level */}
              {quote.urgency && quote.urgency !== 'normal' && (
                <div>
                  <h3 className="font-medium text-gray-700 mb-1">Urgency</h3>
                  <div className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium 
                    ${quote.urgency === 'urgent' ? 'bg-red-100 text-red-800' : 
                      quote.urgency === 'high' ? 'bg-orange-100 text-orange-800' : 
                      quote.urgency === 'low' ? 'bg-green-100 text-green-800' : 
                      'bg-blue-100 text-blue-800'}">
                    {quote.urgency === 'urgent' ? '⚡ Urgent' :
                     quote.urgency === 'high' ? '🚀 High Priority' :
                     quote.urgency === 'low' ? '🐢 Low Priority' :
                     '🕐 Normal Priority'}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* NEW: Add-ons Section */}
        {quote.addOns && Array.isArray(quote.addOns) && quote.addOns.length > 0 && (
          <div className="mb-8 bg-green-50 p-4 rounded-lg border border-green-100">
            <h2 className="font-semibold text-lg text-gray-800 mb-3">Selected Add-ons</h2>
            <div className="space-y-2">
              {/* You'll need to adjust this based on your addOns structure */}
              {quote.addOns.map((addOn: any, index: number) => (
                <div key={index} className="flex justify-between items-center py-2 border-b border-green-200 last:border-0">
                  <span className="text-gray-700">{addOn.name || addOn.id || `Add-on ${index + 1}`}</span>
                  {addOn.price && (
                    <span className="font-medium text-green-600">+${addOn.price.toFixed(2)}</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* NEW: Special Requirements */}
        {quote.specialRequirements && (
          <div className="mb-8 bg-purple-50 p-4 rounded-lg border border-purple-100">
            <h2 className="font-semibold text-lg text-gray-800 mb-3">Special Requirements</h2>
            <p className="text-gray-600 whitespace-pre-line">{quote.specialRequirements}</p>
          </div>
        )}

        {/* Building Image Preview */}
        {quote.buildingImageUrl && (
          <div className="mb-8">
            <h2 className="font-semibold text-lg text-gray-800 mb-3">Building Preview</h2>
            <div className="relative h-64 rounded-lg overflow-hidden">
              <img 
                src={quote.buildingImageUrl} 
                alt="Building" 
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                Source: {quote.buildingImageSource || 'unknown'}
              </div>
            </div>
          </div>
        )}

        {/* Quote Details */}
        <div className="mb-8">
          <h2 className="font-semibold text-lg text-gray-800 mb-4">Quote Details</h2>
          
          {/* Scope */}
          {quote.scope && (
            <div className="mb-4">
              <h3 className="font-medium text-gray-700 mb-1">Scope</h3>
              <p className="text-gray-600">{quote.scope}</p>
            </div>
          )}

          {/* Timeline */}
          {quote.timeline && (
            <div className="mb-4">
              <h3 className="font-medium text-gray-700 mb-1">Timeline</h3>
              <p className="text-gray-600">{quote.timeline}</p>
            </div>
          )}

          {/* AI Generated Content - Show if exists */}
          {quote.executiveSummary && (
            <div className="mb-4">
              <h3 className="font-medium text-gray-700 mb-1">Executive Summary</h3>
              <p className="text-gray-600">{quote.executiveSummary}</p>
            </div>
          )}

          {quote.scopeOfWork && (
            <div className="mb-4">
              <h3 className="font-medium text-gray-700 mb-1">Scope of Work</h3>
              <p className="text-gray-600 whitespace-pre-line">{quote.scopeOfWork}</p>
            </div>
          )}

          {quote.assumptions && (
            <div className="mb-4">
              <h3 className="font-medium text-gray-700 mb-1">Assumptions</h3>
              <p className="text-gray-600 whitespace-pre-line">{quote.assumptions}</p>
            </div>
          )}

          {quote.exclusions && (
            <div className="mb-4">
              <h3 className="font-medium text-gray-700 mb-1">Exclusions</h3>
              <p className="text-gray-600 whitespace-pre-line">{quote.exclusions}</p>
            </div>
          )}

          {/* NEW: Schedule, Warranty, Next Steps */}
          {quote.schedule && (
            <div className="mb-4 bg-blue-50 p-3 rounded">
              <h3 className="font-medium text-blue-700 mb-1">Schedule</h3>
              <p className="text-blue-600">{quote.schedule}</p>
            </div>
          )}

          {quote.warranty && (
            <div className="mb-4 bg-green-50 p-3 rounded">
              <h3 className="font-medium text-green-700 mb-1">Warranty</h3>
              <p className="text-green-600">{quote.warranty}</p>
            </div>
          )}

          {quote.nextSteps && (
            <div className="mb-4 bg-yellow-50 p-3 rounded">
              <h3 className="font-medium text-yellow-700 mb-1">Next Steps</h3>
              <p className="text-yellow-600">{quote.nextSteps}</p>
            </div>
          )}
        </div>

        {/* Price Summary */}
        <div className="bg-blue-50 p-6 rounded-lg mb-8">
          <h2 className="font-semibold text-lg text-gray-800 mb-4">Price Summary</h2>
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Base Price</span>
              <span className="font-medium">${quote.price.toFixed(2)}</span>
            </div>
            
            {/* NEW: Add-ons Total if any */}
            {quote.addOns && Array.isArray(quote.addOns) && quote.addOns.length > 0 && (
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Add-ons</span>
                <span className="font-medium text-green-600">
                  +${quote.addOns.reduce((sum: number, addOn: any) => sum + (addOn.price || 0), 0).toFixed(2)}
                </span>
              </div>
            )}
            
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Subtotal</span>
              <span className="font-medium">${quote.subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Tax</span>
              <span className="font-medium">${quote.tax.toFixed(2)}</span>
            </div>
            <div className="border-t pt-2 mt-2">
              <div className="flex justify-between items-center">
                <span className="text-xl font-bold text-gray-800">Total</span>
                <span className="text-2xl font-bold text-blue-600">${quote.total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-3">
          {quote.pdfUrl ? (
            <a 
              href={quote.pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition"
            >
              📄 View PDF
            </a>
          ) : (
          <GeneratePDFButton quote={{ id: quote.id, quoteNumber: quote.quoteNumber }} />
          )}
          
          <button className="px-6 py-3 bg-white border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition">
            Edit Quote
          </button>
          
          <button className="px-6 py-3 bg-white border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition">
            {quote.customerEmail ? 'Resend Email' : 'Share Quote'}
          </button>
          
          {quote.zohoQuoteId && (
            <button className="px-6 py-3 bg-purple-100 text-purple-700 rounded-lg font-medium hover:bg-purple-200 transition">
              View in Zoho
            </button>
          )}
        </div>

        {/* Development Info (for debugging) */}
        {process.env.NODE_ENV === 'development' && (
          <div className="mt-8 p-4 bg-gray-100 rounded-lg border border-gray-200">
            <h3 className="font-medium text-gray-700 mb-2">Debug Info</h3>
            <pre className="text-xs text-gray-600 overflow-auto">
              {JSON.stringify({
                id: quote.id,
                quoteNumber: quote.quoteNumber,
                status: quote.status,
                // NEW FIELDS
                serviceName: quote.service?.name,
                measurements: quote.measurements,
                urgency: quote.urgency,
                specialRequirements: quote.specialRequirements,
                addOns: quote.addOns,
                // AI Content
                executiveSummary: quote.executiveSummary ? '✓' : '✗',
                scopeOfWork: quote.scopeOfWork ? '✓' : '✗',
                assumptions: quote.assumptions ? '✓' : '✗',
                exclusions: quote.exclusions ? '✓' : '✗',
                schedule: quote.schedule ? '✓' : '✗',
                warranty: quote.warranty ? '✓' : '✗',
                nextSteps: quote.nextSteps ? '✓' : '✗',
                // Other info
                zohoSync: {
                  contactId: quote.zohoContactId,
                  dealId: quote.zohoDealId,
                  quoteId: quote.zohoQuoteId
                },
                image: {
                  url: quote.buildingImageUrl ? '✓' : '✗',
                  source: quote.buildingImageSource,
                  cached: quote.imageCachedPath ? '✓' : '✗'
                },
                pdf: {
                  url: quote.pdfUrl ? '✓' : '✗',
                  path: quote.pdfPath ? '✓' : '✗'
                }
              }, null, 2)}
            </pre>
          </div>
        )}
      </div>
    </div>
    <Footer/>
    </div>
  );
}