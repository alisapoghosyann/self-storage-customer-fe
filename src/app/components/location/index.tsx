import LocationHeader from './header';
import MapPage from './map';
import FacilitiesPage from './facilities';

const LocationPage = () => {
  return (
    <div className="min-h-screen w-full p-0 lg:p-[90px]">
      <LocationHeader />
      <div className="mt-6 flex flex-wrap-reverse justify-center lg:flex-nowrap">
        <div className="w-full lg:w-1/2">
          <FacilitiesPage />
        </div>

        <div className="w-full lg:w-1/2">
          <div className="sticky top-[100px] h-screen">
            <MapPage />
          </div>
        </div>
      </div>
    </div>
  );
};

export default LocationPage;
