import { useState, useEffect } from "react";
import WeatherCard from "./components/WeatherCard";
import SearchBar from "./components/SearchBar";
import "./App.css";

export default function App() {
  const [city, setCity] = useState("Toronto");
  const [weather, setWeather] = useState(null);

  const fetchWeather = async () => {
    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${process.env.REACT_APP_KEY}&units=metric`;
      const response = await fetch(url);
      const data = await response.json();

      console.log("API response:", data);

      // if city not found
      if (data.cod === "404") {
        setWeather(null);
        return;
      }

      setWeather(data);
    } catch (err) {
      console.error("Error fetching weather:", err);
    }
  };

  useEffect(() => {
    fetchWeather();
  }, [city]);

  return (
    <div className="app-container">
      <SearchBar onSearch={setCity} />

      {/* If we have weather data, show card */}
      {weather ? (
        <WeatherCard info={weather} />
      ) : (
        <p style={{ color: "white", marginTop: "20px" }}>
          Search for a valid city 🌎
        </p>
      )}
    </div>
  );
}
