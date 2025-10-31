import './SunriseSunsetCard.css'

function SunriseSunsetCard({sunrise, sunset}) {
    return (
        <div className="SunriseSunsetCard glassify">
            <div className="header">Sunrise and Sunset</div>
            <div className="container">
                <div className="sunrise-section">
                    <div className="icon">
                        <img src="https://cdn-icons-png.flaticon.com/512/869/869869.png" alt="sunrise icon" />
                    </div>
                    <div className="content">
                        <div className="title">Sunrise</div>
                        <div className="sunrise-time">{sunrise}</div>
                    </div>
                </div>
                <div className="sunset-section">
                    <div className="icon">
                        <img src="https://cdn-icons-png.flaticon.com/512/10691/10691340.png" alt="sunset icon"/>
                    </div>
                    <div className="content">
                        <div className="title">Sunset</div>
                        <div className="sunrise-time">{sunset}</div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default SunriseSunsetCard;
