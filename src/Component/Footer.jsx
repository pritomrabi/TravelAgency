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
import { useEffect, useState } from "react";

const Footer = () => {
  const [isVisible, setIsVisible] = useState(false);

  const toggleVisibility = () => {
    if (window.scrollY > 300) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);
  return (
    <footer className="bg-[#113e53] pt-20">
      <div className="container mx-auto px-2">
        <div className="w-full pb-10 2xl:flex xl:flex lg:flex md:block gap-20 border-b border-white ">
          <div className=" 2xl:w-[40%] xl:w-[40%] lg:w-[40%] md:w-full sm:w-full w-full md:pb-5 sm:pb-5 pb-5">
            <h2 className="font-semibold 2xl:text-4xl xl:text-4xl lg:text-3xl md:text-3xl sm:text-3xl text-2xl text-white font-Montserrat capitalize">
              get updated the latest newsletter
            </h2>
          </div>
          <div className="gap-10 2xl:flex xl:flex lg:flex md:flex sm:flex block items-center">
            <input
              type="text"
              placeholder="Enter Your Email"
              className="outline-none bg-[#113e53] border-[1.5px] 2xl:pl-5 xl:pl-5 lg:pl-4 md:pl-4 sm:pl-4 pl-4 2xl:pr-16 xl:pr-16 lg:pr-14 md:pr-12 sm:pr-12 pr-12 py-7 2xl:w-80 xl:w-80 lg:w-72 md:w-64 sm:w-64 w-60 2xl:rounded-3xl xl:rounded-3xl lg:rounded-2xl md:rounded-xl sm:rounded-xl rounded-xl text-sm text-white font-Popins h-fit"
            />
            <Link className="flex 2xl:gap-3 xl:gap-3 lg:gap-2 md:gap-2 sm:gap-2 gap-2 justify-center items-center list-none 2xl:text-xl xl:text-xl lg:text-base text-white font-Raleway border border-secandari bg-secandari px-7 py-5 mt-5 rounded-xl cursor-pointer w-fit">
              <li>Subscribe Now</li>
              <li>
                <LiaTelegramPlane />
              </li>
            </Link>
          </div>
        </div>
        <div className="w-full py-10 2xl:grid-cols-4 xl:grid-cols-4 lg:grid-cols-2 md:grid-cols-2 sm:grid-cols-2 grid-cols-1 grid">
          <div className="">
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
          <div className="">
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
          <div className="">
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
          <div className="">
            <h3 className="font-semibold font-serif text-2xl text-[#ffff] pb-10">
              Instagram Post
            </h3>
            <div className="flex gap-2">
              {[
                { src: "Footer-1.jpg", to: "footer-1" },
                { src: "Footer-2.jpg", to: "footer-2" },
                { src: "Footer-3.jpg", to: "footer-3" },
              ].map((item, index) => (
                <Link
                  key={index}
                  to={item.to}
                  className="relative w-24 h-24 group"
                >
                  <img
                    src={item.src}
                    alt="Footer"
                    className="w-24 h-24 rounded-md object-cover"
                  />
                  <div className="absolute top-0 right-0 flex justify-center items-center bg-[rgba(36,20,20,0.45)] w-24 h-24 rounded-md opacity-0 group-hover:opacity-100 duration-300 scale-0 group-hover:scale-100 shadow-md">
                    <BsInstagram className="font-normal text-base text-white" />
                  </div>
                </Link>
              ))}
            </div>
            <div className="flex gap-2 pt-2">
              {[
                { src: "Footer-4.jpg", to: "footer-4" },
                { src: "Footer-5.jpg", to: "footer-5" },
                { src: "Footer-6.jpg", to: "footer-6" },
              ].map((item, index) => (
                <Link
                  key={index}
                  to={item.to}
                  className="relative w-24 h-24 group"
                >
                  <img
                    src={item.src}
                    alt="Footer"
                    className="w-24 h-24 rounded-md"
                  />
                  <div className="absolute top-0 right-0 flex justify-center items-center bg-[rgba(36,20,20,0.45)] w-24 h-24 rounded-md opacity-0 group-hover:opacity-100 duration-300 scale-0 group-hover:scale-100 shadow-md">
                    <BsInstagram className="font-normal text-base text-white" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
        <div className="py-5 border-t border-brand">
          <p className="font-normal font-Popins text-basw text-brand text-center">Copyright 2025 Pritom. All Rights Reserved .</p>
        </div>
        <button
          onClick={scrollToTop}
          className={`fixed bottom-6 right-6 z-10 px-2.5 py-3 rounded-full text-secandari duration-200 text-base shadow-md transition-transform transform-gpu ${
            isVisible ? "scale-100 bg-gray-800 duration-200" : "scale-0"
          }`}
          title="Go to top"
          aria-label="Scroll to top"
        >
          TOP
        </button>
      </div>
    </footer>
  );
};

export default Footer;
