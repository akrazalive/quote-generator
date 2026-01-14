import QuoteForm from '@/components/QuoteForm';

export default function NewQuotePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto py-8 px-4">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">New Quote</h1>
          <p className="text-gray-600 mt-2">
            Fill in the details below to create a professional quote
          </p>
        </div>
        
        <QuoteForm />
      </div>
    </div>
  );
}