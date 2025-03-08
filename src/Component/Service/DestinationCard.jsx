import { Link } from "react-router-dom";

const DestinationCard = ({ imgSrc, alt, title, listings }) => {
  return (
    <div>
      <div className=" shadow scale-95 hover:scale-100 duration-200 rounded-lg pb-5">
          <div className=" duration-200">
            <img
              className="w-full h-auto object-cover rounded-lg "
              src={imgSrc}
              alt={alt}
            />
          </div>
          {/* Content Section */}
          <div className="text-center py-1">
            <h3 className="text-lg font-bold mb-1">
              <Link to="" className="text-xl text-primary font-NunitoFont font-semibold">
                {title}
              </Link >
            </h3>
            <p className="text-primary text-base font-NunitoFont font-medium mb-2">{listings} Listings</p>
            <Link
              to={""}
              className="inline-block text-base font-NunitoFont font-medium border text-primary px-5 py-2.5 rounded-md "
            >
              View All
            </Link>
          </div>
      </div>
    </div>
  );
};

export default DestinationCard;
