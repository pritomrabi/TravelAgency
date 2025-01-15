import { Link } from "react-router-dom";
import Shorcode from "../Shorcode";
import Slider from "react-slick";
import { HiMiniArrowSmallRight } from "react-icons/hi2";

const Destination = () => {
  const settings = {
    centerMode: true,
    centerPadding: "60px",
    slidesToShow: 2,
    arrows: false,
    dots: true,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 3000,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          centerPadding: "40px",
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 768,
        settings: {
          centerPadding: "20px",
          slidesToShow: 1,
        },
      },
    ],
  };

  const slides = [
    {
      id: 1,
      src: "homeBanner3.jpg",
      title: "Belgium",
      description: "22 Listing",
      button: "View All",
    },
    {
      id: 2,
      src: "homeBanner2.jpg",
      title: "Maldives",
      description: "22 Listing",
      button: "View All",
    },
    {
      id: 3,
      src: "homeBanner1.jpg",
      title: "Island",
      description: "22 Listing",
      button: "View All",
    },
    {
      id: 3,
      src: "homeBanner1.jpg",
      title: "Nepal",
      description: "22 Listing",
      button: "View All",
    },
    {
      id: 3,
      src: "homeBanner1.jpg",
      title: "Thailand",
      description: "22 Listing",
      button: "View All",
    },
  ];

  return (
    <section className="py-20">
      <div className="container px-2">
        <Shorcode heading1="Top Destination" heading2="Popular Destination" />
        <div className="w-full max-w-6xl mx-auto py-6 2xl:px-36 xl:px-36 lg:px-32 md:px-4 sm:px-20 px-2">
          <Slider {...settings}>
            {slides.map((slide) => (
              <div key={slide.id} className="px-4 h-[350px]">
                <div className="relative overflow-hidden rounded-lg shadow-3xl">
                  <img
                    src={slide.src}
                    alt={`Slide ${slide.id}`}
                    className="w-[600px] h-80 object-cover "
                  />
                  <div className="absolute inset-0 hover:bg-[rgba(0,0,0,0.35)] duration-200 hover:duration-200  bg-opacity-50 flex justify-between items-end text-center text-white p-4">
                    <div className="">
                      <h2 className="text-2xl font-semibold font-Popins mb-2">{slide.title}</h2>
                      <p className="text-xl font-NunitoFont">{slide.description}</p>
                    </div>
                    <Link className="flex items-center justify-center border border-white text-[#fff] text-base font-Popins font-medium px-2 rounded-xl hover:bg-[#fefefe2c] duration-200 hover:border-[#fefefe2c] hover:text-primary">
                      <button className=" px-2 py-2 rounded-lg">
                        {slide.button}
                      </button>
                      <HiMiniArrowSmallRight className="text-xl"/>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </section>
  );
};

export default Destination;
