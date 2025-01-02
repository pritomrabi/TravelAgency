import { BsCart } from "react-icons/bs";
import {  NavLink } from "react-router-dom";

const Cart = () => {
  return (
    <div className="relative group w-full ">
      <NavLink
      to="cart"
        className={({ isActive }) =>
          `hover:text-secandari text-primary ${
            isActive ? "text-secandari" : ""
          }`
        }
      >
        <BsCart />
      </NavLink>
      <div className="absolute -right-6 top-14 hidden w-56 bg-[#fff] shadow-sm group-hover:block">
        <div className="flex flex-col text-sm font-semibold font-Raleway px-7 pt-5 pb-8">
          No Product In The Cart.
        </div>
      </div>
    </div>
  );
};

export default Cart;
