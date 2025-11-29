import { useMutation, UseMutationResult } from '@tanstack/react-query';
import axios, { AxiosError, AxiosResponse } from 'axios';
import Cookies from 'js-cookie';
import { PATH_TENANT_LOGIN } from './path';

interface LoginCredentials {
  email: string;
  facilityId?: number;
  password: string;
}

interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  companyId: string;
  isAdmin: string;
  companyName: string;
  companyLogo: string;
}

const login = async (credentials: LoginCredentials): Promise<LoginResponse> => {
  try {
    const companyId = Cookies.get('companyId') ?? '1';
    const result: AxiosResponse<LoginResponse> =
      await axios.post<LoginResponse>(
        `${process.env.NEXT_PUBLIC_BASE_API_URL}/${PATH_TENANT_LOGIN}/${companyId}`,
        credentials,
      );
    return result.data;
  } catch (error) {
    const axiosError = error as AxiosError<{ message: string }>;
    const message =
      axiosError?.response?.data?.message ||
      'Something went wrong during login';
    throw new Error(message);
  }
};

const useTenantLogin = (): UseMutationResult<
  LoginResponse,
  Error,
  LoginCredentials
> => {
  return useMutation({
    mutationFn: login,
  });
};

export { useTenantLogin };
