import { IoClose } from "react-icons/io5";
import * as Fa6 from "react-icons/fa6";
import * as Md from "react-icons/md";
import * as Gi from "react-icons/gi";
import { LiaHotTubSolid } from "react-icons/lia";

const amenitiesData = [
  {
    category: "Bathroom",
    items: [
      { name: "Hairdryer", icon: <Fa6.FaWind /> },
      { name: "Cleaning products", icon: <Md.MdCleaningServices /> },
      { name: "Shampoo", icon: <Gi.GiSoapExperiment /> },
      { name: "Hot water", icon: <Fa6.FaFaucetDrip /> },
      { name: "Shower gel", icon: <Md.MdSoap /> },
    ],
  },
  {
    category: "Bedroom and laundry",
    items: [
      { name: "Washing machine", icon: <Md.MdLocalLaundryService /> },
      { name: "Hangers", icon: <Gi.GiClothes /> },
      { name: "Bed linen", icon: <Md.MdBed /> },
      { name: "Room-darkening blinds", icon: <Md.MdBlinds /> },
      { name: "Iron", icon: <Md.MdIron /> },
      { name: "Clothes storage", icon: <Md.MdShelves /> },
      { name: "Cot", icon: <Fa6.FaBaby /> },
    ],
  },
  { category: "Entertainment", items: [{ name: "TV", icon: <Fa6.FaTv /> }] },
  { category: "Family", items: [{ name: "Cot", icon: <Fa6.FaBaby /> }] },
  {
    category: "Heating and cooling",
    items: [
      { name: "Air conditioning", icon: <Md.MdAcUnit /> },
      { name: "Ceiling fan", icon: <Fa6.FaFan /> },
    ],
  },
  {
    category: "Home safety",
    items: [
      { name: "Exterior security cameras on property", icon: <Fa6.FaVideo /> },
      { name: "Carbon monoxide alarm", icon: <Md.MdWarningAmber /> },
      { name: "Smoke alarm", icon: <Fa6.FaFire /> },
    ],
  },
  {
    category: "Internet and office",
    items: [
      { name: "Wifi", icon: <Fa6.FaWifi /> },
      { name: "Dedicated workspace", icon: <Fa6.FaLaptop /> },
    ],
  },
  {
    category: "Kitchen and dining",
    items: [
      { name: "Kitchen", icon: <Fa6.FaKitchenSet /> },
      { name: "Fridge", icon: <Md.MdKitchen /> },
      { name: "Freezer", icon: <Gi.GiIceCube /> },
      { name: "Microwave", icon: <Md.MdMicrowave /> },
      { name: "Cooking basics", icon: <Fa6.FaUtensils /> },
      { name: "Crockery and cutlery", icon: <Fa6.FaBowlFood /> },
      { name: "Kettle", icon: <Gi.GiTeapot /> },
      { name: "Coffee", icon: <Fa6.FaMugHot /> },
      { name: "Wine glasses", icon: <Fa6.FaWineGlass /> },
      { name: "Toaster", icon: <Gi.GiToaster /> },
      { name: "Blender", icon: <Gi.GiBlender /> },
      { name: "Cooker", icon: <Gi.GiCookingPot /> },
    ],
  },
  {
    category: "Location features",
    items: [{ name: "Private entrance", icon: <Md.MdDoorFront /> }],
  },
  {
    category: "Outdoor",
    items: [
      { name: "Patio or balcony", icon: <Md.MdDeck /> },
      { name: "Outdoor dining area", icon: <Fa6.FaUmbrellaBeach /> },
    ],
  },
  {
    category: "Parking and facilities",
    items: [
      { name: "Free parking on premises", icon: <Fa6.FaCar /> },
      { name: "Pool", icon: <Fa6.FaWaterLadder /> },
      { name: "Hot tub", icon: <LiaHotTubSolid /> },
      { name: "Gym", icon: <Fa6.FaDumbbell /> },
    ],
  },
  {
    category: "Services",
    items: [
      { name: "Pets allowed", icon: <Fa6.FaDog /> },
      {
        name: "Cleaning available during stay",
        icon: <Md.MdCleaningServices />,
      },
      { name: "Long-term stays allowed", icon: <Fa6.FaCalendarDays /> },
      { name: "Self check-in", icon: <Md.MdKey /> },
    ],
  },
];

export default function AmenitiesModal({ onClose }) {
  return (
    <div
      className="fixed inset-0 bg-black/50 z-100 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl w-full max-w-2xl max-h-[85vh] overflow-y-auto relative shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 bg-white p-4 border-gray-200 z-10">
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition"
          >
            <IoClose size={24} />
          </button>
        </div>

        <div className="px-6 pb-8 pt-2">
          <h2 className="text-2xl font-semibold mb-6">
            What this place offers
          </h2>

          {amenitiesData.map((cat, idx) => (
            <div key={idx} className="mb-8">
              <h3 className="text-lg font-semibold mb-4">{cat.category}</h3>
              <div className="space-y-3">
                {cat.items.map((item, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-4 text-gray-800 py-1.5 border-b border-gray-100"
                  >
                    <span className="text-xl text-black">{item.icon}</span>
                    <span>{item.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
