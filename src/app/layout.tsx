import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Pad Le Betaa – GTU | Free Notes, Paid IMPs & Exam Updates',
  description: 'Pad Le Betaa – GTU is the premier Gujarat Technological University study platform offering handwritten notes, unit-wise GTU study materials, IMP question banks, and exam announcements.',
  keywords: ['Pad Le Betaa GTU', 'GTU Study Material', 'GTU Notes', 'GTU IMP Questions', 'GTU Exam Timetable', 'Gujarat Technological University'],
  authors: [{ name: 'Pad Le Betaa Team' }],
  openGraph: {
    title: 'Pad Le Betaa – GTU | Study Smart. Score Higher.',
    description: 'Access GTU free and paid engineering notes, solved paper questions, and latest exam updates.',
    siteName: 'Pad Le Betaa – GTU',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-slate-50 text-slate-800 min-h-screen flex flex-col antialiased">
        {children}
      </body>
    </html>
  );
}
