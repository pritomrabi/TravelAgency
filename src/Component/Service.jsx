import Banner from "./Banner"
import DestinationList from "./Service/DestinationList"

const Service = () => {
  return (
    <div className="pt-[95px]">
      <Banner page={"Service"} ImageUrl={"service.jpg"}/>
      <DestinationList/>
    </div>
  )
}

export default Service
