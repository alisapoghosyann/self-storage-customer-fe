'use client';
import { Text, TextStyle } from '@/app/elements/typography/text';
import Form from './form';
import { twMerge } from 'tailwind-merge';
import BackgroundImage from '@/assets/images/background.png';
import CheckedIcon from '@/assets/icons/checked.svg';
import ImageComponent from '@/app/reusable/image';
import { ITEMS } from '@/constants/data';
import { useDataStore } from '@/store/zustand/data';
import CompanyLogo from '@/assets/images/logo.png';

const GetInTouch = () => {
  const { borderRadius, shadow, borderColor, borderWidth, primaryColor } =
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
    <div>
      <Text
        style={TextStyle.Header2}
        className="mb-10 text-center"
        value={[
          { text: 'Get In ', className: 'text-gray-900' },
          { text: 'Touch', style: { color: primaryColor } },
        ]}
      />
      <div className="grid grid-cols-1 gap-10 md:gap-8 lg:grid-cols-2">
        <Form />
        <div className={twMerge('bg-white p-6', shadow)} style={style}>
          <div className="mb-6">
            <ImageComponent
              src={BackgroundImage || CompanyLogo.src}
              style={radius}
            />
          </div>
          <div className="flex flex-col items-start gap-4">
            <Text
              style={TextStyle.Body2xlBold}
              className="text-gray-900"
              value="Lorem ipsum dolor sit amet, consectetur adipiscing elit."
            />
            <Text
              style={TextStyle.BodyXlNormal}
              className="text-gray-700"
              value="Lorem ipsum dolor sit amet consectetur. Aliquam diam mauris commodo lorem ac. Sapien nisl rutrum dui diam."
            />
            <ul className="list-unstyled">
              {ITEMS.map((item, index) => (
                <li key={index} className="mb-3 flex items-center gap-4">
                  <div>
                    <CheckedIcon />
                  </div>
                  <Text
                    style={TextStyle.Header3}
                    className="text-gray-700"
                    value={item}
                  />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GetInTouch;
