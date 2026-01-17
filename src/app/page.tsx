import { ArrowRight, CheckCircle, Building2, FileText, Sparkles, Shield, Zap, Image as ImageIcon, Download, Users, BarChart } from 'lucide-react';
import Link from 'next/link';

export default function LandingPage() {
  const features = [
    {
      icon: <Building2 className="h-8 w-8 text-blue-600" />,
      title: "Address to Building Image",
      description: "Automatically fetch property photos using Google Maps. No manual uploads needed."
    },
    {
      icon: <Sparkles className="h-8 w-8 text-purple-600" />,
      title: "AI-Powered Narrative",
      description: "Generate professional scope, assumptions, and terms tailored to each job."
    },
    {
      icon: <FileText className="h-8 w-8 text-green-600" />,
      title: "Beautiful PDF Quotes",
      description: "Create stunning, branded proposals that impress clients and close deals faster."
    },
    {
      icon: <Shield className="h-8 w-8 text-amber-600" />,
      title: "Deterministic Pricing",
      description: "AI suggests, you control. Pricing calculations stay accurate and consistent."
    },
    {
      icon: <Users className="h-8 w-8 text-indigo-600" />,
      title: "Team Ready",
      description: "Multiple users, roles, and permissions for growing businesses."
    },
    {
      icon: <BarChart className="h-8 w-8 text-rose-600" />,
      title: "CRM Integration",
      description: "Seamlessly sync with Zoho CRM. Keep all client data in one place."
    }
  ];

  const steps = [
    {
      number: "1",
      title: "Enter Address",
      description: "Type the property address. Our system auto-completes and fetches the building image.",
      icon: <ImageIcon className="h-6 w-6" />
    },
    {
      number: "2",
      title: "Add Pricing Details",
      description: "Input job details, measurements, or select from your service catalog.",
      icon: <FileText className="h-6 w-6" />
    },
    {
      number: "3",
      title: "AI Generates Content",
      description: "Watch as AI creates professional scope, assumptions, and terms in seconds.",
      icon: <Sparkles className="h-6 w-6" />
    },
    {
      number: "4",
      title: "Download & Share",
      description: "Export beautiful PDFs, share with clients, or sync to your CRM automatically.",
      icon: <Download className="h-6 w-6" />
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-gray-200 bg-white/80 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center">
              <div className="flex items-center space-x-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600">
                  <FileText className="h-5 w-5 text-white" />
                </div>
                <span className="text-xl font-bold text-gray-900">QuotePro</span>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Link 
                href="/quotes/new" 
                className="rounded-lg px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100"
              >
                Create Quote
              </Link>
              <Link 
                href="/auth/login" 
                className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 transition-colors"
              >
                Admin Login
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 pt-20 pb-16 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl font-bold tracking-tight text-gray-900 sm:text-6xl lg:text-7xl">
              Turn Addresses into
              <span className="block text-blue-600">Professional Quotes</span>
              in Seconds
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-xl text-gray-600">
              AI-powered quote generation with automatic building imagery, professional narratives, and seamless CRM integration. Built for service businesses that value speed and quality.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/quotes/new"
                className="inline-flex items-center rounded-lg bg-blue-600 px-8 py-3 text-lg font-semibold text-white hover:bg-blue-700 transition-all transform hover:scale-105"
              >
                Try It Free
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link
                href="#features"
                className="inline-flex items-center rounded-lg border border-gray-300 px-8 py-3 text-lg font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
              >
                See Features
              </Link>
            </div>
          </div>

          {/* Hero Image/Preview */}
          <div className="relative mt-16">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 opacity-10 blur-3xl" />
            <div className="relative mx-auto max-w-5xl rounded-2xl border border-gray-200 bg-white p-2 shadow-2xl">
              <div className="rounded-xl bg-gradient-to-br from-gray-900 to-gray-800 p-8">
                <div className="flex items-center justify-between">
                  <div className="text-white">
                    <div className="text-2xl font-bold">SAMPLE QUOTE</div>
                    <div className="mt-2 text-gray-300">123 Main St • Residential Cleaning Service</div>
                  </div>
                  <div className="rounded-lg bg-green-500/20 px-4 py-2">
                    <div className="text-3xl font-bold text-green-400">$2,850</div>
                  </div>
                </div>
                <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
                  <div className="space-y-4">
                    <div className="h-48 rounded-lg bg-gray-700/50"></div>
                    <div className="h-4 w-3/4 rounded bg-gray-700/50"></div>
                    <div className="h-4 w-1/2 rounded bg-gray-700/50"></div>
                  </div>
                  <div className="space-y-3">
                    <div className="h-4 w-full rounded bg-gray-700/50"></div>
                    <div className="h-4 w-5/6 rounded bg-gray-700/50"></div>
                    <div className="h-4 w-4/5 rounded bg-gray-700/50"></div>
                    <div className="h-4 w-3/4 rounded bg-gray-700/50"></div>
                    <div className="h-4 w-2/3 rounded bg-gray-700/50"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Everything You Need for Perfect Quotes
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-xl text-gray-600">
              Built specifically for service businesses, contractors, and professionals.
            </p>
          </div>
          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="relative rounded-2xl border border-gray-200 bg-gray-50/50 p-8 transition-all hover:border-blue-300 hover:shadow-lg"
              >
                <div className="mb-6 rounded-xl bg-white p-3 w-fit border border-gray-200">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900">{feature.title}</h3>
                <p className="mt-3 text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              How It Works
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-xl text-gray-600">
              From address to professional quote in four simple steps.
            </p>
          </div>
          <div className="relative mt-16">
            {/* Connecting line */}
            <div className="absolute left-1/2 top-0 hidden h-full w-0.5 -translate-x-1/2 bg-gradient-to-b from-blue-500 to-purple-500 md:block" />
            
            <div className="space-y-12 md:space-y-0">
              {steps.map((step, index) => (
                <div 
                  key={index}
                  className={`relative flex flex-col items-center md:flex-row ${index % 2 === 0 ? 'md:justify-start' : 'md:justify-end'}`}
                >
                  {/* Step circle */}
                  <div className="absolute left-1/2 top-6 z-10 flex h-12 w-12 -translate-x-1/2 items-center justify-center rounded-full border-4 border-white bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg md:relative md:left-0 md:translate-x-0">
                    <span className="text-lg font-bold">{step.number}</span>
                  </div>
                  
                  {/* Content card */}
                  <div className={`mt-8 w-full max-w-md rounded-xl border border-gray-200 bg-white p-6 shadow-sm md:mt-0 ${index % 2 === 0 ? 'md:ml-16 md:mr-auto' : 'md:mr-16 md:ml-auto'}`}>
                    <div className="flex items-start">
                      <div className="rounded-lg bg-blue-50 p-3">
                        {step.icon}
                      </div>
                      <div className="ml-4">
                        <h3 className="text-lg font-semibold text-gray-900">{step.title}</h3>
                        <p className="mt-2 text-gray-600">{step.description}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-gradient-to-r from-blue-600 to-purple-600 p-8 md:p-12">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-white sm:text-4xl">
                Ready to Transform Your Quoting Process?
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-xl text-blue-100">
                Join service businesses that save hours each week and present professionally.
              </p>
              <div className="mt-8">
                <Link
                  href="/quotes/new"
                  className="inline-flex items-center rounded-lg bg-white px-8 py-3 text-lg font-semibold text-blue-600 hover:bg-gray-100 transition-all transform hover:scale-105"
                >
                  Create Your First Quote
                  <Zap className="ml-2 h-5 w-5" />
                </Link>
              </div>
              <p className="mt-4 text-sm text-blue-200">
                No credit card required • Free to start
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between md:flex-row">
            <div className="flex items-center space-x-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600">
                <FileText className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">QuotePro</span>
            </div>
            <div className="mt-4 md:mt-0">
              <p className="text-gray-600">
                © {new Date().getFullYear()} QuotePro. All rights reserved.
              </p>
            </div>
            <div className="mt-4 flex space-x-6 md:mt-0">
              <Link href="/auth/login" className="text-gray-600 hover:text-blue-600">
                Admin
              </Link>
              <Link href="#" className="text-gray-600 hover:text-blue-600">
                Privacy
              </Link>
              <Link href="#" className="text-gray-600 hover:text-blue-600">
                Terms
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}