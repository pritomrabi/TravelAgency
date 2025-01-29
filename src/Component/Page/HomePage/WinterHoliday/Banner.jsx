import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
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
  }, []);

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
    fade: true,
    afterChange: () => {
      Aos.refresh(); // Reinitialize AOS after each slide change
    },
  };

  const slides = [
    {
      id: 1,
      src: "/homeBanner1.jpg",
      headline: "Enjoy Your",
      subtext: "Winter Vacations",
      paragraph:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Ethic recusandae totam, labore officiis vero quis."
    },
    {
      id: 2,
      src: "/homeBanner2.jpg",
      headline: "From Alps",
      subtext: "Snow Adventure",
      paragraph:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Ethic recusandae totam, labore officiis vero quis.",
    },
  ];

  return (
    <section className="z-10 relative">
      <Slider {...settings}>
        {slides.map((slide) => (
          <div
            key={slide.id}
            style={{
              backgroundImage: `url(${slide.src})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
            }}
            className="w-full py-20 sm:py-28 md:py-28 lg:py-32 xl:py-36 2xl:py-36 m-auto flex"
          >
            {/* Overlay */}
            <div className="absolute inset-0 bg-[rgba(0,0,0,0.47)] bg-opacity-50 z-10"></div>

            {/* Content */}
            <div className="relative z-20 container mx-auto justify-center text-center px-2">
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
                className="font-Monrope font-bold 2xl:text-7xl xl:text-7xl lg:text-6xl md:text-5xl sm:text-4xl text-3xl text-white 2xl:w-[60%] xl:w-[60%] lg:w-[70%] md:w-[70%] sm:w-[60%] w-[85%] pt-5 pb-5 text-center mx-auto "
              >
                {slide.subtext}
              </h4>
              <p className="text-white 2xl:text-lg sm:text-lg text-sm font-normal font-Popins 2xl:w-[60%] lg:w-[60%] md:w-[80%] sm:w-[85%] w-[90%] text-center mx-auto">
                {slide.paragraph}
              </p>
            </div>
          </div>
        ))}
      </Slider>
    </section>
  );
};

export default Banner;
