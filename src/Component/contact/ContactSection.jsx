import Shorcode from "../Shorcode";
import { FaMapMarkerAlt } from "react-icons/fa";
import { BiSolidPhoneCall } from "react-icons/bi";
import { CiMail } from "react-icons/ci";
import { Link } from "react-router-dom";

const ContactSection = () => {
  return (
    <section className="py-20 bg-[#Fff]">
      <div className="container mx-auto px-4">
        <div className="text-center pb-12">
          <Shorcode
            heading1={"Get In Touch"}
            heading2={"Our Contact Information"}
          />
        </div>

        {/* Contact Information Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 2xl:px-16 lg:px-16 md:px-10 px-6">
          {/* Address */}
          <div className="flex flex-col items-center text-center p-10 border rounded-lg shadow scale-95 duration-200 hover:scale-100">
            <div className="mb-4 p-3 bg-[#00303a] duration-150 hover:bg-[#53d1d5] rounded-full">
              <FaMapMarkerAlt className="text-xl text-white" />
            </div>
            <h6 className="text-xl font-bold text-primary font-NunitoFont mb-2">
              Our Address
            </h6>
            <p className="text-primary text-sm font-normal font-Popins">
              2690 Hiltona Street Victoria
            </p>
            <p className="text-primary text-sm font-normal font-Popins">
              Road, New York, Canada
            </p>
          </div>

          {/* Phone Number */}
          <div className="flex flex-col items-center text-center p-10 border rounded-lg shadow scale-95 duration-200 hover:scale-100">
            <div className="mb-4 p-3 bg-[#00303a] duration-150 hover:bg-[#53d1d5] rounded-full">
              <BiSolidPhoneCall className="text-xl text-white" />
            </div>
            <h6 className="text-xl font-bold text-primary font-NunitoFont mb-2">
              Phone Number
            </h6>
            <p className="text-primary text-sm font-normal font-Popins">
              <Link to="tel:08989">+04 645 567 890</Link>
            </p>
            <p className="text-primary text-sm font-normal font-Popins">
              <a href="tel:046456">+03 656 543 356</a>
            </p>
          </div>

          {/* Email */}
          <div className="flex flex-col items-center text-center p-10 border rounded-lg shadow scale-95 duration-200 hover:scale-100">
            <div className="mb-4 p-3 bg-[#00303a] duration-150 hover:bg-[#53d1d5] rounded-full">
              <CiMail className="text-xl text-white" />
            </div>
            <h6 className="text-xl font-bold mb-2">Email Address</h6>
            <p className="text-primary text-sm font-normal font-Popins">
              <Link to="mailto:pritom.com">rabidas@gmail.com</Link>
            </p>
            <p className="text-primary text-sm font-normal font-Popins">
              <a
                href="mailto:pritom.com"
              >
                pritom@gmail.com
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
