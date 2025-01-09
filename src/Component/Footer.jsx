import { LiaTelegramPlane } from "react-icons/lia";
import { FaFacebookF } from "react-icons/fa";
import { Link } from "react-router-dom";
import { IoLogoTwitter } from "react-icons/io";
import { FaLinkedinIn } from "react-icons/fa";
import { BiLogoWhatsapp } from "react-icons/bi";
import { BsInstagram } from "react-icons/bs";
import { IoChevronForwardOutline } from "react-icons/io5";
import { BiSolidPhoneCall } from "react-icons/bi";
import { IoMailOpen } from "react-icons/io5";
import { CiLocationOn } from "react-icons/ci";

const Footer = () => {
  return (
    <footer className="bg-[#113e53] pt-20">
      <div className="container mx-auto">
        <div className="w-full pb-10 flex gap-20 border-b border-white">
          <div className="w-[40%] ">
            <h2 className="font-semibold text-4xl text-white font-Montserrat capitalize">
              get updated the latest newsletter
            </h2>
          </div>
          <div className="gap-10 flex">
            <input
              type="text"
              placeholder="Enter Your Email"
              className="outline-none bg-[#113e53] border-[1.5px] pl-5 pr-16 py-3 w-80 rounded-3xl text-sm text-white font-Popins"
            />
            <div className="flex gap-3 justify-center items-center list-none text-xl text-white font-Raleway border border-secandari bg-secandari px-7 rounded-xl cursor-pointer">
              <li>Subscribe Now</li>
              <li>
                <LiaTelegramPlane />
              </li>
            </div>
          </div>
        </div>
        <div className="w-full py-10 flex gap-10">
          <div className="w-1/4">
            <div className="">
              <h1 className="2xl:text-3xl xl:text-3xl lg:text-3xl md:text-3xl sm:text-2xl text-xl font-bold text-orange-600">
                TravelAgency
              </h1>
              <p className="font-NunitoFont text-base text-white font-normal py-10">
                Rapidiously myocardinate cross-platform intellectual capital
                model. Appropriately create interactive infrastructures
              </p>
              <ul className="flex gap-3 text-[#fff]">
                <Link className="bg-[#4f738499] p-3 rounded-full hover:bg-[#5ee9eed3] duration-200 ">
                  <FaFacebookF />
                </Link>
                <Link className="bg-[#4f738499] p-3 rounded-full hover:bg-[#5ee9eed3] duration-200 ">
                  <IoLogoTwitter />
                </Link>
                <Link className="bg-[#4f738499] p-3 rounded-full hover:bg-[#5ee9eed3] duration-200 ">
                  <FaLinkedinIn />
                </Link>
                <Link className="bg-[#4f738499] p-3 rounded-full hover:bg-[#5ee9eed3] duration-200 ">
                  <BiLogoWhatsapp />
                </Link>
                <Link className="bg-[#4f738499] p-3 rounded-full hover:bg-[#5ee9eed3] duration-200 ">
                  <BsInstagram />
                </Link>
              </ul>
            </div>
          </div>
          <div className="w-[15%]">
            <h3 className="font-semibold font-serif text-2xl text-[#ffff] pb-10">
              Quick Links
            </h3>
            <ul>
              <Link className="flex items-center gap-1 text-lg font-normal font-Montserrat text-[#ffffffc1] hover:text-[#5ee9eed3] duration-200">
                <IoChevronForwardOutline />
                Home
              </Link>
              <Link className="flex items-center gap-1 text-lg font-normal font-Montserrat text-[#ffffffc1] hover:text-[#5ee9eed3] duration-200">
                <IoChevronForwardOutline />
                Page
              </Link>
              <Link className="flex items-center gap-1 text-lg font-normal font-Montserrat text-[#ffffffc1] hover:text-[#5ee9eed3] duration-200">
                <IoChevronForwardOutline />
                Destination
              </Link>
              <Link className="flex items-center gap-1 text-lg font-normal font-Montserrat text-[#ffffffc1] hover:text-[#5ee9eed3] duration-200">
                <IoChevronForwardOutline />
                Service
              </Link>
              <Link className="flex items-center gap-1 text-lg font-normal font-Montserrat text-[#ffffffc1] hover:text-[#5ee9eed3] duration-200">
                <IoChevronForwardOutline />
                Tour
              </Link>
              <Link className="flex items-center gap-1 text-lg font-normal font-Montserrat text-[#ffffffc1] hover:text-[#5ee9eed3] duration-200">
                <IoChevronForwardOutline />
                Blog
              </Link>
              <Link className="flex items-center gap-1 text-lg font-normal font-Montserrat text-[#ffffffc1] hover:text-[#5ee9eed3] duration-200">
                <IoChevronForwardOutline />
                Contact
              </Link>
            </ul>
          </div>
          <div className="w-[25%]">
            <h3 className="font-semibold font-serif text-2xl text-[#ffff] pb-10">
              Quick Links
            </h3>
            <div className=" gap-5 flex items-center">
              <p className="text-base text-[#fff] bg-[#4f738499] p-3 rounded-full hover:bg-[#5ee9eed3] duration-200 list-none w-fit">
                <BiSolidPhoneCall />
              </p>
              <div className="">
                <p className="font-Montserrat font-normal text-[#ffffffc1] hover:text-[#5ee9eed3] duration-200">
                  <Link>+ 01 23 433656</Link>
                </p>
                <p className="font-Montserrat font-normal text-[#ffffffc1] hover:text-[#5ee9eed3] duration-200">
                  <Link>+ 01 23 433656</Link>
                </p>
              </div>
            </div>
            <div className=" gap-5 flex items-center py-5">
              <p className="text-base text-[#fff] bg-[#4f738499] p-3 rounded-full hover:bg-[#5ee9eed3] duration-200 list-none w-fit">
                <IoMailOpen />
              </p>
              <div className="">
                <p className="font-Montserrat font-normal text-[#ffffffc1] hover:text-[#5ee9eed3] duration-200">
                  <Link>pritomrabidas@gmail.com</Link>
                </p>
                <p className="font-Montserrat font-normal text-[#ffffffc1] hover:text-[#5ee9eed3] duration-200">
                  <Link>pritom@gmail.com</Link>
                </p>
              </div>
            </div>
            <div className=" gap-5 flex items-center">
              <p className="text-base text-[#fff] bg-[#4f738499] p-3 rounded-full hover:bg-[#5ee9eed3] duration-200 list-none w-fit">
                <CiLocationOn />
              </p>
              <div className="">
                <p className="font-Montserrat font-normal text-[#ffffffc1] hover:text-[#5ee9eed3] duration-200">
                  <Link>Dhaka , Bangladesh</Link>
                </p>
              </div>
            </div>
          </div>
          <div className="w-1/4">
            <h3 className="font-semibold font-serif text-2xl text-[#ffff] pb-10">
              Instagram Post
            </h3>
            <div className="flex gap-2">
              <Link className="relative w-24 h-24 group">
                <img
                  src="Footer-1.jpg"
                  alt="Footer"
                  className="w-24 h-24 rounded-md"
                />
                <div className="absolute top-0 right-0 flex justify-center items-center bg-[rgba(36,20,20,0.45)] w-24 h-24 rounded-md opacity-0 group-hover:opacity-100 duration-300 scale-0 group-hover:scale-100 shadow-md">
                  <BsInstagram className="font-normal text-base text-white" />
                </div>
              </Link>
              <Link className="relative w-24 h-24 group">
                <img
                  src="Footer-2.jpg"
                  alt="Footer"
                  className="w-24 h-24 rounded-md"
                />
                <div className="absolute top-0 right-0 flex justify-center items-center bg-[rgba(36,20,20,0.45)] w-24 h-24 rounded-md opacity-0 group-hover:opacity-100 duration-300 scale-0 group-hover:scale-100 shadow-md">
                  <BsInstagram className="font-normal text-base text-white" />
                </div>
              </Link>
              <Link className="relative w-24 h-24 group">
                <img
                  src="Footer-3.jpg"
                  alt="Footer"
                  className="w-24 h-24 rounded-md"
                />
                <div className="absolute top-0 right-0 flex justify-center items-center bg-[rgba(36,20,20,0.45)] w-24 h-24 rounded-md opacity-0 group-hover:opacity-100 duration-300 scale-0 group-hover:scale-100 shadow-md">
                  <BsInstagram className="font-normal text-base text-white" />
                </div>
              </Link>
            </div>
            <div className="flex gap-2 pt-2">
              <Link className="relative w-24 h-24 group">
                <img
                  src="Footer-4.jpg"
                  alt="Footer"
                  className="w-24 h-24 rounded-md"
                />
                <div className="absolute top-0 right-0 flex justify-center items-center bg-[rgba(36,20,20,0.45)] w-24 h-24 rounded-md opacity-0 group-hover:opacity-100 duration-300 scale-0 group-hover:scale-100 shadow-md">
                  <BsInstagram className="font-normal text-base text-white" />
                </div>
              </Link>
              <Link className="relative w-24 h-24 group">
                <img
                  src="Footer-5.jpg"
                  alt="Footer"
                  className="w-24 h-24 rounded-md"
                />
                <div className="absolute top-0 right-0 flex justify-center items-center bg-[rgba(36,20,20,0.45)] w-24 h-24 rounded-md opacity-0 group-hover:opacity-100 duration-300 scale-0 group-hover:scale-100 shadow-md">
                  <BsInstagram className="font-normal text-base text-white" />
                </div>
              </Link>
              <Link className="relative w-24 h-24 group">
                <img
                  src="Footer-6.jpg"
                  alt="Footer"
                  className="w-24 h-24 rounded-md"
                />
                <div className="absolute top-0 right-0 flex justify-center items-center bg-[rgba(36,20,20,0.45)] w-24 h-24 rounded-md opacity-0 group-hover:opacity-100 duration-300 scale-0 group-hover:scale-100 shadow-md">
                  <BsInstagram className="font-normal text-base text-white" />
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
