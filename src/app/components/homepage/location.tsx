'use client';
import { Text, TextStyle } from '@/app/elements/typography/text';
import BackgroundImage from '@/assets/images/background.png';
import LocationIcon from '@/assets/icons/location.svg';
import { twMerge } from 'tailwind-merge';
import ImageComponent from '@/app/reusable/image';
import { useDataStore } from '@/store/zustand/data';
import CompanyLogo from '@/assets/images/logo.png';

const Location = () => {
  const { borderRadius, shadow, borderColor, borderWidth } = useDataStore();
  const radius = borderRadius
    ? { borderRadius: `${borderRadius}px` }
    : { borderRadius: '0px' };

  const style = {
    ...radius,
    ...(borderColor && { borderColor }),
    ...(borderWidth && { borderWidth: `${borderWidth}px` }),
  };
  return (
    <div className="flex w-full max-w-screen-3xl flex-col gap-6">
      <div className="flex flex-col gap-4">
        <Text
          style={TextStyle.Header2}
          className="text-center text-gray-900"
          value="Lorem ipsum dolor sit amet"
        />
        <Text
          style={TextStyle.BodyBaseNormal}
          className="text-center text-gray-700"
          value="Lorem ipsum dolor sit amet, consectetur adipiscing elit."
        />
      </div>
      <div
        className={twMerge('grid grid-rows-1 gap-9 bg-white p-6', shadow)}
        style={style}
      >
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-3">
          <div
            className="flex flex-col items-start gap-3 bg-gray-200 p-4"
            style={radius}
          >
            <Text
              style={TextStyle.Body2xlBold}
              className="text-nowrap text-gray-900"
              value="lorem Ipsum"
            />
            <div>
              <Text
                style={TextStyle.BodyBaseNormal}
                className="text-nowrap text-gray-900"
                value="Lorem ipsum dolor"
              />
              <Text
                style={TextStyle.BodyBaseNormal}
                className="text-nowrap text-gray-900"
                value="Lorem ipsum dolor"
              />
            </div>
            <div className="flex items-start gap-2">
              <LocationIcon />
              <Text
                style={TextStyle.BodySmNormal}
                className="text-gray-900"
                value="3.488 mi"
              />
            </div>
            <ImageComponent
              src={BackgroundImage || CompanyLogo.src}
              style={radius}
              alt="Map Image"
              width={100}
              height={100}
              className="max-h-36"
            />
          </div>
          <div
            className="flex flex-col items-start gap-3 bg-gray-200 p-4"
            style={radius}
          >
            <Text
              style={TextStyle.Body2xlBold}
              className="text-nowrap text-gray-900"
              value="lorem Ipsum"
            />
            <div>
              <Text
                style={TextStyle.BodyBaseNormal}
                className="text-nowrap text-gray-900"
                value="Lorem ipsum dolor"
              />
              <Text
                style={TextStyle.BodyBaseNormal}
                className="text-nowrap text-gray-900"
                value="Lorem ipsum dolor"
              />
            </div>
            <div className="flex items-start gap-2">
              <LocationIcon />
              <Text
                style={TextStyle.BodySmNormal}
                className="text-gray-900"
                value="3.488 mi"
              />
            </div>
            <ImageComponent
              src={BackgroundImage || CompanyLogo.src}
              style={radius}
              alt="Map Image"
              width={100}
              height={100}
              className="max-h-36"
            />
          </div>

          <div
            className="flex flex-col items-start gap-3 bg-gray-200 p-4"
            style={radius}
          >
            <Text
              style={TextStyle.Body2xlBold}
              className="text-nowrap text-gray-900"
              value="lorem Ipsum"
            />
            <div>
              <Text
                style={TextStyle.BodyBaseNormal}
                className="text-nowrap text-gray-900"
                value="Lorem ipsum dolor"
              />
              <Text
                style={TextStyle.BodyBaseNormal}
                className="text-nowrap text-gray-900"
                value="Lorem ipsum dolor"
              />
            </div>
            <div className="flex items-start gap-2">
              <LocationIcon />
              <Text
                style={TextStyle.BodySmNormal}
                className="text-gray-900"
                value="3.488 mi"
              />
            </div>
            <ImageComponent
              src={BackgroundImage || CompanyLogo.src}
              style={radius}
              alt="Map Image"
              width={100}
              height={100}
              className="max-h-36"
            />
          </div>
        </div>

        <ImageComponent
          src={BackgroundImage || CompanyLogo.src}
          style={radius}
          alt="Map Image"
          width={100}
          height={100}
          className="max-h-80"
        />
      </div>
    </div>
  );
};
export default Location;
