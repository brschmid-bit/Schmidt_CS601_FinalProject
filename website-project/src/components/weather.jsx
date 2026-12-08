import { useEffect, useState } from "react";
import { Thermometer, Droplets } from "lucide-react";

export default function WeatherReport() {
  // If weather cannot be retrieved, default value will be 0
  const [weather, setWeather] = useState(0);

  useEffect(() => {
    // Open Meteo API URL for Selected Location Weather (Gifu, Japan)
    const apiURL =
      "https://api.open-meteo.com/v1/forecast?latitude=35.447227&longitude=136.756165&current=temperature_2m,relative_humidity_2m&timezone=Asia%2FTokyo&forecast_days=1";

    async function requestData() {
      //Referenced assignment 2 for fetch code
      try {
        const response = await fetch(apiURL);
        const weather = await response.json();

        setWeather(weather.current);
      } catch (error) {
        console.log("Error: Cannot retrieve weather data");
      }
    }
    requestData();
  }, []);

  // Checks to ensure that weather has a value (is not 0 which is the default value)
  if (weather == 0) {
    return <span className="weatherValue">Loading...</span>;
  } else {
    return (
      <div id="weather-wrapper">
        <div id="weather-container">
          <div className="weather-card">
            <Thermometer color="#2727db" size={100} />
            <h4 className="WeatherLabel">Temperature:</h4>
            <span id="temp" className="weather-value">
              {weather.temperature_2m} °C
            </span>
          </div>
          <div className="weather-card">
            <Droplets color="#2727db" size={100} />
            <h4 className="WeatherLabel">Humidity:</h4>
            <span id="humid" className="weather-value">
              {weather.relative_humidity_2m} %
            </span>
          </div>
        </div>
        <p>A weather API was used to retrieve this data.</p>
        <a href="https://open-meteo.com/">Weather data by Open-Meteo.com</a>
      </div>
    );
  }
}
