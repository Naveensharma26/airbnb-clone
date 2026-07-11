import { useRef } from "react";
import {
  MdCleaningServices,
  MdOutlineCheckCircle,
  MdOutlineSearch,
  MdOutlineChatBubbleOutline,
  MdOutlineMap,
  MdOutlineSell,
} from "react-icons/md";
import {
  FaCouch,
  FaHotTubPerson,
  FaBoxOpen,
  FaHandHoldingHeart,
  FaDroplet,
  FaRegCircleCheck,
  FaImage,
} from "react-icons/fa6";

function Wing({ flip }) {
  return (
    <svg
      style={{
        display: "block",
        height: "64px",
        width: "auto",
        transform: flip ? "scaleX(-1)" : "none",
      }}
      viewBox="0 0 20 32"
      fill="black"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M15.4895 25.417L14.8276 24.4547L16.5303 23.6492L17.1923 24.6116L16.3409 25.0143L17.1923 24.6116C18.6638 26.751 17.9509 29.3868 15.5999 30.4989C14.8548 30.8513 14.0005 31.0196 13.1221 30.987L12.8044 30.9752L12.7297 29.2305L13.0474 29.2423C13.5744 29.2618 14.0871 29.1608 14.5341 28.9494C15.9447 28.2821 16.3725 26.7007 15.4895 25.417Z"
        fill="#222222"
      ></path>

      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M8.32441 10.235C10.0819 8.96204 10.9247 7.4878 10.853 5.81232C10.7813 4.13685 9.80929 2.59524 7.93708 1.18749C6.17964 2.46049 5.33678 3.93473 5.40851 5.6102C5.48024 7.28568 6.45221 8.82729 8.32441 10.235Z"
        fill="#F7F7F7"
      ></path>

      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M7.19425 0.489275C7.55718 0.226387 8.10753 0.246818 8.49416 0.537533C10.5385 2.07473 11.7071 3.84975 11.7923 5.84026C11.8775 7.83076 10.8574 9.52453 8.93841 10.9146C8.57548 11.1775 8.02513 11.157 7.6385 10.8663C5.59415 9.32914 4.4256 7.55411 4.34039 5.56361C4.25517 3.57311 5.27521 1.87933 7.19425 0.489275ZM7.92362 2.3684C6.77985 3.38355 6.29788 4.47199 6.3478 5.63813C6.39772 6.80428 6.97457 7.93203 8.20904 9.03547C9.35281 8.02032 9.83478 6.93187 9.78486 5.76573C9.73493 4.59959 9.15809 3.47184 7.92362 2.3684Z"
        fill="#222222"
      ></path>

      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M15.6806 24.0529C14.1314 22.353 12.4326 21.4688 10.5842 21.4001C8.73575 21.3315 7.10737 22.0923 5.69905 23.6824C7.24822 25.3823 8.94702 26.2666 10.7955 26.3352C12.6439 26.4038 14.2723 25.6431 15.6806 24.0529Z"
        fill="#F7F7F7"
      ></path>

      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M4.90529 24.1787C4.60807 23.8526 4.58911 23.4097 4.8593 23.1046C6.38985 21.3765 8.27538 20.4331 10.521 20.5164C12.7666 20.5998 14.7391 21.6864 16.4227 23.5339C16.7199 23.86 16.7389 24.303 16.4687 24.608C14.9381 26.3361 13.0526 27.2795 10.807 27.1962C8.56134 27.1128 6.5889 26.0262 4.90529 24.1787ZM6.98781 23.7198C8.22307 24.8808 9.46778 25.4045 10.7323 25.4515C11.9968 25.4984 13.2005 25.0656 14.3402 23.9928C13.1049 22.8318 11.8602 22.3081 10.5957 22.2611C9.3312 22.2142 8.12744 22.6471 6.98781 23.7198Z"
        fill="#222222"
      ></path>

      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M10.6766 20.7043C10.2137 18.5957 9.16392 17.0928 7.52727 16.1956C5.89062 15.2984 3.99442 15.1864 1.83867 15.8596C2.30157 17.9683 3.35135 19.4712 4.988 20.3684C6.62465 21.2656 8.52085 21.3775 10.6766 20.7043Z"
        fill="#F7F7F7"
      ></path>

      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M0.791956 15.9443C0.703053 15.5393 0.94431 15.1569 1.37329 15.023C3.7337 14.2859 5.9714 14.3695 7.95247 15.4554C9.92449 16.5364 11.1013 18.3139 11.6022 20.5956C11.6911 21.0006 11.4499 21.3829 11.0209 21.5169C8.66048 22.254 6.42277 22.1704 4.4417 21.0844C2.46969 20.0034 1.29285 18.226 0.791956 15.9443ZM2.95349 16.4656C3.43375 17.9951 4.27991 19.007 5.41321 19.6282C6.5306 20.2407 7.84423 20.4286 9.44069 20.0743C8.96043 18.5448 8.11427 17.5329 6.98097 16.9116C5.86358 16.2991 4.54995 16.1113 2.95349 16.4656Z"
        fill="#222222"
      ></path>

      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M7.90911 15.6267C8.65652 13.6743 8.53705 11.9555 7.55072 10.4702C6.56438 8.98484 4.90844 8.03014 2.58291 7.60605C1.8355 9.55846 1.95497 11.2773 2.9413 12.7626C3.92764 14.2479 5.58357 15.2026 7.90911 15.6267Z"
        fill="#F7F7F7"
      ></path>

      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M1.66037 7.28295C1.80927 6.89397 2.26578 6.67525 2.74598 6.76282C5.29848 7.22831 7.26368 8.31371 8.44396 10.0911C9.61955 11.8614 9.70866 13.854 8.89805 15.9715C8.74915 16.3605 8.29264 16.5792 7.81244 16.4916C5.25994 16.0261 3.29474 14.9407 2.11446 13.1634C0.938866 11.393 0.849755 9.40048 1.66037 7.28295ZM3.3385 8.6613C2.94038 10.1267 3.14588 11.3465 3.83454 12.3835C4.51397 13.4067 5.60091 14.1584 7.21992 14.5931C7.61804 13.1278 7.41254 11.9079 6.72388 10.8709C6.04445 9.84774 4.95751 9.09607 3.3385 8.6613Z"
        fill="#222222"
      ></path>
    </svg>
  );
}

const defaultCategories = [
  { label: "Cleanliness", score: 5.0, icon: <MdCleaningServices /> },
  { label: "Accuracy", score: 5.0, icon: <MdOutlineCheckCircle /> },
  { label: "Check-in", score: 5.0, icon: <MdOutlineSearch /> },
  { label: "Communication", score: 5.0, icon: <MdOutlineChatBubbleOutline /> },
  { label: "Location", score: 4.8, icon: <MdOutlineMap /> },
  { label: "Value", score: 4.8, icon: <MdOutlineSell /> },
];

const defaultDistribution = [
  { stars: 5, pct: 92 },
  { stars: 4, pct: 8 },
  { stars: 3, pct: 2 },
  { stars: 2, pct: 1 },
  { stars: 1, pct: 0 },
];

const defaultTags = [
  { label: "Comfort", count: 6, icon: <FaCouch /> },
  { label: "Accuracy", count: 5, icon: <FaRegCircleCheck /> },
  { label: "Hot tub", count: 5, icon: <FaHotTubPerson /> },
  { label: "Condition", count: 4, icon: <FaBoxOpen /> },
  { label: "Hospitality", count: 8, icon: <FaHandHoldingHeart /> },
  { label: "Cleanliness", count: 4, icon: <FaDroplet /> },
  { label: "Amenities", count: 2, icon: <FaBoxOpen /> },
  { label: "Photos", count: 3, icon: <FaImage /> },
];

const defaultReviews = [
  {
    name: "Amit",
    tenure: "2 months on Airbnb",
    date: "October 2025",
    text: "Beautiful apartment, exactly as pictured. The host was quick to respond and check-in was seamless. Would definitely stay here again on our next trip to Goa.",
  },
  {
    name: "Pooja",
    tenure: "1 months on Airbnb",
    date: "April 2026",
    text: "The stay was so aesthetic and clean. It had all the facilities and all of us really liked the place. We were all amazed by the maintenance of the apartment. The best decision was to choose this as our stay👍🏻",
  },
  {
    name: "Aheesh",
    tenure: "3 years on Airbnb",
    date: "September 2025",
    text: "Loved the location and the private jacuzzi was a nice touch. Everything was spotless and the host went out of their way to make sure we were comfortable.",
  },
  {
    name: "Priya",
    tenure: "1 year on Airbnb",
    date: "August 2025",
    text: "Great value for money. Close to the beach and plenty of cafes nearby. The apartment had everything we needed for a relaxed weekend getaway.",
  },
  {
    name: "Rohit",
    tenure: "8 months on Airbnb",
    date: "July 2025",
    text: "Super clean and well maintained. The AC worked great even during the peak of summer. Communication with the host was smooth throughout the stay.",
  },
];

function Avatar({ name }) {
  const colors = [
    "bg-orange-200",
    "bg-green-200",
    "bg-blue-200",
    "bg-purple-200",
  ];
  const color = colors[name.charCodeAt(0) % colors.length];
  return (
    <div
      className={`w-10 h-10 rounded-full ${color} flex items-center justify-center font-semibold text-gray-700`}
    >
      {name.charAt(0)}
    </div>
  );
}

export default function ReviewsComponent({
  rating = 4.95,
  reviewCount = 19,
  categories = defaultCategories,
  distribution = defaultDistribution,
  tags = defaultTags,
  reviews = defaultReviews,
}) {
  const scrollRef = useRef(null);

  return (
    <div className="max-w-6xl mx-auto px-16 py-12 border-t border-gray-200">
      {/* Rating hero */}
      <div className="flex flex-col items-center text-center mb-10">
        <div className="flex items-center gap-4">
          <Wing />
          <span className="text-6xl font-semibold">{rating.toFixed(2)}</span>
          <Wing flip />
        </div>
        <h2 className="text-2xl font-semibold mt-4">Guest favourite</h2>
        <p className="text-gray-600 mt-2 max-w-md">
          This home is a guest favourite based on ratings, reviews and
          reliability
        </p>
        <a href="#" className="underline font-semibold text-sm mt-3">
          How reviews work
        </a>
      </div>

      {/* Rating breakdown */}
      <div className="grid grid-cols-2 md:grid-cols-7 gap-x-8 gap-y-8 pb-4 border-gray-200">
        <div>
          <p className="font-semibold mb-2">Overall rating</p>
          <div className="space-y-1">
            {distribution.map((row) => (
              <div key={row.stars} className="flex items-center gap-2">
                <span className="text-xs text-gray-500 w-2">{row.stars}</span>
                <div className="flex-1 h-1 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gray-800"
                    style={{ width: `${row.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {categories.map((cat) => (
          <div key={cat.label}>
            <p className="font-semibold mb-2">{cat.label}</p>
            <p className="text-lg mb-1">{cat.score.toFixed(1)}</p>
            <div className="text-xl text-gray-700">{cat.icon}</div>
          </div>
        ))}
      </div>

      {/* Tag pills */}
      <div className="relative py-4  border-gray-200">
        <div
          ref={scrollRef}
          className="flex gap-3 overflow-x-auto no-scrollbar"
        >
          {tags.map((tag) => (
            <button
              key={tag.label}
              className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-full whitespace-nowrap hover:border-gray-800 transition"
            >
              <span className="text-base">{tag.icon}</span>
              <span className="text-sm font-medium">{tag.label}</span>
              <span className="text-sm text-gray-500">{tag.count}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Review cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8 pt-10">
        {reviews.map((review, i) => (
          <div key={i} className="flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <Avatar name={review.name} />
              <div>
                <p className="font-semibold text-sm">{review.name}</p>
                <p className="text-xs text-gray-500">{review.tenure}</p>
              </div>
            </div>
            <p className="text-sm text-gray-500">{review.date}</p>
            <p className="text-gray-700 text-sm leading-relaxed">
              {review.text}
            </p>
          </div>
        ))}
      </div>

      <button className="mt-10 px-5 py-3 border border-black rounded-lg font-semibold hover:bg-gray-100 transition cursor-pointer">
        Show all {reviewCount} reviews
      </button>
    </div>
  );
}
