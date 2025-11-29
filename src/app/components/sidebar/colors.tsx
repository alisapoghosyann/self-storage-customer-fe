import { Text, TextStyle } from '@/app/elements/typography/text';
import { useFormContext } from 'react-hook-form';
import ColorPicker from '@/app/reusable/colors';

const ColorsSet = () => {
  const methods = useFormContext();
  const { register } = methods;
  return (
    <div className="flex w-full flex-col items-start gap-3">
      <Text
        style={TextStyle.BodyBaseMedium}
        className="mt-3 text-gray-700"
        value="Color Set"
      />

      <ColorPicker
        register={register}
        placeholder="# 111111"
        id="primaryColor"
        label="Primary Color"
      />

      <ColorPicker
        register={register}
        placeholder="# 111111"
        id="secondaryColor"
        label="Secondary Color"
      />

      <ColorPicker
        register={register}
        placeholder="# 111111"
        id="tertinaryColor"
        label="Tertinary Color"
      />
    </div>
  );
};

export default ColorsSet;
