import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
const Banner = () => {
  var settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
  };
  return <section className="z-10">
    <Slider {...settings}>
      <div className="bg-[url('/homeBanner1.jpg')] w-full py-64 m-auto bg-no-repeat bg-cover bg-center flex">
        hello
      </div>
      <div className="bg-[url('/homeBanner2.jpg')] w-full py-64 m-auto bg-no-repeat bg-cover bg-center flex">
        hello
      </div>
      <div className="bg-[url('/homeBanner3.jpg')] w-full py-64 m-auto bg-no-repeat bg-cover bg-center flex">
        hello
      </div>
    </Slider>
  </section>;
};

export default Banner;
