import { NavLink } from "react-router-dom"

const Tour = () => {
  return (
    <div className="relative group">
      <NavLink
        to="tour"
        className={({ isActive }) =>
          `hover:text-secandari relative after:content-[''] after:absolute after:w-0 after:h-[2px] after:bg-secandari after:bottom-0 after:left-0 hover:after:w-full after:transition-width after:duration-200 ${
            isActive ? "text-secandari" : ""
          }`
        }
      >
        Tour
      </NavLink>
      <div className="absolute -left-10 hidden w-56 bg-[#ffff] shadow-sm group-hover:block">
        <ul className="flex flex-col text-sm font-semibold font-Raleway px-7 pt-10 pb-5">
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
          <li className=" py-2">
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
    </div>
  )
}

export default Tour
