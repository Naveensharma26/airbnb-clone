import { TbGridDots } from "react-icons/tb";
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
];
import { useNavigate } from "react-router-dom";

function PhotoGrid() {
  const navigate = useNavigate();

  const previewImages = galleryImages.slice(0, 5);

  return (
    <div
      onClick={() => navigate("/photo-tour")}
      className="grid grid-cols-4 grid-rows-2 gap-2 h-112.5 rounded-2xl overflow-hidden cursor-pointer"
    >
      <div className="col-span-2 row-span-2">
        <img
          src={previewImages[0]}
          className="w-full h-full object-cover hover:opacity-80"
        />
      </div>

      <div>
        <img
          src={previewImages[1]}
          className="w-full h-full object-cover hover:opacity-80"
        />
      </div>

      <div>
        <img
          src={previewImages[2]}
          className="w-full h-full object-cover hover:opacity-80"
        />
      </div>

      <div>
        <img
          src={previewImages[3]}
          className="w-full h-full object-cover hover:opacity-80"
        />
      </div>

      <div className="relative">
        <img
          src={previewImages[4]}
          className="w-full h-full object-cover hover:opacity-80"
        />

        <button
          onClick={(e) => {
            e.stopPropagation();
            navigate("/photo-tour");
          }}
          className="absolute bottom-4 right-4 text-sm bg-white px-2 py-1 rounded-lg flex flex-row justify-center items-center gap-2 cursor-pointer hover:scale-105 duration-200"
        >
          <TbGridDots /> Show all photos
        </button>
      </div>
    </div>
  );
}

export default PhotoGrid;
