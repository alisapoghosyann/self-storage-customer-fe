'use client';
import { lazy, Suspense, useEffect } from 'react';
import { useHashValidation } from '@/api/auth/hash';
import Spinner from '@/app/reusable/spinner';
import { useSearchParams } from 'next/navigation';
import { useLogout } from '@/api/auth/logout';

const CreateForm = lazy(() => import('@/app/components/sign/create'));

const SuspenseComponent = () => {
  const params = useSearchParams();
  const hash = params.get('hash') as string;
  const email = params.get('email');
  const { isPending } = useHashValidation(hash);
  const { mutateAsync: logout } = useLogout();

  useEffect(() => {
    if (hash && email) {
      logout(undefined);
    }
  }, []);

  if (isPending) {
    return (
      <div className="flex h-[100%] items-center justify-center">
        {' '}
        <Spinner />{' '}
      </div>
    );
  }

  // if (isError) {
  //   router.replace('/expired-link?email=' + email + '&type=account-creation');
  //   return null;
  // }

  return (
    <div className="flex flex-col gap-8">
      <Suspense fallback={<Spinner />}>
        <CreateForm />
      </Suspense>
    </div>
  );
};

const SignUpPage = () => {
  return (
    <Suspense fallback={<Spinner />}>
      <SuspenseComponent />
    </Suspense>
  );
};

export default SignUpPage;
