import { db } from '@/lib/db';

interface QuoteDetailPageProps {
  params: {
    id: string;
  };
}

export default async function QuoteDetailPage({ params }: QuoteDetailPageProps) {
  // For now, we'll show a basic page
  // In the next step, we'll implement the full preview
  
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-8">
        <h1 className="text-2xl font-bold mb-6">Quote Created Successfully! ✅</h1>
        
        <div className="space-y-4">
          <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
            <p className="text-green-700">
              Your quote has been created! In the next steps, we'll:
            </p>
            <ul className="list-disc list-inside mt-2 text-green-700">
              <li>Fetch the building image automatically</li>
              <li>Generate professional content with AI</li>
              <li>Create a beautiful PDF</li>
              <li>Sync to your CRM (if configured)</li>
            </ul>
          </div>
          
          <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="font-semibold mb-2">Quote ID: {params.id}</p>
            <p className="text-sm text-gray-600">
              Bookmark this page to view your quote later.
            </p>
          </div>
          
          <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <p className="font-semibold mb-2">🚧 Coming Soon</p>
            <p className="text-sm text-gray-600">
              The full quote preview with images and AI content will be available
              in the next development phase.
            </p>
          </div>
        </div>
        
        <div className="mt-8 flex gap-4">
          <button className="px-6 py-3 bg-blue-600 text-white rounded-lg font-medium">
            Generate PDF
          </button>
          <button className="px-6 py-3 border border-gray-300 rounded-lg font-medium">
            Edit Quote
          </button>
          <button className="px-6 py-3 border border-gray-300 rounded-lg font-medium">
            Share Quote
          </button>
        </div>
      </div>
    </div>
  );
}