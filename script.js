const API_KEY = "3fb3b2814396e85084255e521324e075";

// 🔍 Get Weather
async function getWeather(cityName) {
  const city = cityName || document.getElementById("cityInput").value;

  if (!city) return alert("Enter city");

  const res = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
  );

  const data = await res.json();

  const res2 = await fetch(
    `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`
  );

  const forecastData = await res2.json();

  if (data.cod !== 200) return alert("City not found");

  displayWeather(data);
  displayForecast(forecastData);
}

// 📍 GPS
function getLocation() {
  navigator.geolocation.getCurrentPosition(async (pos) => {
    const lat = pos.coords.latitude;
    const lon = pos.coords.longitude;

    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
    );
    const data = await res.json();

    const res2 = await fetch(
      `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
    );
    const forecastData = await res2.json();

    displayWeather(data);
    displayForecast(forecastData);
  });
}

// 🌡️ Display Weather
function displayWeather(data) {
  document.getElementById("cityName").innerText = data.name;
  document.getElementById("temp").innerText = data.main.temp + "°C";
  document.getElementById("condition").innerText = data.weather[0].main;
  document.getElementById("humidity").innerText = data.main.humidity + "%";
  document.getElementById("wind").innerText = data.wind.speed + " km/h";

  const now = new Date();
  document.getElementById("date").innerText = now.toDateString();

  const condition = data.weather[0].main.toLowerCase();
  const icon = document.getElementById("icon");

  document.body.className = "";

  if (condition.includes("clear")) {
    icon.innerHTML = "☀️";
    document.body.classList.add("sunny");
  } else if (condition.includes("cloud")) {
    icon.innerHTML = "☁️";
    document.body.classList.add("cloudy");
  } else if (condition.includes("rain")) {
    icon.innerHTML = "🌧";
    document.body.classList.add("rainy");
    createRain();
  } else {
    icon.innerHTML = "🌤";
  }
}

// 📅 Forecast
function displayForecast(data) {
  const container = document.getElementById("forecast");
  container.innerHTML = "";

  const daily = data.list.filter((item, i) => i % 8 === 0);

  daily.forEach((item) => {
    container.innerHTML += `
      <div class="forecast-card">
        <p>${new Date(item.dt_txt).toDateString().slice(0,3)}</p>
        <p>${item.main.temp}°C</p>
      </div>
    `;
  });
}

// 🌧 Rain effect
function createRain() {
  const rain = document.createElement("div");
  rain.classList.add("rain");

  for (let i = 0; i < 100; i++) {
    const drop = document.createElement("div");
    drop.classList.add("drop");
    drop.style.left = Math.random() * 100 + "vw";
    rain.appendChild(drop);
  }

  document.body.appendChild(rain);
}

// ⌨️ Enter key
document.getElementById("cityInput")
  .addEventListener("keypress", (e) => {
    if (e.key === "Enter") getWeather();
  });