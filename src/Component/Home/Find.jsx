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
    <section className=" z-20 absolute -bottom-[20%] left-16 rounded-lg">
      <div
        data-aos="fade-left"
        data-aos-duration="3000"
        className="container flex ml-28 w-fit justify-center"
      >
        <div className="bg-white flex  w-full px-5">
          <div className="flex justify-center items-center py-5 px-5 gap-1 border-r border-[#2121214a]">
            <IoIosCompass className="text-[#2121217a] text-base" />
            <input
              type="text"
              placeholder="Where to?"
              className="outline-none p-2   text-primary text-base font-NunitoFont font-normal"
            />
          </div>
        </div>
        <div className="bg-white flex w-full px-5">
          <div className="flex justify-center items-center py-5 px-5 gap-1 border-r border-[#2121214a]">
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
          <div className="flex justify-center items-center py-5 px-5 gap-1">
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
          <div className="flex justify-center items-center py-5 px-10 bg-secandari">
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
