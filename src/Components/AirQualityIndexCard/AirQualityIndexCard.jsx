import AQI from "./AQI";
import './AirQualityIndexCard.css';

function AirQualityIndexCard({ percent, label, label2, particles }) {
  return (
    <div className="aqi glassify">
      <div className="aqi-title">Air Quality Index</div>
      <div className="aq-content">
      <AQI percent={percent} label={label} value={percent} label2={label2} />
      <hr />
      <div className="particle-data">
      {particles.map(({ label, value }, index) => {
        let colorClass = "green";
        if (value > 100) colorClass = "red"; // High pollution
        else if (value > 50) colorClass = "orange"; // Moderate pollution

        return (
          <div className="particle-value" key={index}>
            <div className={`icon ${colorClass}`}></div>
            <div className="content">
              <div className="value">{value}</div>
              <div className="label">{label}</div>
            </div>
          </div>
        );
      })}
      </div>
      </div>
    </div>
  );
}

export default AirQualityIndexCard;