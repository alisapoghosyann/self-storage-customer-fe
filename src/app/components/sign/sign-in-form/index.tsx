'use client';
import { Text, TextStyle } from '@/app/elements/typography/text';
import GoogleIcon from '@/assets/icons/google.svg';
import FacebookIcon from '@/assets/icons/facebook.svg';
import AmazonIcon from '@/assets/icons/amazon.svg';
import LockIcon from '@/assets/icons/lock.svg';
import EmailIcon from '@/assets/icons/mail_dark.svg';
import EyeIcon from '@/assets/icons/eye-off.svg';
import EyeOnIcon from '@/assets/icons/eye-on.svg';
import { twMerge } from 'tailwind-merge';
import Link from 'next/link';
import TextField from '@/app/elements/input/input';
import Button from '../../../elements/button/button';
import LineText from '@/app/elements/typography/line-text';
import * as yup from 'yup';
import CustomLink from '@/app/elements/link';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useTenantLogin } from '@/api/tenant/login';
import Cookies from 'js-cookie';
import { toast } from 'react-toastify';
import { useDataStore } from '@/store/zustand/data';

export const passwordErrorText =
  'Password must be 8+ characters with an uppercase letter, lowercase letter, number, and special character.';
const LoginForm = () => {
  const [isPasswordVisible, setPasswordVisible] = useState(false);

  const validationSchema = yup.object().shape({
    email: yup
      .string()
      .email('Please enter a valid email address')
      .required('Email is required'),
    password: yup
      .string()
      .min(8, passwordErrorText)
      .matches(/[A-Z]/, passwordErrorText)
      .matches(/[a-z]/, passwordErrorText)
      .matches(/[0-9]/, passwordErrorText)
      .matches(/[!@#$%^&*(),.?":{}|<>]/, passwordErrorText)
      .required('Password is required'),
  });
  const {
    register,
    handleSubmit,
    // formState: { errors },
  } = useForm({
    resolver: yupResolver(validationSchema),
  });

  const { borderRadius, primaryColor, shadow, borderColor } = useDataStore();

  const buttonStyle = {
    borderRadius: `${borderRadius || 0}px`,
    backgroundColor: primaryColor || 'gray',
  };

  const style = {
    borderRadius: (borderRadius || 0) + 'px',
    ...(borderColor && { borderColor }),
  };

  const { mutateAsync: loginAsync } = useTenantLogin();
  const router = useRouter();
  // const { mutateAsync: clearFacilities } = useClearFacilities();

  const onSubmit = async (data: { email: string; password: string }) => {
    try {
      const loginResponse = await loginAsync({ ...data, facilityId: 5 });
      Object.keys(Cookies.get()).forEach((cookieName) => {
        Cookies.remove(cookieName, { path: '/' });
      });

      localStorage.clear();

      // await clearFacilities();
      if (loginResponse?.accessToken && loginResponse?.refreshToken) {
        if (!Cookies.get('accessToken')) {
          Cookies.set('accessToken', loginResponse.accessToken);
        }
        if (!Cookies.get('refreshToken')) {
          Cookies.set('refreshToken', loginResponse.refreshToken);
        }
        if (loginResponse?.companyId) {
          Cookies.set('companyId', loginResponse.companyId);
        }
        if (loginResponse?.companyName) {
          Cookies.set('companyName', loginResponse.companyName);
        }
        if ('isAdmin' in loginResponse) {
          Cookies.set('isAdmin', loginResponse.isAdmin);
        }

        router.push('/dashboard/homepage');
      }
    } catch (err) {
      const error = err as Error;
      toast.error(error.message || 'Login failed');
    }
  };

  return (
    <div className="w-full items-center bg-gray-100 px-5 py-16 md:px-10 lg:gap-24 lg:px-24 2xl:px-48 3xl:px-96">
      <div className="flex w-full flex-col items-center">
        <Text
          style={TextStyle.Header2}
          className="text-nowrap text-center text-gray-700"
          value="Sign In"
        />
        <Text
          style={TextStyle.BodyBaseMedium}
          className="text-center text-gray-600"
          value="Welcome to [company name] website. Fill in your account details to continue."
        />
        <div className="shadow-md flex justify-center p-5 text-center">
          <Text
            style={TextStyle.BodyBaseMedium}
            className="text-center text-gray-500"
            value="Don’t have an account? "
          />
          <Link href="/">
            <Text
              style={TextStyle.BodyBaseSemibold}
              className="ml-1 text-center text-gray-600 underline"
              value="Sign Up"
            />
          </Link>
        </div>

        <form className="mt-6 xl:w-[750px]" onSubmit={handleSubmit(onSubmit)}>
          <div
            className={twMerge(
              'grid grid-cols-1 gap-x-6 gap-y-4 bg-white p-4 sm:grid-cols-6',
              shadow,
            )}
            style={style}
          >
            <div className="sm:col-span-6">
              <TextField
                placeholder="Email address"
                id="email"
                label="Email address"
                isRequired
                prefixIcon={<EmailIcon />}
                borderRadius={`${borderRadius}px`}
                {...register('email')}
              />
            </div>
            <div className="sm:col-span-6">
              <TextField
                placeholder="Enter Password"
                id="password"
                label="Password"
                isRequired
                borderRadius={`${borderRadius}px`}
                prefixIcon={<LockIcon />}
                type={isPasswordVisible ? 'text' : 'password'}
                suffixIcon={
                  <Button
                    type="button"
                    onClick={() => setPasswordVisible(!isPasswordVisible)}
                    className="p-0"
                  >
                    {!isPasswordVisible ? <EyeIcon /> : <EyeOnIcon />}
                  </Button>
                }
                {...register('password')}
              />
            </div>
            <div className="col-span-full flex justify-end">
              <CustomLink
                href="/password/forgot"
                label="Forgot Password?"
                className="text-end"
              />
            </div>
          </div>

          <Button
            type="submit"
            variant="primary"
            style={buttonStyle}
            className={twMerge('mt-11', 'bg-gray-525', 'w-full', 'h-12')}
          >
            <Text
              style={TextStyle.BodyBaseSemibold}
              className="text-nowrap text-white"
              value="Sign In"
            />
          </Button>
          <LineText
            label="Or Continue With"
            className="mt-5 whitespace-nowrap"
          />
          <div className="mb-8 flex flex-col items-center gap-4 md:w-[750px] md:flex-row md:justify-between">
            {['Google', 'Facebook', 'Amazon'].map((label, i) => (
              <Button
                key={label}
                type="button"
                className={`mt-4 flex h-[54px] w-[236px] items-center justify-center gap-3 py-4 shadow-custom rounded-[${borderRadius}px]`}
                variant="secondary"
              >
                {i === 0 ? (
                  <GoogleIcon />
                ) : i === 1 ? (
                  <FacebookIcon />
                ) : (
                  <AmazonIcon />
                )}
                <Text
                  style={TextStyle.BodyBaseSemibold}
                  value={label}
                  className="text-gray-500"
                />
              </Button>
            ))}
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginForm;
