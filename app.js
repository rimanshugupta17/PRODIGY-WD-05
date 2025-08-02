const apiKey = "e45e42937e6542779c3171651250108"; // Updated API key

async function getWeather() {
  const cityInput = document.getElementById("cityInput").value.trim();
  const weatherInfo = document.getElementById("weatherInfo");

  if (cityInput === "") {
    weatherInfo.innerHTML = "❗ Please enter a city name.";
    return;
  }

  const city = cityInput.toLowerCase() + ",in"; // Append ",in" for Indian cities
const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&aqi=no`;

  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error("City not found");

    const data = await response.json();
    const { name, main, weather } = data;

    weatherInfo.innerHTML = `
      <h2>${name}</h2>
      <p>🌡 Temperature: ${main.temp}°C</p>
      <p>💧 Humidity: ${main.humidity}%</p>
      <p>☁ Weather: ${weather[0].description}</p>
    `;
  } catch (error) {
    weatherInfo.innerHTML = "❌ Error: " + error.message;
  }
}