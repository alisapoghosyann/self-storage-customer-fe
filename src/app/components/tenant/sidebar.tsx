import { Text, TextStyle } from '@/app/elements/typography/text';
import SuggestedUnits from './suggested-units';
import TenantVerify from '@/assets/icons/tenantVerify.svg';
import EmailIcon from '@/assets/icons/mail_dark.svg';
import PhoneIcon from '@/assets/icons/phone.svg';
import LocationIcon from '@/assets/icons/LocationProfile.svg';
import BirthIcon from '@/assets/icons/birthIcon.svg';
import SettingsIcon from '@/assets/icons/settings.svg';
import { useDataStore } from '@/store/zustand/data';
import { twMerge } from 'tailwind-merge';

export default function Sidebar() {
  const { borderRadius, shadow, borderColor, borderWidth } = useDataStore();

  const style = {
    borderRadius: (borderRadius || 0) + 'px',
    ...(borderColor && { borderColor }),
    ...(borderWidth && { borderWidth: `${borderWidth}px` }),
  };
  return (
    <aside className="w-full md:max-w-[264px]">
      <div className="flex items-center">
        <Text
          style={TextStyle.BodyXlBold}
          className=""
          value={[
            {
              text: 'John Doe ',
              className: 'text-gray-900',
            },
            {
              text: ' (36 y/o)',
              className: 'text-gray-400 text-[16px] font-semibold',
            },
          ]}
        />
        <div className="ml-[13px]">
          <TenantVerify />
        </div>
      </div>
      <Text
        style={TextStyle.BodySmNormal}
        className="text-gray-400"
        value="Has been a customer for 3 years"
      />

      <div
        className={twMerge('mb-6 mt-[15px] bg-white p-4', shadow)}
        style={style}
      >
        <Text
          style={TextStyle.BodyBaseSemibold}
          className="text-gray-900"
          value="Complete Your Profile"
        />
        <div className="mt-4 flex items-center">
          <div className="flex h-2 w-full items-center justify-between bg-gray-200">
            <div className="h-2 w-[80%] bg-gray-500" />
          </div>
          <Text
            style={TextStyle.BodyXsSemibold}
            className="ml-[11px] text-gray-500"
            value="80%"
          />
        </div>
      </div>

      <div
        className={twMerge(
          'mb-6 mt-[15px] grid grid-cols-1 flex-wrap gap-y-[17px] bg-white p-4 xs:grid-cols-2 sm:grid-cols-2 md:flex',
          shadow,
        )}
        style={style}
      >
        <div className="flex items-center">
          <EmailIcon />
          <Text
            style={TextStyle.BodySmMedium}
            className="ml-[11px] text-gray-900"
            value="johndoe@example.com"
          />
        </div>
        <div className="flex items-center">
          <PhoneIcon />
          <Text
            style={TextStyle.BodySmMedium}
            className="ml-[11px] text-slate-400"
            value=" + Add Phone Number"
          />
        </div>
        <div className="flex items-center">
          <LocationIcon />
          <Text
            style={TextStyle.BodySmMedium}
            className="ml-[11px] text-slate-400"
            value=" + Add Address"
          />
        </div>
        <div className="flex items-center">
          <BirthIcon />
          <Text
            style={TextStyle.BodySmMedium}
            className="ml-[11px] text-gray-900"
            value="Born 14 March, 2005"
          />
        </div>
      </div>

      <div
        className={twMerge('mb-6 mt-[15px] bg-white p-4', shadow)}
        style={style}
      >
        <div className="flex items-center">
          <SettingsIcon />
          <Text
            style={TextStyle.BodySmMedium}
            className="ml-[11px] text-gray-900"
            value="Settings"
          />
        </div>
      </div>
      <SuggestedUnits />
    </aside>
  );
}
