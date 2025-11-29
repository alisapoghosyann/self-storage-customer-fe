'use client';

import Button from '@/app/elements/button/button';
import { Text, TextStyle } from '@/app/elements/typography/text';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import BackIcon from '@/assets/icons/back.svg';
import { twMerge } from 'tailwind-merge';
import { useVerifyOtp } from '@/api/tenant/verify-otp';
import { useForgotPassword } from '@/api/tenant/forgot-password';
import { VerifyTenantRequest } from '@/types/data-types/tenant';
import { useDataStore } from '@/store/zustand/data';

const VerificationForm = () => {
  const [code, setCode] = useState<string[]>(Array(6).fill(''));
  const [error, setError] = useState('');
  const [timer, setTimer] = useState(30);
  const inputsRef = useRef<HTMLInputElement[]>([]);
  const searchParams = useSearchParams();
  const email = searchParams.get('email');
  useEffect(() => {
    const interval = setInterval(() => {
      setTimer((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const { borderRadius, primaryColor, shadow, borderColor } = useDataStore();
  const buttonStyle = {
    borderRadius: `${borderRadius || 0}px`,
    backgroundColor: primaryColor || 'gray',
  };

  const style = {
    borderRadius: (borderRadius || 0) + 'px',
    ...(borderColor && { borderColor }),
  };

  const handleChange = (value: string, index: number) => {
    if (!/^\d?$/.test(value)) return;

    const updatedCode = [...code];
    updatedCode[index] = value;
    setCode(updatedCode);
    setError('');
    if (value && index < 5) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
    index: number,
  ) => {
    if (e.key === 'Backspace' && !code[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };
  const { mutateAsync: verifyOtp } = useVerifyOtp();
  const { mutateAsync: forgotPassword } = useForgotPassword();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const joinedCode = code.join('');
    if (joinedCode.length === 6) {
      const data: VerifyTenantRequest = {
        email: email + '',
        facilityId: 1,
        otp: +joinedCode,
      };

      const result = await verifyOtp({ ...data });
      if (result.data.message === 'Success') {
        localStorage.setItem('email', JSON.stringify(email));
        router.push('/password/reset');
      } else if (result.data.message === 'Wrong OTP') {
        setError('Write correct code');
      }
    } else {
      setError('Write correct code');
    }
  };
  const router = useRouter();
  const handleResend = async () => {
    if (timer === 0) {
      setCode(Array(6).fill(''));
      setTimer(30);
    }
    const data: { email: string; facilityId: number } = {
      email: email ? email : '',
      facilityId: 1,
    };
    await forgotPassword(data);
  };

  return (
    <>
      <div className="flex min-h-screen w-full items-center justify-center bg-gray-100 px-5 md:px-10 lg:gap-24 lg:px-24 2xl:px-48 3xl:px-96">
        <div className="flex w-full max-w-[750px] flex-col items-center">
          <Text
            style={TextStyle.Header2}
            className="mb-6 text-nowrap text-center text-gray-700"
            value="Enter Verification Code"
          />

          <Text
            style={TextStyle.BodyBaseMedium}
            className="mb-4 text-center text-gray-600"
            value={[
              {
                text: 'We’ve sent a 6-digit code to ',
                className: 'text-gray-600',
              },
              { text: `${email}. `, className: 'text-gray-600 font-bold' },
              {
                text: ' Enter it below to continue.',
                className: 'text-gray-600',
              },
            ]}
          />

          <form onSubmit={handleSubmit} className="w-full">
            <div
              className={twMerge(
                'shadow-sm mb-4 flex w-full flex-col gap-2 rounded-md bg-white p-4',
                shadow,
              )}
              style={style}
            >
              <div className="mb-4 flex justify-between gap-2">
                {code.map((digit, index) => (
                  <input
                    key={index}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={digit}
                    ref={(el: HTMLInputElement | null) => {
                      if (el) inputsRef.current[index] = el;
                    }}
                    onChange={(e) => handleChange(e.target.value, index)}
                    onKeyDown={(e) => handleKeyDown(e, index)}
                    className={twMerge(
                      'h-[35px] w-[35px] border border-gray-225 text-center text-xl font-semibold text-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-525 xxs:h-[45px] xxs:w-[45px] xs:h-[55px] xs:w-[55px] sm:h-[60px] sm:w-[60px] md:h-[70px] md:w-[70px]',
                    )}
                    style={{ borderRadius: `${borderRadius}px` }}
                  />
                ))}
              </div>
              {error ? (
                <Text
                  style={TextStyle.BodySmallRegular}
                  value={error ?? ''}
                  className={'text-center text-red-600'}
                />
              ) : (
                ''
              )}
              {timer > 0 ? (
                <Text
                  style={TextStyle.BodySmNormal}
                  className="text-center text-gray-600"
                  value={[
                    {
                      text: 'Didn’t get the code? ',
                      className: 'text-gray-600',
                    },
                    { text: 'Resend ', className: 'text-gray-600 font-bold' },
                    { text: `in ${timer} seconds`, className: 'text-gray-600' },
                  ]}
                />
              ) : (
                <Button
                  type="button"
                  className="mx-auto text-sm font-bold text-gray-600"
                  onClick={handleResend}
                >
                  Resend Code
                </Button>
              )}
            </div>

            <Button
              type="submit"
              variant="primary"
              style={buttonStyle}
              className={twMerge(
                'mt-6 h-12 w-full bg-gray-525 text-center text-white',
              )}
            >
              Confirm
            </Button>

            <div
              onClick={() => router.push('/login')}
              className="mx-auto mt-5 flex cursor-pointer items-center justify-center gap-2"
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

export default VerificationForm;
