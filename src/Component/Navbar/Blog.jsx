import { NavLink } from 'react-router-dom'

const Blog = () => {
  const menuItems = [
    { label: "Blog Masonry", path: "/aboutus" },
    { label: "Blog Standard", path: "/winter-holidays" },
    { label: "Post Tope", path: "/exotic-destinations" },
    { label: "Blog Item", path: "/exotic-destinations" },
  ];

  return (
    <div className="relative group w-full cursor-pointer">
      {/* Main "Destination" link */}
      <NavLink
        to="/blog"
        className={({ isActive }) =>
          `hover:text-secandari relative after:content-[''] after:absolute after:w-0 after:h-[2px] after:bg-secandari after:bottom-0 after:left-0 hover:after:w-full after:transition-width after:duration-100 ${
            isActive ? "text-secandari" : ""
          }`
        }
      >
        Blog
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
}

export default Blog
