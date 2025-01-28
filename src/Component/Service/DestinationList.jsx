import { destinations } from "./Destination"
import DestinationCard from "./DestinationCard"

const DestinationList = () => {
  return (
    <div className="container mx-auto py-8">
     <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {destinations.map((destination) => (
        <DestinationCard key={destination.id} {...destination} />
      ))}
    </div>
  </div>
  )
}

export default DestinationList
