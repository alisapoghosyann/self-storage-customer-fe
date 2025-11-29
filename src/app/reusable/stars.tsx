'use client';
import { useState } from 'react';
import { Rating } from '@smastrom/react-rating';
import '@smastrom/react-rating/style.css';
import { data } from '../data';

const StarRating = ({
  initialRating = 0,
  isReadOnly = false,
  useTestimonials = false,
}) => {
  const [rating, setRating] = useState(
    isReadOnly
      ? useTestimonials
        ? data.testimonialsRate
        : data.rateNumber
      : initialRating,
  );

  return (
    <div>
      <Rating
        value={rating}
        onChange={isReadOnly ? undefined : setRating}
        style={{ maxWidth: 120 }}
        readOnly={isReadOnly}
      />
    </div>
  );
};

export default StarRating;
