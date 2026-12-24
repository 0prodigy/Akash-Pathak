import type { Metadata } from 'next';
import { Inter, Syne } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const syne = Syne({ subsets: ['latin'], variable: '--font-syne' });

const title = 'Akash Pathak | AI agent and platform engineering consultant';
const description =
  'I help engineering teams get AI agents into production: production reviews, evaluation setup and team workshops. India and remote.';

export const metadata: Metadata = {
  metadataBase: new URL('https://akashpathak.in'),
  title,
  description,
  alternates: { canonical: '/' },
  openGraph: { title, description, type: 'website', url: '/' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${syne.variable} font-sans antialiased`}>{children}</body>
    </html>
  );
}
