'use client';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import TextField from '@/app/elements/input/input';
import Button from '@/app/elements/button/button';
import { Text, TextStyle } from '@/app/elements/typography/text';
import BackIcon from '@/assets/icons/back.svg';
import { twMerge } from 'tailwind-merge';
import LockIcon from '@/assets/icons/lock.svg';
import EyeIcon from '@/assets/icons/eye-off.svg';
import EyeOnIcon from '@/assets/icons/eye-on.svg';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useResetPassword } from '@/api/tenant/reset-password';
import { toast } from 'react-toastify';
import { useDataStore } from '@/store/zustand/data';

export const passwordErrorText =
  'Password must be 8+ characters with an uppercase letter, lowercase letter, number, and special character.';

const validationSchema = yup.object().shape({
  password: yup
    .string()
    .min(8, passwordErrorText)
    .matches(/[A-Z]/, passwordErrorText)
    .matches(/[a-z]/, passwordErrorText)
    .matches(/[0-9]/, passwordErrorText)
    .matches(/[!@#$%^&*(),.?":{}|<>]/, passwordErrorText)
    .required('Password is required'),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref('password')], 'Passwords must match')
    .required('Confirm Password is required'),
});

const ResetPasswordPage = () => {
  const { borderRadius, primaryColor, shadow, borderColor } = useDataStore();
  const buttonStyle = {
    borderRadius: `${borderRadius || 0}px`,
    backgroundColor: primaryColor || 'gray',
  };

  const style = {
    borderRadius: (borderRadius || 0) + 'px',
    ...(borderColor && { borderColor }),
  };

  const [isPasswordVisible, setPasswordVisible] = useState(false);
  const [isConfirmPasswordVisible, setIsConfirmPasswordVisible] =
    useState(false);
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(validationSchema),
  });

  const { mutateAsync: resetPassword } = useResetPassword();

  const onSubmit = async (dataPwd: {
    password: string;
    confirmPassword: string;
  }) => {
    const resEmail: string = localStorage.getItem('email') || '';
    const email = JSON.parse(resEmail);

    const data = {
      email: email,
      password: dataPwd.password,
      facilityId: 1,
    };
    try {
      await resetPassword(data);
      router.push('/login');
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : 'An unknown error occurred';
      toast.error(errorMessage as string);
    }
  };

  return (
    <>
      <div className="flex h-full w-full items-center bg-gray-100 px-5 py-16 md:px-10 lg:gap-24 lg:px-24 2xl:px-48 3xl:px-96">
        <div className="flex w-full flex-col items-center">
          <Text
            style={TextStyle.Header2}
            className="mb-19 text-nowrap text-center text-gray-700"
            value="Set Password"
          />
          <Text
            style={TextStyle.BodyBaseMedium}
            className="text-center text-gray-600 xl:w-[690px]"
            value="Enter your new password."
          />

          <form className="mt-6 xl:w-[750px]" onSubmit={handleSubmit(onSubmit)}>
            <div
              className={twMerge(
                'grid grid-cols-1 gap-x-6 gap-y-4 bg-white p-4 sm:grid-cols-6',
                shadow,
              )}
              style={style}
            >
              <div className="col-span-full">
                <TextField
                  placeholder="Enter Password"
                  id="password"
                  label="Create Password"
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
                  error={errors.password?.message as string}
                  {...register('password')}
                />
              </div>

              <div className="col-span-full">
                <TextField
                  placeholder="Confirm Password"
                  id="confirmPassword"
                  label="Confirm Password"
                  isRequired
                  borderRadius={`${borderRadius}px`}
                  prefixIcon={<LockIcon />}
                  type={isConfirmPasswordVisible ? 'text' : 'password'}
                  suffixIcon={
                    <Button
                      type="button"
                      onClick={() =>
                        setIsConfirmPasswordVisible(!isConfirmPasswordVisible)
                      }
                      className="p-0"
                    >
                      {!isConfirmPasswordVisible ? <EyeIcon /> : <EyeOnIcon />}
                    </Button>
                  }
                  error={errors.confirmPassword?.message as string}
                  {...register('confirmPassword')}
                />
              </div>
            </div>

            <Button
              type="submit"
              variant="primary"
              style={buttonStyle}
              className="mt-6 h-12 w-full bg-gray-525"
            >
              <Text
                style={TextStyle.BodyBaseSemibold}
                className="text-nowrap text-white"
                value="Continue"
              />
            </Button>
            <div
              onClick={() => router.push('/login')}
              className="mx-0 mt-5 flex w-full items-center justify-center gap-3 hover:cursor-pointer"
            >
              <BackIcon />
              <Text
                style={TextStyle.BodyBaseSemibold}
                value="Back to Sign In"
                className="text-center text-gray-500"
              />
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default ResetPasswordPage;
