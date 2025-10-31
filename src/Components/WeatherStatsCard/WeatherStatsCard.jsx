import './WeatherStatsCard.css'
import StatsBox from './StatsBox';

function WeatherStatsCard({ data }) {
    const weatherData = [
        {
            title: "Humidity",
            icon: "https://cdn-icons-png.flaticon.com/512/728/728093.png",
            key: "humidity"
        },
        {
            title: "Wind Speed",
            icon: "https://cdn-icons-png.flaticon.com/512/481/481152.png",
            key: "windSpeed"
        },
        {
            title: "Visibility",
            icon: "https://cdn-icons-png.flaticon.com/512/2930/2930014.png",
            key: "visibility"
        },
        {
            title: "UV Index",
            icon: "https://cdn-icons-png.flaticon.com/512/869/869869.png",
            key: "uvIndex"
        },
        {
            title: "Pressure",
            icon: "https://cdn-icons-png.flaticon.com/512/633/633611.png",
            key: "pressure"
        },
        {
            title: "Precipitation",
            icon: "https://cdn-icons-png.flaticon.com/512/4005/4005901.png",
            key: "precipitation"
        }
    ];

    return (
        <div className="weatherStats-container">
            {weatherData.map((stat, index) => (
                <StatsBox
                    key={index}
                    img={stat.icon}
                    title={stat.title}
                    data={data[stat.key]}
                />
            ))}
        </div>
    );
}

export default WeatherStatsCard;