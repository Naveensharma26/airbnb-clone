import { useRef } from "react";
import { IoChevronBack, IoChevronForward } from "react-icons/io5";
import { FaStar } from "react-icons/fa6";

// Assets
import image_1012 from "../assets/image-1012.jpeg";
import image_1011 from "../assets/image-1011.jpeg";
import image_1010 from "../assets/image-1010.jpeg";
import image_1009 from "../assets/image-1009.jpeg";
import image_1008 from "../assets/image-1008.jpeg";
import image_1007 from "../assets/image-1007.jpeg";
import image_1006 from "../assets/image-1006.jpeg";

const defaultListings = [
  {
    title: "Beautiful Studio with a view to die for",
    price: 23600,
    rating: 4.91,
    image: image_1012,
  },
  {
    title: "NAQAB - 1bhk with private pool",
    price: 42218,
    rating: 4.95,
    image: image_1011,
  },
  {
    title: "Greentique Luxury Flat with plunge pool, Calangute",
    price: 44506,
    rating: 4.94,
    image: image_1010,
  },
  {
    title: "The Tropical Studio | 5 mins to Beach",
    price: 22824,
    rating: 4.96,
    image: image_1009,
  },
  {
    title: "Luxury Casa Bella 1BHK with plunge pool, Calangute",
    price: 39942,
    rating: 4.95,
    image: image_1008,
  },
  {
    title: "Sunny Nest with Garden View",
    price: 27850,
    rating: 4.92,
    image: image_1007,
  },
  {
    title: "Cozy Loft near Candolim Beach",
    price: 31200,
    rating: 4.89,
    image: image_1006,
  },
];

function ListingCard({ listing }) {
  return (
    <div className="flex flex-col cursor-pointer group w-full">
      <div className="aspect-square w-full rounded-xl overflow-hidden mb-3">
        <img
          src={listing.image}
          alt={listing.title}
          className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
        />
      </div>
      <p className="font-semibold text-gray-900 leading-snug line-clamp-2 text-sm">
        {listing.title}
      </p>
      <div className="flex items-center gap-2 text-gray-800 mt-1 text-sm">
        <span>₹{listing.price.toLocaleString("en-IN")}</span>
        <span className="flex items-center gap-1">
          <FaStar className="text-xs" />
          {listing.rating}
        </span>
      </div>
    </div>
  );
}

export default function MoreStays({ listings = defaultListings }) {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      // Scrolls 80% of the visible container width
      const scrollAmount = scrollRef.current.offsetWidth * 0.8;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-6 md:px-16 py-12 border-t border-gray-200">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-semibold">More stays nearby</h2>
        <div className="flex items-center gap-3">
          <button
            onClick={() => scroll("left")}
            className="w-9 h-9 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition active:scale-95"
            aria-label="Previous"
          >
            <IoChevronBack />
          </button>
          <button
            onClick={() => scroll("right")}
            className="w-9 h-9 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition active:scale-95"
            aria-label="Next"
          >
            <IoChevronForward />
          </button>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto scroll-smooth snap-x pb-4 flex-nowrap" // Added flex-nowrap
        style={{
          scrollbarWidth: "none",
          msOverflowStyle: "none",
        }}
      >
        {listings.map((listing, i) => (
          <div
            key={i}
            className="shrink-0 snap-start"
            style={{ width: "calc(20% - 19.2px)" }}
          >
            <ListingCard listing={listing} />
          </div>
        ))}
      </div>
    </div>
  );
}
