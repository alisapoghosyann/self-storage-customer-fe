'use client';
import Header from '@/app/layouts/header/header';
import { useGetWebsite } from '@/api/website/get';
import Spinner from '@/app/reusable/spinner';

const ClientLayout = ({ children }: { children: React.ReactNode }) => {
  const { isLoading } = useGetWebsite({ id: 0 });

  return (
    <div className="flex h-screen w-screen">
      {isLoading ? (
        <div className="flex min-h-[100vh] w-screen items-center justify-center">
          <Spinner />
        </div>
      ) : (
        <div className="flex w-full flex-col">
          <Header />
          <div className="flex h-full w-full justify-center">{children}</div>
        </div>
      )}
    </div>
  );
};

export default ClientLayout;
