'use client';
import Button from '@/app/elements/button/button';
import { Text, TextStyle } from '@/app/elements/typography/text';
import FileUpload from '@/app/reusable/file/file-upload';
import { useState } from 'react';
import { Controller, FormProvider, useForm } from 'react-hook-form';
import ColorsSet from './colors';
import Content from './content';
import { validationSchema } from './validation';
import { yupResolver } from '@hookform/resolvers/yup';
import { DataState, useDataStore } from '@/store/zustand/data';
import { settingDefaultValues } from '@/helpers/settings';
import { usePathname } from 'next/navigation';
import { twMerge } from 'tailwind-merge';
import PreviousIcon from '@/assets/icons/chevron-right.svg';
import NextIcon from '@/assets/icons/chevron-left.svg';
import { useUpdateWebsite } from '@/api/website/update';
import {
  WebsiteUpdateFormData,
  WebisteFormValues,
} from '@/types/data-types/website';
import { toast } from 'react-toastify';
import { InvalidateQueryFilters, useQueryClient } from '@tanstack/react-query';
import { useGetWebsite } from '@/api/website/get';
import { AxiosError } from 'axios';
interface SidebarProps {
  isSidebarOpen: boolean;
  setIsSidebarOpen: (open: boolean) => void;
  setShowCustomization: (show: boolean) => void;
}

const Settings = ({
  isSidebarOpen,
  setIsSidebarOpen,
  setShowCustomization,
}: SidebarProps) => {
  const { reset } = useDataStore();
  const { mutateAsync: updateWebsite, isPending: isUpdating } =
    useUpdateWebsite();
  const websiteId = useDataStore((state) => state.websiteId);
  const { data: getWebisteById } = useGetWebsite({ id: websiteId });
  const facilityIds = getWebisteById?.facilityWebsites.map(
    (facility: { id: number }) => facility.id,
  );

  const defaultWebsitePayload = {
    facilityIds: [],
    fontFamily: '',
    borderRadius: 0,
    borderWidth: 0,
    shadow: '',
    borderColor: '',
    primaryColor: '',
    secondaryColor: '',
    tertinaryColor: '',
    landingLogo: null,
    facilityLogo: null,
    url: '',
    recipientEmail: '',
    senderEmail: '',
    faviconImage: null,
    isCompanyWebsite: true,
  };

  const queryClient = useQueryClient();
  const methods = useForm({
    mode: 'onBlur',
    resolver: yupResolver(validationSchema),
    values: settingDefaultValues,
  });
  const { handleSubmit, reset: resetForm } = methods;
  const { setTheme } = useDataStore();

  const [uploadedFacilityLogo, setUploadedFacilityLogo] = useState<
    File[] | null
  >(null);
  const [uploadedLandingLogo, setUploadedLandingLogo] = useState<File[] | null>(
    null,
  );
  const handleFileChange = (
    fieldName: 'facilityLogo' | 'landingLogo',
    file: File[],
  ) => {
    let uploadedFile = null;
    if (file.length > 0) {
      uploadedFile = [file[0]];
    }
    if (fieldName === 'facilityLogo') {
      if (uploadedFile) {
        setTheme('facilityLogo', URL.createObjectURL(uploadedFile[0]));
      } else {
        setTheme('facilityLogo', null);
      }
      setUploadedFacilityLogo(uploadedFile);
    } else if (fieldName === 'landingLogo' && uploadedFile) {
      if (uploadedFile) {
        setTheme('landingLogo', URL.createObjectURL(uploadedFile[0]));
      } else {
        setTheme('landingLogo', null);
      }
      setUploadedLandingLogo(uploadedFile);
    }

    methods.setValue(fieldName, uploadedFile as File[]);
  };

  const handleReset = async () => {
    try {
      setUploadedFacilityLogo(null);
      setUploadedLandingLogo(null);
      await updateWebsite({ id: websiteId ?? 0, data: defaultWebsitePayload });
      reset();
      Object.entries(defaultWebsitePayload).forEach(([key, value]) =>
        useDataStore
          .getState()
          .setTheme(key as keyof DataState, value as string),
      );
      resetForm();
      await queryClient.invalidateQueries({ queryKey: ['website'] });

      toast.success('Custom styles reset successfully');
    } catch (error) {
      const axiosError = error as AxiosError<{ message: string }>;
      const errorMessage =
        axiosError?.response?.data?.message || 'Failed to reset styles';
      toast.error(errorMessage);
    }
  };
  const pathname = usePathname();
  const isHomepageEdit = pathname.includes('/homepage-edit');
  const toggleSidebar = () => {
    setIsSidebarOpen(isSidebarOpen);
    setShowCustomization(isSidebarOpen);
  };

  const onSubmit = async (formData: WebisteFormValues) => {
    const payload = {
      facilityIds: facilityIds,
      fontFamily: formData.fontFamily,
      borderRadius: Number(formData.borderRadius),
      borderWidth: Number(formData.borderWidth),
      shadow: formData.shadow,
      borderColor: formData.borderColor,
      primaryColor: formData.primaryColor,
      secondaryColor: formData.secondaryColor,
      tertinaryColor: formData.tertinaryColor,
      landingLogo: formData?.landingLogo ?? null,
      facilityLogo: formData?.facilityLogo ?? null,
      url: formData.url,
      recipientEmail: formData.recipientEmail,
      senderEmail: formData.senderEmail,
      faviconImage: formData.faviconImage ?? null,
      isCompanyWebsite: true,
    };
    try {
      await updateWebsite({ id: 1, data: payload as WebsiteUpdateFormData });
      setUploadedFacilityLogo(null);
      setUploadedLandingLogo(null);
      Object.entries({
        ...payload,
        facilityLogo: formData.facilityLogo
          ? URL.createObjectURL(formData.facilityLogo[0] as unknown as File)
          : '',
      }).forEach(([key, value]) =>
        useDataStore
          .getState()
          .setTheme(key as keyof DataState, value as string),
      );
      resetForm();
      toast.success('Custom styles saved successfully');
      await queryClient.invalidateQueries([
        'website',
      ] as InvalidateQueryFilters);
    } catch (error) {
      const axiosError = error as AxiosError<{ message: string }>;
      const errorMessage =
        axiosError?.response?.data?.message || 'Failed to reset styles';
      toast.error(errorMessage);
    }
  };

  return (
    <div
      className={twMerge(
        !isHomepageEdit ? 'hidden' : 'relative flex',
        isSidebarOpen ? 'bg-white' : 'bg-gray-100',
      )}
    >
      <div
        className={twMerge(
          'transition-all duration-300',
          isSidebarOpen
            ? 'shadow-sm h-screen w-[320px]'
            : 'w-0 overflow-hidden',
        )}
      >
        {isSidebarOpen ? (
          <div
            className="absolute left-[-30px] top-1/2 flex h-14 w-[30px] -translate-y-1/2 cursor-pointer items-center justify-center rounded-bl-md rounded-tl-md bg-primary-400 px-1 py-4"
            onClick={toggleSidebar}
          >
            <NextIcon />
          </div>
        ) : (
          <>
            <div
              className="absolute left-[-30px] top-1/2 flex h-14 w-[30px] -translate-y-1/2 cursor-pointer items-center justify-center rounded-bl-md rounded-tl-md bg-primary-400 px-1 py-4"
              onClick={toggleSidebar}
            >
              <PreviousIcon />
            </div>

            <FormProvider {...methods}>
              <form
                onSubmit={handleSubmit(onSubmit)}
                className="absolute right-0 flex max-h-screen min-w-[410px] flex-col justify-between overflow-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              >
                <div className="flex flex-col items-start gap-4 bg-white px-4 pt-8">
                  <Text
                    style={TextStyle.BodySmSemibold}
                    className="text-gray-900"
                    value="Customization"
                  />
                  <Controller
                    name="facilityLogo"
                    control={methods.control}
                    render={() => (
                      <FileUpload
                        acceptedTypes={{ 'image/*': [] }}
                        maxFiles={1}
                        customId="facilityLogo_image"
                        onFilesChange={(file) =>
                          handleFileChange('facilityLogo', file)
                        }
                        className="max-w-content flex h-[200px] max-h-[300px] w-full items-start justify-center overflow-hidden"
                        files={uploadedFacilityLogo}
                        value="Facility Logo"
                      />
                    )}
                  />
                  <Content />
                  <ColorsSet />
                  <Controller
                    name="landingLogo"
                    control={methods.control}
                    render={() => (
                      <FileUpload
                        acceptedTypes={{ 'image/*': [] }}
                        maxFiles={1}
                        customId="landingLogo_image"
                        onFilesChange={(file) =>
                          handleFileChange('landingLogo', file)
                        }
                        className="max-w-content flex h-[200px] max-h-[300px] w-full items-start justify-center overflow-hidden"
                        files={uploadedLandingLogo}
                        value="Landing Image"
                      />
                    )}
                  />
                  <div className="sticky bottom-0 z-10 flex w-[378px] items-center justify-between bg-white py-4">
                    <Button
                      variant="primary"
                      type="button"
                      onClick={handleReset}
                      className="w-44 rounded-xl border border-primary-500 !bg-white"
                    >
                      <Text
                        style={TextStyle.BodySmNormal}
                        className="text-nowrap text-primary-500"
                        value="Reset"
                      />
                    </Button>
                    <Button
                      variant="primary"
                      type="submit"
                      className="w-44 rounded-xl"
                    >
                      <Text
                        style={TextStyle.BodySmNormal}
                        className="text-nowrap text-white"
                        value={isUpdating ? 'Saving...' : 'Save'}
                      />
                    </Button>
                  </div>
                </div>
              </form>
            </FormProvider>
          </>
        )}
      </div>
    </div>
  );
};

export default Settings;
