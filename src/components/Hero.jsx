import { HiOutlineShare } from "react-icons/hi";
import { AiOutlineHeart } from "react-icons/ai";
import PhotoGrid from "./PhotoGrid";


function Hero() {
  

  return (
    <div className="max-w-6xl mx-auto px-10 py-6">
      <div className="flex flex-row justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold">
          Romantic Jacuzzi 1BHK Candolim | Mirashya UG10
        </h1>
        <div className="flex gap-4 underline font-medium">
          <button className="flex items-center gap-1">
            <HiOutlineShare size={18} /> Share
          </button>
          <button className="flex items-center gap-1">
            <AiOutlineHeart size={18} /> Save
          </button>
        </div>
      </div>
      <PhotoGrid/>
    </div>
  );
}

export default Hero;
