// import { RootProvider } from 'fumadocs-ui/provider/next';
import { Provider } from '@/components/provider';
import './global.css';
import { Inter } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
});

export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={inter.className} suppressHydrationWarning>
      <body className="flex flex-col min-h-screen">
        {/* <RootProvider>{children}</RootProvider> */}
        <Provider>{children}</Provider>
      </body>
    </html>
  );
}
