document.getElementById("search").addEventListener("click", async () => {
    const city = document.getElementById("city").value.trim();
    const resultDiv = document.getElementById("result");

    if (!city) {
        resultDiv.innerHTML = "Please enter a city name!";
        return;
    }

    try {
        // Using OpenWeatherMap API (replace YOUR_API_KEY with actual key)
        const apiKey = "5fa4efd574c1a9eaf4de5ad56ba915c7";
        const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`);
        const data = await res.json();

        if (data.cod !== 200) {
            resultDiv.innerHTML = `Error: ${data.message}`;
            return;
        }

        resultDiv.innerHTML = `
            <h2>${data.name}, ${data.sys.country}</h2>
            <p>Temperature: ${data.main.temp} °C</p>
            <p>Weather: ${data.weather[0].main} - ${data.weather[0].description}</p>
            <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png" alt="weather icon">
        `;
    } catch (err) {
        resultDiv.innerHTML = "Failed to fetch weather data.";
        console.error(err);
    }
});
