import Banner from "./WinterHoliday/Banner"
import FeatureItem from "./WinterHoliday/FeatureItem"
import Resort from "./WinterHoliday/Resort"
import WinterSports from "./WinterHoliday/WinterSports"

const WinterHoliday = () => {
  return (
    <div className="pt-[95px]">
      <Banner/>
      <WinterSports/>
      <FeatureItem/>
      <Resort/>
    </div>
  )
}

export default WinterHoliday
