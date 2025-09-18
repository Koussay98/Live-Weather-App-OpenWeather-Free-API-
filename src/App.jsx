import { useState } from "react";
import "./App.css";

const api = {
  key: "*****API_KEY******",
  base: "https://api.openweathermap.org/data/2.5",
};

function App() {
  const [search, setSearch] = useState("");
  const [weather, setWeather] = useState({});

  const SearchPressed = () => {
    fetch(`${api.base}/weather?q=${search}&units=metric&appid=${api.key}`)
      .then((res) => res.json())
      .then((result) => {
        let weather = {
          name: result.name,
          temp: `${result.main.temp} °C`,
          main: result.weather[0].main,
          description: `(${result.weather[0].description})`,
        };
        setWeather(weather);
      });
  };

  return (
    <div className="App">
      <header className="App-header">
        {/* HEADER */}
        <h1>Weather</h1>

        {/* Search Box */}
        <div>
          <input
            type="text"
            placeholder="Enter City/town..."
            onChange={(e) => setSearch(e.target.value)}
          />
          <button onClick={SearchPressed}>Search</button>
        </div>

        {/* Location */}
        <p>{weather.name}</p>

        {/* Temperature F/C */}
        <p>{weather.temp}</p>

        {/* Conditions */}
        <p>{weather.main}</p>
        <p>{weather.description}</p>
      </header>
    </div>
  );
}

export default App;
