import { useMutation } from '@tanstack/react-query';
import axios, { AxiosError } from 'axios';
import Cookies from 'js-cookie';
import { PATH_TENANT_CREATE_BYID } from './path';
import { RegisterTenantRequest } from '@/types/data-types/tenant';

const createTenant = async (data: RegisterTenantRequest) => {
  try {
    const companyId = Cookies.get('companyId') ?? '1';
    const result = await axios.post(
      `${process.env.NEXT_PUBLIC_BASE_API_URL}/${PATH_TENANT_CREATE_BYID}/${companyId}`,
      data,
    );
    return result;
  } catch (error) {
    const axiosError = error as AxiosError<{ message: string }>;
    const message =
      axiosError?.response?.data?.message ||
      'Something went wrong during tenant creation';
    throw new Error(message);
  }
};

const useCreateTenantById = () => {
  return useMutation({
    mutationKey: [PATH_TENANT_CREATE_BYID],
    mutationFn: async (data: RegisterTenantRequest) =>
      await createTenant({ ...data }),
  });
};

export { useCreateTenantById };
