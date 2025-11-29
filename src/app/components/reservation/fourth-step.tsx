import Button from '@/app/elements/button/button';
import { Text, TextStyle } from '@/app/elements/typography/text';
import AccordionSection from '@/app/reusable/accordion/accordion';
import Image from 'next/image';
import TextField from '@/app/elements/input/input';
import SearchIcon from '@/assets/icons/search.svg';
import MinusIcon from '@/assets/icons/minus.svg';
import PlusIcon from '@/assets/icons/plus.svg';
import Payment from './payment';
import Slider from './slider';
import { useSearchParams } from 'next/navigation';
import { IMerchandiseBoxes } from '@/types/data-types/merchandise';
import { useMerchandise } from '@/api/merchandise';
import { getImageUrl } from '@/helpers/get-image-url';
import Insurance from './insurance';
import { useFormContext } from 'react-hook-form';
import { useDataStore } from '@/store/zustand/data';
import CompanyLogo from '@/assets/images/logo.png';

const FourthStep = () => {
  const { setValue, getValues, watch, register } = useFormContext();
  const searchParams = useSearchParams();
  const merchandiseValues = getValues('merchandises') || [];
  const facility = searchParams.get('facilityName') || '';
  const search = watch('search');
  const { data } = useMerchandise({
    facility: facility,
    search,
  });
  const merchandiseData = data?.data;

  const { borderRadius, shadow } = useDataStore();

  const radius = borderRadius
    ? { borderRadius: `${borderRadius}px` }
    : { borderRadius: '0px' };

  const style = {
    ...radius,
  };

  return (
    <div className="flex w-full flex-col gap-7 md:gap-8 xl:flex-row">
      <div className="flex w-full flex-col items-end gap-3">
        <AccordionSection
          style={style}
          className={shadow}
          title="Merchandise"
          children={merchandiseData?.map((item) => {
            const obj = merchandiseValues.find(
              (box: IMerchandiseBoxes) => box.id == item.id,
            ) || {
              ...data,
              count: 0,
            };
            const imageUrl = getImageUrl(
              'medium',
              item?.img || CompanyLogo.src,
            );
            const increment = () => {
              obj.count += 1;
              if (obj.count === 1) {
                setValue('merchandises', [...merchandiseValues, obj]);
              } else {
                setValue('merchandises', merchandiseValues);
              }
            };

            const decrement = () => {
              obj.count -= 1;
              if (obj.count === 0) {
                setValue(
                  'merchandises',
                  merchandiseValues.filter(
                    (box: IMerchandiseBoxes) => box.count !== 0,
                  ),
                );
              } else {
                setValue('merchandises', merchandiseValues);
              }
            };

            return (
              <div className="flex flex-col gap-4">
                <TextField
                  id="1"
                  label="Search Items"
                  suffixIcon={<SearchIcon />}
                  suffixIconClassName="w-6 h-6"
                  className="h-14 w-full border border-gray-250 px-4"
                  style={style}
                  {...register('search')}
                  placeholder="Search Items"
                />
                <div className="flex flex-wrap gap-2">
                  <div
                    className="flex h-auto w-[179.5px] flex-col gap-2 border border-gray-150 bg-white p-2"
                    style={style}
                  >
                    {imageUrl ? (
                      <Image
                        src={imageUrl}
                        alt={item?.name}
                        height={85}
                        width={122}
                        className="h-[85px] w-[122px] bg-slate-700 object-cover"
                        style={style}
                      />
                    ) : (
                      <div className="flex h-[85px] w-[122px] items-center justify-center bg-gray-200 text-xs text-gray-600">
                        No Image
                      </div>
                    )}

                    <div>
                      <Text
                        className="truncate text-gray-900"
                        style={TextStyle.BodySmSemibold}
                        value={item?.name}
                      />
                      <div className="flex justify-between">
                        <Text
                          className="text-gray-900"
                          style={TextStyle.BodySmSemibold}
                          value={`$${parseFloat(String(item?.price)).toLocaleString()}`}
                        />
                        <Text
                          className="text-gray-500"
                          style={TextStyle.BodySmSemibold}
                          value={`${item?.inventory}pcs.`}
                        />
                      </div>
                    </div>
                    <div
                      className="flex w-full items-center justify-between"
                      style={style}
                    >
                      <Button
                        type="button"
                        disabled={!obj || obj.count == 0}
                        onClick={decrement}
                      >
                        <MinusIcon />
                      </Button>
                      <Text
                        style={TextStyle.BodySmSemibold}
                        value={obj.count}
                      />
                      <Button
                        type="button"
                        onClick={increment}
                        disabled={obj.count == item?.inventory}
                      >
                        <PlusIcon />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
          childrenClosed={<Slider />}
        />

        <AccordionSection title="Insurance" style={style} className={shadow}>
          <Insurance />
        </AccordionSection>

        <AccordionSection
          title="Payment method"
          style={style}
          className={shadow}
        >
          <Payment />
        </AccordionSection>
      </div>
    </div>
  );
};

export default FourthStep;
