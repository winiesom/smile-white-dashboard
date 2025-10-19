import './globals.css';
import type { Metadata } from 'next';
import ClientLayout from './ClientLayout';
import Header from '@/components/layout/Header';

export const metadata: Metadata = {
  title: 'Smile White - Lab Results Dashboard',
  description: 'Manage lab results efficiently',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50 text-gray-800">
        <Header />
        <ClientLayout>
          <main className="max-w-7xl mx-auto p-6">
            {children}
          </main>
        </ClientLayout>
      </body>
    </html>
  );
}

