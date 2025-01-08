import { NavLink } from "react-router-dom";

const Home = () => {
  // Array to store menu items for better scalability
  const menuItems = [
    { label: "Travel Agency", path: "/travel-agency" },
    { label: "Winter Holidays", path: "/winter-holidays" },
    { label: "Exotic Destinations", path: "/exotic-destinations" },
    { label: "Summer Holidays", path: "/summer-holidays" },
    { label: "City Tours", path: "/city-tours" },
    { label: "New Year Trips", path: "/new-year-trips" },
    { label: "Destinations Carousel", path: "/destinations-carousel" },
    { label: "Wine Tours", path: "/wine-tours" },
    { label: "Vacation Showcase", path: "/vacation-showcase" },
    { label: "Landing", path: "/landing" },
  ];

  return (
    <div className="relative group w-full cursor-pointer">
      {/* Main "Home" link */}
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

export default Home;
