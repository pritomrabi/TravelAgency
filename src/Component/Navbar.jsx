import { FiAlignRight } from "react-icons/fi";
import { useState } from "react";
import { NavLink } from "react-router-dom";
import { RxCross2 } from "react-icons/rx";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [cross, setCross] = useState(true);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const HandleClick = () => {
    setCross(false);
  };

  return (
    <nav className="bg-blue-600 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <h1 className="text-xl font-bold">TravelAgency</h1>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-6">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `hover:text-gray-300 ${isActive ? "font-bold underline" : ""}`
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/destinations"
              className={({ isActive }) =>
                `hover:text-gray-300 ${isActive ? "font-bold underline" : ""}`
              }
            >
              Destinations
            </NavLink>

            {/* Dropdown Menu */}
            <div className="relative">
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="hover:text-gray-300"
              >
                More
              </button>
              {isDropdownOpen && (
                <div className="absolute right-0 mt-2 bg-white text-black rounded shadow-lg">
                  <NavLink
                    to="/packages"
                    className={({ isActive }) =>
                      `block px-4 py-2 hover:bg-gray-200 ${
                        isActive ? "font-bold" : ""
                      }`
                    }
                    onClick={() => setIsDropdownOpen(false)}
                  >
                    Packages
                  </NavLink>
                  <NavLink
                    to="/about"
                    className={({ isActive }) =>
                      `block px-4 py-2 hover:bg-gray-200 ${
                        isActive ? "font-bold" : ""
                      }`
                    }
                    onClick={() => setIsDropdownOpen(false)}
                  >
                    About
                  </NavLink>
                  <NavLink
                    to="/contact"
                    className={({ isActive }) =>
                      `block px-4 py-2 hover:bg-gray-200 ${
                        isActive ? "font-bold" : ""
                      }`
                    }
                    onClick={() => setIsDropdownOpen(false)}
                  >
                    Contact
                  </NavLink>
                </div>
              )}
            </div>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white focus:outline-none"
            >
              {cross ? (
                <FiAlignRight onClick={HandleClick} />
              ) : (
                <RxCross2 setCross={true} />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-blue-500">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `block px-4 py-2 hover:text-gray-300 ${
                isActive ? "font-bold underline" : ""
              }`
            }
            onClick={() => setIsOpen(false)}
          >
            Home
          </NavLink>
          <NavLink
            to="/destinations"
            className={({ isActive }) =>
              `block px-4 py-2 hover:text-gray-300 ${
                isActive ? "font-bold underline" : ""
              }`
            }
            onClick={() => setIsOpen(false)}
          >
            Destinations
          </NavLink>
          <button
            className="block px-4 py-2 hover:text-gray-300"
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          >
            More
          </button>
          {isDropdownOpen && (
            <div className="pl-4">
              <NavLink
                to="/packages"
                className={({ isActive }) =>
                  `block px-4 py-2 hover:text-gray-300 ${
                    isActive ? "font-bold underline" : ""
                  }`
                }
                onClick={() => {
                  setIsOpen(false);
                  setIsDropdownOpen(false);
                }}
              >
                Packages
              </NavLink>
              <NavLink
                to="/about"
                className={({ isActive }) =>
                  `block px-4 py-2 hover:text-gray-300 ${
                    isActive ? "font-bold underline" : ""
                  }`
                }
                onClick={() => {
                  setIsOpen(false);
                  setIsDropdownOpen(false);
                }}
              >
                About
              </NavLink>
              <NavLink
                to="/contact"
                className={({ isActive }) =>
                  `block px-4 py-2 hover:text-gray-300 ${
                    isActive ? "font-bold underline" : ""
                  }`
                }
                onClick={() => {
                  setIsOpen(false);
                  setIsDropdownOpen(false);
                }}
              >
                Contact
              </NavLink>
            </div>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
