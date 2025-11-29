'use client';
import { Text, TextStyle } from '@/app/elements/typography/text';
import CompanyLogo from '@/assets/images/logo.png';
import ImageComponent from '@/app/reusable/image';
import StarRating from '@/app/reusable/stars';
import { useDataStore } from '@/store/zustand/data';

const Review = () => {
  const { facilityLogo } = useDataStore();
  return (
    <div className="flex w-full max-w-[927px] flex-col items-center gap-7">
      <StarRating isReadOnly={false} />

      <Text
        style={TextStyle.BodyBaseNormal}
        className="text-center text-gray-700"
        value="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."
      />

      <div className="flex flex-col items-center">
        <ImageComponent
          src={facilityLogo || CompanyLogo.src}
          alt="Company Logo"
          width={47}
          height={47}
          className="mb-4 [width:revert-layer]"
        />

        <Text
          style={TextStyle.BodyBaseNormal}
          className="text-center text-gray-700"
          value="Sophia Matthews 3/5/1998"
        />

        <Text
          style={TextStyle.BodyBaseNormal}
          className="text-center text-gray-700"
          value="Kyoto, Japan 13/8"
        />
      </div>
    </div>
  );
};

export default Review;
