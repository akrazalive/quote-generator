import Footer from '@/components/Footer';
import Header from '@/components/Header';
import QuoteForm from '@/components/QuoteForm';

export default function NewQuotePage() {
  return (
     <div>
        <Header/>
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto py-8 px-4">
          <div className="mb-2">
            <p className="text-gray-600 mt-2 p-4">Fill in the details below to create a professional quote
            </p>
        </div>   
        <QuoteForm />
      </div>
    </div>
    <Footer/>
    </div>
  );
}