import { Text, TextStyle } from '@/app/elements/typography/text';
import { CHOOSEUSDATA } from '@/constants/data';
import { useDataStore } from '@/store/zustand/data';

const ChooseUs = () => {
  const { primaryColor } = useDataStore();

  return (
    <div className="flex w-full flex-col items-center">
      <Text
        style={TextStyle.Header2}
        value={[
          { text: 'Why ', className: 'text-gray-900' },
          { text: 'Choose Us?', style: { color: primaryColor } },
        ]}
        className="mb-10 text-center"
      />

      <div className="grid w-full max-w-screen-3xl grid-cols-1 justify-between gap-10 md:grid-cols-2 lg:grid-cols-3 lg:gap-24">
        {CHOOSEUSDATA.map(({ Icon, title, subtitle }, index) => (
          <div
            key={index}
            className="flex w-full flex-col items-center justify-center gap-4 lg:max-w-80 xl:max-w-full"
          >
            <div style={{ color: primaryColor }}>
              <Icon />
            </div>
            <div>
              <Text
                style={TextStyle.BodyLgSemiBold}
                className="text-center text-gray-900"
                value={title}
              />
              <Text
                style={TextStyle.BodyLgNormal}
                className="text-center text-gray-900"
                value={subtitle}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ChooseUs;
