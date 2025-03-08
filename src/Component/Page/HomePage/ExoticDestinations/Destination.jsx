import Shorcode from "../../../Shorcode";

const Destination = () => {
  const destinations = [
    {
      title: "San Marino",
      imgSrc:
        "https://setsail.qodeinteractive.com/wp-content/uploads/2018/10/destinations-featured-img-8-1.jpg",
      link: "https://setsail.qodeinteractive.com/destinations/slovenia/",
    },
    {
      title: "Greece",
      imgSrc:
        "https://setsail.qodeinteractive.com/wp-content/uploads/2018/10/destinations-featured-img-9-1.jpg",
      link: "https://setsail.qodeinteractive.com/destinations/france/",
    },
    {
      title: "Italy",
      imgSrc:
        "https://setsail.qodeinteractive.com/wp-content/uploads/2018/10/destinations-featured-img-10-1.jpg",
      link: "https://setsail.qodeinteractive.com/destinations/switzerland/",
    },
  ];
  return (
    <section className="py-16">
      <div className="container mx-auto">
        <Shorcode heading1={"Choose Your"} heading2={"Destination"} />
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-2 2xl:px-40 lg:px-40 md:px-5 sm:px-32 px-14 py-10">
          {destinations.map((destination, index) => (
            <div
              key={index}
              className="relative group overflow-hidden w-[85%] h-[100%]  rounded-full scale-95 hover:scale-100 duration-200 mx-auto "
            >
              <img
                src={destination.imgSrc}
                alt={destination.title}
                className="w-full h-full "
              />
              <div className="absolute bottom-0 left-0 right-0 w-full h-full bg-[rgba(0,0,0,0.43)] bg-opacity-50 text-white p-4 text-center justify-center items-center m-auto ">
                <h3 className=" justify-center  flex m-auto  text-4xl font-Montez font-semibold relative top-[40%]">
                  {destination.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Destination;
