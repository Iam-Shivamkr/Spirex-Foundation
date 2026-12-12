/* =====================================
   WEATHERLY - WEATHER APP
   API: Open-Meteo (Free, No API Key)
===================================== */

// 1. API CONFIGURATION

const GEOCODING_URL = "https://geocoding-api.open-meteo.com/v1/search";
const WEATHER_URL = "https://api.open-meteo.com/v1/forecast";

// 2. DOM ELEMENTS

const searchForm = document.getElementById("searchForm");
const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const messageArea = document.getElementById("messageArea");

const unitToggle = document.getElementById("unitToggle");

let currentWeather = null;
let currentUnit = "C";

// 3. SEARCH FORM EVENT

searchForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const city = cityInput.value.trim();

  if (!city) {
    showMessage("Please enter a city name.", "error");
    return;
  }

  getWeather(city);
});

// 4. FETCH WEATHER DATA

async function getWeather(city) {
  showMessage("Fetching weather information...", "loading");

  searchBtn.disabled = true;

  try {
    const locationUrl =
      `${GEOCODING_URL}?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;

    const locationResponse = await fetch(locationUrl);
    if (!locationResponse.ok) {
      throw new Error("Unable to search for that city.");
    }

    const locationData = await locationResponse.json();
    if (!locationData.results || locationData.results.length === 0) {
      throw new Error("City not found. Please try another city.");
    }

    const location = locationData.results[0];
    const weatherUrl =
      `${WEATHER_URL}?latitude=${location.latitude}` +
      `&longitude=${location.longitude}` +
      `&current=temperature_2m,relative_humidity_2m,apparent_temperature,` +
      `is_day,weather_code,cloud_cover,pressure_msl,wind_speed_10m,visibility` +
      `&daily=temperature_2m_max,temperature_2m_min,sunrise,sunset` +
      `&timezone=auto&forecast_days=1`;

    const weatherResponse = await fetch(weatherUrl);
    if (!weatherResponse.ok) {
      throw new Error("Unable to fetch weather information.");
    }

    const weatherData = await weatherResponse.json();
    if (!weatherData.current) {
      throw new Error("Weather data is unavailable for this location.");
    }

    currentWeather = normalizeWeatherData(location, weatherData);

    displayWeather(currentWeather);

    messageArea.innerHTML = "";

    cityInput.value = "";
  } catch (error) {
    showMessage(error.message, "error");
  } finally {
    searchBtn.disabled = false;
  }
}

// 5. DISPLAY WEATHER DATA

function displayWeather(data) {
  const temperature = data.temperature;
  const feelsLike = data.feelsLike;
  const minTemp = data.minTemp;
  const maxTemp = data.maxTemp;
  const humidity = data.humidity;
  const windSpeed = data.windSpeed;
  const pressure = data.pressure;
  const visibility = data.visibility;
  const cloudiness = data.clouds;
  const weather = data.weather;

  // Location
  document.getElementById("cityName").textContent = data.city;

  document.getElementById("countryName").textContent =
    data.region
      ? `${data.region}, ${data.country}`
      : data.country;

  // Temperature
  document.getElementById("temperature").innerHTML =
    `${formatTemperature(temperature)}<span>°${currentUnit}</span>`;

  document.getElementById("feelsLike").textContent =
    `Feels like ${formatTemperature(feelsLike)}°${currentUnit}`;

  document.getElementById("minTemp").textContent =
    `${formatTemperature(minTemp)}°`;

  document.getElementById("maxTemp").textContent =
    `${formatTemperature(maxTemp)}°`;

  // Weather condition
  document.getElementById("description").textContent = weather.description;

  document.getElementById("weatherCondition").textContent = weather.main;

  const icon = document.getElementById("weatherIcon");
  icon.src = weather.icon;
  icon.alt = weather.description;

  // Humidity
  document.getElementById("humidity").textContent = `${humidity}%`;

  document.getElementById("windSpeed").textContent =
    `${Math.round(windSpeed)} km/h`;

  // Pressure
  document.getElementById("pressure").textContent = `${pressure} hPa`;

  // Visibility
  document.getElementById("visibility").textContent =
    visibility == null ? "Not available" : `${(visibility / 1000).toFixed(1)} km`;

  // Cloud coverage
  document.getElementById("clouds").textContent = `${cloudiness}%`;

  // Sunrise and sunset
  document.getElementById("sunrise").textContent = formatLocalTime(data.sunrise);
  document.getElementById("sunset").textContent = formatLocalTime(data.sunset);

  // Coordinates
  document.getElementById("coordinates").textContent =
    `${data.latitude.toFixed(2)}, ${data.longitude.toFixed(2)}`;

  // Last updated time
  document.getElementById("updateTime").innerHTML =
    `<i class="fa-regular fa-clock"></i>
         Updated: ${formatLocalTime(data.updatedAt)}`;
}

// 6. TEMPERATURE CONVERSION

function normalizeWeatherData(location, weatherData) {
  const current = weatherData.current;
  const daily = weatherData.daily;
  const weather = getWeatherDescription(current.weather_code, current.is_day);

  return {
    city: location.name,
    country: location.country || "",
    region: location.admin1 || "",
    latitude: location.latitude,
    longitude: location.longitude,
    temperature: current.temperature_2m,
    feelsLike: current.apparent_temperature,
    minTemp: daily.temperature_2m_min[0],
    maxTemp: daily.temperature_2m_max[0],
    humidity: current.relative_humidity_2m,
    windSpeed: current.wind_speed_10m,
    pressure: current.pressure_msl,
    visibility: current.visibility,
    clouds: current.cloud_cover,
    sunrise: daily.sunrise[0],
    sunset: daily.sunset[0],
    updatedAt: current.time,
    weather,
  };
}

function getWeatherDescription(code, isDay) {
  const day = isDay === 1 ? "d" : "n";
  let main = "Clear";
  let description = "clear sky";
  let iconCode = `01${day}`;

  if (code === 1) {
    main = "Mostly clear";
    description = "mainly clear";
    iconCode = `02${day}`;
  } else if (code === 2) {
    main = "Clouds";
    description = "partly cloudy";
    iconCode = `03${day}`;
  } else if (code === 3) {
    main = "Clouds";
    description = "overcast";
    iconCode = `04${day}`;
  } else if (code === 45 || code === 48) {
    main = "Fog";
    description = "fog";
    iconCode = `50${day}`;
  } else if ([51, 53, 55, 56, 57].includes(code)) {
    main = "Drizzle";
    description = "drizzle";
    iconCode = `09${day}`;
  } else if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) {
    main = "Rain";
    description = "rain";
    iconCode = `10${day}`;
  } else if ([71, 73, 75, 77, 85, 86].includes(code)) {
    main = "Snow";
    description = "snow";
    iconCode = `13${day}`;
  } else if (code >= 95) {
    main = "Thunderstorm";
    description = "thunderstorm";
    iconCode = `11${day}`;
  }

  return {
    main,
    description,
    icon: `https://openweathermap.org/img/wn/${iconCode}@4x.png`,
  };
}

function formatTemperature(tempCelsius) {
  if (currentUnit === "F") {
    return Math.round((tempCelsius * 9) / 5 + 32);
  }

  return Math.round(tempCelsius);
}

// 7. CELSIUS / FAHRENHEIT TOGGLE

unitToggle.addEventListener("click", function () {
  if (!currentWeather) {
    return;
  }

  currentUnit = currentUnit === "C" ? "F" : "C";

  unitToggle.textContent = `°${currentUnit}`;

  displayWeather(currentWeather);
});

// 8. CITY LOCAL TIME FORMATTER

function formatCityTime(timestamp, timezoneOffset) {
  const date = new Date((timestamp + timezoneOffset) * 1000);

  return date.toISOString().substring(11, 16);
}

function formatLocalTime(localDateTime) {
  if (!localDateTime) {
    return "--:--";
  }

  const timePart = localDateTime.includes("T")
    ? localDateTime.split("T")[1]
    : localDateTime;

  return timePart.substring(0, 5);
}

// 9. ERROR AND LOADING MESSAGES

function showMessage(message, type) {
  messageArea.innerHTML = "";

  const messageElement = document.createElement("div");

  messageElement.className = `message ${type}`;

  messageElement.textContent = message;

  if (type === "loading") {
    const icon = document.createElement("i");

    icon.className = "fa-solid fa-spinner fa-spin";

    messageElement.prepend(icon);

    icon.style.marginRight = "9px";
  }

  messageArea.appendChild(messageElement);
}

// 10. CURRENT YEAR

const yearElement = document.getElementById("year");
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// 11. DEFAULT CITY

getWeather("Bhopal");
