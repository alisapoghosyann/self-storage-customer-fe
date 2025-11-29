import React from 'react';
import { Text, TextStyle } from '@/app/elements/typography/text';
import Slider from '@/app/reusable/slide';
import Image from 'next/image';
import Button from '@/app/elements/button/button';
import ProductImage from '@/assets/images/product.png';
import CompanyLogo from '@/assets/images/logo.png';
import { useDataStore } from '@/store/zustand/data';

const Slide = () => {
  const mockData = {
    name: 'Duct Tape Long title',
    price: 1.55,
    inventory: 15,
  };

  const { borderRadius, primaryColor } = useDataStore();

  const radius = borderRadius
    ? { borderRadius: `${borderRadius}px` }
    : { borderRadius: '0px' };

  const style = {
    ...radius,
  };

  const styleForSecondaryButton = {
    ...radius,
    borderColor: `${primaryColor}` || 'gray',
    color: `${primaryColor}` || 'gray',
    backgroundColor: 'white',
  };

  const items = new Array(10).fill(mockData);
  return (
    <Slider
      slidesPerView={5}
      spaceBetween={30}
      breakpoints={{
        1280: {
          slidesPerView: 5,
        },
      }}
      showPagination={false}
      scrollbar={true}
      paginationClass="custom-pagination"
      containerClass="max-w-[950px] w-full hover:cursor-pointer"
    >
      {items.map((item, index) => {
        //  const imageUrl = getImageUrl(
        //   'medium',
        //   item?.img || CompanyLogo.src,
        // );
        return (
          <div key={index} className="mt-4 flex gap-3">
            <div
              className="flex h-auto w-40 flex-col gap-2 rounded-xl border border-gray-150 bg-white p-2"
              style={style}
            >
              <Image
                src={ProductImage || CompanyLogo.src}
                alt="Product Name"
                height={85}
                width={144}
                className="h-[85px] w-36 rounded-lg bg-slate-700 object-cover"
              />
              <div>
                <Text
                  className="truncate text-gray-900"
                  style={TextStyle.BodySmSemibold}
                  value={item.name}
                />
                <div className="flex justify-between">
                  <Text
                    className="text-gray-900"
                    style={TextStyle.BodySmNormal}
                    value={`$${parseFloat(String(item.price)).toLocaleString()}`}
                  />
                  <Text
                    className="text-gray-500"
                    style={TextStyle.BodySmMedium}
                    value={`${item.inventory}pcs.`}
                  />
                </div>
              </div>
              <div className="border-primary-600 flex w-full items-center justify-between rounded-lg border">
                <Button
                  type="button"
                  className="rounded-xl border border-gray-700 px-7 py-3"
                  style={styleForSecondaryButton}
                >
                  <Text
                    className="text-nowrap"
                    style={TextStyle.BodySmSemibold}
                    value="Add to Cart"
                  />
                </Button>
              </div>
            </div>
          </div>
        );
      })}
    </Slider>
  );
};

export default Slide;
