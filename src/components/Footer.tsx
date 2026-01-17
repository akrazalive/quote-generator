'use client';

import Link from 'next/link';
import { FileText } from 'lucide-react';

export default function Footer() {
  return (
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
  );
}