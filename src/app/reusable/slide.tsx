'use client';
import React, { ReactNode } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import { Pagination, Scrollbar } from 'swiper/modules';
import { twMerge } from 'tailwind-merge';

interface SliderProps {
  children: ReactNode;
  slidesPerView?: number;
  spaceBetween?: number;
  breakpoints?: Record<number, { slidesPerView: number }>;
  showPagination?: boolean;
  scrollbar?: boolean;
  paginationClass?: string;
  containerClass?: string;
  slideClassName?: string;
}

const Slider: React.FC<SliderProps> = ({
  children,
  slidesPerView = 1,
  spaceBetween = 24,
  breakpoints = { 1280: { slidesPerView: 2 } },
  showPagination = true,
  scrollbar = false,
  paginationClass = 'custom-pagination',
  containerClass = '',
  slideClassName,
}) => {
  return (
    <div className={twMerge('w-full', containerClass)}>
      <Swiper
        slidesPerView={slidesPerView}
        spaceBetween={spaceBetween}
        pagination={
          showPagination
            ? { clickable: true, el: `.${paginationClass}` }
            : false
        }
        scrollbar={scrollbar ? { draggable: true } : false}
        breakpoints={breakpoints}
        modules={[Scrollbar, Pagination]}
        className="mySwiper"
      >
        {React.Children.map(children, (child, index) => (
          <SwiperSlide key={index} className={twMerge(slideClassName)}>
            {child}
          </SwiperSlide>
        ))}
      </Swiper>

      {showPagination && (
        <div
          className={twMerge(paginationClass, 'mt-4 flex justify-center')}
        ></div>
      )}
    </div>
  );
};

export default Slider;
