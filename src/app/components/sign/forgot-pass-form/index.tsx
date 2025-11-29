'use client';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import TextField from '@/app/elements/input/input';
import Button from '@/app/elements/button/button';
import { Text, TextStyle } from '@/app/elements/typography/text';
import EmailIcon from '@/assets/icons/mail_dark.svg';
import BackIcon from '@/assets/icons/back.svg';
import { toast } from 'react-toastify';
import { twMerge } from 'tailwind-merge';
import { useRouter } from 'next/navigation';
import { useForgotPassword } from '@/api/tenant/forgot-password';
import { useDataStore } from '@/store/zustand/data';

const validationSchema = yup.object().shape({
  email: yup
    .string()
    .email('Please enter a valid email address')
    .required('Email is required'),
});

const ForgotPassForm = () => {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors },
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

  const { mutateAsync: forgotPassword } = useForgotPassword();

  const onSubmit = async (data: { email: string }) => {
    try {
      const res = await forgotPassword({ ...data, facilityId: 1 });

      if (res?.message === 'Success') {
        router.push(
          `/password/verification?email=${encodeURIComponent(data.email)}`,
        );
      }
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : 'An unknown error occurred';
      toast.error(errorMessage as string);
    }
  };

  return (
    <>
      <div className="flex h-full w-full items-center bg-gray-100 px-5 py-16 md:px-10 lg:gap-24 lg:px-24 2xl:px-48 3xl:px-96">
        <div className="flex h-full w-full flex-col items-center">
          <Text
            style={TextStyle.Header2}
            className="mb-19 text-nowrap text-center text-gray-700"
            value="Reset Password"
          />
          <Text
            style={TextStyle.BodyBaseMedium}
            className="text-center text-gray-600 xl:w-[690px]"
            value="Enter the email address associated with your account and we will send you a link to reset your password."
          />

          <form
            className="mt-6 lg:w-[600px] xl:w-[750px]"
            onSubmit={handleSubmit(onSubmit)}
          >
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
            </div>

            <Button
              type="submit"
              variant="primary"
              style={buttonStyle}
              className={twMerge('mt-6', 'bg-gray-525', 'w-full', 'h-12')}
            >
              <Text
                style={TextStyle.BodyBaseSemibold}
                className="text-nowrap text-white"
                value="Continue"
              />
            </Button>
            <div
              onClick={() => router.back()}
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

export default ForgotPassForm;
