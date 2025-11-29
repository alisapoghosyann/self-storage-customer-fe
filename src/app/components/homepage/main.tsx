import Hero from '@/app/reusable/hero';
import Content from './content';
const Main = () => {
  return (
    <>
      <Hero
        isShown={true}
        title="Lorem ipsum dolor sit amet, consectetur adipiscing elit."
        subtitle="Lorem ipsum dolor sit amet, consectetur adipiscing elit."
        href="/dashboard/location"
      />
      <Content />
    </>
  );
};

export default Main;
