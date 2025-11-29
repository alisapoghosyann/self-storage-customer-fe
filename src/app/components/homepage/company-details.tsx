'use client';
import { Text, TextStyle } from '@/app/elements/typography/text';
import BackgroundImage from '@/assets/images/background.png';
import LocationIcon from '@/assets/icons/destination.svg';
import HoursIcon from '@/assets/icons/hours.svg';
import HomeIcon from '@/assets/icons/home.svg';
import SecurityIcon from '@/assets/icons/security.svg';
import ServiceIcon from '@/assets/icons/service.svg';
import { twMerge } from 'tailwind-merge';
import ImageComponent from '@/app/reusable/image';
import { useDataStore } from '@/store/zustand/data';
import CompanyLogo from '@/assets/images/logo.png';

const CompanyDetails = () => {
  const { borderRadius, shadow, borderWidth, borderColor, primaryColor } =
    useDataStore();
  const radius = borderRadius
    ? { borderRadius: `${borderRadius}px` }
    : { borderRadius: '0px' };
  const style = {
    ...radius,
    ...(borderColor && { borderColor }),
    ...(borderWidth && { borderWidth: `${borderWidth}px` }),
  };
  return (
    <div className="mt-14 flex w-full max-w-screen-3xl flex-col items-center justify-center gap-6">
      <div className="flex max-w-[729px] flex-col items-center justify-center gap-4">
        <Text
          style={TextStyle.Header2}
          className="text-center text-gray-900"
          value="Lorem ipsum dolor sit amet, consectetur adipiscing elit."
        />
        <Text
          style={TextStyle.Header3}
          className="text-center text-gray-700"
          value="Lorem ipsum dolor sit amet, consectetur adipiscing elit."
        />
      </div>
      <div
        className={twMerge('w-full bg-white px-4 py-6 lg:p-6', shadow)}
        style={style}
      >
        <div className="flex flex-col-reverse gap-8 lg:flex-row">
          <div className="h-80 flex-1">
            <ImageComponent
              src={BackgroundImage || CompanyLogo.src}
              style={radius}
            />
          </div>
          <div className="flex w-full flex-1 flex-col items-start justify-around gap-6 md:flex-row md:items-center">
            <div className="flex w-full flex-col gap-6 md:max-w-72">
              <div
                className="grid grid-cols-[repeat(2,auto)] items-center justify-start gap-4"
                style={{ color: primaryColor }}
              >
                <LocationIcon />
                <Text
                  style={TextStyle.Header3}
                  className="max-w-44 truncate text-gray-900 xs:max-w-none xs:overflow-visible"
                  value="Lorem Ipsum Lorem Ipsum"
                />
              </div>
              <div
                className="grid grid-cols-[repeat(2,auto)] items-center justify-start gap-4"
                style={{ color: primaryColor }}
              >
                <ServiceIcon />
                <Text
                  style={TextStyle.Header3}
                  className="max-w-44 truncate text-gray-900 xs:max-w-none xs:overflow-visible"
                  value="Lorem Ipsum Lorem Ipsum"
                />
              </div>
              <div
                className="grid grid-cols-[repeat(2,auto)] items-center justify-start gap-4"
                style={{ color: primaryColor }}
              >
                <HoursIcon />
                <Text
                  style={TextStyle.Header3}
                  className="max-w-44 truncate text-gray-900 xs:max-w-none xs:overflow-visible"
                  value="Lorem Ipsum Lorem Ipsum"
                />
              </div>
            </div>

            <div className="flex w-full flex-col gap-6 md:max-w-72">
              <div
                className="grid grid-cols-[repeat(2,auto)] items-center justify-start gap-4"
                style={{ color: primaryColor }}
              >
                <HomeIcon />
                <Text
                  style={TextStyle.Header3}
                  className="max-w-44 truncate text-gray-900 xs:max-w-none xs:overflow-visible"
                  value="Lorem Ipsum Lorem Ipsum"
                />
              </div>
              <div
                className="grid grid-cols-[repeat(2,auto)] items-center justify-start gap-4"
                style={{ color: primaryColor }}
              >
                <HoursIcon />
                <Text
                  style={TextStyle.Header3}
                  className="max-w-44 truncate text-gray-900 xs:max-w-none xs:overflow-visible"
                  value="Lorem Ipsum Lorem Ipsum"
                />
              </div>
              <div
                className="grid grid-cols-[repeat(2,auto)] items-center justify-start gap-4"
                style={{ color: primaryColor }}
              >
                <SecurityIcon />
                <Text
                  style={TextStyle.Header3}
                  className="max-w-44 truncate text-gray-900 xs:max-w-none xs:overflow-visible"
                  value="Lorem Ipsum Lorem Ipsum"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompanyDetails;
