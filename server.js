const express = require("express");
require("dotenv").config();

const app = express();

const PORT = 3000;

console.log(
    "API Key:",
    process.env.WEATHER_API_KEY ? "Loaded" : "NOT LOADED"
);


// Serve frontend
app.use(express.static("frontend"));


// Weather API
app.get("/api/weather", async (req, res) => {

    const city = req.query.city;

    if (!city) {
        return res.status(400).json({
            error: "City is required"
        });
    }

    try {

        const apiKey = process.env.WEATHER_API_KEY;

        const url =
            `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${encodeURIComponent(city)}&aqi=yes`;

        console.log("Requesting weather for:", city);

        const response = await fetch(url);

        const data = await response.json();

        console.log("WeatherAPI:", data);


        if (!response.ok) {

            return res.status(response.status).json(data);

        }

        res.json(data);

    } catch (error) {

        console.error("SERVER ERROR:", error);

        res.status(500).json({
            error: "Server error"
        });

    }

});


app.listen(PORT, () => {

    console.log(
        `Server running at http://localhost:${PORT}`
    );

});