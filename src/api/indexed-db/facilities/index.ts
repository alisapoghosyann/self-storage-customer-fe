import {
  InvalidateQueryFilters,
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';
import {
  saveSelectedFacilities as saveFacilitiesToDB,
  getSelectedFacilities as getFacilitiesFromDB,
  clearSelectedFacilities as clearFacilitiesFromDB,
  Facility,
} from './service';

const FACILITIES_QUERY_KEY = 'selectedFacilities';

export const useSaveFacilities = () => {
  const queryClient = useQueryClient();

  return useMutation<void, Error, Facility[]>({
    mutationFn: saveFacilitiesToDB,
    onSuccess: () => {
      queryClient.invalidateQueries([
        FACILITIES_QUERY_KEY,
      ] as InvalidateQueryFilters);
    },
  });
};

export const useGetFacilities = () => {
  return useQuery<Facility[], Error>({
    queryKey: [FACILITIES_QUERY_KEY],
    queryFn: getFacilitiesFromDB,
  });
};

export const useClearFacilities = () => {
  return useMutation<void, Error>({
    mutationFn: clearFacilitiesFromDB,
  });
};
