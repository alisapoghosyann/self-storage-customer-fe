import { useQuery } from '@tanstack/react-query';
import { PATH_WEBSITE } from './path';
import { API } from '..';
import Cookies from 'js-cookie';
import { getImageUrl } from '@/helpers/get-image-url';
import { WebsiteResponse } from '@/types/data-types/website';
import { DataState, useDataStore } from '@/store/zustand/data';

const getWebisteById = ({ id }: { id?: number }) => {
  const companyId = Cookies.get('companyId') || 1;
  const result = API.get(`${PATH_WEBSITE}/${companyId}/${id}`);
  return result as Promise<WebsiteResponse>;
};

const useGetWebsite = ({ id }: { id?: number }) => {
  const setTheme = useDataStore((state) => state.setTheme);
  const setWebsiteId = useDataStore((state) => state.setWebsiteId);
  return useQuery({
    queryKey: [PATH_WEBSITE],
    queryFn: async () => {
      const dataOfWebsite = await getWebisteById({
        id,
      });
      if (dataOfWebsite.facilityLogo) {
        dataOfWebsite.facilityLogo = getImageUrl(
          'original',
          dataOfWebsite.facilityLogo as string,
        );
      }
      if (dataOfWebsite.landingLogo) {
        dataOfWebsite.landingLogo = getImageUrl(
          'original',
          dataOfWebsite.landingLogo,
        );
      }
      if (dataOfWebsite.faviconImage) {
        dataOfWebsite.faviconImage = getImageUrl(
          'original',
          dataOfWebsite.faviconImage,
        );
      }
      setWebsiteId(dataOfWebsite?.id ?? 0);
      const keys: (keyof DataState)[] = [
        'fontFamily',
        'borderRadius',
        'borderWidth',
        'shadow',
        'borderColor',
        'primaryColor',
        'secondaryColor',
        'tertinaryColor',
        'facilityLogo',
        'landingLogo',
      ];

      keys.forEach((key) => {
        const value = dataOfWebsite[key] ?? null;
        setTheme(key, typeof value === 'number' ? value.toString() : value);
      });
      return dataOfWebsite;
    },
  });
};

export { useGetWebsite };
