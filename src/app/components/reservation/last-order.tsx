import Button from '@/app/elements/button/button';
import TextField from '@/app/elements/input/input';
import { Text, TextStyle } from '@/app/elements/typography/text';
import { useDataStore } from '@/store/zustand/data';
import { useFormContext } from 'react-hook-form';
import { twMerge } from 'tailwind-merge';

const LastOrder = () => {
  const methods = useFormContext();
  const { register, setValue } = methods;
  //   const discountCode = getValues('discountCode');
  const { borderRadius, shadow, primaryColor } = useDataStore();

  const radius = borderRadius
    ? { borderRadius: `${borderRadius}px` }
    : { borderRadius: '0px' };

  const style = {
    ...radius,
  };

  const buttonStyle = {
    borderRadius: `${borderRadius || 0}px`,
    backgroundColor: primaryColor || 'gray',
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
          <div className="flex items-end gap-3 align-bottom">
            <TextField
              {...register('discountCode')}
              inputClassName="h-12 "
              id="discount"
              label="Coupon Code"
              onChange={(e) => setValue('discountCode', e.target.value)}
              style={style}
              value={''}
            />
            <Button
              variant="upload"
              className="h-12 text-white"
              style={buttonStyle}
            >
              Apply
            </Button>
          </div>
          <div className="flex items-center justify-between border-t border-gray-250 pt-5">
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
        <Button
          type="button"
          className="px-12 py-3"
          disabled={true}
          style={buttonStyle}
        >
          <Text
            style={TextStyle.BodySmNormal}
            className="text-white"
            value="Pay Now"
          />
        </Button>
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

export default LastOrder;
