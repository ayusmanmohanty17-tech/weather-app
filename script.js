const apiKey = "b96c8f9932e4cc9e4960b3391af5f1e8";

async function getWeather() {
    const city = document.getElementById("city").value;

    if (city === "") {
        alert("Please enter a city name!");
        return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (data.cod != 200) {
            alert(data.message);
            console.log(data);
            return;
        }

        document.getElementById("cityName").innerHTML = data.name;
        document.getElementById("temp").innerHTML = Math.round(data.main.temp) + "°C";
        document.getElementById("description").innerHTML = data.weather[0].description;
        document.getElementById("humidity").innerHTML = data.main.humidity + "%";
        document.getElementById("wind").innerHTML = data.wind.speed + " km/h";

        const icon = data.weather[0].icon;
        document.getElementById("icon").src =
            `https://openweathermap.org/img/wn/${icon}@2x.png`;

    } catch (error) {
        alert("Something went wrong!");
        console.log(error);
    }
}