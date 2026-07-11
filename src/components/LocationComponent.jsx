import map from "../assets/map.png";
function LocationComponent() {
  return (
    <div className="max-w-6xl mx-auto px-16 py-4  flex flex-col gap-4 border-t border-gray-200">
      <h1 className="text-xl font-semibold ">Where you'll be </h1>
      <h1>Candolim, Goa, India</h1>
      <img src={map} alt="Map" />
      <p className="text-sm">Exact location will be provided after booking.</p>
      <h2 className="text-xl font-semibold">Neighbourhood highlights</h2>
      <p>
        Located in the heart of Candolim, Amor de Goa offers a peaceful stay
        with easy access to beaches, cafés, and popular attractions.
      </p>
      <span className="underline font-semibold">Show more</span>
    </div>
  );
}

export default LocationComponent;
