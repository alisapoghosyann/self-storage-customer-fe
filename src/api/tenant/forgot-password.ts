import { useMutation } from '@tanstack/react-query';
import { PATH_TENANT_FORGOT } from './path';
import { ForgotPasswordRequest } from '@/types/data-types/tenant';
import Cookies from 'js-cookie';
import axios, { AxiosError } from 'axios';

const forgotPassword = async (data: ForgotPasswordRequest) => {
  try {
    const companyId = Cookies.get('companyId') ?? '1';

    const res = await axios.post(
      `${process.env.NEXT_PUBLIC_BASE_API_URL}/${PATH_TENANT_FORGOT}/${companyId}`,
      data,
    );
    return res.data;
  } catch (error) {
    const axiosError = error as AxiosError<{ message: string }>;
    const message =
      axiosError?.response?.data?.message || 'Failed to reset password';
    throw new Error(message);
  }
};

const useForgotPassword = () => {
  return useMutation({
    mutationKey: [PATH_TENANT_FORGOT],
    mutationFn: (data: ForgotPasswordRequest) => forgotPassword(data),
  });
};

export { useForgotPassword };
