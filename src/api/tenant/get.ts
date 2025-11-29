import { useQuery } from '@tanstack/react-query';
import { PATH_TENANT } from './path';
import { API } from '..';
import Cookies from 'js-cookie';

const getTenantById = async ({ id }: { id: string }) => {
  const companyId = Cookies.get('companyId') || 1;
  const result = await API.get(`/${PATH_TENANT}/${companyId}/${id}`);
  return result;
};

const useGetTenantById = ({ id }: { id: string }) => {
  return useQuery({
    queryKey: ['tenant', id],
    queryFn: () => getTenantById({ id }),
    enabled: !!id,
  });
};

export { useGetTenantById };
