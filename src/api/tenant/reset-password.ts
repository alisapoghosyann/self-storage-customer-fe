import { useMutation, UseMutationResult } from '@tanstack/react-query';
import axios, { AxiosError } from 'axios';
import { PATH_TENANT_RESET } from './path';
import { ResetTenantPasswordRequest } from '@/types/data-types/tenant';
import Cookies from 'js-cookie';

const resetPassword = async (
  data: ResetTenantPasswordRequest,
): Promise<void> => {
  try {
    const companyId = Cookies.get('companyId') ?? '1';
    const res = await axios.post(
      `${process.env.NEXT_PUBLIC_BASE_API_URL}/${PATH_TENANT_RESET}/${companyId}`,
      data,
    );
    return res.data;
  } catch (error) {
    const axiosError = error as AxiosError<{ message: string }>;
    const message =
      axiosError?.response?.data?.message ||
      'Something went wrong during password reset request';
    throw new Error(message);
  }
};

const useResetPassword = (): UseMutationResult<
  void,
  Error,
  ResetTenantPasswordRequest
> => {
  return useMutation({
    mutationKey: [PATH_TENANT_RESET],
    mutationFn: resetPassword,
  });
};

export { useResetPassword };
