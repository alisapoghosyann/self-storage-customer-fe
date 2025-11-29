'use client';
import { Text, TextStyle } from '@/app/elements/typography/text';
import { IValues } from '@/types/data-types/data';
import Button from '../elements/button/button';
import { useDataStore } from '@/store/zustand/data';
import Link from 'next/link';

interface HeroProps extends IValues {
  title: string;
  subtitle: string;
  isShown?: boolean;
  href?: string;
}

const Hero: React.FC<HeroProps> = ({
  title,
  subtitle,
  isShown = false,
  href = '/dashboard/location',
}) => {
  const { landingLogo, primaryColor, borderRadius } = useDataStore();

  const buttonStyle = {
    borderRadius: `${borderRadius || 0}px`,
    backgroundColor: primaryColor || 'gray',
  };
  return (
    <div
      className="relative flex h-[684px] w-full items-center justify-center bg-cover bg-center bg-no-repeat py-44"
      style={{ backgroundImage: `url(${landingLogo})` }}
    >
      <div className="absolute inset-0 z-0 bg-gray-950 opacity-60"></div>
      <div className="relative flex max-w-[327px] flex-col items-center gap-6 xs:max-w-[927px]">
        <Text
          style={TextStyle.Header1}
          className="max-w-64 text-center text-white xxs:max-w-none"
          value={title}
        />
        <Text
          style={TextStyle.Header3}
          className="text-center text-white"
          value={subtitle}
        />
        {isShown ? (
          <Link href={href}>
            <Button type="button" style={buttonStyle}>
              <Text
                style={TextStyle.BodySmNormal}
                className="text-nowrap text-white"
                value="Rent Now"
              />
            </Button>
          </Link>
        ) : (
          ''
        )}
      </div>
    </div>
  );
};

export default Hero;
