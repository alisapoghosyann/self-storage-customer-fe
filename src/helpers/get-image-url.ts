import { BASE_URL } from '@/constants/common/props';

export const getImageUrl = (
  size: 'small' | 'medium' | 'large' | 'original' = 'original',
  imageName: string,
) => {
  if (!imageName) return '';

  if (size === 'original') {
    return `${BASE_URL}/file/name?name=${imageName}`;
  }

  const parts = imageName.split('_');
  const id = parts.shift();
  const restOfName = parts.join('_');

  const updatedName =
    size === 'small' || size === 'medium' || size === 'large'
      ? restOfName.replace(/\.[^/.]+$/, '.webp')
      : restOfName;

  return `${BASE_URL}/file/name?name=${id}_${size}_${updatedName}`;
};
