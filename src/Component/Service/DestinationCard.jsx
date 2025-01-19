const DestinationCard = ({ imgSrc, alt, title, link, listings }) => {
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
          <div className="destination-content text-center">
            <h3 className="text-xl font-bold mb-2">
              <a href={link} className="hover:text-blue-500">
                {title}
              </a>
            </h3>
            <p className="text-gray-500 mb-4">{listings} Listings</p>
            <a
              href={link}
              className="inline-block bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
            >
              View All
            </a>
          </div>
      </div>
    </div>
  );
};

export default DestinationCard;
