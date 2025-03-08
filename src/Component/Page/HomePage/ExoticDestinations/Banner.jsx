import { useState } from "react";

const Banner = () => {
  const [destination, setDestination] = useState("");
  const [month, setMonth] = useState("");
  const [type, setType] = useState("");
  return (
    <section>
      <div
        className="relative py-64 bg-cover bg-center"
        style={{ backgroundImage: "url('/homedestination.jpg')" }}
      >
        <div className="absolute inset-0 bg-[rgba(0,0,0,0.29)] bg-opacity-50 items-center py-6 px-20">
          <h2 className="text-3xl text-brand font-Opensans font-bold pt-10">Explore and Travel</h2>
          <p className="text-lg text-brand font-medium font-Montserrat mt-2">
            Discover the world today. Find your perfect far destination.
          </p>
          <form className="mt-6 p-6 rounded-lg shadow-xl gap-4 grid grid-cols-1 w-fit">
            <input
              type="text"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              placeholder="Where to?"
              className="p-2 border-b text-brand text-sm font-normal font-Raleway w-80 outline-none bg-transparent border-brand"
            />
            <select
              value={month}
              onChange={(e) => setMonth(e.target.value)}
              className="p-2 border-b text-brand text-sm font-normal font-Raleway w-80 outline-none bg-transparent border-brand"
            >
              <option value="">Month</option>
              {[
                "January",
                "February",
                "March",
                "April",
                "May",
                "June",
                "July",
                "August",
                "September",
                "October",
                "November",
                "December",
              ].map((m, i) => (
                <option key={i} value={i + 1}>
                  {m}
                </option>
              ))}
            </select>
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="p-2 border-b text-brand text-sm font-normal font-Raleway w-80 outline-none bg-transparent border-brand"
            >
              <option value="">Travel Type</option>
              {[
                "Europe",
                "Latest",
                "NY",
                "Popular",
                "Skiing",
                "Trendy",
                "Wines",
              ].map((t, i) => (
                <option key={i} value={t.toLowerCase()}>
                  {t}
                </option>
              ))}
            </select>
            <button
              type="submit"
              className="py-3 px-5 bg-brand w-fit text-primary text-sm font-medium font-Raleway outline-none  rounded-md my-2"
            >
              Find Now
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Banner;
