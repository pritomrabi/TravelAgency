import Banner from "./Home/Banner"
import Categories from "./Home/Categories"
import Destination from "./Home/Destination"
import Find from "./Home/Find"
import Gallery from "./Home/Gallery"
import TourGuide from "./Home/TourGuide"

const Home = () => {
  return (
    <div className="pt-[95px]">
      <Banner/>
      <Find/>
      <Categories/>
      <Destination/>
      <Gallery/>
      <TourGuide/>
    </div>
  )
}

export default Home
