import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Link from 'next/link';
import { FileText } from 'lucide-react';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'QuotePro - Generate Professional Quotes',
  description: 'AI-powered quote generation with automatic building imagery',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Check if we're on the landing page (homepage)
  const isLandingPage = false; // This will be handled differently

  return (
    <html lang="en">
      <body className={inter.className}>
      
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
        {children}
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
      </body>
    </html>
  );
}