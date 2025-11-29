'use client';
import TextField from '@/app/elements/input/input';
import { useDataStore } from '@/store/zustand/data';
import { useFormContext } from 'react-hook-form';

const VehiclesForm = ({ index }: { index: number }) => {
  const methods = useFormContext();
  const {
    formState: { errors },
    register,
  } = methods;

  const { borderRadius } = useDataStore();

  const radius = borderRadius
    ? { borderRadius: `${borderRadius}px` }
    : { borderRadius: '0px' };

  const style = {
    ...radius,
  };

  const fieldPrefix = `vehicle[${index}]`;
  return (
    <div className="grid grid-cols-2 gap-4">
      <TextField
        id="make"
        label="Make"
        isRequired
        error={
          Array.isArray(errors?.vehicle) && errors.vehicle[index]?.make?.message
            ? errors.vehicle[index].make.message
            : undefined
        }
        placeholder="Make"
        style={style}
        {...register(`${fieldPrefix}.make`)}
      />
      <TextField
        id="Model"
        label="Model"
        isRequired
        error={
          Array.isArray(errors?.vehicle) &&
          errors.vehicle[index]?.model?.message
            ? errors.vehicle[index].model.message
            : undefined
        }
        placeholder="Model"
        style={style}
        {...register(`${fieldPrefix}.model`)}
      />
      <TextField
        id="vin"
        label="Vin"
        placeholder="Vin"
        style={style}
        {...register(`${fieldPrefix}.vin`)}
      />
      <TextField
        id="licensePlateNumber"
        label="License Plate Number"
        placeholder="License Plate Number"
        style={style}
        {...register(`${fieldPrefix}.licensePlateNumber`)}
      />
      <TextField
        id="licensePlateState"
        label="License Plate State"
        placeholder="License Plate State"
        style={style}
        {...register(`${fieldPrefix}.licensePlateState`)}
      />
      <TextField
        id="description"
        label="Description"
        placeholder="Description"
        style={style}
        {...register(`${fieldPrefix}.description`)}
      />
    </div>
  );
};

export default VehiclesForm;
