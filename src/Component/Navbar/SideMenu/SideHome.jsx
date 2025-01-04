import { NavLink } from "react-router-dom";
import { CiCirclePlus } from "react-icons/ci";
import { CiCircleMinus } from "react-icons/ci";
import { useState } from "react";
const SideHome = () => {
  const [home, setHome] = useState(true);

  const HandleMenuHome = () => {
    setHome(false);
  };
  return (
    <div className="">
      <div className="flex items-center gap-28 pb-3">
        <NavLink
          to="/"
          className={({ isActive }) =>
            `hover:text-secandari relative after:content-[''] after:absolute after:w-0 after:h-[1.5px] after:bg-secandari after:bottom-0 after:left-0 hover:after:w-full after:transition-width after:duration-100 text-xl font-medium font-Raleway ${
              isActive ? "text-secandari" : ""
            }`
          }
        >
          Home
        </NavLink>
        {home ? (
          <div onClick={HandleMenuHome}>
            <CiCirclePlus className="text-2xl text-secandari " />
          </div>
        ) : (
          <div  onClick={() => setHome(true)}>
            <CiCircleMinus className="text-2xl text-secandari " />
          </div>
        )}
      </div>
      {home ? (
        ""
      ) : (
        <div className="">
          <ul
            
            className="flex flex-col text-base font-semibold font-Raleway pb-5 "
          >
            <li className=" py-2">
              <NavLink
                to="/option1"
                className={({ isActive }) =>
                  `hover:text-secandari relative after:content-[''] after:absolute after:w-0 after:h-[1px] after:bg-secandari after:bottom-0 after:left-0 hover:after:w-full after:transition-width after:duration-200 ${
                    isActive ? "text-secandari" : ""
                  }`
                }
              >
                Travel Agency
              </NavLink>
            </li>
            <li className="py-2">
              <NavLink
                to="/option1"
                className={({ isActive }) =>
                  `hover:text-secandari relative after:content-[''] after:absolute after:w-0 after:h-[1px] after:bg-secandari after:bottom-0 after:left-0 hover:after:w-full after:transition-width after:duration-200 ${
                    isActive ? "text-secandari" : ""
                  }`
                }
              >
                Winter Holidays
              </NavLink>
            </li>
            <li className=" py-2">
              <NavLink
                to="/option1"
                className={({ isActive }) =>
                  `hover:text-secandari relative after:content-[''] after:absolute after:w-0 after:h-[1px] after:bg-secandari after:bottom-0 after:left-0 hover:after:w-full after:transition-width after:duration-200 ${
                    isActive ? "text-secandari" : ""
                  }`
                }
              >
                Exotic Destinations
              </NavLink>
            </li>
            <li className=" py-2">
              <NavLink
                to="/option1"
                className={({ isActive }) =>
                  `hover:text-secandari relative after:content-[''] after:absolute after:w-0 after:h-[1px] after:bg-secandari after:bottom-0 after:left-0 hover:after:w-full after:transition-width after:duration-200 ${
                    isActive ? "text-secandari" : ""
                  }`
                }
              >
                Summer Holidays
              </NavLink>
            </li>
            <li className=" py-2">
              <NavLink
                to="/option1"
                className={({ isActive }) =>
                  `hover:text-secandari relative after:content-[''] after:absolute after:w-0 after:h-[1px] after:bg-secandari after:bottom-0 after:left-0 hover:after:w-full after:transition-width after:duration-200 ${
                    isActive ? "text-secandari" : ""
                  }`
                }
              >
                City Tours
              </NavLink>
            </li>
            <li className=" py-2">
              <NavLink
                to="/option1"
                className={({ isActive }) =>
                  `hover:text-secandari relative after:content-[''] after:absolute after:w-0 after:h-[1px] after:bg-secandari after:bottom-0 after:left-0 hover:after:w-full after:transition-width after:duration-200 ${
                    isActive ? "text-secandari" : ""
                  }`
                }
              >
                New Year Trips
              </NavLink>
            </li>
            <li className=" py-2">
              <NavLink
                to="/option1"
                className={({ isActive }) =>
                  `hover:text-secandari relative after:content-[''] after:absolute after:w-0 after:h-[1px] after:bg-secandari after:bottom-0 after:left-0 hover:after:w-full after:transition-width after:duration-200 ${
                    isActive ? "text-secandari" : ""
                  }`
                }
              >
                Destinations Carousel
              </NavLink>
            </li>
            <li className=" py-2">
              <NavLink
                to="/option1"
                className={({ isActive }) =>
                  `hover:text-secandari relative after:content-[''] after:absolute after:w-0 after:h-[1px] after:bg-secandari after:bottom-0 after:left-0 hover:after:w-full after:transition-width after:duration-200 ${
                    isActive ? "text-secandari" : ""
                  }`
                }
              >
                Wine Tours
              </NavLink>
            </li>
            <li className=" py-2">
              <NavLink
                to="/option1"
                className={({ isActive }) =>
                  `hover:text-secandari relative after:content-[''] after:absolute after:w-0 after:h-[1px] after:bg-secandari after:bottom-0 after:left-0 hover:after:w-full after:transition-width after:duration-200 ${
                    isActive ? "text-secandari" : ""
                  }`
                }
              >
                Vacation Showcase
              </NavLink>
            </li>
            <li className=" py-2">
              <NavLink
                to="/option1"
                className={({ isActive }) =>
                  `hover:text-secandari relative after:content-[''] after:absolute after:w-0 after:h-[1px] after:bg-secandari after:bottom-0 after:left-0 hover:after:w-full after:transition-width after:duration-200 ${
                    isActive ? "text-secandari" : ""
                  }`
                }
              >
                Landing
              </NavLink>
            </li>
          </ul>
        </div>
      )}
    </div>
  );
};

export default SideHome;
