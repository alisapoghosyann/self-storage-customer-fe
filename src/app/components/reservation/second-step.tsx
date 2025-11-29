import Contact from './contact';
import LienHolders from './holders';
import StoredVehicles from './vehicles';

const SecondStep = () => {
  return (
    <div className="flex w-full flex-col gap-7 md:gap-8 xl:flex-row">
      <div className="flex w-full flex-col items-end gap-3">
        <Contact />
        <LienHolders />
        <StoredVehicles />
      </div>
    </div>
  );
};
export default SecondStep;
