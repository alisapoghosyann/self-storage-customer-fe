import { Text, TextStyle } from '@/app/elements/typography/text';

const LocationHeader = () => {
  return (
    <div className="ml-4 mt-4 lg:ml-0 lg:mt-0">
      <Text style={TextStyle.Header2} value={'Find Storage Near You'} />
      <Text
        style={TextStyle.BodyBaseNormal}
        value={'Lorem ipsum dolor sit amet, consectetur adipiscing elit.'}
        className="text-gray-500"
      />
    </div>
  );
};

export default LocationHeader;
