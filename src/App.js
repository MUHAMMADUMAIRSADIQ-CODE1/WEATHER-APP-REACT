import logo from './logo.svg';
import './App.css';
import './index.css';
import { useState, useEffect } from 'react';
import { ToastContainer, toast } from 'react-toastify';
function App() {
  let [data, setData] = useState(undefined)
  let [city, setCity] = useState("")
  let [showCity, setShowCity] = useState("")
  let [weatherData, setWeatherData] = useState([])
  let [cityData, setCityData] = useState([]);
  let [status, setStatus] = useState("");
  useEffect(() => {
    if (!navigator.geolocation) {
      toast.error("Geolocation supported nahi");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;

        fetch(
          `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=e50b7d004a366be73c30684487b8c89d&units=metric`
        )
          .then(res => res.json())
          .then(result => {
            if (result.cod === 200) {
              setWeatherData([result]);
              toast.success("Current location weather loaded");
              setCityData([result.name.toLowerCase()]);
            } else {
              toast.error("Weather load nahi ho saka");
            }
          });
      },
      () => toast.error("Location allow nahi ki")
    );
  }, []);
  useEffect(() => {
    if (showCity === "") return;
    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${showCity}&appid=e50b7d004a366be73c30684487b8c89d&units=metric`).then((res) =>
      res.json()).then((data) => {
        if (data.message === "city not found") {
          setData(undefined);
          toast.error(`${showCity} Not Found !`)
        }
        else {
          if (cityData !== undefined && cityData.includes(showCity)) {
            console.log("city main agaya", cityData)
            setData(undefined);
            toast.error(`${showCity} Already Added`)
          }
          else {
            setCityData([...cityData, showCity])
            setData(data);
            toast.success(`${showCity} Found !`)
          }
        };
      })
    setCity("")
    console.log(cityData)
  }, [showCity])
  useEffect(() => {
    if (data !== undefined) {
      setWeatherData(pre => [...pre, data])
    }
  }, [data]);
  console.log(weatherData)
  function deleteCard(index) {
    console.log(index)
    let filterData = weatherData.filter((item, i) => i !== index)
    setWeatherData(filterData);
    let filterCity = cityData.filter((item, i) => i !== index);
    setCityData(filterCity);
  }
  return (
    <>
      <ToastContainer position='top-center' />
      <div class="app">
        <div className="weather-card">

          <h1 class="title">Weather App</h1>
          <p class="subtitle">Check weather of any city</p>

          <div class="search-box">
            <input
              type="text"
              placeholder="Enter city name"
              class="city-input"
              value={city}
              onChange={(e) => setCity((e.target.value).toLowerCase())}
              onKeyDown={(e) => e.key === "Enter" && setShowCity(city)}

            />
            <button class="search-btn" onClick={() => setShowCity(city)} title='Search'>Search</button>
          </div>

          <div class="result">
            <h2 class="city-name">City {data === undefined ? "Name" : showCity}</h2>
            <p class="temperature">{data === undefined ? "--°C" : `${Math.round(data.main.temp)}°C`}</p>
            <p class="status">{data === undefined ? "Weather status" : data.weather[0].description}</p>
          </div>

        </div>

      </div>
      <div className='wrapper'>
        {
          weatherData !== undefined ? weatherData.map((item, index) => <Card obj={item} key={index} index={index} func={deleteCard} />) : ""
        }
      </div>
    </>
  );
}

export default App;

function Card({ obj, index, func }) {
  return (

    <div className={`weather-card-ui weather-${(obj.weather[0].main).toLowerCase()}`} style={{ position: "relative" }}>
      <h2 className="city" title='City'>{obj !== undefined ? `${obj.name}` : "City Name"}</h2>
      <h1 style={{ position: "absolute", right: "8px", top: "0px", cursor: "pointer" }} onClick={() => func(index)} title='Close'> &times;</h1>
      <p className="temp" title='Temperature'>{obj !== undefined ? `${Math.round(obj.main.temp)}°C` : "--°C"}</p>
      <p className="status" title='Status'>{obj !== undefined ? ` ${obj.weather[0].description}` : "status"}</p>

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


