import { FiAlignRight } from "react-icons/fi";
import { useState } from "react";
import { NavLink } from "react-router-dom";
import { RxCross2 } from "react-icons/rx";
import { LiaSearchSolid } from "react-icons/lia";
import Home from "./Navbar/Home";
import Page from "./Navbar/Page";
import Destination from "./Navbar/Destination";
import Tour from "./Navbar/Tour";
import Blog from "./Navbar/Blog";
import Cart from "./Navbar/Cart";

const Navbar = () => {
  const [cross, setCross] = useState(true);

  const HandleClick = () => {
    setCross(false);
  };
  // 3
  return (
    <nav className="bg-[#fff] text-[#212121] py-4 shadow ">
      <div className="container mx-auto font-Popins font-semibold text-base">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center">
              <h1 className="text-3xl font-bold text-orange-600">
                TravelAgency
              </h1>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex gap-12 text-primary">
              <Home />
              <Page />
              <Destination />
              <NavLink
                to="service"
                className={({ isActive }) =>
                  `hover:text-secandari relative after:content-[''] after:absolute after:w-0 after:h-[2px] after:bg-secandari after:bottom-0 after:left-0 hover:after:w-full after:transition-width after:duration-200 ${
                    isActive ? "text-secandari" : ""
                  }`
                }
              >
                Service
              </NavLink>
              <Tour />
              <Blog />
              <NavLink
                to="contact"
                className={({ isActive }) =>
                  `hover:text-secandari relative after:content-[''] after:absolute after:w-0 after:h-[2px] after:bg-secandari after:bottom-0 after:left-0 hover:after:w-full after:transition-width after:duration-200 ${
                    isActive ? "text-secandari" : ""
                  }`
                }
              >
                Contact
              </NavLink>
            </div>

            {/* Mobile Menu Toggle */}
            <div className="">
              <ul className="flex gap-5 text-xl">
                <li>
                  <Cart/>
                </li>
                <li className="hover:text-secandari">
                  <LiaSearchSolid />
                </li>
                <li className="hover:text-secandari">
                  {cross ? (
                    <FiAlignRight onClick={HandleClick} />
                  ) : (
                    <RxCross2 onClick={() => setCross(true)} />
                  )}
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
