import './App.css';
import CurrentLocation from './Components/CurrentLocation/CurrentLocation';
import DailyForecastCard from './Components/DailyForecastCard/DailyForecastCard';
import RainChanceChart from './Components/RainChanceChart/RainChanceChart';
import SunriseSunsetCard from './Components/SunriseSunsetCard/SunriseSunsetCard';
import WeatherStatsCard from './Components/WeatherStatsCard/WeatherStatsCard';
import ForecastWeatherChart from './Components/ForecastWeatherChart/ForecastWeatherChart';
import AirQualityIndexCard from './Components/AirQualityIndexCard/AirQualityIndexCard';
import { useEffect, useState } from 'react';

function App() {

  const [currentLocation, setCurrentLocation] = useState({
    latitude: 26.846694,
    longitude: 80.946166,
  });
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (cp) => {
        setCurrentLocation({
          latitude: cp.coords.latitude,
          longitude: cp.coords.longitude,
        });
      },
      (err) => {
        setCurrentLocation({
          latitude: 26.846694,
          longitude: 80.946166,
        });
        alert(err.message + " Using Default Location (Lucknow)");
      }
    );
  }, []);

  useEffect(() => {
    if (!currentLocation.latitude && !currentLocation.longitude) {
      return;
    }

    setLoading(true);
    
    const QPARAMS = `?key=${import.meta.env.VITE_API_KEY}&q=${currentLocation.latitude},${currentLocation.longitude}&days=8&aqi=yes&alerts=no`;

    fetch(import.meta.env.VITE_BASE_URL + QPARAMS, { method: "get" })
      .then((promise) => promise.json())
      .then((response) => {
        setWeatherData(response);
        // console.log(response); 
      })
      .catch((error) => {
        console.error("Error fetching weather data:", error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [currentLocation]);

  const getDayOfWeek = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { weekday: 'long' });
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loader"></div>
      </div>
    );
  }

  if (!weatherData) {
    return <div>Error loading weather data. Please refresh the page.</div>;
  }

  const { location, current, forecast } = weatherData;
  const todayForecast = forecast.forecastday[0];

  const dailyForecastProps = forecast.forecastday.slice(0).map(day => ({
    icon: `https:${day.day.condition.icon}`,
    temp: Math.round(day.day.maxtemp_c),
    day: getDayOfWeek(day.date),
  }));

  const weatherStatsProps = {
    humidity: `${current.humidity}%`,
    windSpeed: `${current.wind_kph} km/h`,
    visibility: `${current.vis_km} km`,
    uvIndex: `${current.uv}`,
    pressure: `${current.pressure_mb} hPa`,
    precipitation: `${current.precip_mm} mm`,
  };

  const airQualityProps = {
    label: ["Good", "Moderate", "Unhealthy", "Unhealthy", "Very Unhealthy", "Hazardous"][current.air_quality['us-epa-index'] - 1],
    percent: Math.round((1 - (current.air_quality['us-epa-index'] - 1) / 5) * 100),
    particles: [
        { label: "PM10", value: Math.round(current.air_quality.pm10) },
        { label: "O3", value: Math.round(current.air_quality.o3) },
        { label: "SO2", value: Math.round(current.air_quality.so2) },
        { label: "PM2.5", value: Math.round(current.air_quality.pm2_5) },
        { label: "CO", value: Math.round(current.air_quality.co) }, 
        { label: "NO2", value: Math.round(current.air_quality.no2) }
    ]
  };

  const sunTimesProps = {
    sunrise: todayForecast.astro.sunrise,
    sunset: todayForecast.astro.sunset,
  };

  const rainChanceProps = forecast.forecastday.map(day => ({
    day: getDayOfWeek(day.date),
    value: day.day.daily_chance_of_rain,
  }));


  return (
    <>
      <div className="weather-app-container">
        <div className="weather-app-content">
          <CurrentLocation
            location={`${location.name}, ${location.country}`}
            lastUpdate={new Date(current.last_updated_epoch * 1000).toLocaleString()}
            weatherIcon={`https:${current.condition.icon}`}
            temp={`${Math.round(current.temp_c)}°C`}
            desc={current.condition.text}
            locations={[
              { location: "Mumbai", temp: "29°C" },
              { location: "Bangalore", temp: "25°C" },
              { location: "Chennai", temp: "31°C" },
              { location: "Kolkata", temp: "30°C" }
            ]}
          />
          <div className="daily-card-row">
            {dailyForecastProps.map((data, index) => (
              <DailyForecastCard
                key={index}
                icon={data.icon}
                temp={data.temp}
                day={data.day}
              />
            ))}
          </div>
          <WeatherStatsCard data={weatherStatsProps} />
          <div className="additonal-info">
            <ForecastWeatherChart data={dailyForecastProps} />
            <AirQualityIndexCard
              percent={airQualityProps.percent}
              label={airQualityProps.label}
              label2="Air Quality Index"
              particles={airQualityProps.particles}
            />
            <SunriseSunsetCard sunrise={sunTimesProps.sunrise} sunset={sunTimesProps.sunset} />
            <RainChanceChart chances={rainChanceProps} />
          </div>
        </div>
      </div>
    </>
  );
}

export default App;