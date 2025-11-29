import { Text, TextStyle } from '@/app/elements/typography/text';
import Accordion from '@/app/reusable/accordion';
import { ACCORDIONDATA } from '@/constants/data';
const FAQ = () => {
  return (
    <div className="flex w-full max-w-[1044px] flex-col items-center">
      <Text
        style={TextStyle.Header2}
        className="mb-8 text-center text-black"
        value="Frequently Asking Questions"
      />
      <Accordion data={ACCORDIONDATA} />
    </div>
  );
};

export default FAQ;
