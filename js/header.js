const days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
const months = ["January","February","March","April","May","June","July","August","September","October","November","December"];

const dateEle = document.querySelector('.grp h2');
const timeEle = document.querySelector('.grp h1');
const cityEle = document.querySelector('.header1 h4');

const tempEl = document.querySelector('.header2 h2');
const conditionEl = document.querySelector('.header2 h4');
const humidityEl = document.querySelector('.humidity');
const windEl = document.querySelector('.wind');
const precipitationEl = document.querySelector('.precipitation');
const weatherIconEl = document.querySelector('#weatherIcon');



if (!API_KEY) {
    console.error("Missing API key");
    conditionEl.textContent = "Weather unavailable";
}

/* ================= DATE & TIME ================= */

function updateDateTime() {
    const now = new Date();

    const date = now.getDate();
    const year = now.getFullYear();
    const month = months[now.getMonth()];
    const day = days[now.getDay()];

    let hours = now.getHours();
    let minutes = now.getMinutes();

    const period = hours >= 12 ? "pm" : "am";
    hours = hours % 12 || 12;
    minutes = String(minutes).padStart(2, "0");

    dateEle.textContent = `${date} ${month} ${year}`;
    timeEle.textContent = `${day}, ${hours}:${minutes} ${period}`;
}

updateDateTime();
setInterval(updateDateTime, 1000);

/* ================= GEOLOCATION ================= */

function getUserLocation() {
    navigator.geolocation.getCurrentPosition(
        ({ coords }) => fetchWeatherByCoords(coords.latitude, coords.longitude),
        () => conditionEl.textContent = "Location permission denied"
    );
}

getUserLocation();

/* ================= WEATHER ================= */

async function fetchWeatherByCoords(lat, lon) {
    try {
        const res = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`
        );

        if (!res.ok) throw new Error("Weather fetch failed");

        const data = await res.json();

        tempEl.textContent = `${Math.round(data.main.temp)}°C`;
        conditionEl.textContent = data.weather[0].description;
        humidityEl.textContent = `Humidity: ${data.main.humidity}%`;
        windEl.textContent = `Wind: ${data.wind.speed} km/h`;
        precipitationEl.textContent = `Precipitation: ${data.rain?.["1h"] || 0}%`;

        cityEle.textContent = data.name;

        const iconCode = data.weather[0].icon;
        weatherIconEl.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
        weatherIconEl.alt = data.weather[0].description;

    } catch (err) {
        console.error(err);
        conditionEl.textContent = "Unable to load weather";
    }
}
