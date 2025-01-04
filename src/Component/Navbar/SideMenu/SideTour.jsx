import { NavLink } from "react-router-dom";
import { CiCirclePlus } from "react-icons/ci";
import { CiCircleMinus } from "react-icons/ci";
import { useState } from "react";
const SideTour = () => {
    const [tour, settour] = useState(true);

    const HandleMenutour = () => {
      settour(false);
    };
    return (
      <>
        <div className="flex items-center  gap-[131px] py-3">
          <NavLink
            to="tour"
            className={({ isActive }) =>
              `hover:text-secandari relative after:content-[''] after:absolute after:w-0 after:h-[1.5px] after:bg-secandari after:bottom-0 after:left-0 hover:after:w-full after:transition-width after:duration-100 text-xl font-medium font-Raleway ${
                isActive ? "text-secandari" : ""
              }`
            }
          >
            Tour
          </NavLink>
          {tour ? (
            <div onClick={HandleMenutour}>
              <CiCirclePlus className="text-2xl text-secandari " />
            </div>
          ) : (
            <div onClick={() => settour(true)}>
              <CiCircleMinus className="text-2xl text-secandari " />
            </div>
          )}
        </div>
        {tour ? (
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
                Standard List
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
                  Gallery List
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
                 Split List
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
                 Tour Item
                </NavLink>
              </li>
            </ul>
          </div>
        )}
      </>
    )
}

export default SideTour
