'use client';
import { Text, TextStyle } from '@/app/elements/typography/text';
import { StaticImageData } from 'next/image';
import ImageComponent from './image';
import { useDataStore } from '@/store/zustand/data';
import CompanyLogo from '@/assets/images/logo.png';

interface CardProps {
  imageSrc: StaticImageData;
  title: string;
  address: string;
  paymentFrequency: string;
  price: string;
  size: string;
  style?: React.CSSProperties;
}

const Card = ({
  imageSrc,
  title,
  address,
  price,
  paymentFrequency,
  size,
  style,
}: CardProps) => {
  const { borderRadius } = useDataStore();
  const radius = borderRadius
    ? { borderRadius: `${borderRadius}px` }
    : { borderRadius: '0px' };
  return (
    <div
      className="w-full max-w-[385px] overflow-hidden border border-gray-300"
      style={style}
    >
      <div className="relative overflow-hidden">
        <ImageComponent
          src={imageSrc.src || CompanyLogo.src}
          width={imageSrc.width}
          height={imageSrc.height}
        />
      </div>
      <div className="bg-white p-3" style={radius}>
        <div className="mb-2 flex items-center justify-between">
          <Text
            style={TextStyle.BodyBaseNormal}
            className="text-gray-900"
            value={title}
          />
          <Text
            style={TextStyle.BodyBaseNormal}
            className="text-gray-900"
            value={paymentFrequency}
          />
        </div>
        <div className="mb-2 flex items-center justify-between">
          <Text
            style={TextStyle.BodyBaseNormal}
            className="text-gray-900"
            value={address}
          />
          <Text
            style={TextStyle.BodyBaseNormal}
            className="text-gray-500"
            value={size}
          />
        </div>
        <div className="mb-2 flex items-center justify-between">
          <Text
            style={TextStyle.Body2xlBold}
            className="text-gray-500"
            value={price}
          />
        </div>
      </div>
    </div>
  );
};

export default Card;
