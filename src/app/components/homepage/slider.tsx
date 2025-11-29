import React from 'react';
import { Text, TextStyle } from '@/app/elements/typography/text';
import UserIcon from '@/assets/images/user.png';
import ImageComponent from '@/app/reusable/image';
import Slider from '@/app/reusable/slide';
import { useDataStore } from '@/store/zustand/data';
import CompanyLogo from '@/assets/images/logo.png';

const Slide = () => {
  const { borderRadius, secondaryColor } = useDataStore();
  const radius = { borderRadius: (borderRadius || 0) + 'px' };
  const style = {
    ...radius,
    backgroundColor: secondaryColor || '#F8FAFC',
  };

  return (
    <Slider
      slidesPerView={1}
      spaceBetween={30}
      breakpoints={{
        1280: {
          slidesPerView: 2,
        },
      }}
      showPagination={true}
      paginationClass="custom-pagination"
      containerClass=""
    >
      {[...Array(5)].map((_, index) => (
        <div key={index} className="flex flex-col gap-4 p-6" style={style}>
          <div className="flex items-center gap-4 lg:gap-2">
            <ImageComponent
              src={UserIcon || CompanyLogo.src}
              alt="Avatar"
              width={40}
              height={40}
              className="[width:revert-layer]"
            />
            <Text
              style={TextStyle.BodyLgSemiBold}
              className="text-gray-900"
              value="Lorem Ipsum"
            />
          </div>
          <Text
            style={TextStyle.BodyLgNormal}
            className="line-clamp-3 text-gray-700"
            value="Lorem ipsum dolor sit amet consectetur. Aliquam diam mauris commodo lorem ac. Sapien nisl rutrum dui diam. Praesent quam dolor facilisis egestas nibh phasellus imperdiet nibh. Faucibus ullamcorper aenean eu ut velit nisl sagittis."
          />
        </div>
      ))}
    </Slider>
  );
};

export default Slide;
