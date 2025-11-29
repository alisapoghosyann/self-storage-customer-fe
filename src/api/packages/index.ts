import { useQuery } from '@tanstack/react-query';
import { API } from '..';
import { PATH_PACKAGE } from './path';
import { PackagesResponse } from '@/types/data-types/packages';
import Cookies from 'js-cookie';
import { buildQueryParams } from '@/helpers/query-string';

const getPackages = async ({
  facilityIds,
}: {
  facilityIds?: number | number[] | null;
}): Promise<PackagesResponse> => {
  const companyId = Cookies.get('companyId') || 1;
  const params = buildQueryParams({ facilityIds });
  const result: PackagesResponse = await API.get(
    `${PATH_PACKAGE}/${companyId}`,
    params,
  );
  return result;
};

const useGetPackages = (facilityIds?: number[] | null) => {
  return useQuery({
    queryKey: ['package', facilityIds],
    queryFn: () => getPackages({ facilityIds }),
  });
};
export { useGetPackages };
