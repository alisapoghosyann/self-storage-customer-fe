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
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { IAuth } from '@/types/data-types/auth';
import { useCreateTenantById } from '@/api/tenant/create-by-company-id';
import { RegisterTenantRequest } from '@/types/data-types/tenant';
import { toast } from 'react-toastify';
import { useRouter } from 'next/navigation';
import { useDataStore } from '@/store/zustand/data';

export const passwordErrorText =
  'Password must be 8+ characters with an uppercase letter, lowercase letter, number, and special character.';

const validationSchema = yup.object().shape({
  email: yup
    .string()
    .email('Please enter a valid email address')
    .required('Email is required'),
  firstName: yup.string().required('First name is required'),
  lastName: yup.string().required('Last name is required'),
  password: yup
    .string()
    .min(8, passwordErrorText)
    .matches(/[A-Z]/, passwordErrorText)
    .matches(/[a-z]/, passwordErrorText)
    .matches(/[0-9]/, passwordErrorText)
    .matches(/[!@#$%^&*(),.?":{}|<>]/, passwordErrorText)
    .required('Password is required'),
  passwordConfirm: yup
    .string()
    .oneOf([yup.ref('password')], 'Passwords must match')
    .required('Confirm Password is required'),
});

const SignUpPage = () => {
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
  const { mutateAsync: createTenant } = useCreateTenantById();
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(validationSchema),
  });

  const onSubmit = async (dataUser: IAuth) => {
    const data: RegisterTenantRequest = {
      email: dataUser.email,
      firstName: dataUser.firstName,
      lastName: dataUser.lastName,
      password: dataUser.password,
      passwordConfirm: dataUser.passwordConfirm,
      phoneNumbers: [
        {
          phoneNumber: '9183197865',
          extension: '12341',
          SMSCapable: true,
          phoneCountryCode: '+1',
          isPrimary: false,
        },
      ],
      addresses: [
        {
          country: 'USA',
          state: 'California',
          city: 'Los Angeles',
          streetAddress: '1234 Elm Street',
          postalCode: '90001',
        },
      ],
      isBusiness: false,
      business: {
        businessNameId: 0,
        name: 'string',
      },
      facilityId: 5,
      isForNextStep: false,
    };

    try {
      const res = await createTenant(data);
      if (res.data.message === 'Tenant Already exist') {
        toast.error('Tenant Already exist');
      }
      if (res.data.tenantId) {
        router.push('/login');
      }
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : 'An unknown error occurred';
      toast.error(errorMessage as string);
    }
  };

  return (
    <div className="h-full w-full bg-gray-100 px-5 pb-16 pt-[270px] md:px-10 md:pt-8 lg:gap-24 lg:px-24 2xl:px-48 2xl:pt-5 3xl:px-96">
      <div className="flex h-full w-full flex-col items-center">
        <Text
          style={TextStyle.Header2}
          className="mb-19 text-nowrap text-center text-gray-700"
          value="Create an Account"
        />
        <Text
          style={TextStyle.BodyBaseMedium}
          className="text-center text-gray-600"
          value="Welcome to [company name] website. Fill in details below to create your account."
        />
        <div className="flex justify-center text-center">
          <Text
            style={TextStyle.BodyBaseMedium}
            className="text-center text-gray-600"
            value="Already have an account? "
          />
          <Link href="/login">
            <Text
              style={TextStyle.BodyBaseSemibold}
              className="ml-1 text-center text-gray-600 underline"
              value=" Sign in"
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
                error={errors.email?.message as string}
                {...register('email')}
              />
            </div>
            <div className="sm:col-span-3">
              <TextField
                placeholder="First name"
                id="firstName"
                label="First name"
                borderRadius={`${borderRadius}px`}
                isRequired
                maxLength={50}
                error={errors.firstName?.message as string}
                {...register('firstName')}
              />
            </div>
            <div className="sm:col-span-3">
              <TextField
                placeholder="Last name"
                id="lastName"
                label="Last name"
                borderRadius={`${borderRadius}px`}
                maxLength={50}
                isRequired
                error={errors.lastName?.message as string}
                {...register('lastName')}
              />
            </div>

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
                id="passwordConfirm"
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
                error={errors.passwordConfirm?.message as string}
                {...register('passwordConfirm')}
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
              value="Sign Up"
            />
          </Button>
          <LineText
            label="Or Continue With"
            className="mt-5 whitespace-nowrap"
          />
          <div className="flex flex-col items-center gap-4 md:w-[750px] md:flex-row md:justify-between">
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

export default SignUpPage;
