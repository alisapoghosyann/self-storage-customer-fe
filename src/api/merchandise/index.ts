import { useQuery } from '@tanstack/react-query';
import { API } from '..';
import Cookies from 'js-cookie';
import { buildQueryString } from '@/helpers/query-string';
import { PATH_MERCHANDISE } from './path';
import { MerchandiseResponse } from '@/types/data-types/merchandise';

const getMerchandise = async ({
  page,
  pageSize,
  search,
  facility,
}: {
  page?: number;
  pageSize?: number;
  search?: string;
  facility?: string | string[];
}): Promise<MerchandiseResponse> => {
  const query = buildQueryString({ search, pageSize, page, facility });
  const companyId = Cookies.get('companyId') ?? '';

  const result: MerchandiseResponse = await API.get(
    `${PATH_MERCHANDISE}/${companyId}/?${query}`,
  );
  return result;
};

const useMerchandise = ({
  page,
  pageSize,
  search,
  facility,
}: {
  page?: number;
  pageSize?: number;
  search?: string;
  facility?: string | string[];
}) => {
  return useQuery<MerchandiseResponse, Error>({
    queryKey: ['merchandise', page, pageSize, search, facility],
    queryFn: () => getMerchandise({ page, pageSize, search, facility }),
  });
};

export { useMerchandise };
