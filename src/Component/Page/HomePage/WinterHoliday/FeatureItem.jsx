import Shorcode from "../../../Shorcode";

const FeatureItem = () => {
  const features = [
    {
      title: "Restaurants",
      description: "Aenean commodo ligula eget dolor. Lorem ipsum",
      imgSrc:
        "https://setsail.qodeinteractive.com/wp-content/uploads/2018/09/h1-custom-icon-img-1.png",
    },
    {
      title: "Sightseeing",
      description: "Aenean commodo ligula eget dolor. Lorem ipsum",
      imgSrc:
        "https://setsail.qodeinteractive.com/wp-content/uploads/2018/09/h1-custom-icon-img-2.png",
    },
    {
      title: "Shops & Boutiques",
      description: "Aenean commodo ligula eget dolor. Lorem ipsum",
      imgSrc:
        "https://setsail.qodeinteractive.com/wp-content/uploads/2018/09/h1-custom-icon-img-3.png",
    },
    {
      title: "Where to Stay",
      description: "Aenean commodo ligula eget dolor. Lorem ipsum",
      imgSrc:
        "https://setsail.qodeinteractive.com/wp-content/uploads/2018/09/h1-custom-icon-img-4.png",
    },
  ];
  return (
    <section className="py-10">
      <div className="container mx-auto px-8">
        <Shorcode heading1={"Enjoy Your"} heading2={"Winter Holiday"} />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 py-10">
          {features.map((feature, index) => (
            <div
              key={index}
              className="flex flex-col items-center text-center p-6 shadow rounded-lg bg-white"
            >
              <img
                src={feature.imgSrc}
                alt={feature.title}
                className="w-20 h-20 mb-4"
              />
              <h5 className="text-lg text-primary font-NunitoFont font-semibold">{feature.title}</h5>
              <p className="text-brand text-sm font-normal font-NunitoFont mt-2">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureItem;
