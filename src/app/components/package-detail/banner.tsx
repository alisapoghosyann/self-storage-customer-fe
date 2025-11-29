import { Text, TextStyle } from '@/app/elements/typography/text';
import BackgroundImage from '@/assets/images/background.png';
import ImageComponent from '@/app/reusable/image';
import Button from '@/app/elements/button/button';
import { twMerge } from 'tailwind-merge';
import { useDataStore } from '@/store/zustand/data';
import CompanyLogo from '@/assets/images/logo.png';

const Banner = () => {
  const { borderRadius, primaryColor, shadow } = useDataStore();
  const radius = borderRadius
    ? { borderRadius: `${borderRadius}px` }
    : { borderRadius: '0px' };

  return (
    <div className="flex flex-col gap-10 lg:flex-row lg:gap-0">
      <div
        style={radius}
        className={twMerge(
          'flex max-w-full flex-col items-center gap-6 bg-white px-6 py-16 lg:max-w-xl lg:items-start lg:!rounded-r-none',
          shadow,
        )}
      >
        <Text
          style={TextStyle.Header2}
          className="text-center lg:text-left"
          value={[
            { text: 'Lorem ipsum ', className: 'text-gray-900' },
            { text: 'dolor Lorem ipsum dolor', style: { color: primaryColor } },
          ]}
        />
        <Text
          style={TextStyle.BodyXlNormal}
          className="text-center text-gray-700 lg:text-left"
          value="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut."
        />
        <Button type="button" style={radius}>
          <Text
            style={TextStyle.BodySmNormal}
            className="text-nowrap text-white"
            value="View strorage options"
          />
        </Button>
      </div>
      <div>
        <ImageComponent
          src={BackgroundImage || CompanyLogo.src}
          className="lg:!rounded-l-none"
          style={radius}
        />
      </div>
    </div>
  );
};

export default Banner;
