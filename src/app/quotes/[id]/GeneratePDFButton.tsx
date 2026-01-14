'use client';

interface GeneratePDFButtonProps {
  quote: {
    id: string;
    quoteNumber: string;
  };
}

export default function GeneratePDFButton({ quote }: GeneratePDFButtonProps) {
  async function handleGeneratePDF() {
    try {
      const response = await fetch(`/api/quotes/${quote.id}/pdf`);
      
      if (!response.ok) {
        throw new Error('Failed to generate PDF');
      }

      // Create blob and download
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `quote-${quote.quoteNumber}.pdf`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Error downloading PDF:', error);
      alert('Failed to generate PDF. Please try again.');
    }
  }

  return (
    <button 
      onClick={handleGeneratePDF}
      className="px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition"
    >
      Generate PDF
    </button>
  );
}