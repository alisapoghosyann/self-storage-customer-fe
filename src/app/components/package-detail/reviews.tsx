import { Text, TextStyle } from '@/app/elements/typography/text';
import Slider from './slide';
import { data } from '../../data';
import Button, { ButtonVariant } from '@/app/elements/button/button';
import { useDataStore } from '@/store/zustand/data';

const Reviews = () => {
  const { type } = data;
  const { primaryColor, borderRadius } = useDataStore();
  const radius = borderRadius
    ? { borderRadius: `${borderRadius}px` }
    : { borderRadius: '0px' };
  return (
    <div className="flex w-full max-w-screen-3xl flex-col items-center gap-10">
      <Text
        style={TextStyle.Header2}
        className="text-center"
        value={[
          { text: 'Our ', className: 'text-gray-900' },
          { text: 'Reviews', style: { color: primaryColor } },
        ]}
      />
      <div className="h-full w-full" style={radius}>
        <Slider style={radius} />
      </div>
      <Button variant={type as ButtonVariant} type="button" style={radius}>
        <Text
          style={TextStyle.BodyBaseNormal}
          className="text-white"
          value="Read More"
        />
      </Button>
    </div>
  );
};

export default Reviews;
