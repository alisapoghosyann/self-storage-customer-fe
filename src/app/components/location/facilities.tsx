'use client';

import { Text, TextStyle } from '@/app/elements/typography/text';
import ImageComponent from '@/app/reusable/image';
import StarRating from '@/app/reusable/stars';
import LocationTelephone from '@/assets/icons/location-telephone.svg';
import LocationIcon from '@/assets/icons/address-location.svg';
import BackgroundImage from '@/assets/images/background.png';
import { Button } from '@headlessui/react';
import { useDataStore } from '@/store/zustand/data';
import ArrowIcon from '@/app/elements/arrow/arrow';
import { twMerge } from 'tailwind-merge';
import { useGetWebsite } from '@/api/website/get';
import { useGetPackages } from '@/api/packages';
import { UnitPackage } from '@/types/data-types/packages';
import Link from 'next/link';

const FacilitiesPage = () => {
  const { borderRadius, primaryColor, shadow, secondaryColor } = useDataStore();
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
      facilityName: elem.facility.name,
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
              typeName: pkgType.name,
              features: pkgType.exampleUnit.filters.map(
                (elem) => elem.option.name,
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

  const styleForSecondaryButton = {
    ...radius,
    borderColor: `${primaryColor}` || 'gray',
    color: `${primaryColor}` || 'gray',
    backgroundColor: 'white',
  };
  const bootomBorderRadius = borderRadius
    ? {
        borderBottomLeftRadius: `${borderRadius}px`,
        borderBottomRightRadius: `${borderRadius}px`,
      }
    : {
        borderBottomLeftRadius: '0px',
        borderBottomRightRadius: '0px',
      };

  const containerStyle = {
    backgroundColor: `${secondaryColor || 'rgb(240, 240, 240)'}`,
    color: `${primaryColor} || rgb(15, 23, 42)`,
    boxShadow: `${shadow || '0px black'}`,
    ...bootomBorderRadius,
  };

  return (
    <>
      <div className="max-h-[1466px] w-full border border-gray-300 p-0 md:p-4">
        <div className="ml-2 mt-2 lg:ml-0 lg:mt-0">
          <Text
            style={TextStyle.BodyBaseNormal}
            value={`Over ${facilities?.length} places within map area`}
            className="text-gray-500"
          />
        </div>
        <div className="mt-3 max-h-[1340px] overflow-auto pt-5">
          {facilities?.map((facility, idx) => {
            return (
              <div
                className="mb-4 border border-gray-300"
                style={radius}
                key={idx}
              >
                <div className="flex flex-wrap justify-start pb-3 pl-4 pt-2 sm:flex-nowrap">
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

                    <div className="flex items-center gap-[3px] overflow-hidden">
                      <facility.address.icon className="shrink-0" />
                      <div className="min-w-0 truncate">
                        <Text
                          style={TextStyle.BodyBaseMedium}
                          value={facility.address.address}
                          className="truncate font-light text-gray-700"
                        />
                      </div>
                    </div>

                    <div className="flex items-center gap-[7px] overflow-hidden !fill-black px-[3px]">
                      <facility.telephone.icon className="shrink-0" />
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
                  className="flex min-h-[200px] flex-col p-4"
                  style={containerStyle}
                >
                  <div>
                    {facility.packages.slice(0, 3).map((unitPackage, idx) => {
                      return (
                        <div
                          className="flex flex-col"
                          key={Math.random() * 999}
                        >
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
        <div className="my-4 flex items-center justify-between">
          <Button
            className="flex h-12 w-12 rotate-[90deg] items-center justify-center border"
            style={styleForSecondaryButton}
          >
            <Text style={TextStyle.BodySmSemibold} value={<ArrowIcon />} />
          </Button>
          <div className="flex gap-2">
            <Button
              className="h-12 w-12 border"
              style={styleForSecondaryButton}
            >
              <Text style={TextStyle.BodyLgSemiBold} value={1} />
            </Button>
          </div>
          <Button
            className="flex h-12 w-12 rotate-[-90deg] items-center justify-center border text-gray-700"
            style={styleForSecondaryButton}
          >
            <Text style={TextStyle.BodySmSemibold} value={<ArrowIcon />} />
          </Button>
        </div>
      </div>
    </>
  );
};

export default FacilitiesPage;
