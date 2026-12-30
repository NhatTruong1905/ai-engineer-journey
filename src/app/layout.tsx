import type { Metadata } from 'next';
import { JourneyProvider } from '@/components/journey-provider';
import './globals.css';
import { Geist } from 'next/font/google';
import { cn } from '@/lib/utils';
import { themeBootstrap } from '@/lib/theme';

const geist = Geist({ subsets: ['latin'], variable: '--font-geist' });

export const metadata: Metadata = {
  title: 'AI Engineer Journey',
  description:
    'Your personal path from Python fundamentals to production AI. Track real learning, projects and study sessions.',
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={cn('dark', 'font-sans', geist.variable)}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootstrap }} />
      </head>
      <body>
        <JourneyProvider>{children}</JourneyProvider>
      </body>
    </html>
  );
}
