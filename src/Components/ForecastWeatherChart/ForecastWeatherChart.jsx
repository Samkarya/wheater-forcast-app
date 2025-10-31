import {
  LineChart,
  XAxis,
  YAxis,
  Line,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import "./ForecastWeatherChart.css";

function ForecastWeatherChart({ data }) {
  return (
    <div className="forecast glassify">
      <div className="header">Forecast Weather</div>

      <ResponsiveContainer width="100%" height={200}>
        <LineChart data={data}>
          <XAxis
            dataKey="day"
            stroke="#aaa"
            tick={{ fill: "#ccc", fontSize: 12 }}
            axisLine={{ stroke: "#555" }}
            tickLine={{ stroke: "#555" }}
          />
          <YAxis
            stroke="#aaa"
            tick={{ fill: "#ccc", fontSize: 12 }}
            axisLine={{ stroke: "#555" }}
            tickLine={{ stroke: "#555" }}
            domain={["dataMin - 1", "dataMax + 1"]}
          />
          <Tooltip
            contentStyle={{
              background: "rgba(0,0,0,0.75)",
              border: "1px solid rgba(255,255,255,0.2)",
              borderRadius: "8px",
              color: "#fff",
            }}
            labelStyle={{ color: "#ff7f50", fontWeight: "bold" }}
            formatter={(value) => [`${value} °C`, "Temperature"]}
          />
          <Line
            type="monotone"
            dataKey="temp"
            stroke="#ff7f50"
            strokeWidth={2}
            dot={{ r: 4, fill: "#ff7f50", strokeWidth: 2, stroke: "#ff7f50" }}
            activeDot={{
              r: 6,
              fill: "#ff7f50",
              stroke: "#fff",
              strokeWidth: 2,
            }}
            label={{
              position: "top",
              fill: "#fff",
              fontSize: 13,
              formatter: (value) => `${value} °C`,
            }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default ForecastWeatherChart;