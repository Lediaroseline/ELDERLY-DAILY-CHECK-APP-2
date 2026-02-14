import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/layout/Navbar';
import { ToastContainer } from '@/components/ui/ToastContainer';
import { AppProvider } from '@/context/AppContext';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'ElderCare - Stay Connected',
  description: 'A beautiful app for elderly care monitoring.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} min-h-screen bg-gray-50 text-gray-900 antialiased`}>
        <AppProvider>
          <Navbar />
          <ToastContainer />
          <main className="pt-16 min-h-screen">
            {children}
          </main>
        </AppProvider>
      </body>
    </html>
  );
}
