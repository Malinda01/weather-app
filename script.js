const API_KEY = " bad7ea9f2e5d887beba79c9351147015"; // Replace this!

document.getElementById("search-btn").addEventListener("click", () => {
  const city = document.getElementById("city-input").value;
  if (!city) return alert("Please enter a city!");

  fetchWeather(city);
});

async function fetchWeather(city) {
  const response = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
  );

  if (!response.ok) {
    alert("City not found!");
    return;
  }

  const data = await response.json();
  displayWeather(data);
}

function displayWeather(data) {
  document.getElementById("weather-result").classList.remove("hidden");
  document.getElementById("city-name").textContent = data.name;
  document.getElementById("temp").textContent = `${data.main.temp}°C`;
  document.getElementById("desc").textContent = data.weather[0].description;
}
