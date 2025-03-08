import Slider from "react-slick";
// import { baseUrl } from "./config";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Link } from "react-router-dom";
import Shorcode from "../Shorcode";
import { MdOutlineChevronRight } from "react-icons/md";
import { MdOutlineChevronLeft } from "react-icons/md";

const TourGuide = () => {
  const CustomPrevArrow = (props) => {
    const { className, onClick } = props;
    return (
      <div className={`${className} custom-prev-arrow `} onClick={onClick}>
        <MdOutlineChevronLeft className="text-primary text-4xl p-2 rounded-full bg-secandari shadow-lg shadow-[rgba(66,169,182,0.29)] hover:bg-[rgba(59,174,209,0.61)] duration-200 scale-100 hover:scale-95" />
      </div>
    );
  };
  const CustomNextArrow = (props) => {
    const { className, onClick } = props;
    return (
      <div className={`${className} custom-next-arrow`} onClick={onClick}>
        <MdOutlineChevronRight className="text-primary text-4xl p-2 rounded-full bg-secandari shadow-lg shadow-[rgba(66,169,182,0.29)] hover:bg-[rgba(59,174,209,0.61)] duration-200 scale-100 hover:scale-95" />
      </div>
    );
  };

  const settings = {
    // centerMode: true,
    slidesToShow: 4,
    arrows: true,
    autoplay: true,
    autoplaySpeed: 3000,
    prevArrow: <CustomPrevArrow />,
    nextArrow: <CustomNextArrow />,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          arrows: false,
          slidesToShow: 3,
          autoplay: true,
        },
      },
      {
        breakpoint: 768,
        settings: {
          arrows: false,
          slidesToShow: 2,
          autoplay: true,
        },
      },
      {
        breakpoint: 540,
        settings: {
          arrows: false,
          slidesToShow: 1,
          autoplaySpeed: 3000,
        },
      },
    ],
  };

  const slides = [
    {
      id: 1,
      image: "/homeBanner1.jpg",
      alt: "Slide 1",
      headline: "Hiking",
    },
    {
      id: 2,
      image: "/homeBanner1.jpg",
      alt: "Slide 1",
      headline: "Air Birds",
    },
    {
      id: 3,
      image: "/homeBanner1.jpg",
      alt: "Slide 1",
      headline: "Wildlife",
    },
    {
      id: 4,
      image: "/homeBanner1.jpg",
      alt: "Slide 1",
      headline: "Walking",
    },
    {
      id: 5,
      image: "/homeBanner1.jpg",
      alt: "Slide 1",
      headline: "Cruies",
    },
  ];
  return (
    <section className="center-slider py-40 bg-[#f9fcfd]">
      <div className="container 2xl:px-28 xl:px-28 lg:px-28 md:px-10 sm:px-10 px-10">
        <div>
          <Shorcode heading1="Meet with Guide" heading2="Tour Guide" />
        </div>
        <Slider {...settings}>
          {slides.map((slide) => (
            <div
              key={slide.id}
              className="w-full outline-none px-3 pt-5 relative"
            >
              <div className=" rounded-xl shadow bg-[#02aba5ae] w-fit">
                <img
                  src={slide.image}
                  alt={slide.alt}
                  className=" 2xl:w-60 xl:w-56 lg:w-56 md:w-56 sm:w-56 w-56 2xl:h-48 xl:h-48 lg:h-40 h-40  rounded-t-md  duration-300 cursor-grab object-cover"
                />
                <h4 className="justify-center flex font-Raleway font-semibold text-xl text-primary py-2">
                  {slide.headline}
                </h4>
                <Link className="justify-center flex font-NunitoFont font-semibold text-base text-primary pb-2">
                  See More
                </Link>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
};

export default TourGuide;
