const Footer = () => {
  return (
    <footer className="bg-[#113e53] pt-28">
      <div className="container mx-auto">
        <div className="w-full pb-10 flex gap-20">
          <div className="w-[40%] ">
            <h2 className="font-semibold text-4xl text-white font-Montserrat capitalize">get updated the latest newsletter</h2>
          </div>
          <div className="gap-10">
            <input type="text" placeholder="Enter Your Email" className="outline-none bg-[#113e53] border-[1.5px] pl-5 pr-16 py-5 w-80 rounded-3xl text-sm text-white font-Popins" />
            <div className="flex gap-5">

            <button>Subscribe</button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
