const Shorcode = ({heading1,heading2}) => {
  return (
    <div>
      <h3
        data-aos="fade-left"
        data-aos-duration="1000"
        className="font-Montez font-normal 2xl:text-4xl xl:text-4xl lg:text-4xl md:text-3xl sm:text-3xl text-2xl text-secandari text-center"
      >
        {heading1}
      </h3>
      <h4
        data-aos="fade-right"
        data-aos-duration="1000"
        className="font-Raleway font-semiblod 2xl:text-6xl xl:text-6xl lg:text-5xl md:text-5xl sm:text-4xl text-3xl text-primary 2xl:w-[60%] xl:w-[60%] lg:w-[70%] md:w-[70%] sm:w-[60%] w-[85%] pt-5 pb-10 text-center justify-center mx-auto"
      >
        {heading2}
      </h4>
    </div>
  );
};

export default Shorcode;
