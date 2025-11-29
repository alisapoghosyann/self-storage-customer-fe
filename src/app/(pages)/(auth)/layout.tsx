import type { Metadata } from 'next';
import { Poppins } from 'next/font/google';
import '@/styles/globals.css';
import { twMerge } from 'tailwind-merge';
import QueryProvider from '@/providers/query_provider';
import ClientLayout from './client-layout';
import { ToastContainer } from 'react-toastify';

const poppins = Poppins({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-poppins',
  weight: ['400', '500', '600', '700', '800', '900'],
});
export const metadata: Metadata = {
  title: 'Self Storage',
  description: 'Self Storage',
};

const RootLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <html lang="en">
      <body
        className={twMerge(
          'grid',
          poppins.className,
          poppins.variable,
          'bg-gray-100',
        )}
      >
        <QueryProvider>
          <ClientLayout>{children}</ClientLayout>
        </QueryProvider>
        <ToastContainer />
      </body>
    </html>
  );
};
export default RootLayout;
