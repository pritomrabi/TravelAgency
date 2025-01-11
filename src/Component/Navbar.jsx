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
import SideHome from "./Navbar/SideMenu/SideHome";
import SidePage from "./Navbar/SideMenu/SidePage";
import SideTour from "./Navbar/SideMenu/SideTour";
import SideBlog from "./Navbar/SideMenu/SideBlog";
import SideDestination from "./Navbar/SideMenu/SideDestination";

const Navbar = () => {
  const [cross, setCross] = useState(true);

  const HandleClick = () => {
    setCross(false);
  };
  // 3
  return (
    <nav className="bg-[#fff] text-[#212121] py-4 shadow fixed w-full z-40">
      <div className="container mx-auto font-Popins ">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center">
              <h1 className="2xl:text-3xl xl:text-3xl lg:text-3xl md:text-3xl sm:text-2xl text-xl font-bold text-orange-600">
                TravelAgency
              </h1>
            </div>

            {/* Desktop Menu */}
            <div className="2xl:block xl:block lg:block md:hidden sm:hidden hidden">
              <div className="2xl:gap-12 xl:gap-10 lg:gap-8 text-primary flex font-semibold text-base">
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
            </div>

            {/* Mobile Menu Toggle */}
            <div className="">
              <ul className="flex gap-5 text-2xl">
                <li>
                  <LiaSearchSolid />
                </li>
                <li className="hover:text-secandari">
                  <Cart />
                </li>
                <li className=" duration-500 lg:hidden">
                  {cross ? (
                    <FiAlignRight
                      onClick={HandleClick}
                      className="hover:text-secandari transition-all duration-500"
                    />
                  ) : (
                    <div className="absolute w-full top-0 left-0 bg-[rgba(0,0,0,0.1)] flex transition-all duration-500 h-screen">
                      <div
                        onClick={() => setCross(true)}
                        className="md:w-[50%] sm:w-[40%] w-[5%]"
                      ></div>
                      <div className="fixed right-0  bg-white md:w-[50%] sm:w-[60%] w-[95%] h-screen shadow-md px-1 sm:px-4 md:px-8 py-4 z-50">
                        <p
                          onClick={() => setCross(true)}
                          className=" absolute -left-5 border-[4px] text-white bg-secandari duration-100 p-2 w-fit rounded-full drop-shadow-sm"
                        >
                          <RxCross2 className=" text-xl  animate-slide" />
                        </p>
                        <div className="flex justify-center py-9">
                          <h1 className="text-3xl font-bold text-orange-600">
                            TravelAgency
                          </h1>
                        </div>
                        <div className="py-0 overflow-y-auto h-4/6 m-7 SideNavScroll ">
                          <SideHome />
                          <SidePage />
                          <SideDestination />
                          <NavLink
                            to="blog"
                            className={({ isActive }) =>
                              `hover:text-secandari relative after:content-[''] after:absolute after:w-0 after:h-[1.5px] after:bg-secandari after:-bottom-0 after:left-0 hover:after:w-full after:transition-width after:duration-100 text-xl font-medium font-Raleway  ${
                                isActive ? "text-secandari" : ""
                              }`
                            }
                          >
                            Service
                          </NavLink>
                          <SideTour />
                          <SideBlog />
                          <NavLink
                            to="contact"
                            className={({ isActive }) =>
                              `hover:text-secandari relative after:content-[''] after:absolute after:w-0 after:h-[1.5px] after:bg-secandari after:bottom-0 after:left-0 hover:after:w-full after:transition-width after:duration-100 text-xl font-medium font-Raleway ${
                                isActive ? "text-secandari" : ""
                              }`
                            }
                          >
                            Contact
                          </NavLink>
                        </div>
                      </div>
                    </div>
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
