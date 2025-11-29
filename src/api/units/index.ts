import { useQuery } from '@tanstack/react-query';
import { API } from '..';
import { PATH_UNITS } from './path';
import { UnitsResponse } from '@/types/data-types/units';
import Cookies from 'js-cookie';
import { buildQueryParams } from '@/helpers/query-string';

const getUnits = async ({
  facilityIds,
}: {
  facilityIds?: number | number[] | null;
}): Promise<UnitsResponse> => {
  const companyId = Cookies.get('companyId') || 1;

  const params = buildQueryParams({ facilityIds });
  const result: UnitsResponse = await API.get(
    `${PATH_UNITS}/${companyId}`,
    params,
  );

  return result;
};

const useGetUnits = (facilityIds?: number[] | null) => {
  return useQuery<UnitsResponse, Error>({
    queryKey: [PATH_UNITS, facilityIds],
    queryFn: () => getUnits({ facilityIds }),
    enabled: !!facilityIds?.length,
  });
};

export { useGetUnits };
