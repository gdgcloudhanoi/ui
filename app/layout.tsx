// import { RootProvider } from 'fumadocs-ui/provider/next';
import { Provider } from '@/components/provider';
import './global.css';
import { Google_Sans } from 'next/font/google';

const googleSans = Google_Sans({
  subsets: ['latin', 'vietnamese'],
  variable: '--font-sans',
  adjustFontFallback: false,
  fallback: ['ui-sans-serif', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'sans-serif'],
});

export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={googleSans.variable} suppressHydrationWarning>
      <body className="flex flex-col min-h-screen">
        {/* <RootProvider>{children}</RootProvider> */}
        <Provider>{children}</Provider>
      </body>
    </html>
  );
}
