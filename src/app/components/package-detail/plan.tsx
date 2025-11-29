import { CheckIcon } from '@heroicons/react/20/solid';
import { twMerge } from 'tailwind-merge';
import { Text, TextStyle } from '@/app/elements/typography/text';
import Link from 'next/link';
import { useDataStore } from '@/store/zustand/data';
import { useGetWebsite } from '@/api/website/get';
import { useGetPackages } from '@/api/packages';

const PlanCard = ({ packageIdFromParams }: { packageIdFromParams: number }) => {
  const { shadow, borderRadius, primaryColor } = useDataStore();
  const { data: getWebisteById } = useGetWebsite({ id: 1 });
  const facilityIds = getWebisteById?.facilityWebsites.map(
    (elem) => elem.facilityId,
  );
  const { data: packagesData } = useGetPackages(facilityIds);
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

  const selectedPackage = packagesData?.data.find(
    (elem) => elem.id === packageIdFromParams,
  );

  const selectedPackageTypes = selectedPackage?.packageTypes ?? [];
  const facilityName = selectedPackage?.facility.name;

  return (
    <div className="w-full">
      <div className="mx-auto max-w-7xl">
        <div className="isolate mx-auto grid max-w-md grid-cols-1 gap-8 lg:mx-0 lg:max-w-none lg:grid-cols-3">
          {selectedPackageTypes.map((type, idx) => {
            const price =
              type.exampleUnit?.pricingGroup?.pricing?.find(
                (p) =>
                  p.pricingPeriod === 'Monthly' && p.pricingPlatform === 'Web',
              )?.price ||
              type.exampleUnit?.pricingGroup?.basePrice ||
              '0';

            const features =
              type.exampleUnit?.filters?.map((f) => f.option.name) || [];
            return (
              <div
                key={idx}
                style={style}
                className={twMerge(
                  'rounded-3xl p-8 ring-1 ring-gray-300',
                  shadow,
                )}
              >
                <Text
                  style={TextStyle.BodyLgSemiBold}
                  value={[
                    {
                      text: type.name,
                      style: {
                        color: primaryColor ? primaryColor : 'gray',
                      },
                    },
                  ]}
                />

                <div className="mt-6 flex items-baseline gap-x-1">
                  <Text
                    style={TextStyle.Header2}
                    className={twMerge('tracking-tight')}
                    value={[
                      {
                        text: `$${parseFloat(price).toFixed(2)}`,
                        style: { color: primaryColor ? primaryColor : 'gray' },
                      },
                    ]}
                  />
                  <Text
                    style={TextStyle.BodyLgSemiBold}
                    className="text-gray-600"
                    value="/month"
                  />
                </div>

                <Link
                  href={`/dashboard/plan/${type.id}?name=${type.name}&price=${String(price)}&facilityName=${facilityName}&packageId=${selectedPackage?.id}`}
                  aria-describedby={type.id.toString()}
                  style={styleForSecondaryButton}
                  className={twMerge(
                    'mt-6 block rounded-md border px-3 py-2 text-center text-sm/6 font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600',
                    shadow,
                  )}
                >
                  Choose plan
                </Link>
                <ul
                  role="list"
                  className="mt-8 space-y-3 text-sm/6 text-gray-600 xl:mt-10"
                >
                  {features.length > 0 ? (
                    features.map((feature, i) => (
                      <li key={i} className="flex gap-x-3">
                        <CheckIcon className="h-6 w-5 flex-none" />
                        {feature}
                      </li>
                    ))
                  ) : (
                    <li className="text-gray-500">No features listed</li>
                  )}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
export default PlanCard;
