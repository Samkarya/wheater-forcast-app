import React from 'react';
import './RainChanceChart.css';

function RainChanceChart({chances}) {
  return (
    <div className="rain-chance-card glassify">
      <div className="header">Chance of Rain</div>
      <div className="bars">
        {chances.map((item, index) => (
          <div key={index} className="bar-row">
            <div className="day">{item.day}</div>
            <div className="bar-container">
              <div
                className="bar-fill"
                style={{ width: `${item.value}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
      {/* <div className="labels">
      <div className="bar-row"/>
        <span>0%</span>
        <span>50%</span>
        <span>100%</span>
      </div> */}
    </div>
  );
}

export default RainChanceChart;