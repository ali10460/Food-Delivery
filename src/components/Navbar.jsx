import { useState } from "react";
import {
  AiFillTag,
  AiOutlineClose,
  AiOutlineMenu,
  AiOutlineSearch,
} from "react-icons/ai";
import { BsFillCartFill, BsFillSaveFill } from "react-icons/bs";
import { FaUserFriends, FaWallet } from "react-icons/fa";
import { MdFavorite, MdHelp } from "react-icons/md";
import { TbTruckDelivery } from "react-icons/tb";

const Navbar = () => {
  const [nav, setNav] = useState(false);

  return (
    <div className="max-w-6xl mx-auto flex justify-between items-center p-4 ">
      {/* Left Side */}
      <div className="flex items-center">
        <div className="cursor-pointer">
          <AiOutlineMenu onClick={() => setNav(!nav)} size={25} />
        </div>
        <h1 className="text-2xl md:text-3xl px-2">
          Best <span className="font-bold">Eats</span>
        </h1>
        <div className="hidden md:flex items-center bg-gray-200 rounded-full p-1 text-[14px] gap-2">
          <p className="bg-black text-white rounded-full p-2">Delivery</p>
          <p>Pickup</p>
        </div>
      </div>

      {/* Search Input */}
      <div className="flex justify-start items-center w-72 sm:w-96 lg:w-[60%] bg-gray-200 p-2 rounded-full ">
        <div>
          <AiOutlineSearch size={25} />
        </div>
        <input
          className="pl-3 w-full focus:outline-none"
          type="text"
          placeholder="Search foods..."
        />
      </div>

      {/* Cart Button */}

      <div>
        <button className="text-white bg-black hidden md:flex items-center py-2 gap-1 rounded-full cursor-pointer ">
          <BsFillCartFill size={20} />
          <span>Cart</span>
        </button>
      </div>

      {/* Mobile Menu */}

      {/* Overlay */}
      {nav ? (
        <div className="bg-black/80 fixed w-full h-screen z-10 top-0 left-0 "></div>
      ) : (
        ""
      )}

      {/* Side drawer menu */}
      <div
        className={
          nav
            ? `fixed top-0 left-0 w-[16rem] h-screen bg-white z-10 duration-300`
            : `fixed top-0 -left-full w-[16rem] duration-1000`
        }
      >
        <AiOutlineClose
          onClick={() => setNav(!nav)}
          className="absolute right-4 top-4 cursor-pointer "
          size={20}
        />
        <h2 className="text-2xl p-4">
          Best <span className="font-bold">Eats</span>
        </h2>

        <nav>
          <ul className="flex flex-col p-4">
            <li className="flex items-center text-xl py-3">
              <TbTruckDelivery size={25} className="mr-2" /> Order
            </li>
            <li className="flex items-center text-xl py-3">
              <MdFavorite size={25} className="mr-2" /> Favorites
            </li>
            <li className="flex items-center text-xl py-3">
              <FaWallet size={25} className="mr-2" /> Wallet
            </li>
            <li className="flex items-center text-xl py-3">
              <MdHelp size={25} className="mr-2" /> Help
            </li>
            <li className="flex items-center text-xl py-3">
              <AiFillTag size={25} className="mr-2" /> Promotions
            </li>
            <li className="flex items-center text-xl py-3">
              <BsFillSaveFill size={25} className="mr-2" /> Best one
            </li>
            <li className="flex items-center text-xl py-3">
              <FaUserFriends size={25} className="mr-2" /> Invite Friends
            </li>
          </ul>
        </nav>
      </div>
    </div>
  );
};

export default Navbar;
