function StatsBox({img, title, data}){
    return(
        <div className="statsBox glassify">
            <div className="stats-header">
                <div className="stats-icon"><img src={img} alt="stats-icon" /></div>
                <div className="stats-title">{title}</div>
            </div>
            <div className="stats-data">{data}</div>
        </div>
    )
}
export default StatsBox;