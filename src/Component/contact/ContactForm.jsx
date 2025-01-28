import { FaUserAlt } from "react-icons/fa";
import { CiMail } from "react-icons/ci";
import { IoPaperPlane } from "react-icons/io5";

const ContactForm = () => {
  return (
    <section className="py-16 bg-[#f9fafb77]">
      <div className="container mx-auto px-4 w-full">
        <div className="bg-white shadow rounded-lg p-8 2xl:w-[60%] xl:w-[60%] lg:w-[60%] md:w-[80%] sm:w-[85%] w-[100%] justify-center mx-auto">
          <h3 className="text-2xl font-bold text-primary font-NunitoFont mb-8 text-center">
            Book a Tour
          </h3>

          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* First Name */}
              <div className="relative">
                <input
                  type="text"
                  name="text-999"
                  id="text-999"
                  placeholder="Full Name"
                  required
                  className="block w-full border outline-none border-gray-300 rounded-lg py-3 px-4 text-sm text-primary font-medium font-Opensans"
                />
                <FaUserAlt className="absolute top-3 right-4 text-lg text-brand" />
              </div>

              {/* Email */}
              <div className="relative">
                <input
                  type="email"
                  name="email-717"
                  id="email-717"
                  placeholder="Your Email*"
                  required
                  className="block w-full border outline-none border-gray-300 rounded-lg py-3 px-4 text-sm text-primary font-medium font-Opensans"
                />
                <CiMail className="absolute top-3 right-4 text-lg text-brand" />
              </div>
            </div>

            {/* Select Destination */}
            <div>
              <select
                name="menu-837"
                id="menu-837"
                required
                className="block w-full border outline-none border-gray-300 rounded-lg py-3 px-4 text-sm text-primary font-medium font-Opensans"
              >
                <option value="Africa Adventure">Africa Adventure</option>
                <option value="Africa Wild">Africa Wild</option>
                <option value="Asia">Asia</option>
                <option value="Scandinavia">Scandinavia</option>
                <option value="Western Europe">Western Europe</option>
              </select>
            </div>

            {/* Message */}
            <div className="relative">
              <textarea
                name="textarea-873"
                id="textarea-873"
                rows="5"
                placeholder="Type Your Message"
                className="block w-full border outline-none border-gray-300 rounded-lg py-6 px-4 text-sm text-primary font-medium font-Opensans"
              ></textarea>
              <img
                src="https://wordpress.themeholy.com/tourm/wp-content/uploads/2024/07/chat.svg"
                alt="chat icon"
                className="absolute top-3 right-4 h-6 w-6"
              />
            </div>

            {/* Submit Button */}
            <div className="text-center mt-6">
              <button
                type="submit"
                className=" w-fit border outline-none border-gray-300 rounded-lg py-4 px-6 text-sm text-primary font-medium font-Opensans flex justify-center items-center gap-2"
              >
                Send Message
                <IoPaperPlane />
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
