import { IoIosCompass } from "react-icons/io";
import { CiCalendarDate } from "react-icons/ci";
import { useEffect } from "react";
import Aos from "aos";

const Find = () => {
  useEffect(() => {
    Aos.init({
      duration: 1000,
      once: true,
    });
  });
  return (
    <section className=" z-20 absolute 2xl:-bottom-[20%] xl:-bottom-[20%] lg:-bottom-[30%] md:-bottom-[38%] sm:-bottom-[30%] -bottom-[30%] 2xl:left-16 xl:left-16 lg:left-0 md:left-[20%] sm:left-[12%] -left-[5%] rounded-lg ">
      <div
        data-aos="fade-left"
        data-aos-duration="3000"
        className="container 2xl:flex xl:flex md:block lg:flex ml-28 w-fit justify-center "
      >
        <div className="bg-white flex  w-full px-5">
          <div className="flex justify-center items-center 2xl:py-5 xl:py-5 lg:py-5 md:py-2 py-1 px-5 gap-1 2xl:border-r xl:border-r lg:border-r md:border-none border-none border-[#2121214a]">
            <IoIosCompass className="text-[#2121217a] text-base" />
            <input
              type="text"
              placeholder="Where to?"
              className="outline-none p-2 text-primary text-base font-NunitoFont font-normal"
            />
          </div>
        </div>
        <div className="bg-white flex w-full px-5">
          <div className="flex justify-center items-center 2xl:py-5 xl:py-5 lg:py-5 md:py-2 py-1 px-5 gap-1 2xl:border-r xl:border-r lg:border-r md:border-none border-none border-[#2121214a]">
            <CiCalendarDate className="text-[#2121217a] text-base" />
            <div className=" text-[#2121217a]">
              <select
                name="month"
                id="month-select"
                className="appearance-none outline-none bg-transparent w-full px-5 py-3 border-gray-300 rounded-md overflow-scroll"
                defaultValue="Month"
              >
                <option value="Month" disabled>
                  Month
                </option>
                <option value="january">January</option>
                <option value="february">February</option>
                <option value="march">March</option>
                <option value="april">April</option>
                <option value="may">May</option>
                <option value="june">June</option>
                <option value="july">July</option>
                <option value="august">August</option>
                <option value="september">September</option>
                <option value="october">October</option>
                <option value="november">November</option>
                <option value="december">December</option>
              </select>
            </div>
          </div>
        </div>
        <div className="bg-white flex w-full px-5">
          <div className="flex justify-center items-center 2xl:py-5 xl:py-5 lg:py-5 md:py-2 py-1 px-5 gap-1">
            <CiCalendarDate className="text-[#2121217a] text-base" />
            <div className=" text-[#2121217a]">
              <select
                name="month"
                id="month-select"
                className="appearance-none outline-none bg-transparent w-full px-5 py-3 border-gray-300 rounded-md overflow-scroll"
                defaultValue="Travel Type"
              >
                <option value="Travel Type" disabled>
                  Travel Type
                </option>
                <option value="Europe">Europe</option>
                <option value="USA">USA</option>
                <option value="Latest">Latest</option>
                <option value="NY">NY</option>
                <option value="Popular">Popular</option>
                <option value="Tendy">Tendy</option>
              </select>
            </div>
          </div>
        </div>
        <div className="bg-white flex  w-full ">
          <div className="flex justify-center items-center 2xl:py-5 xl:py-5 lg:py-5 md:py-2 py-1 px-10 bg-secandari w-full">
            <button className="px-6 py-2 transition font-Montserrat text-[#fff] font-medium text-xl">
              Search
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Find;
