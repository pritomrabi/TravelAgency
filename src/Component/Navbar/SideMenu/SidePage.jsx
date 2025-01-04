import { NavLink } from "react-router-dom";
import { CiCirclePlus } from "react-icons/ci";
import { CiCircleMinus } from "react-icons/ci";
import { useState } from "react";
const SidePage = () => {
  const [page, setpage] = useState(true);

  const HandleMenupage = () => {
    setpage(false);
  };
  return (
    <div className="">
      <div className="flex items-center  gap-[124px] pb-3">
        <NavLink
          to="page"
          className={({ isActive }) =>
            `hover:text-secandari relative after:content-[''] after:absolute after:w-0 after:h-[1.5px] after:bg-secandari after:bottom-0 after:left-0 hover:after:w-full after:transition-width after:duration-100 text-xl font-medium font-Raleway ${
              isActive ? "text-secandari" : ""
            }`
          }
        >
          Page
        </NavLink>
        {page ? (
          <div onClick={HandleMenupage}>
            <CiCirclePlus className="text-2xl text-secandari " />
          </div>
        ) : (
          <div onClick={() => setpage(true)}>
            <CiCircleMinus className="text-2xl text-secandari " />
          </div>
        )}
      </div>
      {page ? (
        ""
      ) : (
        <div className="">
          <ul className="flex flex-col text-base font-semibold font-Raleway  pb-5">
            <li className=" py-2">
              <NavLink
                to="/option1"
                className={({ isActive }) =>
                  `hover:text-secandari relative after:content-[''] after:absolute after:w-0 after:h-[1px] after:bg-secandari after:bottom-0 after:left-0 hover:after:w-full after:transition-width after:duration-200 ${
                    isActive ? "text-secandari" : ""
                  }`
                }
              >
                About Us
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
                What We Offer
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
                Our Team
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
                Get In Touch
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
                FAQ Page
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
                Comming Soon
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
                Error Page
              </NavLink>
            </li>
          </ul>
        </div>
      )}
    </div>
  );
};

export default SidePage;
