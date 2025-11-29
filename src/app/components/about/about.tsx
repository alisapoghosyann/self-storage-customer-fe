import { Text, TextStyle } from '@/app/elements/typography/text';
import { useDataStore } from '@/store/zustand/data';

const AboutCompany = () => {
  const { primaryColor } = useDataStore();
  return (
    <div className="max-w-screen-3xl">
      <Text
        style={TextStyle.Header2}
        className="mb-4 text-center"
        value={[
          { text: 'Who ', className: 'text-gray-900' },
          { text: 'We Are', style: { color: primaryColor } },
        ]}
      />
      <Text
        style={TextStyle.BodyXlNormal}
        className="text-center text-gray-700"
        value="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. sse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaeLorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris."
      />
    </div>
  );
};

export default AboutCompany;
