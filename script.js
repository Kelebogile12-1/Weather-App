
const apiKey = '63b9d824cce8ae3aa99e09705eaacc70';
const searchBar = document.getElementById("search-bar");
const searchBtn = document.getElementById("search-btn");
const weatherData = document.getElementById("weather-data");
const cityTextField = document.getElementById("city");
const forecastContainer = document.createElement("div"); 
forecastContainer.classList.add("forecast");
document.body.appendChild(forecastContainer);

// AUTO LOAD WEATHER BY LOCATION
window.addEventListener('load', () => {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(position => {
            const lat = position.coords.latitude;
            const lon = position.coords.longitude;
            getWeatherByLocation(lat, lon);
            getForecastByLocation(lat, lon); 
        });
    }
});

// SEARCH BUTTON
searchBtn.addEventListener('click', () => {
    let city = cityTextField.value.trim();
    if (city) {
        getWeatherByCity(city);
        getForecastByCity(city); 
    }
});

// WEATHER FETCHERS
async function getWeatherByLocation(lat, lon) {
    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;
    getWeather(url);
}

async function getWeatherByCity(city) {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
    getWeather(url);
}

// FORECAST FETCHERS
async function getForecastByLocation(lat, lon) {
    const url = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;
    getForecast(url);
}

async function getForecastByCity(city) {
    const url = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`;
    getForecast(url);
}

// FETCH & DISPLAY WEATHER
async function getWeather(url) {
    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error("Weather data not found");
        const data = await response.json();
        displayWeather(data);
    } catch (error) {
        console.error("Error fetching weather:", error);
    }
}

function displayWeather(data) {
    const { name } = data;
    const { icon, description } = data.weather[0];
    const { temp, humidity, feels_like, temp_min, temp_max, pressure } = data.main;
    const { speed } = data.wind;
    const { country } = data.sys;

    weatherData.innerHTML = `
        <h2>${name}, ${country}</h2>
        <p>${description}</p>
        <img src="https://openweathermap.org/img/wn/${icon}@2x.png" alt="${description}" />
        <p>Temperature: ${temp}°C</p>
        <p>Feels like: ${feels_like}°C</p>
        <p>Min: ${temp_min}°C | Max: ${temp_max}°C</p>
        <p>Humidity: ${humidity}%</p>
        <p>Wind Speed: ${speed} m/s</p>
        <p>Pressure: ${pressure} hPa</p>
    `;
}

// DISPLAY FORECAST
async function getForecast(url) {
    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error("Forecast data not found");
        const data = await response.json();
        displayForecast(data);
    } catch (error) {
        console.error("Error fetching forecast:", error);
    }
}

function displayForecast(data) {
    forecastContainer.innerHTML = "<h3>4-Day Hourly Forecast</h3>";
    const forecasts = data.list.slice(0, 32); // 4 days × 8 intervals

    forecasts.forEach(item => {
        const time = new Date(item.dt * 1000).toLocaleString();
        const temp = item.main.temp;
        const icon = item.weather[0].icon;
        const description = item.weather[0].description;

        const forecastItem = document.createElement("div");
        forecastItem.classList.add("forecast-item");
        forecastItem.innerHTML = `
            <p>${time}</p>
            <img src="https://openweathermap.org/img/wn/${icon}.png" alt="${description}">
            <p>${temp}°C</p>
            <p>${description}</p>
        `;
        forecastContainer.appendChild(forecastItem);
    });
}
