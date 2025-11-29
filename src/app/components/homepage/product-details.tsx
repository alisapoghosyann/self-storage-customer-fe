'use client';
import { Text, TextStyle } from '@/app/elements/typography/text';
import Button from '@/app/elements/button/button';
import { useDataStore } from '@/store/zustand/data';
import ImageComponent from '@/app/reusable/image';
import StarRating from '@/app/reusable/stars';
import { useGetWebsite } from '@/api/website/get';
import LocationTelephone from '@/assets/icons/location-telephone.svg';
import LocationIcon from '@/assets/icons/address-location.svg';
import BackgroundImage from '@/assets/images/background.png';
import { twMerge } from 'tailwind-merge';
import { useGetPackages } from '@/api/packages';
import { UnitPackage } from '@/types/data-types/packages';
import Link from 'next/link';
import { useState } from 'react';

const ProductDetails = () => {
  const { borderRadius, primaryColor, secondaryColor, shadow } = useDataStore();
  const [visibleCountOfFacilities, setVisibleCountOfFacilities] = useState(3);
  const { data: getWebisteById } = useGetWebsite({ id: 1 });

  const facilityIds = getWebisteById?.facilityWebsites.map(
    (elem) => elem.facilityId,
  );

  const { data: packagesData } = useGetPackages(facilityIds);

  const groupedPackagesByFacility = packagesData?.data?.reduce(
    (accum, elem) => {
      if (!accum[elem.facilityId]) accum[elem.facilityId] = [];
      accum[elem.facilityId]?.push(elem);

      return accum;
    },
    {} as Record<number, UnitPackage[]>,
  );

  const facilities = getWebisteById?.facilityWebsites.map((elem) => {
    const addressOfFacility = elem.address[0];

    const facilityData = {
      facilityId: elem.facilityId,
      address: [
        addressOfFacility?.streetAddress,
        addressOfFacility?.state,
        addressOfFacility?.city,
        addressOfFacility?.country,
        addressOfFacility?.postalCode,
      ]
        .filter(Boolean)
        .join(', '),
      facilityName: elem.facility?.name,
      phoneNumber: elem.phoneNumbers.map((phone) => phone.phoneNumber),
    };

    return {
      id: facilityData.facilityId,
      image: BackgroundImage,
      address: {
        icon: LocationIcon,
        address: facilityData.address,
      },
      title: facilityData.facilityName,
      telephone: {
        icon: LocationTelephone,
        number: facilityData.phoneNumber,
      },

      packages:
        groupedPackagesByFacility?.[elem.facilityId]?.flatMap((unitPackage) => {
          return unitPackage.packageTypes.map((pkgType) => {
            const price =
              pkgType.exampleUnit?.pricingGroup?.pricing?.find(
                (p) =>
                  p.pricingPeriod === 'Monthly' && p.pricingPlatform === 'Web',
              )?.price ||
              pkgType.exampleUnit?.pricingGroup?.basePrice ||
              '0';

            return {
              typeName: pkgType?.name,
              features: pkgType.exampleUnit.filters.map(
                (elem) => elem.option?.name,
              ),
              price: parseFloat(price),
              typeId: pkgType.id,
            };
          });
        }) || [],
    };
  });

  const radius = borderRadius
    ? { borderRadius: `${borderRadius}px` }
    : { borderRadius: '0px' };

  const containerStyle = {
    backgroundColor: `${secondaryColor || 'rgb(240, 240, 240)'}`,
    color: `${primaryColor} || rgb(15, 23, 42)`,
    boxShadow: `${shadow || '0px black'}`,
  };

  const styleForSecondaryButton = {
    ...radius,
    borderColor: `${primaryColor}` || 'gray',
    color: `${primaryColor}` || 'gray',
    backgroundColor: 'white',
  };

  return (
    <div className="flex flex-col items-center gap-10">
      <Text
        style={TextStyle.Header2}
        className="text-center text-gray-900"
        value="Lorem ipsum dolor sit amet, consectetur adipiscing elit."
      />
      <div className="mt-3 grid max-h-[1340px] grid-cols-1 gap-[1vw] overflow-auto pt-5 sm:grid-cols-2 md:grid-cols-3">
        {facilities?.slice(0, visibleCountOfFacilities).map((facility, idx) => {
          return (
            <div className="mb-4" key={idx}>
              <div className="flex flex-wrap justify-start pb-3 pl-4 sm:flex-nowrap">
                <div className="min-h-[134px] max-w-[134px]">
                  <ImageComponent
                    src={facility?.image}
                    width={134}
                    height={134}
                  />
                </div>

                <div className="ml-3 mt-3 flex min-w-0 flex-1 flex-col gap-1 sm:mt-0">
                  <Text
                    style={TextStyle.BodyXlSemiBold}
                    value={facility.title}
                    className="truncate"
                  />

                  <StarRating />

                  <div className="flex max-w-[90%] items-center gap-[3px] overflow-hidden">
                    <facility.address.icon
                      className="shrink-0"
                      style={{ color: `${primaryColor}` }}
                    />
                    <div className="min-w-0 truncate">
                      <Text
                        style={TextStyle.BodyBaseMedium}
                        value={facility.address.address}
                        className="truncate font-light text-gray-700"
                      />
                    </div>
                  </div>

                  <div className="flex max-w-[90%] items-center gap-[7px] overflow-hidden !fill-black px-[3px]">
                    <facility.telephone.icon
                      className="shrink-0"
                      style={{ color: `${primaryColor}` }}
                    />
                    <div className="min-w-0 truncate">
                      <Text
                        style={TextStyle.BodyBaseMedium}
                        value={facility.telephone.number.join(', ')}
                        className="truncate font-light text-gray-700"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div
                className="flex min-h-[300px] flex-col justify-between p-4"
                style={containerStyle}
              >
                <div>
                  {facility.packages?.slice(0, 3).map((unitPackage, idx) => {
                    return (
                      <div className="flex flex-col" key={Math.random() * 999}>
                        <div
                          className={twMerge(
                            'grid grid-cols-2 items-center justify-items-center gap-2 py-4 md:grid-cols-4',
                          )}
                        >
                          <Text
                            style={TextStyle.BodyBaseMedium}
                            value={unitPackage?.typeName}
                            className="text-gray-900"
                          />
                          <Text
                            style={TextStyle.BodyBaseNormal}
                            value={
                              `${
                                unitPackage?.features.length > 50
                                  ? '50+'
                                  : unitPackage?.features.length
                              }` +
                              `${unitPackage?.features.length === 1 ? ' Feature' : ' Features'}`
                            }
                            className="text-gray-900"
                          />
                          <Text
                            style={TextStyle.BodyBaseMedium}
                            value={'$' + unitPackage?.price}
                            className="text-gray-900"
                          />

                          <Link
                            href={`/dashboard/reservation/${unitPackage.typeId}`}
                            className="text-sm/6 text-white hover:text-white"
                          >
                            <Button
                              className="border px-3 py-2"
                              style={styleForSecondaryButton}
                            >
                              <Text
                                style={TextStyle.BodyBaseNormal}
                                value={'Select'}
                              />
                            </Button>
                          </Link>
                        </div>
                        {idx !== 2 && (
                          <hr className="h-[1px] w-full border-gray-300" />
                        )}
                      </div>
                    );
                  })}
                </div>
                <Link href={`/dashboard/storage/${facility.id}`}>
                  <Button
                    className="w-full border px-3 py-2"
                    style={styleForSecondaryButton}
                  >
                    <Text
                      style={TextStyle.BodyBaseNormal}
                      value={'See All Packages'}
                    />
                  </Button>
                </Link>
              </div>
            </div>
          );
        })}
      </div>
      {facilities?.length && visibleCountOfFacilities < facilities?.length ? (
        <div
          className="cursor-pointer"
          style={{ color: `${primaryColor}` }}
          onClick={() =>
            setVisibleCountOfFacilities(visibleCountOfFacilities + 3)
          }
        >
          <Text
            style={TextStyle.BodyBaseSemibold}
            className="text-nowrap"
            value="See More"
          />
        </div>
      ) : (
        <div
          style={{ color: `${primaryColor}` }}
          className="cursor-pointer"
          onClick={() =>
            setVisibleCountOfFacilities(visibleCountOfFacilities - 3)
          }
        >
          <Text
            style={TextStyle.BodyBaseSemibold}
            className="text-nowrap"
            value="See Less"
          />
        </div>
      )}
    </div>
  );
};

export default ProductDetails;
