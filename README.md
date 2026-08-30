# 🌤️ WeatherNow

A modern and responsive weather application built with **HTML, CSS, JavaScript, Node.js, and WeatherAPI**.

WeatherNow allows users to search for any city and view real-time weather information including temperature, humidity, wind speed, visibility, pressure, UV index, and weather conditions.

## ✨ Features

* 🔎 Search weather by city name
* 🌡️ Current temperature
* 🤗 Feels-like temperature
* ☁️ Weather condition and icon
* 💧 Humidity
* 💨 Wind speed
* 👁️ Visibility
* 📊 Atmospheric pressure
* ☀️ UV index
* 🌅 Weather information
* 🎨 Dynamic background based on weather conditions
* 📱 Responsive design for desktop, tablet, and mobile
* ⚡ Loading indicator
* ❌ Proper error handling
* 🔐 API key protected using environment variables

## 🛠️ Technologies Used

### Frontend

* HTML5
* CSS3
* JavaScript
* Font Awesome

### Backend

* Node.js
* Express.js
* dotenv

### API

* WeatherAPI

## 📁 Project Structure

```text
WeatherNow/
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── .env
├── .gitignore
├── package.json
├── package-lock.json
├── server.js
└── README.md
```

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Move into the project folder:

```bash
cd WeatherNow
```

### 2. Install dependencies

Run:

```bash
npm install
```

This installs the required packages such as Express and dotenv.

### 3. Create the `.env` file

Create a file named:

```text
.env
```

in the root of the project.

Add your WeatherAPI key:

```env
WEATHER_API_KEY=YOUR_API_KEY
```

Replace `YOUR_API_KEY` with your own WeatherAPI key.

### 4. Protect your API key

Create a `.gitignore` file in the project root:

```gitignore
node_modules/
.env
```

This prevents your API key and Node.js dependencies from being uploaded to GitHub.

### 5. Start the server

Run:

```bash
npm start
```

Or:

```bash
node server.js
```

You should see:

```text
Server running at http://localhost:3000
```

### 6. Open the application

Open your browser and visit:

```text
http://localhost:3000
```

Do **not** open `frontend/index.html` directly.

## 🔐 API Security

The API key is intentionally stored in the `.env` file instead of the frontend JavaScript.

The application works like this:

```text
User
  │
  ▼
Frontend
  │
  │ /api/weather?city=London
  ▼
Node.js + Express
  │
  │ API key from .env
  ▼
WeatherAPI
  │
  ▼
Weather Data
  │
  ▼
Frontend
```

This prevents the WeatherAPI key from being directly exposed in the frontend source code.

> **Important:** Never commit your `.env` file to GitHub.

## 📦 API Endpoint

The backend exposes this endpoint:

```text
GET /api/weather?city=London
```

For example:

```text
http://localhost:3000/api/weather?city=London
```

The backend then communicates with WeatherAPI using the secret key stored in `.env`.

## 🧪 Testing

You can test the backend by opening:

```text
http://localhost:3000/api/weather?city=Delhi
```

If everything is working, you should receive a JSON response containing weather information.

Example:

```json
{
  "location": {
    "name": "Delhi",
    "country": "India"
  },
  "current": {
    "temp_c": 30,
    "humidity": 60,
    "wind_kph": 10
  }
}
```

## ⚠️ Troubleshooting

### Invalid API Key

If you receive:

```text
API key is invalid
```

check that:

1. Your API key is correct.
2. The key is correctly placed in `.env`.
3. `.env` is in the same folder as `server.js`.
4. You restarted the Node.js server after changing `.env`.
5. Your WeatherAPI account/key is active.

### Cannot connect to server

Make sure the server is running:

```bash
npm start
```

Then open:

```text
http://localhost:3000
```

### City not found

Try entering a valid city name such as:

```text
Delhi
London
Mumbai
New York
Tokyo
Paris
```

## 📱 Responsive Design

WeatherNow is designed to work across:

* 💻 Desktop
* 💻 Laptop
* 📱 Mobile
* 📲 Tablet

## 🔮 Future Improvements

Possible future features include:

* 📅 7-day weather forecast
* 🕐 Hourly weather forecast
* 📍 Current location weather
* 🌙 Dark/light mode
* ⭐ Favorite cities
* 🌧️ Rain probability
* 🌡️ Celsius/Fahrenheit switch
* 📊 Weather charts
* 🗺️ Weather map
* 🌅 Sunrise and sunset information

## 👨‍💻 Author

**Yuvraj Jha**

Built as a frontend + backend weather application project.

## 📄 License

This project is available for educational and personal use.
