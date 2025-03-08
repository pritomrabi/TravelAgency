import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { TbArrowRightRhombus } from "react-icons/tb";
import { Link } from "react-router-dom";
import { GoTriangleRight } from "react-icons/go";
import { useEffect } from "react";
import Aos from "aos";
import "aos/dist/aos.css";

const Banner = () => {
  const CustomNextArrow = ({ onClick }) => (
    <button
      className="absolute bottom-[25%] right-[5%] transform -translate-y-1/2 z-30 text-secandari text-4xl"
      onClick={onClick}
      style={{ background: "none", border: "none" }}
    >
      <GoTriangleRight />
    </button>
  );
  useEffect(() => {
    Aos.init({
      duration: 1000,
      once: true,
    });
  });
  const settings = {
    dots: true,
    infinite: true,
    speed: 1000,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    nextArrow: <CustomNextArrow />,
    arrows: true,
    // adaptiveHeight: true,
    fade: true,
    afterChange: () => {
      Aos.refresh(); // Reinitialize AOS after each slide change
    },
  };
  const slides = [
    {
      id: 1,
      src:"/homeBanner1.jpg",
      headline: "Get unforgettable pleasure with us",
      subtext: "Let's make your best trip with us",
    },
    {
      id: 2,
      src:"homeBanner2.jpg",
      headline: "Get unforgettable pleasure with us",
      subtext: "Explore the beauty of the whole world",
    },
    {
      id: 1,
      src:"homeBanner3.jpg",
      headline: "Get unforgettable pleasure with us",
      subtext: "Natural wonder of the world",
    },
  ];

  return (
    <section className="z-10 relative">
      <Slider {...settings}>
        {slides.map((slide) => (
          <div
            key={slide.id}
            className={`relative bg-[url('${slide.src}')] w-full py-20 sm:py-28 md:py-28 lg:py-32 xl:py-36 2xl:py-36 m-auto bg-no-repeat bg-cover bg-center flex`}
          >
            {/* Overlay */}
            <div className="absolute inset-0 bg-[rgba(0,0,0,0.47)] bg-opacity-50 z-10"></div>

            {/* Content */}
            <div className="relative z-20 container mx-auto px-2">
              <h3
                data-aos="fade-up"
                data-aos-duration="3000"
                className="font-Montez font-normal 2xl:text-4xl xl:text-4xl lg:text-4xl md:text-3xl sm:text-3xl text-2xl text-white"
              >
                {slide.headline}
              </h3>
              <h4
                data-aos="fade-up"
                data-aos-duration="3000"
                className="font-Monrope font-bold 2xl:text-7xl xl:text-7xl lg:text-6xl md:text-5xl sm:text-4xl text-3xl text-white 2xl:w-[60%] xl:w-[60%] lg:w-[70%] md:w-[70%] sm:w-[60%] w-[85%] pt-5 pb-10"
              >
                {slide.subtext}
              </h4>
              <div
                data-aos="fade-up"
                data-aos-duration="3000"
                className="block w-fit 2xl:flex xl:flex lg:flex md:flex sm:flex gap-2"
              >
                <Link
                  className="flex items-center 2xl:text-xl xl:text-xl lg:text-xl md:text-xl sm:text-lg text-lg gap-2 font-NunitoFont font-semibold border rounded-xl 2xl:px-7 xl:px-7 md:px-7 lg:px-7 sm:px-6 px-5 2xl:py-4 xl:py-4 lg:py-4 md:py-4 sm:py-3 py-3 bg-[#2eb6bacc] border-[#2eb6bacc] hover:border-[#326d6f] hover:bg-[#326d6f] duration-300 scale-95 shadow-lg text-white mb-3"
                  to="#explore-tours"
                >
                  Explore Tours <TbArrowRightRhombus />
                </Link>
                <Link
                  className="flex items-center 2xl:text-xl xl:text-xl lg:text-xl md:text-xl sm:text-lg text-lg gap-2 font-NunitoFont font-semibold border rounded-xl 2xl:px-7 xl:px-7 md:px-7 lg:px-7 sm:px-6 px-5 2xl:py-4 xl:py-4 lg:py-4 md:py-4 sm:py-3 py-3 border-white hover:border-[#326d6f] hover:bg-[#326d6f] duration-300 scale-95 shadow-lg text-primary hover:text-white mb-3"
                  to="#our-service"
                >
                  Our Service <TbArrowRightRhombus />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </section>
  );
};

export default Banner;
