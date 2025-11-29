'use client';
import { Text, TextStyle } from '@/app/elements/typography/text';
import { twMerge } from 'tailwind-merge';
import { data } from '@/app/data';
import PackageDetailImage from '@/assets/images/package.png';
import ImageComponent from '@/app/reusable/image';
import BackIcon from '@/assets/icons/back.svg';
import TextField from '@/app/elements/input/input';
import Button from '@/app/elements/button/button';
import { useParams, useSearchParams } from 'next/navigation';
import { useRouter } from 'next/navigation';
import CompanyLogo from '@/assets/images/logo.png';
import { useDataStore } from '@/store/zustand/data';
import { useGetWebsite } from '@/api/website/get';
import { useGetPackages } from '@/api/packages';
import Link from 'next/link';

const PackageDetailPlan = () => {
  const {
    primaryColor,
    borderRadius,
    borderWidth,
    borderColor,
    secondaryColor,
  } = useDataStore();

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
    ...(borderColor && { borderColor }),
    ...(borderWidth && { borderWidth: `${borderWidth}px` }),
  };
  const buttonStyle = {
    borderRadius: `${borderRadius || 0}px`,
    backgroundColor: primaryColor || 'gray',
  };
  const featuresStyle = {
    backgroundColor: `${secondaryColor || 'rgb(240, 240, 240)'}`,
    color: `${primaryColor} || rgb(15, 23, 42)`,
    ...radius,
  };
  const pathId = useParams()?.id;
  const searchParams = useSearchParams();
  const name = searchParams.get('name');
  const price = searchParams.get('price');
  const facilityName = searchParams.get('facilityName');
  const packageId = searchParams.get('packageId');
  const selectedPackage = packagesData?.data.find(
    (elem) => elem.id === Number(packageId),
  );
  const targetFacility = getWebisteById?.facilityWebsites.find(
    (elem) => elem.facilityId === selectedPackage?.facilityId,
  );

  const selectedPackageFeatures =
    selectedPackage?.packageTypes
      .find((pkg) => pkg.id === Number(pathId))
      ?.exampleUnit.filters.map((filter) => filter.option.name) || [];

  const targetFacilityAddress = [
    targetFacility?.address[0].streetAddress,
    targetFacility?.address[0].state,
    targetFacility?.address[0].city,
    targetFacility?.address[0].country,
    targetFacility?.address[0].postalCode,
  ]
    .filter(Boolean)
    .join(', ');

  const planName = name || 'Package Title';
  const planPrice = price ? `${price}/monthly` : '$30/monthly';
  const router = useRouter();
  return (
    <div className="flex w-full flex-col items-center gap-20 bg-gray-100 px-5 pb-[105px] md:px-10 lg:gap-24 lg:px-24 2xl:px-48 3xl:px-96">
      <div className="mt-16 w-full max-w-screen-3xl">
        <div
          onClick={() => router.back()}
          className="mx-0 mb-7 flex w-max items-center gap-3 hover:cursor-pointer"
        >
          <BackIcon />
          <Text
            style={TextStyle.BodyXlNormal}
            className="text-gray-700"
            value="Back"
          />
        </div>
        <Text
          style={TextStyle.Header2}
          className="mb-12 text-center text-gray-900"
          value="Lorem  Ipsum"
        />
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[auto_426px] lg:gap-7">
          <div
            style={style}
            className={twMerge(
              'flex h-full w-full flex-col gap-6 bg-white p-6',
            )}
          >
            <div className="flex flex-col-reverse gap-6 xxs:flex-row">
              <div className="h-[100px] w-40">
                <ImageComponent
                  src={PackageDetailImage || CompanyLogo.src}
                  width={100}
                  height={100}
                />
              </div>
              <div className="flex flex-col gap-2">
                <Text
                  style={TextStyle.Body2xlSemiBold}
                  className="text-wrap text-gray-900"
                  value={planName}
                />

                <Text
                  style={TextStyle.BodyBaseNormal}
                  className={twMerge('tracking-tight', primaryColor)}
                  value={[
                    {
                      text: 'Dimention:',
                      className: 'font-semibold mr-1 text-gray-600',
                    },
                    {
                      text: `${selectedPackage?.unitDimension.x}x${selectedPackage?.unitDimension.y}x${selectedPackage?.unitDimension.z}`,
                    },
                  ]}
                />
                <Text
                  style={TextStyle.BodyXlSemiBold}
                  className="text-gray-600"
                  value={planPrice}
                />
              </div>
            </div>

            <div className="flex flex-col items-start gap-3">
              <Text
                style={TextStyle.BodyLgNormal}
                className="text-gray-600"
                value={[
                  { text: 'Location:', className: 'font-semibold mr-1' },
                  { text: `${targetFacilityAddress}` },
                ]}
              />
              <Text
                style={TextStyle.BodyLgNormal}
                className="text-gray-600"
                value={[
                  { text: 'Facility:', className: 'font-semibold mr-1' },
                  { text: `${facilityName}` },
                ]}
              />

              <div className="flex flex-col items-start gap-2">
                <Text
                  style={TextStyle.BodyLgSemiBold}
                  className="text-gray-600"
                  value="Features:"
                />
                <div className="flex flex-wrap items-center gap-2">
                  {selectedPackageFeatures?.map((feature, index) => (
                    <div
                      key={index}
                      style={featuresStyle}
                      className="px-3 py-1"
                    >
                      <Text style={TextStyle.BodyBaseNormal} value={feature} />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <hr className="w-full border border-gray-250" />
            <form>
              <div className="w-full max-w-md">
                <TextField
                  id="date"
                  label="Movein date"
                  type="date"
                  isRequired
                  borderRadius={data.borderRadius}
                />
              </div>
            </form>
          </div>

          <div
            style={style}
            className={twMerge(
              'flex h-full max-h-fit w-full flex-col gap-5 bg-white p-6',
            )}
          >
            <Text
              style={TextStyle.Body2xlSemiBold}
              className="text-gray-900"
              value="Summary"
            />
            <hr className="w-full border border-gray-250" />
            <div className="flex items-center justify-between">
              <Text
                style={TextStyle.BodyLgNormal}
                className="text-gray-900"
                value={planName}
              />

              <Text
                style={TextStyle.BodyLgSemiBold}
                className="text-gray-900"
                value={price || ''}
              />
            </div>
            <hr className="w-full border border-gray-250" />
            <div className="flex items-center justify-between">
              <Text
                style={TextStyle.Body2xlSemiBold}
                className="text-gray-900"
                value="Total Due"
              />
              <Text
                style={TextStyle.Body2xlSemiBold}
                className="text-gray-900"
                value="$2400"
              />
            </div>
            <hr className="w-full border border-gray-250" />
            <Link href={`/dashboard/reservation/${pathId}`}>
              <Button
                type="button"
                style={buttonStyle}
                className="w-full bg-gray-450 py-4"
              >
                <Text
                  style={TextStyle.BodyBaseNormal}
                  className="text-nowrap text-white"
                  value="Go to Check Out"
                />
              </Button>
            </Link>

            <div className="flex flex-col items-center gap-2">
              <Text
                style={TextStyle.BodyBaseNormal}
                className="text-gray-900"
                value="
              You can't be charged"
              />
              <Text
                style={TextStyle.BodyBaseNormal}
                className="text-gray-600"
                value="32 Northway Lane, Queensbury, NY"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PackageDetailPlan;
