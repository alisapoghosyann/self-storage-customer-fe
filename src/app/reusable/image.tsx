'use client';
import Image, { ImageLoader, StaticImageData } from 'next/image';
import { twMerge } from 'tailwind-merge';

const customLoader: ImageLoader = ({ src }) => {
  return src;
};

interface ImageComponentProps {
  src: StaticImageData | string;
  alt?: string;
  className?: string;
  width?: number;
  height?: number;
  style?: React.CSSProperties;
}

const ImageComponent: React.FC<ImageComponentProps> = ({
  src,
  alt = 'Image',
  className,
  width = 100,
  height = 100,
  style,
}) => {
  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      loader={customLoader}
      className={twMerge('h-full w-full object-cover', className)}
      style={style}
    />
  );
};

export default ImageComponent;
