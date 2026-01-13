import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-gray-100">
      <div className="max-w-6xl mx-auto px-4 py-16">
        {/* Header */}
        <header className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            AI-Powered Quote Generator
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Create professional quotes with building images, AI-generated content,
            and beautiful PDFs in minutes.
          </p>
        </header>

        {/* Main Content */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {/* Left Column - Features */}
          <div className="bg-white p-8 rounded-2xl shadow-lg">
            <h2 className="text-2xl font-bold mb-6">✨ Key Features</h2>
            <ul className="space-y-4">
              <li className="flex items-start">
                <div className="bg-blue-100 p-2 rounded-lg mr-3">
                  <span className="text-blue-600 font-bold">🏢</span>
                </div>
                <div>
                  <h3 className="font-semibold">Automatic Building Images</h3>
                  <p className="text-gray-600 text-sm">
                    Pull professional photos from Google Maps
                  </p>
                </div>
              </li>
              
              <li className="flex items-start">
                <div className="bg-green-100 p-2 rounded-lg mr-3">
                  <span className="text-green-600 font-bold">🤖</span>
                </div>
                <div>
                  <h3 className="font-semibold">AI-Powered Content</h3>
                  <p className="text-gray-600 text-sm">
                    Generate scope, assumptions, and terms automatically
                  </p>
                </div>
              </li>
              
              <li className="flex items-start">
                <div className="bg-purple-100 p-2 rounded-lg mr-3">
                  <span className="text-purple-600 font-bold">📄</span>
                </div>
                <div>
                  <h3 className="font-semibold">Beautiful PDFs</h3>
                  <p className="text-gray-600 text-sm">
                    Professional templates ready for clients
                  </p>
                </div>
              </li>
              
              <li className="flex items-start">
                <div className="bg-orange-100 p-2 rounded-lg mr-3">
                  <span className="text-orange-600 font-bold">🔄</span>
                </div>
                <div>
                  <h3 className="font-semibold">CRM Integration</h3>
                  <p className="text-gray-600 text-sm">
                    Sync with Zoho CRM automatically
                  </p>
                </div>
              </li>
            </ul>
          </div>

          {/* Right Column - CTA */}
          <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-8 rounded-2xl shadow-lg text-white">
            <h2 className="text-2xl font-bold mb-4">Get Started Now</h2>
            <p className="mb-6 opacity-90">
              Create your first professional quote in under 2 minutes.
            </p>
            
            <div className="space-y-4">
              <Link
                href="/quotes/new"
                className="block w-full bg-white text-blue-600 font-semibold py-4 px-6 rounded-lg text-center hover:bg-blue-50 transition"
              >
                🚀 Create New Quote
              </Link>
              
              <Link
                href="/dashboard"
                className="block w-full bg-transparent border-2 border-white text-white font-semibold py-4 px-6 rounded-lg text-center hover:bg-white/10 transition"
              >
                📊 View Dashboard
              </Link>
            </div>
            
            <div className="mt-8 pt-8 border-t border-white/20">
              <p className="text-sm opacity-80">
                Already created quotes? View them in your dashboard.
              </p>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="text-center">
          <p className="text-gray-500">
            Start free • No credit card required • 14-day trial
          </p>
        </div>
      </div>
    </div>
  );
}