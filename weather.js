const apiKey = "d7003e57504d69bfb9c17cc6ab605ac3";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const forecastUrl = "https://api.openweathermap.org/data/2.5/forecast?units=metric&q=";

const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button")

const weatherIcon = document.querySelector(".weather-icon");
const locationBtn = document.querySelector(".location-btn");
const alert = document.querySelector(".alert");

async function checkWeather(city) {
    const response = await fetch(apiUrl + city + `&appid=${apiKey}`);

    if (response.status == 401 || response.status == 404) {
        document.querySelector(".error").style.display = "block";
        document.querySelector(".weather").style.display = "none";
    }
    else {
        var data = await response.json();
        console.log(data);

        // display the data
        document.querySelector(".city").innerHTML = data.name;
        document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°C";
        document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
        document.querySelector(".wind").innerHTML = data.wind.speed + " km/h";
         
        //Hot and Cold Alert
        setTimeout(() => {
            alert.innerText = data.main.temp > 40 ? "⚠️ Heat Alert in " + data.name : data.main.temp < 30 ? "🥶 Cold Alert in " + data.name : "";
        }, 800);

        //Images
        weatherIcon.src = data.weather[0].main ? `images/${data.weather[0].main.toLowerCase()}.png` : "";

        document.querySelector(".weather").style.display = "block";
        document.querySelector(".error").style.display = "none";

        ///// 7 days forecast
        showForecast(city);

    }
}

//Search-Button Event Listener
searchBtn.addEventListener("click", () => {
    checkWeather(searchBox.value);
})

// extend 7 days

async function showForecast(city) {

    const response =await fetch(forecastUrl + city + `&appid=${apiKey}`);

    const data =await response.json();

    const forecast =document.querySelector(".forecast");

    forecast.innerHTML = "";

    const days =data.list.filter((item, index) => index % 8 === 0);

    days.slice(1, 8).forEach(day => {

        forecast.innerHTML += `

<div class="forecast-card">



<h4>
${new Date(day.dt_txt)
                .toLocaleDateString(
                    "en-US",
                    {
                        weekday: "long"
                    }
                )}
</h4>

<img src="images/${day.weather[0].main.toLowerCase()}.png">
<p>${Math.round(day.main.temp)}°C</p>

<p>${day.weather[0].main}</p>

</div>`;
    });
};


// Current LiveLocation
async function getCurrentLocationWeather() {
    navigator.geolocation.getCurrentPosition(
        async (position) => {
            const lat = position.coords.latitude;
            const lon = position.coords.longitude;
            const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`);
            const data = await response.json();
            checkWeather(data.name);
        }, () => {
            alert("Location permission denied");
        }
    );
}


// Show "Loading..."
const loading = document.querySelector(".load");

locationBtn.addEventListener("click", () => {

    loading.style.display = "block";
    loading.innerText = "Loading...";

    // Browser ko UI update karne ka chance do
    setTimeout(async () => {

        getCurrentLocationWeather();

        loading.style.display = "none";

    }, 2000);

});
/* Auto open Current Location
window.onload=()=>{
    getCurrentLocationWeather();
}*/


