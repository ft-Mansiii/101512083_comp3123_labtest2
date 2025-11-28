export default function WeatherCard({ info }) {
  if (!info || !info.main || !info.weather) {
    return null; // nothing to show yet
  }

  const icon = info.weather[0].icon;

  return (
    <div className="weather-card">
      <h2>{info.name}</h2>

      <img
        src={`http://openweathermap.org/img/wn/${icon}@2x.png`}
        alt="weather icon"
      />

      <h1>{Math.round(info.main.temp)}°C</h1>
      <p style={{ textTransform: "capitalize" }}>
        {info.weather[0].description}
      </p>

      <div className="details">
        <p>Feels Like: {Math.round(info.main.feels_like)}°C</p>
        <p>Min: {Math.round(info.main.temp_min)}°C</p>
        <p>Max: {Math.round(info.main.temp_max)}°C</p>
      </div>

      <div className="details" style={{ marginTop: "10px" }}>
        <p>Humidity: {info.main.humidity}%</p>
        <p>Wind: {info.wind.speed} m/s</p>
      </div>
    </div>
  );
}
