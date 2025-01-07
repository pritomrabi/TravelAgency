import { NavLink } from "react-router-dom";

const Home = () => {
  return (
    <div className="relative group w-full cursor-pointer">
      <NavLink
        to="/"
        className={({ isActive }) =>
          `hover:text-secandari relative after:content-[''] after:absolute after:w-0 after:h-[2px] after:bg-secandari after:bottom-0 after:left-0 hover:after:w-full after:transition-width after:duration-100 ${
            isActive ? "text-secandari" : ""
          }`
        }
      >
        Home
      </NavLink>
      <div className="absolute -left-10 hidden w-56 bg-[#fff] shadow-sm group-hover:block cursor-pointer">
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
              Travel Agency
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
    </div>
  );
};

export default Home;
