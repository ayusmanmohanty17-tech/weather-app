const searchForm = document.getElementById("searchForm");
const cityInput = document.getElementById("city");
const searchBtn = document.getElementById("searchBtn");
const errorEl = document.getElementById("errorMessage");
const iconEl = document.getElementById("icon");
const cityNameEl = document.getElementById("cityName");
const tempEl = document.getElementById("temp");
const descriptionEl = document.getElementById("description");
const humidityEl = document.getElementById("humidity");
const windEl = document.getElementById("wind");

function showError(message) {
    errorEl.textContent = message;
    errorEl.hidden = false;
}

function clearError() {
    errorEl.textContent = "";
    errorEl.hidden = true;
}

function setLoading(isLoading) {
    searchBtn.disabled = isLoading;
    searchBtn.textContent = isLoading ? "..." : "Search";
}

async function getWeather(event) {
    if (event) {
        event.preventDefault();
    }

    const city = cityInput.value.trim();

    if (!city) {
        showError("Please enter a city name!");
        cityInput.focus();
        return;
    }

    clearError();
    setLoading(true);

    try {
        const response = await fetch(`/api/weather?city=${encodeURIComponent(city)}`);
        const data = await response.json();

        if (!response.ok) {
            showError(data.error || "Unable to fetch weather data.");
            return;
        }

        const weather = data.weather?.[0];
        // OpenWeatherMap units=metric returns wind.speed in m/s; convert to km/h.
        const windKmh = Math.round((data.wind?.speed ?? 0) * 3.6);

        cityNameEl.textContent = data.name;
        tempEl.textContent = `${Math.round(data.main.temp)}°C`;
        descriptionEl.textContent = weather?.description ?? "";
        humidityEl.textContent = `${data.main.humidity}%`;
        windEl.textContent = `${windKmh} km/h`;

        if (weather?.icon) {
            iconEl.src = `https://openweathermap.org/img/wn/${weather.icon}@2x.png`;
            iconEl.alt = weather.description || "Weather Icon";
            iconEl.hidden = false;
        } else {
            iconEl.hidden = true;
            iconEl.removeAttribute("src");
        }
    } catch (error) {
        showError("Something went wrong. Please try again.");
        console.error(error);
    } finally {
        setLoading(false);
    }
}

searchForm.addEventListener("submit", getWeather);


searchForm.addEventListener("submit", getWeather);