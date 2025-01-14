import Banner from "./Home/Banner"
import Categories from "./Home/Categories"
import Destination from "./Home/Destination"
import Find from "./Home/Find"

const Home = () => {
  return (
    <div className="pt-[95px]">
      <Banner/>
      <Find/>
      <Categories/>
      <Destination/>
    </div>
  )
}

export default Home
