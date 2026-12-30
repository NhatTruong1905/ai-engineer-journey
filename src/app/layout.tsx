import type { Metadata } from 'next';
import { JourneyProvider } from '@/components/journey-provider';
import './globals.css';
import { Geist } from 'next/font/google';
import { cn } from '@/lib/utils';

const geist = Geist({ subsets: ['latin'], variable: '--font-sans' });

export const metadata: Metadata = {
  title: 'AI Engineer Journey',
  description:
    'Your personal path from Python fundamentals to production AI. Track real learning, projects and study sessions.',
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={cn('dark', 'font-sans', geist.variable)}>
      <body>
        <JourneyProvider>{children}</JourneyProvider>
      </body>
    </html>
  );
}
