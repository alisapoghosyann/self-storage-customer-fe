import { Text, TextStyle } from '@/app/elements/typography/text';
import { useDataStore } from '@/store/zustand/data';
import { twMerge } from 'tailwind-merge';

const ThirdOrder = () => {
  const { borderRadius, shadow } = useDataStore();

  const radius = borderRadius
    ? { borderRadius: `${borderRadius}px` }
    : { borderRadius: '0px' };

  const style = {
    ...radius,
  };
  return (
    <>
      <div
        className={twMerge(
          'flex flex-col gap-5 border-[1px] border-gray-300 bg-white p-6',
          shadow,
        )}
        style={style}
      >
        <Text
          style={TextStyle.BodyXlBold}
          className="text-gray-900"
          value="Order Summary"
        />
        <div className="flex flex-col gap-5 border-y border-gray-250 py-5">
          <div className="flex items-center justify-between">
            <Text
              style={TextStyle.BodyBaseNormal}
              className="text-gray-900"
              value="Package title name"
            />
            <Text
              style={TextStyle.BodyBaseMedium}
              className="text-gray-525"
              value="$50.00"
            />
          </div>
          <div className="flex items-center justify-between">
            <Text
              style={TextStyle.BodyBaseNormal}
              className="text-gray-900"
              value="Merchandise (3)"
            />
            <Text
              style={TextStyle.BodyBaseMedium}
              className="text-gray-525"
              value="$6.00"
            />
          </div>
        </div>
        <div className="flex items-center justify-between">
          <Text
            style={TextStyle.Body2xlSemiBold}
            className="text-gray-900"
            value="Total"
          />
          <Text
            style={TextStyle.Body2xlSemiBold}
            className="text-gray-900"
            value="$2400.00"
          />
        </div>
      </div>
      <div className="flex flex-col items-center gap-1">
        <Text
          style={TextStyle.BodyBaseNormal}
          className="text-gray-900"
          value="You can't be charged"
        />
        <Text
          style={TextStyle.BodyBaseMedium}
          className="text-gray-525"
          value="32 Northway Lane, Queensbury, NY"
        />
      </div>
    </>
  );
};

export default ThirdOrder;
