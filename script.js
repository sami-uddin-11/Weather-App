async function getWeather(event) {
  event.preventDefault(); // stop page refresh

  const city = document.getElementById("city").value;
  if (!city) return alert("Enter city");

  const geoURL = `https://geocoding-api.open-meteo.com/v1/search?name=${city}`;
  const geoRes = await fetch(geoURL);
  const geoData = await geoRes.json();

  if (!geoData.results) {
    alert("City not found");
    return;
  }

  const { latitude, longitude, name } = geoData.results[0];

  const weatherURL = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`;
  const weatherRes = await fetch(weatherURL);
  const weatherData = await weatherRes.json();

  const temp = weatherData.current_weather.temperature;
  const wind = weatherData.current_weather.windspeed;

  document.getElementById("temp").innerText = temp + "°C";
  document.getElementById("place").innerText = name;
  document.getElementById("desc").innerText = "Wind: " + wind + " km/h";
}
