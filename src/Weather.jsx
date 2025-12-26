import React, { useEffect, useState } from "react";
 
const Weather = () => {
  const [inputVal, setInputVal] = useState("");
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
 
  const handleOnClick = async () => {
    setLoading(true);
    try {
      const response = await fetch(
        `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${inputVal}&aqi=yes`
      );
      console.log(response);
      if (response.status != 200) {
        setError(true);
        setLoading(false);
        setWeatherData(null);
        console.log("Error is true now");
        return;
      }
 
      const data = await response.json();
      console.log(data);
 
      setWeatherData(data);
      setLoading(false);
      setError(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
      setError(true);
    }
  };
 
  return (
    <>
      <div className="min-h-screen bg-[#0d0d0d] text-gray-200 flex flex-col items-center p-6">
 
        {/* Input + Button */}
        <div className="flex items-center gap-3 mb-8">
          <input
            type="text"
            placeholder="Enter your city name"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            className="border border-gray-600 bg-[#1a1a1a] text-gray-200 px-4 py-2 rounded-lg focus:outline-none focus:border-blue-500 transition"
          />
 
          <button
            onClick={handleOnClick}
            className="border border-blue-600 text-blue-400 px-4 py-2 rounded-lg hover:bg-blue-600 hover:text-white transition cursor-pointer shadow"
          >
            Get Weather
          </button>
        </div>
 
        <div className="text-center">
 
          {loading && (
            <h1 className="text-xl text-orange-400 font-semibold animate-pulse">
              Loading...
            </h1>
          )}
 
          {!loading && error && (
            <h1 className="text-red-500 text-xl font-semibold">
              City not found ❌
            </h1>
          )}
 
          {!loading && !error && weatherData != null && (
            <span className="bg-[#1a1a1a] border border-gray-700 p-6 rounded-2xl shadow-xl inline-block">
 
              <h2 className="text-2xl font-semibold text-blue-400 mb-2">
                {weatherData.location.name} - {weatherData.location.region}
              </h2>
 
              <h3 className="text-gray-300 text-lg mb-2">
                {weatherData.current.condition.text}
              </h3>
 
              <img
                src={weatherData.current.condition.icon}
                alt="weather-img"
                className="mx-auto my-3 w-20"
              />
 
              <h2 className="text-4xl font-bold text-yellow-400">
                {weatherData.current.temp_c}°C
              </h2>
 
            </span>
          )}
 
        </div>
      </div>
    </>
  );
};
 
export default Weather;
 
 