// Weather Service for Plant Watering Automation
class WeatherService {
    constructor() {
        this.weatherData = null;
        this.lastUpdate = null;
        this.updateTimer = null;
        this.isActive = false;

        // Load cached weather data
        this.loadCachedData();
    }

    // Load cached weather data from localStorage
    loadCachedData() {
        const cached = localStorage.getItem('weather_data_cache');
        if (cached) {
            try {
                const data = JSON.parse(cached);
                // Only use cache if less than 1 hour old
                if (Date.now() - data.timestamp < 60 * 60 * 1000) {
                    this.weatherData = data.weather;
                    this.lastUpdate = data.timestamp;
                }
            } catch (e) {
                console.error('Failed to load cached weather data:', e);
            }
        }
    }

    // Save weather data to cache
    saveCachedData() {
        if (this.weatherData) {
            const cacheData = {
                weather: this.weatherData,
                timestamp: this.lastUpdate
            };
            localStorage.setItem('weather_data_cache', JSON.stringify(cacheData));
        }
    }

    // Fetch current weather from OpenWeatherMap API
    async fetchWeather() {
        if (!WeatherConfig.isConfigured()) {
            throw new Error('Weather service not configured. Please set API key and city.');
        }

        const url = `${WeatherConfig.API_ENDPOINT}?q=${encodeURIComponent(WeatherConfig.CITY)}&appid=${WeatherConfig.API_KEY}&units=metric`;

        try {
            const response = await fetch(url);

            if (!response.ok) {
                if (response.status === 401) {
                    throw new Error('Invalid API key. Please check your OpenWeatherMap API key.');
                } else if (response.status === 404) {
                    throw new Error('City not found. Please check the city name.');
                } else {
                    throw new Error(`Weather API error: ${response.status}`);
                }
            }

            const data = await response.json();

            this.weatherData = {
                temperature: Math.round(data.main.temp),
                humidity: data.main.humidity,
                description: data.weather[0].description,
                icon: data.weather[0].icon,
                city: data.name,
                country: data.sys.country
            };

            this.lastUpdate = Date.now();
            this.saveCachedData();

            return this.weatherData;
        } catch (error) {
            console.error('Failed to fetch weather:', error);
            throw error;
        }
    }

    // Start automatic weather updates
    start() {
        if (this.isActive) return;

        this.isActive = true;

        // Fetch immediately
        this.fetchWeather().catch(error => {
            console.error('Initial weather fetch failed:', error);
        });

        // Set up periodic updates
        this.updateTimer = setInterval(() => {
            this.fetchWeather().catch(error => {
                console.error('Weather update failed:', error);
            });
        }, WeatherConfig.UPDATE_INTERVAL);
    }

    // Stop automatic weather updates
    stop() {
        if (this.updateTimer) {
            clearInterval(this.updateTimer);
            this.updateTimer = null;
        }
        this.isActive = false;
    }

    // Get current temperature
    getTemperature() {
        return this.weatherData ? this.weatherData.temperature : null;
    }

    // Get current humidity
    getHumidity() {
        return this.weatherData ? this.weatherData.humidity : null;
    }

    // Check if temperature exceeds threshold
    isHotWeather() {
        const temp = this.getTemperature();
        return temp !== null && temp > WeatherConfig.TEMP_THRESHOLD;
    }

    // Calculate adjusted watering interval based on weather
    getAdjustedInterval(originalInterval) {
        if (!this.weatherData) {
            return originalInterval;
        }

        if (this.isHotWeather()) {
            // Decrease interval by adjustment days, but don't go below minimum
            const adjusted = originalInterval - WeatherConfig.ADJUSTMENT_DAYS;
            return Math.max(adjusted, WeatherConfig.MIN_INTERVAL);
        }

        return originalInterval;
    }

    // Get weather status for display
    getStatus() {
        if (!this.weatherData) {
            return {
                available: false,
                message: 'No weather data available'
            };
        }

        return {
            available: true,
            temperature: this.weatherData.temperature,
            humidity: this.weatherData.humidity,
            description: this.weatherData.description,
            city: this.weatherData.city,
            country: this.weatherData.country,
            lastUpdate: this.lastUpdate,
            isHot: this.isHotWeather(),
            adjustment: this.isHotWeather() ? `Watering intervals reduced by ${WeatherConfig.ADJUSTMENT_DAYS} day(s)` : 'No adjustment needed'
        };
    }

    // Format last update time
    getLastUpdateText() {
        if (!this.lastUpdate) return 'Never';

        const now = Date.now();
        const diff = now - this.lastUpdate;
        const minutes = Math.floor(diff / 60000);

        if (minutes < 1) return 'Just now';
        if (minutes < 60) return `${minutes} minute${minutes > 1 ? 's' : ''} ago`;

        const hours = Math.floor(minutes / 60);
        if (hours < 24) return `${hours} hour${hours > 1 ? 's' : ''} ago`;

        return new Date(this.lastUpdate).toLocaleString();
    }
}

// Create global weather service instance
const weatherService = new WeatherService();
