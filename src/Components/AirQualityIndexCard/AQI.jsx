const AQI = ({
  percent = 49.95,         
  label = 'Good',     
  label2 = 'Air is Clean',     
  value = '49.95'     
}) => {
  const p = Math.max(0, Math.min(100, percent));
  const gradient = {
    background: `conic-gradient(
      #ffffff 0% ${p}%,
      transparent ${p}% 100%
    )`
  };

  return (
    <div className="progress-container">
      <div className="outer">
        <div className="progress-ring" style={gradient} />
        <div className="inner">
          <div className="label">{label}</div>
          <div className="value">{value}</div>
          <div className="label2">{label2}</div>
        </div>
      </div>
    </div>
  );
};

export default AQI;
