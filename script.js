const apiKey = 'c89f9ab054a7cab3e5012bedceaa9c12';
const searchBtn = document.querySelector('#search-btn');
const cityInput = document.querySelector('#city-input');

searchBtn.addEventListener('click', () => {
    const city = cityInput.value.trim();
    if (city) {
        getWeather(city);
    } else {
        alert("Please enter a city name.");
    }
});

cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const city = cityInput.value.trim();
        if (city) getWeather(city);
    }
});

async function getWeather(city) {
    // Note the use of backticks here
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("City not found. Check your spelling.");
        }

        const data = await response.json();
        displayWeather(data); // Fixed typo in function call

    } catch (error) {
        alert(error.message);
    }
}

function displayWeather(data) {
    // Show the container
    document.querySelector('#weather-info').style.display = 'block';

    // Update text content - added missing $ for country
    document.querySelector('#city-name').textContent = `${data.name}, ${data.sys.country}`;
    document.querySelector('#temp').textContent = `${Math.round(data.main.temp)}°C`;
    document.querySelector('#description').textContent = data.weather[0].description;

    document.querySelector('#humidity').textContent = `${data.main.humidity}%`;
    document.querySelector('#wind').textContent = `${data.wind.speed} km/h`;

    // Update icon
    const iconCode = data.weather[0].icon;
    document.querySelector('#weather-icon').src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

    // Update date
    const options = { weekday: 'long', day: 'numeric', month: 'long' };
    document.querySelector('#date').textContent = new Date().toLocaleDateString('en-US', options);
}