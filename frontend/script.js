const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const weatherContainer =
    document.getElementById("weatherContainer");

const loading =
    document.getElementById("loading");

const errorMessage =
    document.getElementById("errorMessage");


// ==============================
// SEARCH BUTTON
// ==============================

searchBtn.addEventListener("click", () => {

    const city = cityInput.value.trim();

    if (!city) {

        showError("Please enter a city name.");

        return;
    }

    getWeather(city);
});


// ==============================
// ENTER KEY
// ==============================

cityInput.addEventListener("keydown", (event) => {

    if (event.key === "Enter") {

        const city = cityInput.value.trim();

        if (city) {
            getWeather(city);
        }
    }
});


// ==============================
// GET WEATHER
// ==============================

async function getWeather(city) {

    showLoading();

    try {

        /*
         * IMPORTANT:
         * We are calling OUR backend.
         *
         * The WeatherAPI key is NOT here.
         */

        const response = await fetch(
            `/api/weather?city=${encodeURIComponent(city)}`
        );


        const data = await response.json();

        console.log("Backend response:", data);


        if (!response.ok) {

            throw new Error(
                data.error?.message ||
                data.error ||
                "Unable to get weather"
            );
        }


        displayWeather(data);

    }

    catch (error) {

        console.error("Weather error:", error);

        showError(error.message);

    }

    finally {

        hideLoading();

    }
}


// ==============================
// DISPLAY WEATHER
// ==============================

function displayWeather(data) {

    weatherContainer.style.display = "grid";

    errorMessage.style.display = "none";


    // LOCATION

    document.getElementById("cityName").textContent =
        `${data.location.name}, ${data.location.country}`;


    // DATE

    const localDate =
        new Date(data.location.localtime);

    document.getElementById("date").textContent =
        localDate.toLocaleDateString("en-IN", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        });


    // TEMPERATURE

    document.getElementById("temperature").textContent =
        Math.round(data.current.temp_c);


    // FEELS LIKE

    document.getElementById("feelsLike").textContent =
        `${Math.round(data.current.feelslike_c)}°C`;

    document.getElementById("feelsLike2").textContent =
        `${Math.round(data.current.feelslike_c)}°C`;


    // DESCRIPTION

    document.getElementById("description").textContent =
        data.current.condition.text;


    // ICON

    document.getElementById("weatherIcon").src =
        `https:${data.current.condition.icon}`;


    // HUMIDITY

    document.getElementById("humidity").textContent =
        `${data.current.humidity}%`;


    // WIND

    document.getElementById("wind").textContent =
        `${data.current.wind_kph} km/h`;


    // VISIBILITY

    document.getElementById("visibility").textContent =
        `${data.current.vis_km} km`;


    // PRESSURE

    document.getElementById("pressure").textContent =
        `${data.current.pressure_mb} hPa`;


    // UV

    document.getElementById("uv").textContent =
        data.current.uv;


    /*
     * The current endpoint does not contain
     * today's high/low or sunrise/sunset.
     *
     * These are temporarily displayed as N/A.
     */

    document.getElementById("tempMax").textContent =
        "N/A";

    document.getElementById("tempMin").textContent =
        "N/A";

    document.getElementById("sunrise").textContent =
        "N/A";

    document.getElementById("sunset").textContent =
        "N/A";


    // CHANGE BACKGROUND

    changeBackground(
        data.current.condition.text
    );
}


// ==============================
// LOADING
// ==============================

function showLoading() {

    loading.style.display = "block";

    weatherContainer.style.display = "none";

    errorMessage.style.display = "none";
}


function hideLoading() {

    loading.style.display = "none";
}


// ==============================
// ERROR
// ==============================

function showError(message) {

    errorMessage.style.display = "block";

    errorMessage.textContent =
        `⚠️ ${message}`;

    weatherContainer.style.display = "none";
}


// ==============================
// BACKGROUND
// ==============================

function changeBackground(condition) {

    const weather =
        condition.toLowerCase();


    if (
        weather.includes("sunny") ||
        weather.includes("clear")
    ) {

        document.body.style.background =
            "linear-gradient(135deg, #f59e0b, #f97316)";

    }

    else if (
        weather.includes("cloud") ||
        weather.includes("overcast")
    ) {

        document.body.style.background =
            "linear-gradient(135deg, #475569, #94a3b8)";

    }

    else if (
        weather.includes("rain") ||
        weather.includes("drizzle")
    ) {

        document.body.style.background =
            "linear-gradient(135deg, #1e3a8a, #475569)";

    }

    else if (
        weather.includes("thunder")
    ) {

        document.body.style.background =
            "linear-gradient(135deg, #111827, #374151)";

    }

    else if (
        weather.includes("snow") ||
        weather.includes("ice")
    ) {

        document.body.style.background =
            "linear-gradient(135deg, #38bdf8, #64748b)";

    }

    else {

        document.body.style.background =
            "linear-gradient(135deg, #2563eb, #06b6d4)";
    }
}


// ==============================
// LOAD DEFAULT CITY
// ==============================

getWeather("Delhi");