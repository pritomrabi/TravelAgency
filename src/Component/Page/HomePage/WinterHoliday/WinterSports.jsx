import { Link } from "react-router-dom";
import Shorcode from "../../../Shorcode";

const WinterSports = () => {
  return (
    <section className="py-16">
      <div className="container mx-auto">
        <Shorcode heading1={"Try Now"} heading2={"Winter Sports"} />
        <div className="flex flex-col items-center py-12 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl 2xl:w-[70%] lg:w-[70%] md:w-[80%] sm:w-[90%] w-[95%] text-center">
            <div className="relative">
              <img
                src="winter-1.jpg"
                alt="Video Thumbnail"
                className=" w-full 2xl:h-[430px] lg:h-[430px] md:h-[380px] sm:h-[350px] h-[300px] "
              />
              <Link
                to=""
                target="_blank"
                rel="noopener noreferrer"
                className="absolute inset-0 flex items-center justify-center bg-[rgba(0,0,0,0.47)] bg-opacity-40 hover:bg-opacity-50 transition duration-300"
              >
                <img
                  src="https://setsail.qodeinteractive.com/wp-content/uploads/2018/09/play-button.png"
                  alt="Play Button"
                  className="w-16 h-16"
                />
              </Link>
            </div>
            <div>
              <p className="mt-4 text-primary font-normal font-Opensans 2xl:text-base md:text-base sm:text-sm text-[13px] 2xl:w-[90%] sm:w-[90%] w-[98%] text-center mx-auto">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Temporibus cumque animi libero ut fugit ex accusantium,
                architecto hic tempore dolor quidem repellat dolore placeat nemo
                sapiente commodi laborum in suscipit!
              </p>
            </div>
            <div className="mt-6">
              <Link
                to=""
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center 2xl:text-xl xl:text-xl lg:text-xl md:text-xl sm:text-lg text-lg gap-2 font-NunitoFont font-semibold border rounded-sm 2xl:px-16 xl:px-14 md:px-14 lg:px-14 sm:px-10 px-9 2xl:py-4 xl:py-4 lg:py-4 md:py-4 sm:py-3 py-3 bg-[#2eb6bacc] border-[#2eb6bacc] hover:border-[#326d6f] hover:bg-[#326d6f] duration-300 scale-95 shadow text-white mb-3 w-fit text-center mx-auto"
              >
                View More
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WinterSports;
