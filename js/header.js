const days = [
    "Sunday", "Monday", "Tuesday",
    "Wednesday", "Thursday", "Friday", "Saturday"
];

const months = [
    "January", "February", "March",
    "April", "May", "June",
    "July", "August", "September",
    "October", "November", "December"
];

const dateEle = document.querySelector('.grp h2');
const timeEle = document.querySelector('.grp h1');
const cityEle = document.querySelector('.header1 h4');
const tempEl = document.querySelector('.header2 h2');
const conditionEl = document.querySelector('.header2 h4');
const humidityEl = document.querySelector('.humidity');
const windEl = document.querySelector('.wind');
const precipitationEl = document.querySelector('.precipitation');
const weatherIconEl = document.querySelector('#weatherIcon');


const apiKey = "8d5c9640de1376043cb17f761d5c4fa9";
const city = "Jaipur";

if ("geolocation" in navigator) {
    console.log("Geolocation supported");
} else {
    console.log("Geolocation NOT supported");
}

function getUserLocation() {
    navigator.geolocation.getCurrentPosition(
        (position) => {
            const lat = position.coords.latitude;
            const lon = position.coords.longitude;

            fetchWeatherByCoords(lat, lon);
        },
        (error) => {
            console.error("Location error:", error);
            conditionEl.textContent = "Location permission denied";
        }
    );
}
getUserLocation();



// const API_KEY = "YOUR_API_KEY";

async function fetchWeatherByCoords(lat, lon) {
    try {
        const res = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`
        );

        if (!res.ok) throw new Error("Weather fetch failed");


        const data = await res.json();

        const temp = Math.round(data.main.temp);
        const condition = data.weather[0].description;
        const humidity = data.main.humidity;
        const wind = data.wind.speed;
        const city = data.name;

        // const iconCode = data.weather[0].icon;
        // weatherIconEl.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
        // weatherIconEl.alt = data.weather[0].description;


        tempEl.textContent = `${temp}°C`;
        conditionEl.textContent = condition;
        humidityEl.textContent = `Humidity: ${humidity}%`;
        windEl.textContent = `Wind: ${wind} km/h`;
        precipitationEl.textContent = `Precipitation: ${data.clouds.all}%`;

        cityEle.textContent = city;

    } catch (err) {
        console.error(err);
        conditionEl.textContent = "Unable to load weather";
    }
}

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
setInterval(updateDateTime, 1000);

