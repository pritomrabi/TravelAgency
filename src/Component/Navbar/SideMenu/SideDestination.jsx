import { NavLink } from "react-router-dom";
import { CiCirclePlus } from "react-icons/ci";
import { CiCircleMinus } from "react-icons/ci";
import { useState } from "react";
const SideDestination = () => {
    const [destination, setdestination] = useState(true);

    const HandleMenudestination = () => {
      setdestination(false);
    };
    return (
      <div className="">
        <div className="flex items-center  gap-[66px] pb-3">
          <NavLink
            to="destinaton"
            className={({ isActive }) =>
              `hover:text-secandari relative after:content-[''] after:absolute after:w-0 after:h-[1.5px] after:bg-secandari after:bottom-0 after:left-0 hover:after:w-full after:transition-width after:duration-100 text-xl font-medium font-Raleway ${
                isActive ? "text-secandari" : ""
              }`
            }
          >
            Destination
          </NavLink>
          {destination ? (
            <div onClick={HandleMenudestination}>
              <CiCirclePlus className="text-2xl text-secandari " />
            </div>
          ) : (
            <div onClick={() => setdestination(true)}>
              <CiCircleMinus className="text-2xl text-secandari " />
            </div>
          )}
        </div>
        {destination ? (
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
                Destination List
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
                  Destination Slider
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
                 Destination Item
                </NavLink>
              </li>
            </ul>
          </div>
        )}
      </div>
    )
}

export default SideDestination
