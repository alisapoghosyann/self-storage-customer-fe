'use client';
import Button from '@/app/elements/button/button';
import { Text, TextStyle } from '@/app/elements/typography/text';
import { useDataStore } from '@/store/zustand/data';
import React from 'react';
import { useGetPackages } from '@/api/packages';
import { UnitPackage } from '@/types/data-types/packages';
import Link from 'next/link';

const StoragePackages = ({
  facilityIdFromParams,
}: {
  facilityIdFromParams: number;
}) => {
  const { borderRadius, primaryColor, shadow, secondaryColor } = useDataStore();

  const { data: packagesData } = useGetPackages([facilityIdFromParams]);

  const groupedPackagesByFacility = packagesData?.data?.reduce(
    (accum, elem) => {
      if (!accum[elem.facilityId]) accum[elem.facilityId] = [];
      accum[elem.facilityId]?.push(elem);

      return accum;
    },
    {} as Record<number, UnitPackage[]>,
  );

  const containerStyle = {
    backgroundColor: `${secondaryColor || 'rgb(240, 240, 240)'}`,
    color: `${primaryColor} || rgb(15, 23, 42)`,
    boxShadow: `${shadow || '0px black'}`,
  };

  const radius = borderRadius
    ? { borderRadius: `${borderRadius}px` }
    : { borderRadius: '0px' };

  const styleForSecondaryButton = {
    ...radius,
    borderColor: `${primaryColor}` || 'gray',
    color: `${primaryColor}` || 'gray',
    backgroundColor: 'white',
  };

  return (
    <div className="flex min-h-[200px] flex-col">
      <div>
        <Text
          style={TextStyle.BodyXlBold}
          value={'Storage Packages'}
          className="text-gray-900"
        />
        {groupedPackagesByFacility?.[facilityIdFromParams]?.map(
          (unitPackage, idx) => (
            <div key={idx} className="mt-4 p-4" style={containerStyle}>
              <Text
                style={TextStyle.BodyBaseSemibold}
                value={`Storage Package Name | ${unitPackage.name}`}
                className="mb-2 text-gray-900"
              />

              <table className="mb-4 w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-gray-300">
                    <th className="py-2 pr-4">
                      <Text
                        style={TextStyle.BodySmNormal}
                        value="Type Name"
                        className="text-gray-900"
                      />
                    </th>
                    <th className="py-2 pr-4">
                      <Text
                        style={TextStyle.BodySmNormal}
                        value="Features"
                        className="text-gray-900"
                      />
                    </th>
                    <th className="py-2 pr-4">
                      <Text
                        style={TextStyle.BodySmNormal}
                        value="Price"
                        className="text-gray-900"
                      />
                    </th>
                    <th className="py-2 pr-4"></th>
                  </tr>
                </thead>
                <tbody>
                  {unitPackage.packageTypes.map((pkgType, i) => {
                    const price =
                      pkgType.exampleUnit?.pricingGroup?.pricing?.find(
                        (p) =>
                          p.pricingPeriod === 'Monthly' &&
                          p.pricingPlatform === 'Web',
                      )?.price ||
                      pkgType.exampleUnit?.pricingGroup?.basePrice ||
                      '0';

                    const features =
                      pkgType.exampleUnit?.filters?.map((f) => f.option.name) ||
                      [];

                    return (
                      <tr key={i} className="border-b border-gray-300">
                        <td className="py-2 pr-4">
                          <Text
                            style={TextStyle.BodyBaseMedium}
                            value={pkgType.name}
                            className="text-gray-900"
                          />
                        </td>
                        <td className="py-2 pr-4">
                          <Text
                            style={TextStyle.BodyBaseNormal}
                            value={`${features.length > 50 ? '50+' : features.length} ${
                              features.length === 1 ? 'Feature' : 'Features'
                            }`}
                            className="text-gray-900"
                          />
                        </td>
                        <td className="py-2 pr-4">
                          <Text
                            style={TextStyle.BodyBaseMedium}
                            value={`$${parseFloat(price).toFixed(2)}`}
                            className="text-gray-900"
                          />
                        </td>
                        <td className="py-2 pr-4">
                          <Link href={`/dashboard/reservation/${pkgType.id}`}>
                            <Button
                              className="border px-3 py-2"
                              style={styleForSecondaryButton}
                            >
                              <Text
                                style={TextStyle.BodyBaseNormal}
                                value="Select"
                              />
                            </Button>
                          </Link>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>

              <Link href={`/dashboard/package-detail/${unitPackage.id}`}>
                <Button
                  className="w-full border px-3 py-2"
                  style={styleForSecondaryButton}
                >
                  <Text style={TextStyle.BodyBaseNormal} value="View Details" />
                </Button>
              </Link>
            </div>
          ),
        )}
      </div>
    </div>
  );
};

export default StoragePackages;
