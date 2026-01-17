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
     
       <div>{children}</div> 
       </body>
    </html>
  );
}