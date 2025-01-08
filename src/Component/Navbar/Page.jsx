import { NavLink } from "react-router-dom";

const Page = () => {
  const menuItems = [
    { label: "About Us", path: "/aboutus" },
    { label: "What We Offer", path: "/winter-holidays" },
    { label: "Our Team", path: "/exotic-destinations" },
    { label: "Get In Touch", path: "/summer-holidays" },
    { label: "FAQ Page", path: "/city-tours" },
    { label: "Comming Soon", path: "/new-year-trips" },
    { label: "Error Page", path: "/destinations-carousel" },
  ];

  return (
    <div className="relative group w-full cursor-pointer">
      {/* Main "Page" link */}
      <NavLink
        to="/page"
        className={({ isActive }) =>
          `hover:text-secandari relative after:content-[''] after:absolute after:w-0 after:h-[2px] after:bg-secandari after:bottom-0 after:left-0 hover:after:w-full after:transition-width after:duration-100 ${
            isActive ? "text-secandari" : ""
          }`
        }
      >
        Page
      </NavLink>

      {/* Dropdown menu */}
      <div className="absolute -left-10 hidden w-56 bg-white shadow-sm group-hover:block">
        <ul className="flex flex-col text-sm font-semibold font-Raleway px-7 pt-10 pb-5">
          {menuItems.map((item, index) => (
            <li key={index} className="py-2">
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  `hover:text-secandari relative after:content-[''] after:absolute after:w-0 after:h-[1px] after:bg-secandari after:bottom-0 after:left-0 hover:after:w-full after:transition-width after:duration-200 ${
                    isActive ? "text-secandari" : ""
                  }`
                }
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Page;
