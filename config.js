// Weather Automation Configuration
const WeatherConfig = {
    // OpenWeatherMap API Configuration
    // Get your free API key at: https://openweathermap.org/appid
    API_KEY: localStorage.getItem('weather_api_key') || 'a87cb6491be7846513feea1406783c63',

    // City configuration (e.g., "Pune,IN", "London,GB")
    CITY: localStorage.getItem('weather_city') || 'Pune,IN',

    // Weather check interval in milliseconds (default: 1 hour)
    UPDATE_INTERVAL: 60 * 60 * 1000, // 1 hour

    // Temperature threshold in Celsius (decrease watering when exceeded)
    TEMP_THRESHOLD: 30,

    // Days to decrease from watering interval when temperature exceeds threshold
    ADJUSTMENT_DAYS: 1,

    // Minimum watering interval (prevent going below this)
    MIN_INTERVAL: 1,

    // API endpoint
    API_ENDPOINT: 'https://api.openweathermap.org/data/2.5/weather',

    // Save configuration to localStorage
    saveConfig: function (apiKey, city) {
        if (apiKey) {
            localStorage.setItem('weather_api_key', apiKey);
            this.API_KEY = apiKey;
        }
        if (city) {
            localStorage.setItem('weather_city', city);
            this.CITY = city;
        }
    },

    // Check if configuration is complete
    isConfigured: function () {
        return this.API_KEY && this.CITY;
    }
};
