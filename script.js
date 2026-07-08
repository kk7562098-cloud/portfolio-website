async function getWeather() {
    const city = document.getElementById("city").value;
    const result = document.getElementById("result");

    if (city === "") {
        result.innerHTML = "<p>Please enter a city name.</p>";
        return;
    }

    try {
        const response = await fetch(
            `https://wttr.in/${city}?format=j1`
        );

        if (!response.ok) {
            throw new Error("Failed to fetch weather");
        }

        const data = await response.json();

        result.innerHTML = `
            <h2>${city}</h2>
            <p><b>Temperature:</b> ${data.current_condition[0].temp_C} °C</p>
            <p><b>Humidity:</b> ${data.current_condition[0].humidity}%</p>
            <p><b>Wind Speed:</b> ${data.current_condition[0].windspeedKmph} km/h</p>
            <p><b>Weather:</b> ${data.current_condition[0].weatherDesc[0].value}</p>
        `;
    } catch (error) {
        result.innerHTML = "<p>Error fetching weather data.</p>";
    }
}
