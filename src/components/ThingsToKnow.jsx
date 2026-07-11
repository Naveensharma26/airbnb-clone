import { FiCalendar } from "react-icons/fi";
import { IoKeyOutline } from "react-icons/io5";
import { PiShieldLight } from "react-icons/pi";

const defaultCancellation = {
  icon: <FiCalendar />,
  title: "Cancellation policy",
  lines: [
    "Free cancellation before 17 October. Cancel before check-in on 18 October for a partial refund.",
    "Review this host's full policy for details.",
  ],
};

const defaultHouseRules = {
  icon: <IoKeyOutline />,
  title: "House rules",
  lines: [
    "Check-in after 2:00 pm",
    "Checkout before 11:00 am",
    "3 guests maximum",
  ],
};

const defaultSafety = {
  icon: <PiShieldLight />,
  title: "Safety & property",
  lines: [
    "Carbon monoxide alarm not reported",
    "Smoke alarm not reported",
    "Exterior security cameras on property",
  ],
};

function Column({ icon, title, lines }) {
  return (
    <div>
      <div className="text-2xl mb-4">{icon}</div>
      <h3 className="font-semibold text-md mb-4">{title}</h3>
      <div className="space-y-3 mb-4">
        {lines.map((line, i) => (
          <p key={i} className="text-gray-800 leading-snug text-sm">
            {line}
          </p>
        ))}
      </div>
      <button className="underline font-semibold text-sm cursor-pointer">Learn more</button>
    </div>
  );
}

export default function ThingsToKnow({
  cancellation = defaultCancellation,
  houseRules = defaultHouseRules,
  safety = defaultSafety,
}) {
  return (
    <div className="max-w-6xl mx-auto px-16 py-12 border-t border-gray-200">
      <h2 className="text-xl font-semibold mb-4">Things to know</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-x-12 gap-y-10">
        <Column
          icon={cancellation.icon}
          title={cancellation.title}
          lines={cancellation.lines}
        />
        <Column
          icon={houseRules.icon}
          title={houseRules.title}
          lines={houseRules.lines}
        />
        <Column icon={safety.icon} title={safety.title} lines={safety.lines} />
      </div>
    </div>
  );
}
