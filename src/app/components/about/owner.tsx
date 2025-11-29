import { Text, TextStyle } from '@/app/elements/typography/text';
import BackgroundImage from '@/assets/images/background.png';
import ImageComponent from '@/app/reusable/image';
import { useDataStore } from '@/store/zustand/data';
import CompanyLogo from '@/assets/images/logo.png';

const AboutOwner = () => {
  const { borderRadius } = useDataStore();
  const radius = borderRadius
    ? { borderRadius: `${borderRadius}px` }
    : { borderRadius: '0px' };

  return (
    <div className="flex w-full max-w-screen-3xl flex-col justify-between gap-4 lg:flex-row lg:gap-10">
      <div className="max-w-full lg:max-w-[630px]">
        <Text
          style={TextStyle.Header2}
          className="mb-4 text-center text-gray-900 lg:text-left"
          value="About Owner"
        />
        <Text
          style={TextStyle.BodyXlNormal}
          className="text-center text-gray-700 lg:text-left"
          value="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. sse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaeLorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris"
        />
      </div>
      <div className="w-full max-w-full rounded-xl border-2 lg:max-w-[590px]">
        <ImageComponent
          src={BackgroundImage || CompanyLogo.src}
          className="w-full"
          style={radius}
        />
      </div>
    </div>
  );
};

export default AboutOwner;
