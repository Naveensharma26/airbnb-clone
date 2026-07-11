import airbnblogo from "../assets/airbnb-logo2.jpg";
import searchBarHome from "../assets/searchbar-house.png";
import { CiGlobe } from "react-icons/ci";
import { FaSearch } from "react-icons/fa";
import { IoMdMenu } from "react-icons/io";

function Header() {
  return (
    <header className=" bg-white border-b border-gray-200 px-16 py-4">
      <div className="flex items-center justify-between">
        <div>
          <img
            src={airbnblogo}
            alt="Airbnb"
            className="h-8 w-auto bg-red-400"
          />
        </div>

        <div className="flex items-center border-gray-300 border rounded-full py-2 px-4 shadow-sm hover:shadow-md transition cursor-pointer gap-4 text-sm font-medium">
          <div className="flex flex-row justify-center items-center">
            <img src={searchBarHome} alt="" className="h-8" />
            <div>Anywhere</div>
          </div>
          <div className="border-l  h-6"></div>
          <div>Anytime</div>
          <div className="border-l h-6"></div>
          <div>Add guests</div>
          <div className="bg-red-500 text-white p-2 rounded-full">
            <FaSearch size={14} />
          </div>
        </div>

        <div className="flex items-center gap-4 text-sm font-semibold">
          <div className="hover:bg-gray-100 px-4 py-2 rounded-full cursor-pointer">
            Become a host
          </div>
          <div className="flex items-center gap-2 bg-gray-200 rounded-full duration-200 p-2 hover:shadow-md cursor-pointer hover:bg-gray-300">
            <CiGlobe size={20} />
          </div>
          <div className="hover:bg-gray-300 hover:shadow-md duration-200 bg-gray-200 p-2 rounded-full cursor-pointer">
            <IoMdMenu size={20} />
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
