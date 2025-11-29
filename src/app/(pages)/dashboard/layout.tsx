import type { Metadata } from 'next';
import { Poppins } from 'next/font/google';
import '@/styles/globals.css';
import { twMerge } from 'tailwind-merge';
import CustomerLayout from '@/app/layouts/customer/customer';
import QueryProvider from '@/providers/query_provider';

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
      <body className={twMerge('grid', poppins.className, poppins.variable)}>
        <QueryProvider>
          <CustomerLayout>{children}</CustomerLayout>
        </QueryProvider>
      </body>
    </html>
  );
};
export default RootLayout;
