'use client';
import { Text, TextStyle } from '@/app/elements/typography/text';
import BackgroundImage from '@/assets/images/background.png';
import { twMerge } from 'tailwind-merge';
import { DATA } from '@/constants/data';
import ImageComponent from '@/app/reusable/image';
import { useDataStore } from '@/store/zustand/data';
import CompanyLogo from '@/assets/images/logo.png';

const About = () => {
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
    <div
      className={twMerge(
        'gird-cols-1 grid min-h-[720px] w-full max-w-screen-3xl gap-6 bg-white p-6 lg:min-h-0 lg:grid-cols-3 lg:gap-10',
        shadow,
      )}
      style={style}
    >
      <div className="m-auto h-full max-w-[376px] p-6 md:p-0">
        <ImageComponent
          src={BackgroundImage || CompanyLogo.src}
          alt="Image"
          style={radius}
        />
      </div>
      <div className="flex flex-col gap-1 lg:max-w-[376px] lg:gap-10">
        <Text
          style={TextStyle.Body2xlBold}
          className="text-center text-gray-900 lg:text-left"
          value="Lorem ipsum dolor sit amet, consectetur adipiscing elit."
        />
        <Text
          style={TextStyle.BodyLgNormal}
          className="text-center text-gray-700 xs:block lg:text-left"
          value="Lorem ipsum dolor sit amet consectetur. Aliquam diam mauris commodo lorem ac. Sapien nisl rutrum dui diam. Praesent quam dolor facilisis egestas nibh phasellus imperdiet nibh. Faucibus ullamcorper aenean eu ut velit nisl sagittis."
        />
      </div>
      <div className="grid w-full grid-cols-1 gap-3 md:grid-cols-2 md:gap-6 lg:max-w-[376px] lg:grid-cols-1">
        {DATA.map((item, index) => (
          <div key={index} className="flex flex-col items-center gap-1">
            <Text
              style={TextStyle.Header2}
              className="text-gray-900"
              value={item.header}
            />
            <Text
              style={TextStyle.BodySmNormal}
              className="text-center text-gray-900"
              value={item.body}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default About;
