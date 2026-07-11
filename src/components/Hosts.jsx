import { GoVerified } from "react-icons/go";
import { IoLocationOutline } from "react-icons/io5";
import { FaGraduationCap } from "react-icons/fa";

const avatarColors = [
  "bg-orange-200 text-orange-800",
  "bg-green-200 text-green-800",
  "bg-blue-200 text-blue-800",
  "bg-purple-200 text-purple-800",
  "bg-pink-200 text-pink-800",
  "bg-yellow-200 text-yellow-800",
];

function personColor(name) {
  return avatarColors[name.charCodeAt(0) % avatarColors.length];
}

function Avatar({ name, size = 32 }) {
  return (
    <div
      className={`rounded-full flex items-center justify-center font-medium text-lg ${personColor(
        name,
      )}`}
      style={{ width: size, height: size }}
    >
      {name.charAt(0)}
    </div>
  );
}

const defaultHost = {
  name: "Mirashya Homes",
  reviews: "1,463",
  rating: 4.68,
  yearsHosting: 2,
  bornInThe: "80s",
  school: "NICMAR GOA",
};

const defaultCoHosts = [
  "Sharath",
  "Aman Dev Pahwa",
  "Maria Karen Priyanka",
  "Simran",
  "Pallavi",
  "Sanyukta",
  "Shruti",
  "Amisha",
];

export default function Hosts({
  host = defaultHost,
  coHosts = defaultCoHosts,
  responseRate = 100,
  responseTime = "Responds within an hour",
}) {
  return (
    <div className="max-w-6xl mx-auto px-16 py-12">
      <h2 className="text-xl font-semibold mb-8">Meet your host</h2>

      <div className="flex flex-col md:flex-row gap-16">
        {/* Host card */}
        <div className="flex flex-col">
          <div className="w-90 h-70 rounded-3xl shadow-xl  flex items-center bg-white">
            {/* Left side */}
            <div className="w-52 text-center">
              <div className="relative flex justify-center mb-5">
                <div className="w-20 h-20 rounded-full bg-teal-900 flex items-center justify-center p-4">
                  <span className="text-white text-xs font-medium text-center">
                    MIRASHYA
                    <br />
                    HOMES
                  </span>
                </div>

                <div className="absolute bottom-0 right-12 bg-white rounded-full">
                  <GoVerified className="text-red-500 text-3xl" />
                </div>
              </div>

              <h3 className="text-xl font-medium leading-tight">Mirashya</h3>

              <h3 className="text-xl font-medium leading-tight">Homes</h3>

              <p className="text-gray-600 mt-2">Host</p>
            </div>

            {/* Divider */}
            <div className="h-56 border-l border-gray-200 mx-4"></div>

            {/* Right stats */}
            <div className="flex-1">
              <div className="mb-5">
                <p className="text-lg font-medium">{host.reviews}</p>
                <p className="text-gray-600 text-sm">Reviews</p>
              </div>

              <div className="border-t border-gray-200 mb-5">
                <p className="text-lg font-medium">
                  {host.rating}
                  <span className="text-xs">★</span>
                </p>
                <p className="text-gray-600 text-sm">Rating</p>
              </div>

              <div className="border-t border-gray-200 ">
                <p className="text-lg font-medium">{host.yearsHosting}</p>
                <p className="text-gray-600 text-xs">Years hosting</p>
              </div>
            </div>
          </div>
          <div className="space-y-4 pt-4">
            <div className="flex items-center gap-3 text-gray-800">
              <IoLocationOutline className="text-xl" />
              <span>Born in the {host.bornInThe}</span>
            </div>
            <div className="flex items-center gap-3 text-gray-800">
              <FaGraduationCap className="text-xl" />
              <span>Where I went to school: {host.school}</span>
            </div>
          </div>
        </div>
        {/* Right column */}
        <div className="flex-1">
          <h3 className="text-lg font-semibold mb-6">Co-Hosts</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-y-6 gap-x-4 mb-10">
            {coHosts.map((name) => (
              <div key={name} className="flex items-center gap-3">
                <Avatar name={name} />
                <span className="text-gray-800 text-sm">{name}</span>
              </div>
            ))}
          </div>

          <h3 className="text-xl font-semibold mb-3">Host details</h3>
          <p className="text-gray-600">Response rate: {responseRate}%</p>
          <p className="text-gray-600">{responseTime}</p>
        </div>
      </div>
    </div>
  );
}
