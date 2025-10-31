import './LocationInfoCard.css'

function LocationInfoCard({location, temp}){
    return(
        <div className="location-card glassify">
            <div className="location">{location}</div>
            <div className="temp">{temp}</div>
        </div>
    )
}
export default LocationInfoCard;