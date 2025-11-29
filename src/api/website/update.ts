import { useMutation } from '@tanstack/react-query';
import { PATH_WEBSITE } from './path';
import { API } from '..';
import { AxiosError } from 'axios';
import Cookies from 'js-cookie';
import { WebsiteUpdateFormData } from '@/types/data-types/website';

interface WebsiteUpdtaeParams {
  id: number;
  data: WebsiteUpdateFormData;
}

const updateWebsite = async ({ id, data }: WebsiteUpdtaeParams) => {
  const companyId = Cookies.get('companyId') || 1;
  const formData = new FormData();
  formData.append('fontFamily', data.fontFamily || '');
  formData.append('borderRadius', String(data.borderRadius));
  formData.append('borderWidth', String(data.borderWidth));
  formData.append('shadow', data.shadow || '');
  formData.append('borderColor', data.borderColor || '');
  formData.append('primaryColor', data.primaryColor || '');
  formData.append('secondaryColor', data.secondaryColor || '');
  formData.append('tertinaryColor', data.tertinaryColor || '');
  formData.append('url', data.url || '');
  formData.append('recipientEmail', data.recipientEmail || '');
  formData.append('senderEmail', data.senderEmail || '');
  formData.append('isCompanyWebsite', String(data.isCompanyWebsite));

  if (
    Array.isArray(data.faviconImage) &&
    data.faviconImage[0] instanceof File
  ) {
    formData.append('faviconImage', data.faviconImage[0]);
  }

  if (
    Array.isArray(data.facilityLogo) &&
    data.facilityLogo[0] instanceof File
  ) {
    formData.append('facilityLogo', data.facilityLogo[0]);
  }

  if (Array.isArray(data.landingLogo) && data.landingLogo[0] instanceof File) {
    formData.append('landingLogo', data.landingLogo[0]);
  }

  if (Array.isArray(data.facilityIds) && data.facilityIds.length > 0) {
    data.facilityIds.forEach((id) => {
      formData.append('facilityIds', String(id));
    });
  } else {
    formData.append('facilityIds', '');
  }
  try {
    const result = await API.patch(
      `${PATH_WEBSITE}/${companyId}/${id}`,
      formData,
      {
        headers: {
          'Content-Type': 'multi-part/form-data',
        },
      },
    );
    return result;
  } catch (error) {
    const axiosError = error as AxiosError<{ message: string }>;

    const message =
      axiosError?.response?.data?.message ||
      'Something went wrong during website update';
    throw new Error(message);
  }
};

const useUpdateWebsite = () => {
  return useMutation({
    mutationKey: [PATH_WEBSITE],
    mutationFn: updateWebsite,
  });
};

export { useUpdateWebsite };
