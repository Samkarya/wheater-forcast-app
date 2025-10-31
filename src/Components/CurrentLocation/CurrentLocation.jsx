import './CurrentLocation.css'
import LocationInfoCard from "../LocationInfoCard/LocationInfoCard";
function CurrentLocation({location, lastUpdate, weatherIcon, temp, desc, locations}){
    return(
        <div className="current-location-card">
            <div className="current-location-header">
                <div className="location">
                    <div className="location-name">
                        <img src="https://picsum.photos/id/432/200" alt="location-icon" />
                        <div className="name">{location}</div>
                    </div>
                    <div className="last-updated">Last Updated: {lastUpdate}</div>
                </div>
                <div className="weather-type-icon"><img src={weatherIcon} alt="weather type icon" /></div>
            </div>
            <div className="weather-info">
                <div className="temp">{temp}</div>
                <div className="description">{desc}</div>
            </div>
            {/* <div className="other-location">
                {locations.map((data, index) => (<LocationInfoCard key={index} location={data.location} temp={data.temp}/>))}
            </div> */}
        </div>
    )
}
export default CurrentLocation;