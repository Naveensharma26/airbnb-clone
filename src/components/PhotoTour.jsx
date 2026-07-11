import { useState, useRef } from "react";
import {
  MdOutlineFileUpload,
  MdClose,
  MdChevronLeft,
  MdChevronRight,
} from "react-icons/md";
import { CiHeart } from "react-icons/ci";
import { IoIosArrowBack } from "react-icons/io";
import { TbGridDots } from "react-icons/tb";

// Image Imports
import image1001 from "../assets/image-1001.jpeg";
import image1002 from "../assets/image-1002.jpeg";
import image1003 from "../assets/image-1003.jpeg";
import image1004 from "../assets/image-1004.jpeg";
import image1005 from "../assets/image-1005.jpeg";
import image1006 from "../assets/image-1006.jpeg";
import image1007 from "../assets/image-1007.jpeg";
import image1008 from "../assets/image-1008.jpeg";
import image1009 from "../assets/image-1009.jpeg";
import image1010 from "../assets/image-1010.jpeg";
import image1011 from "../assets/image-1011.jpeg";
import image1012 from "../assets/image-1012.jpeg";
import image1013 from "../assets/image-1013.jpeg";
import image1014 from "../assets/image-1014.jpeg";
import image1015 from "../assets/image-1015.jpeg";
import image1016 from "../assets/image-1016.jpeg";
import image1017 from "../assets/image-1017.jpeg";
import image1018 from "../assets/image-1018.jpeg";
import image1019 from "../assets/image-1019.jpeg";
import image1020 from "../assets/image-1020.jpeg";
import image1021 from "../assets/image-1021.jpeg";
import image1022 from "../assets/image-1022.jpeg";
import image1023 from "../assets/image-1023.jpeg";
import image1024 from "../assets/image-1024.jpeg";
import image1025 from "../assets/image-1025.jpeg";
import image1026 from "../assets/image-1026.jpeg";
import image1027 from "../assets/image-1027.jpeg";
import image1028 from "../assets/image-1028.jpeg";
import image1029 from "../assets/image-1029.jpeg";
import image1030 from "../assets/image-1030.jpeg";
import image1031 from "../assets/image-1031.jpeg";
import image1032 from "../assets/image-1032.jpeg";
import image1033 from "../assets/image-1033.jpeg";
import image1034 from "../assets/image-1034.jpeg";
import image1035 from "../assets/image-1035.jpeg";
import image1036 from "../assets/image-1036.jpeg";
import image1037 from "../assets/image-1037.jpeg";
import image1038 from "../assets/image-1038.jpeg";
import image1039 from "../assets/image-1039.jpeg";
import image1040 from "../assets/image-1040.jpeg";
import image1041 from "../assets/image-1041.jpeg";
import image1042 from "../assets/image-1042.jpeg";
import { useNavigate } from "react-router-dom";

const galleryImages = [
  image1001,
  image1002,
  image1003,
  image1004,
  image1005,
  image1006,
  image1007,
  image1008,
  image1009,
  image1010,
  image1011,
  image1012,
  image1013,
  image1014,
  image1015,
  image1016,
  image1017,
  image1018,
  image1019,
  image1020,
  image1021,
  image1022,
  image1023,
  image1024,
  image1025,
  image1026,
  image1027,
  image1028,
  image1029,
  image1030,
  image1031,
  image1032,
  image1033,
  image1034,
  image1035,
  image1036,
  image1037,
  image1038,
  image1039,
  image1040,
  image1041,
  image1042,
];

const TOUR_DATA = [
  {
    id: "living-1",
    title: "Living room 1",
    description: "Sofa · Air conditioning · Ceiling fan · TV",
    images: galleryImages.slice(0, 3),
  },
  {
    id: "living-2",
    title: "Living room 2",
    description: "Ceiling fan · Hot tub",
    images: galleryImages.slice(3, 9),
  },
  {
    id: "kitchen",
    title: "full Kitchen",
    description:
      "Freezer · Fridge · Blender · Cooker · Cooking basics · Kettle · Microwave · Toaster · Wine glasses · Coffee · Crockery and cutlery",
    images: galleryImages.slice(9, 11),
  },
  {
    id: "bedroom",
    title: "Bedroom",
    description:
      "Double bed · Air conditioning · Bed linen · Ceiling fan · Clothes storage · Cot · Hangers · Iron · Room-darkening blinds · Cleaning available during stay · Cleaning products · Long-term stays allowed · Private entrance · Wifi",
    images: galleryImages.slice(11, 17),
  },
  {
    id: "bathroom",
    title: "Full bathroom",
    description: "Hairdryer · Hot water · Shampoo · Shower gel",
    images: galleryImages.slice(17, 18),
  },
  {
    id: "gym",
    title: "Gym",
    description: "Air conditioning · Gym · Exercise equipment · Ceiling fan",
    images: galleryImages.slice(18, 23),
  },
  {
    id: "exterior",
    title: "Exterior",
    description: "",
    images: galleryImages.slice(23, 29),
  },
  {
    id: "pool",
    title: "Pool",
    description: "Pool",
    images: galleryImages.slice(29, 32),
  },
  {
    id: "additional",
    title: "Additional Photos",
    description: "Pool",
    images: galleryImages.slice(32, 42),
  },
];

const ALL_IMAGES = TOUR_DATA.flatMap((section) => section.images);

function PhotoTour({ onBack }) {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const sectionRefs = useRef({});

  // Helper to get title based on current image index
  const getCurrentTitle = () => {
    let count = 0;
    for (const section of TOUR_DATA) {
      if (selectedIndex < count + section.images.length) {
        return section.title;
      }
      count += section.images.length;
    }
    return "Photo tour";
  };

  const scrollToSection = (id) => {
    sectionRefs.current[id]?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const openModal = (index) => setSelectedIndex(index);
  const closeModal = () => setSelectedIndex(null);

  const nextImage = (e) => {
    e.stopPropagation();
    setSelectedIndex((prev) => (prev + 1) % ALL_IMAGES.length);
  };

  const prevImage = (e) => {
    e.stopPropagation();
    setSelectedIndex(
      (prev) => (prev - 1 + ALL_IMAGES.length) % ALL_IMAGES.length,
    );
  };

  const navigate = useNavigate();

  return (
    <div className="max-w-5xl mx-auto pb-20">
      {/* Header */}
      <header className="sticky top-0 bg-white z-10 flex items-center justify-between py-5 px-4">
        <button
          onClick={onBack}
          className="p-2 rounded-full hover:bg-gray-100 transition"
        >
          <IoIosArrowBack
            size={20}
            onClick={() => {
              navigate("/");
            }}
          />
        </button>
        <h1 className="text-lg font-semibold">Photo tour</h1>
        <div className="flex items-center gap-2">
          <button className="p-2 rounded-full hover:bg-gray-100">
            <MdOutlineFileUpload size={20} />
          </button>
          <button className="p-2 rounded-full hover:bg-gray-100">
            <CiHeart size={20} />
          </button>
        </div>
      </header>

      {/* Grid rendering remains same */}
      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 gap-4 px-4 pt-6">
        {TOUR_DATA.map((section) => (
          <button
            key={section.id}
            onClick={() => scrollToSection(section.id)}
            className="text-left group"
          >
            <div className="aspect-square w-full rounded-xl overflow-hidden bg-gray-100">
              <img
                src={section.images[0]}
                alt={section.title}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
              />
            </div>
            <p className="mt-2 text-xs text-gray-700 truncate">
              {section.title}
            </p>
          </button>
        ))}
      </div>

      <div className="mt-10">
        {TOUR_DATA.map((section) => (
          <section
            key={section.id}
            ref={(el) => (sectionRefs.current[section.id] = el)}
            className="px-4 pt-20"
          >
            <div className="grid md:grid-cols-2 gap-12 items-start">
              <div>
                <h2 className="text-3xl font-bold mb-2">{section.title}</h2>
                <p className="text-gray-600">{section.description}</p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {section.images.map((img, idx) => {
                  let runningCount = 0;
                  for (let i = 0; i < TOUR_DATA.indexOf(section); i++)
                    runningCount += TOUR_DATA[i].images.length;

                  return (
                    <img
                      key={idx}
                      src={img}
                      onClick={() => openModal(runningCount + idx)}
                      className={`${idx === 0 ? "col-span-2 h-87.5" : "h-40"} w-full rounded-2xl object-cover cursor-pointer hover:opacity-90 transition`}
                      alt={section.title}
                    />
                  );
                })}
              </div>
            </div>
          </section>
        ))}
      </div>

      {/* Lightbox Modal */}
      {selectedIndex !== null && (
        <div className="fixed inset-0 z-50 bg-white flex flex-col">
          <div className="flex items-center justify-between p-6">
            <button onClick={closeModal} className="p-2">
              <TbGridDots size={24} />
            </button>
            <span className="font-medium text-lg">{getCurrentTitle()}</span>
            <div className="flex items-center gap-4">
              <span>
                {selectedIndex + 1} / {ALL_IMAGES.length}
              </span>
              <button onClick={closeModal} className="p-2">
                <MdClose size={24} />
              </button>
            </div>
          </div>

          <div className="flex-1 flex items-center justify-center relative px-10">
            <button
              onClick={prevImage}
              className="absolute left-4 p-1 rounded-full border shadow-lg hover:bg-gray-50 bg-white"
            >
              <MdChevronLeft size={32} />
            </button>
            <img
              src={ALL_IMAGES[selectedIndex]}
              className="max-h-[75vh] max-w-full object-contain"
              alt="Selected"
            />
            <button
              onClick={nextImage}
              className="absolute right-4 p-1 rounded-full border shadow-lg hover:bg-gray-50 bg-white"
            >
              <MdChevronRight size={32} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default PhotoTour;
