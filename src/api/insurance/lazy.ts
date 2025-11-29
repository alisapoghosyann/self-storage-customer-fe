import { useInfiniteQuery, keepPreviousData } from '@tanstack/react-query';
import { API } from '..';
import { InsuranceResponse } from '@/types/data-types/insurance';
import Cookies from 'js-cookie';
import { buildQueryString } from '@/helpers/query-string';
import { PATH_INSURANCES } from './path';

const getInsurances = async ({
  page,
  pageSize,
  search,
  facility,
}: {
  page?: number;
  pageSize?: number;
  search?: string;
  facility: string | string[];
}): Promise<InsuranceResponse> => {
  const companyId = Cookies.get('companyId') ?? '';
  const query = buildQueryString({ search, pageSize, page, facility });

  const result: InsuranceResponse = await API.get(
    `${PATH_INSURANCES}/${companyId}/?${query}`,
  );
  return result;
};

const useInsurancesLazy = ({
  pageSize = 10,
  search = '',
  facility,
}: {
  pageSize?: number;
  search?: string;
  facility: string | string[];
}) => {
  return useInfiniteQuery<InsuranceResponse, Error>({
    queryKey: ['insurances', search, pageSize, facility],
    queryFn: ({ pageParam = 1 }) =>
      getInsurances({
        page: pageParam as number,
        pageSize,
        search,
        facility,
      }),
    getNextPageParam: (lastPage) => {
      return lastPage.currentPage < lastPage.totalPages &&
        lastPage.data.length > 0
        ? lastPage.currentPage + 1
        : undefined;
    },
    initialPageParam: 1,
    getPreviousPageParam: (firstPage) => {
      return firstPage.currentPage > 1 ? firstPage.currentPage - 1 : undefined;
    },

    placeholderData: keepPreviousData,
  });
};

export { useInsurancesLazy };
