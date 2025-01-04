import { NavLink } from "react-router-dom";
import { CiCirclePlus } from "react-icons/ci";
import { CiCircleMinus } from "react-icons/ci";
import { useState } from "react";
const SideBlog = () => {
  const [blog, setblog] = useState(true);

  const HandleMenublog = () => {
    setblog(false);
  };
  return (
    <>
      <div className="flex items-center  gap-32 pb-3">
        <NavLink
          to="blog"
          className={({ isActive }) =>
            `hover:text-secandari relative after:content-[''] after:absolute after:w-0 after:h-[1.5px] after:bg-secandari after:bottom-0 after:left-0 hover:after:w-full after:transition-width after:duration-100 text-xl font-medium font-Raleway ${
              isActive ? "text-secandari" : ""
            }`
          }
        >
          Blog
        </NavLink>
        {blog ? (
          <div onClick={HandleMenublog}>
            <CiCirclePlus className="text-2xl text-secandari " />
          </div>
        ) : (
          <div onClick={() => setblog(true)}>
            <CiCircleMinus className="text-2xl text-secandari " />
          </div>
        )}
      </div>
      {blog ? (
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
                Blog Masonry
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
                Blog Standard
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
                Post Type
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
                blog Item
              </NavLink>
            </li>
          </ul>
        </div>
      )}
    </>
  );
};

export default SideBlog;
