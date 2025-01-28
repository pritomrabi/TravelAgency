import { Link } from "react-router-dom";
import { MdChevronRight } from "react-icons/md";

const Banner = ({ page, ImageUrl,heading }) => {
  return (
    <section
      className={`relative w-full pt-20 sm:py-28 md:py-28 lg:py-32 xl:py-44 2xl:py-44 m-auto bg-no-repeat bg-cover `}
      style={{ backgroundImage: `url(${ImageUrl})` }}
    >
      <div className="absolute inset-0 bg-[rgba(0,0,0,0.39)] bg-opacity-75"></div>
      <div className="relative z-10">
        <div className="container mx-auto px-4">
          <div className="flex justify-center">
            <div className="w-full xl:w-9/12">
              <div className="breadcumb-content text-center">
                <h1 className="breadcumb-title text-4xl font-bold mb-5">
                  {heading}
                </h1>
                <ul className="flex justify-center items-center mx-auto gap-3 text-primary text-lg font-semibold font-Montserrat">
                  <Link to="/" className="text-[#fd955db4] cursor-pointer">
                    Home
                  </Link>
                  <MdChevronRight />
                  <li className="active text-gray-800 font-medium">{page}</li>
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
