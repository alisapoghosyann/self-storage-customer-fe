import React from 'react';
import { IValues } from '@/types/data-types/data';
import ImageComponent from '@/app/reusable/image';
import UserIcon from '@/assets/images/user.png';
import { Text, TextStyle } from '@/app/elements/typography/text';
import StarRating from '../../reusable/stars';
import Slider from '@/app/reusable/slide';
import CompanyLogo from '@/assets/images/logo.png';
import { twMerge } from 'tailwind-merge';

const UnitSlider = ({ borderRadius, style }: IValues) => {
  return (
    <Slider
      slidesPerView={1}
      spaceBetween={24}
      breakpoints={{
        1280: {
          slidesPerView: 2,
        },
      }}
      showPagination={true}
      paginationClass="custom-pagination"
      slideClassName="!w-full"
    >
      {[...Array(6)].map((_, index) => (
        <div
          key={index}
          className={twMerge('bg-white p-6', borderRadius)}
          style={style}
        >
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <ImageComponent
                  src={UserIcon || CompanyLogo.src}
                  alt="Avatar"
                  width={48}
                  height={48}
                  className="[width:revert-layer]"
                />
                <div className="flex items-center gap-3">
                  <Text
                    style={TextStyle.BodyXlNormal}
                    className="text-gray-800"
                    value="KaiB"
                  />
                  <Text
                    style={TextStyle.BodyXlNormal}
                    className="mb-3 text-gray-800"
                    value="."
                  />
                  <Text
                    style={TextStyle.BodyXlNormal}
                    className="text-gray-800"
                    value="22 Jul"
                  />
                </div>
              </div>
              <StarRating isReadOnly={true} useTestimonials={true} />
            </div>

            <Text
              style={TextStyle.BodyLgNormal}
              className="line-clamp-6 text-gray-800"
              value="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. sse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaeLorem Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. sse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaeLorem i"
            />
          </div>
        </div>
      ))}
    </Slider>
  );
};

export default UnitSlider;
