import Slider from "react-slick";

const Home = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    // arrows: false,
  };

  return (
    <section>
      <div className="single-item ">
        <Slider {...settings}>
          <div>
            <img
              // src="homeBanner.jpg"
              alt="homebanner"
              className="w-full h-[550px]"
            />
          </div>
          <div>
            <img
              src="homeBanner1.jpg"
              alt="homebanner1"
              className="w-full h-[550px]"
            />
          </div>
          <div>
            <img
              src="homeBanner2.jpg"
              alt="homebanner2"
              className="w-full h-[550px]"
            />
          </div>
        </Slider>
      </div>
    </section>
  );
};

export default Home;
