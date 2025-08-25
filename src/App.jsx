import { useState } from 'react';
import './App.css'

function App() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);

  const getWeather = async () => {
    if (!city) return alert("Enter City");
    const apiKey = "33b9e48054cdb97d213cd9061f2d2bb9";
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
    try {
      const response = await fetch(url);
      const data = await response.json();
      setWeather(data);
    } catch (error) {
      console.error("Error fetching weather data:", error);
    }
  };


  const handleSearch = () => {
    getWeather();
  };
  const getBackgroundImage = () => {
  if (!weather) return ""; 
  const condition = weather.weather[0].main;

  switch (condition) {
    case "Clear":
      return "url('/imgs/sunny.jpg')";
    case "Clouds":
      return "url('/imgs/cloudy.jpg')";
    case "Rain":
      return "url('/imgs/rainy.jpg')";
    case "Snow":
      return "url('/imgs/snow.jpg')";
    case "Thunderstorm":
      return "url('/imgs/thunder.jpg')";
    default:
      return "url('/imgs/default.jpg')";
  }

};
  return (
    <>
      <div style={{backgroundImage: getBackgroundImage()}} className="container">
        <h2 className='head'>Weather App</h2>
        <div className="two">
          <div className="input">
            <input
              type="text"
              placeholder='Enter your City'
              value={city}
              onChange={(e) => setCity(e.target.value)}
            />
            <button className='addBtn' onClick={handleSearch}>Search</button>
          </div>

          {weather && (
            <div className="list">
              <p>{weather.name}</p>
              <h2>{weather.main.temp}°C</h2>
              <p>{weather.weather[0].description}</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default App;

