import { useGetFacilities } from '@/api/indexed-db/facilities';
import { useInsurancesLazy } from '@/api/insurance/lazy';
import RadioButton from '@/app/elements/radio/radio';
import SelectWrapper from '@/app/elements/select/select';
import { useEffect } from 'react';
import { Controller, useFormContext } from 'react-hook-form';

const Insurance = () => {
  const {
    setValue,
    getValues,
    register,
    watch,
    control,
    formState: { errors },
  } = useFormContext();

  const selectedInsurance = getValues('insuranceCompany');
  const selectedInsuranceTier = getValues('insuranceTier');
  const { data: facilities } = useGetFacilities() || [];
  const facility = facilities?.flatMap(({ name }) => name) || [];
  const { data } = useInsurancesLazy({
    pageSize: 10,
    facility,
  });

  const insuranceCompaniesOptions = data?.pages.flatMap((page) => page.data);
  const insuranceCompanies = insuranceCompaniesOptions?.map((company) => ({
    value: company.id,
    label: company.name,
  }));

  const defaultTiers = [
    {
      id: 'decline',
      coverageAmount: 0,
      premiumAmount: 0,
      label: 'Decline Tenant Protection Insurance',
    },
    {
      id: 'external',
      coverageAmount: 0,
      premiumAmount: 0,
      label: 'Tenant has External Insurance',
    },
  ];

  const selectedInsuranceTiers = selectedInsurance
    ? [
        ...(insuranceCompaniesOptions
          ?.find((item) => item.id === selectedInsurance.value)
          ?.insuranceCompanyTiers.map((tier) => {
            return {
              ...tier,
              label: `$${tier.coverageAmount} Coverage / $${tier.premiumAmount} Premium`,
            };
          }) || []),
        ...defaultTiers,
      ]
    : defaultTiers;

  useEffect(() => {
    setValue(
      'selectedInsuranceTierValue',
      selectedInsuranceTiers.find(
        (item) => String(item.id) === selectedInsuranceTier,
      ),
    );
  }, [selectedInsuranceTier]);

  return (
    <div className="flex w-full flex-col gap-2">
      <Controller
        {...register('insuranceCompany')}
        control={control}
        render={({ field }) => (
          <SelectWrapper
            {...field}
            control={control}
            isClearable={false}
            closeMenuOnSelect={true}
            options={insuranceCompanies}
            placeholder="Select Insurance Company"
            controlClassname="py-0 !min-h-[56.18px] bg-white"
            label="Insurance Company"
            isRequired
            hasMore={true}
            isLoading={false}
            error={errors.insuranceCompanies?.message as string}
          />
        )}
      />
      {selectedInsurance && (
        <div>
          <span className="text-sm/[22.4px] font-medium text-gray-600">
            {selectedInsurance ? (
              <span>Insurance</span>
            ) : (
              <span>Select the Tire</span>
            )}{' '}
            <span className="text-red-600">*</span>
          </span>
          <div>
            {selectedInsuranceTiers?.map((tier) => (
              <div
                key={tier.id}
                className="flex items-center space-x-3 border-b-[1px] border-b-gray-150 py-4 last:border-none"
              >
                <RadioButton
                  id={`tier.${tier.id}`}
                  active={watch('insuranceTier') === String(tier.id)}
                  onClick={() => setValue('insuranceTier', tier.id)}
                />
                <label htmlFor={`tier.${tier.id}`} className="cursor-pointer">
                  {tier.coverageAmount === 0 ? (
                    <span className="text-gray-600">{tier.label}</span>
                  ) : (
                    <>
                      <span className="text-gray-600">
                        {tier.coverageAmount} Coverage /
                      </span>{' '}
                      <span className="text-gray-400">
                        {tier.premiumAmount} Premium
                      </span>
                    </>
                  )}
                </label>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Insurance;
