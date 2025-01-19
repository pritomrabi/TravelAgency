import { Link } from "react-router-dom";
import { MdChevronRight } from "react-icons/md";

const Banner = () => {
  return (
    <section className="bg-[url('service.jpg')] w-full py-20 sm:py-28 md:py-28 lg:py-32 xl:py-36 2xl:py-36 m-auto bg-no-repeat bg-cover">
      <div className="breadcumb-wrapper">
        <div className="container mx-auto px-4">
          <div className="flex justify-center">
            <div className="w-full xl:w-9/12">
              <div className="breadcumb-content text-center">
                <h1 className="breadcumb-title text-4xl font-bold mb-5">
                  Services
                </h1>
                <ul className="flex justify-center items-center mx-auto gap-3 text-primary text-lg font-semibold font-Montserrat">
                  <Link to="/" className="text-[#fd955db4] ">
                    Home
                  </Link>
                  <MdChevronRight/>
                  <li
                    className="active text-gray-800 font-medium"
                  >
                    Services
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Banner;
