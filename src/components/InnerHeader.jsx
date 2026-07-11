import { useState, useEffect } from "react";
import { AiFillStar } from "react-icons/ai";

function InnerHeader() {
  const [showSubHeader, setShowSubHeader] = useState(false);
  const [activeTab, setActiveTab] = useState("reviews");

  useEffect(() => {
    const sections = [
      document.getElementById("photos"),
      document.getElementById("amenities"),
      document.getElementById("reviews"),
      document.getElementById("location"),
    ].filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            console.log("Visible:", entry.target.id);
            setActiveTab(entry.target.id);
          }
        });
      },
      {
        threshold: 0,
        rootMargin: "-150px 0px -150px 0px",
      },
    );

    sections.forEach((section) => observer.observe(section));

    const handleScroll = () => {
      setShowSubHeader(window.scrollY > 500);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  if (!showSubHeader) return null;

  const tabs = [
    { name: "Photos", id: "photos" },
    { name: "Amenities", id: "amenities" },
    { name: "Reviews", id: "reviews" },
    { name: "Location", id: "location" },
  ];

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <div className="fixed top-0 left-0 right-0 bg-white border-b border-gray-200 z-50 py-2 shadow-sm">
      <div className="max-w-6xl mx-auto px-16 flex items-center justify-between">
        {/* Navigation Links */}
        <div className="flex gap-6 text-sm font-medium text-gray-700">
          {tabs.map((tab) => (
            <div
              key={tab.id}
              onClick={() => scrollToSection(tab.id)}
              className="relative cursor-pointer py-4 flex items-center"
            >
              <span
                className={
                  activeTab === tab.id
                    ? "text-black"
                    : "text-gray-400 hover:text-black"
                }
              >
                {tab.name}
              </span>

              {activeTab === tab.id && (
                <div className="absolute bottom-0 left-0 w-full h-0.5 bg-black" />
              )}
            </div>
          ))}
        </div>

        {/* Pricing and Action */}
        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="font-semibold text-sm">₹28,499 for 5 nights</p>

            <p className="text-xs flex items-center justify-end gap-1">
              <AiFillStar className="text-pink-600" />
              4.95 · 19 reviews
            </p>
          </div>

          <button className="bg-[#E61E4D] text-white px-6 py-2 rounded-lg font-semibold hover:bg-[#D70466] transition">
            Reserve
          </button>
        </div>
      </div>
    </div>
  );
}

export default InnerHeader;
