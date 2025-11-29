'use client';
import ImageComponent from '@/app/reusable/image';
import BackgroundImage from '@/assets/images/background.png';
import { twMerge } from 'tailwind-merge';
import { Text, TextStyle } from '@/app/elements/typography/text';
import Button from '@/app/elements/button/button';
import StarRating from '../../reusable/stars';
import { LISTITEMS } from '@/constants/data';
import CompanyLogo from '@/assets/images/logo.png';
import { useDataStore } from '@/store/zustand/data';

const CompanyInformation = () => {
  const { borderRadius, shadow, primaryColor } = useDataStore();
  const radius = borderRadius
    ? { borderRadius: `${borderRadius}px` }
    : { borderRadius: '0px' };
  const styleForSecondaryButton = {
    ...radius,
    borderColor: `${primaryColor}` || 'gray',
    color: `${primaryColor}` || 'gray',
    backgroundColor: 'white',
  };
  return (
    <div
      style={radius}
      className="grid w-full grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-0"
    >
      <div>
        <ImageComponent
          src={BackgroundImage || CompanyLogo.src}
          className="lg:!rounded-r-none"
          style={radius}
        />
      </div>
      <div
        style={radius}
        className={twMerge(
          'flex w-full flex-col items-start gap-6 bg-white p-6 lg:!rounded-l-none',

          shadow,
        )}
      >
        <div className="flex w-full items-center justify-start gap-3">
          <div>
            <StarRating isReadOnly={true} />
          </div>
          <Text
            style={TextStyle.BodyXlBold}
            className="text-gray-900"
            value="(4.5)"
          />
        </div>
        <div className="flex w-full flex-col items-start gap-5">
          <div>
            <Text
              style={TextStyle.Body2xlBold}
              className="mb-4 text-gray-900"
              value="Lorem ipsum dolor sit ame"
            />
            <Text
              style={TextStyle.BodyLgNormal}
              className="text-gray-900"
              value="Lorem ipsum dolor sit ame"
            />
          </div>
          <div className="w-full border border-gray-300"></div>
          <ul className="list-unstyled">
            {LISTITEMS.map((text, index) => (
              <li key={index}>
                <Text
                  style={TextStyle.BodyBaseNormal}
                  className="text-gray-600"
                  value={text}
                />
              </li>
            ))}
          </ul>

          <div className="flex w-full flex-wrap justify-start gap-6">
            <Button type="button" className="w-full xs:w-auto" style={radius}>
              <Text
                style={TextStyle.BodySmNormal}
                className="text-nowrap text-white"
                value="Lorem Ipsum"
              />
            </Button>

            <Button
              style={styleForSecondaryButton}
              variant="secondary"
              type="button"
              className="w-full border xs:w-auto"
            >
              <Text
                style={TextStyle.BodySmNormal}
                className="text-nowrap"
                value="Lorem Ipsum"
              />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompanyInformation;
