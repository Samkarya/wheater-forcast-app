import './DailyForecastCard.css'

function DailyForecastCard({icon, temp, day}){
    return(
        <div className="daily-card glassify">
            <div className="icon"><img src={icon} alt="daily card icon" /></div>
            <div className="temparature">{temp} °C</div>
            <div className="day">{day}</div>
        </div>
    )
}
export default DailyForecastCard;