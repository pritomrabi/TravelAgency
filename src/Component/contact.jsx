import Banner from "./Banner"
import ContactForm from "./contact/ContactForm"
import ContactSection from "./contact/ContactSection"

const Contact = () => {
  return (
    <div className="pt-[95px]">
      <Banner page={"Contact Us"} ImageUrl={"contact.jpg"} heading={"Contact Us"}/>
      <ContactSection/>
      <ContactForm/>
    </div>
  )
}

export default Contact
