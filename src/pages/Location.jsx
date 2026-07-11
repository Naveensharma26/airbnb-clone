import Hosts from "../components/Hosts";
import LocationComponent from "../components/LocationComponent";
import ThingsToKnow from "../components/ThingsToKnow";
import MoreStays from "../components/MoreStays";

function Location() {
  return (
    <section id="location">
      <LocationComponent />
      <Hosts />
      <ThingsToKnow />
      <MoreStays />
    </section>
  );
}

export default Location;
