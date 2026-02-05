import logo from './logo.svg';
import './App.css';
import './index.css';
import { useState, useEffect } from 'react';
function App() {
  let [data, setData] = useState(undefined)
  let [city, setCity] = useState("")
  let [showCity, setShowCity] = useState("")
  let [weatherData, setWeatherData] = useState()

  useEffect(() => {
    if (showCity === "") return;
    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${showCity}&appid=e50b7d004a366be73c30684487b8c89d&units=metric`).then((res) => res.json()).then((data) => setData(data))
  }, [showCity])

  useEffect(() => {

    if (data !== undefined) {
      console.log(data)
      setWeatherData([data])
      console.log(weatherData)
      if (weatherData) {
        setWeatherData([...weatherData, data])
      }

    }

  }, [data]);


  return (
    <>
      <div class="app">
        <div class="weather-card">

          <h1 class="title">Weather App</h1>
          <p class="subtitle">Check weather of any city</p>

          <div class="search-box">
            <input
              type="text"
              placeholder="Enter city name"
              class="city-input"
              onChange={(e) => setCity(e.target.value)}
            />
            <button class="search-btn" onClick={() => setShowCity(city)}>Search</button>
          </div>

          <div class="result">
            <h2 class="city-name">City {showCity === "" ? "Name" : showCity}</h2>
            <p class="temperature">{data === undefined ? "--°C" : `${Math.round(data.main.temp)}°C`}</p>
            <p class="status">{data === undefined ? "Weather status" : data.weather[0].description}</p>
          </div>

        </div>

      </div>
      <div className='wrapper'>
        {
          weatherData !== undefined ? weatherData.map((item) => <Card obj={item} />) : ""
        }
      </div>
    </>
  );
}
// 
export default App;

function Card({ obj }) {
  return (

    <div className="weather-card-ui">
      <h2 className="city">{obj !== undefined ? `${obj.name}` : "City Name"}</h2>

      <p className="temp">{obj !== undefined ? `${Math.round(obj.main.temp)}°C` : "--°C"}</p>
      <p className="status">{obj !== undefined ? ` ${obj.weather[0].description}` : "status"}</p>

      <div className="details">

        <span>💧 Humidity :{obj !== undefined ? ` ${obj.main.humidity} %` : "Humidity %"}</span>
        <span>🌡 Pressure :{obj !== undefined ? ` ${obj.main.pressure} hPa` : "Humidity %"}</span>


        <span>🌊 SeaLevel :{obj !== undefined ? ` ${obj.main.sea_level} hPa` : "Humidity %"}</span>
        <span>👁️ Visibility :{obj !== undefined ? ` ${Math.round(obj.visibility / 1000)} Km` : "Humidity %"}</span>

        <span>🤒 Feels-like :{obj !== undefined ? ` ${Math.round(obj.main.feels_like)}°C` : "Humidity %"}</span>
      </div>
    </div>

  )
}


