const OPENWEATHER_URL = "https://api.openweathermap.org/data/2.5/weather";

/**
 * Validate input and proxy a current-weather request to OpenWeatherMap.
 * Keeps the API key on the server and returns an HTTP status + JSON body.
 */
async function fetchWeatherForCity(rawCity, apiKey) {
    const city = typeof rawCity === "string" ? rawCity.trim() : "";

    if (!city) {
        return { status: 400, body: { error: "Please enter a city name." } };
    }

    if (!apiKey) {
        return {
            status: 500,
            body: { error: "Server configuration error: missing API key." },
        };
    }

    const url = `${OPENWEATHER_URL}?q=${encodeURIComponent(city)}&units=metric&appid=${encodeURIComponent(apiKey)}`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (!response.ok || Number(data.cod) !== 200) {
            const status = Number(data.cod) || response.status || 502;
            return {
                status: status >= 400 && status < 600 ? status : 502,
                body: { error: data.message || "Unable to fetch weather data." },
            };
        }

        return { status: 200, body: data };
    } catch {
        return {
            status: 502,
            body: { error: "Failed to reach the weather service." },
        };
    }
}

module.exports = { fetchWeatherForCity };
