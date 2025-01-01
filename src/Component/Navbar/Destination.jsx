import { NavLink } from 'react-router-dom'

const Destination = () => {
  return (
    <div className="relative group">
      <NavLink
        to="destination"
        className={({ isActive }) =>
          `hover:text-secandari relative after:content-[''] after:absolute after:w-0 after:h-[2px] after:bg-secandari after:bottom-0 after:left-0 hover:after:w-full after:transition-width after:duration-200 ${
            isActive ? "text-secandari" : ""
          }`
        }
      >
        Destination
      </NavLink>
      <div className="absolute left-0 mt-2 hidden w-48 bg-white shadow-lg group-hover:block">
        <ul className="flex flex-col">
          <li className="px-4 py-2 hover:bg-gray-100">
            <NavLink to="/option1" className="block">
              Option 1
            </NavLink>
          </li>
          <li className="px-4 py-2 hover:bg-gray-100">
            <NavLink to="/option2" className="block">
              Option 2
            </NavLink>
          </li>
          <li className="px-4 py-2 hover:bg-gray-100">
            <NavLink to="/option3" className="block">
              Option 3
            </NavLink>
          </li>
        </ul>
      </div>
    </div>
  )
}

export default Destination
