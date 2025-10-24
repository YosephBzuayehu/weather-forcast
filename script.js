
        document.addEventListener('DOMContentLoaded', function() {
            // DOM Elements
            const cityInput = document.getElementById('city-input');
            const searchBtn = document.getElementById('search-btn');
            const unitButtons = document.querySelectorAll('.unit-btn');
            const weatherContainer = document.getElementById('weather-container');
            
            // State
            let currentUnit = 'celsius';
            let currentWeatherData = null;
            
            // Initialize the app
            function init() {
                // Get user's location if permitted
                if (navigator.geolocation) {
                    navigator.geolocation.getCurrentPosition(
                        position => {
                            const { latitude, longitude } = position.coords;
                            getWeatherByCoords(latitude, longitude);
                        },
                        error => {
                            // Default to a popular city if location access is denied
                            getWeatherByCity('London');
                        }
                    );
                } else {
                    // Geolocation not supported
                    getWeatherByCity('London');
                }
                
                // Event listeners
                searchBtn.addEventListener('click', searchCity);
                cityInput.addEventListener('keypress', function(e) {
                    if (e.key === 'Enter') searchCity();
                });
                
                unitButtons.forEach(button => {
                    button.addEventListener('click', function() {
                        // Update active unit button
                        unitButtons.forEach(btn => btn.classList.remove('active'));
                        this.classList.add('active');
                        
                        // Set current unit and re-render
                        currentUnit = this.getAttribute('data-unit');
                        if (currentWeatherData) {
                            renderWeather(currentWeatherData);
                        }
                    });
                });
            }
            
            // Search for a city
            function searchCity() {
                const city = cityInput.value.trim();
                if (city) {
                    getWeatherByCity(city);
                }
            }
            
            // Get weather by city name
            async function getWeatherByCity(city) {
                showLoading();
                try {
                    // In a real app, you would call a weather API here
                    // For demonstration, we'll use mock data
                    await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate API delay
                    
                    // Mock weather data
                    const mockWeatherData = generateMockWeatherData(city);
                    currentWeatherData = mockWeatherData;
                    renderWeather(mockWeatherData);
                } catch (error) {
                    showError('Failed to fetch weather data. Please try again.');
                }
            }
            
            // Get weather by coordinates
            async function getWeatherByCoords(lat, lon) {
                showLoading();
                try {
                    // In a real app, you would call a weather API here
                    // For demonstration, we'll use mock data
                    await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate API delay
                    
                    // Mock weather data
                    const mockWeatherData = generateMockWeatherData('Your Location');
                    currentWeatherData = mockWeatherData;
                    renderWeather(mockWeatherData);
                } catch (error) {
                    showError('Failed to fetch weather data. Please try again.');
                }
            }
            
            // Render weather data
            function renderWeather(data) {
                const { city, current, forecast } = data;
                
                weatherContainer.innerHTML = `
                    <div class="current-weather">
                        <h2>${city}</h2>
                        <div class="weather-icon">
                            <i class="${getWeatherIcon(current.condition)}"></i>
                        </div>
                        <div class="temperature">
                            ${convertTemp(current.temp, currentUnit)}°${currentUnit === 'celsius' ? 'C' : 'F'}
                        </div>
                        <div class="weather-description">${current.condition}</div>
                        <div class="weather-details">
                            <div class="detail">
                                <i class="fas fa-wind"></i>
                                <span>${current.wind_speed} km/h</span>
                                <span>Wind</span>
                            </div>
                            <div class="detail">
                                <i class="fas fa-tint"></i>
                                <span>${current.humidity}%</span>
                                <span>Humidity</span>
                            </div>
                            <div class="detail">
                                <i class="fas fa-compress-alt"></i>
                                <span>${current.pressure} hPa</span>
                                <span>Pressure</span>
                            </div>
                        </div>
                    </div>
                    <h3 style="text-align: center; margin: 20px 0 10px;">5-Day Forecast</h3>
                    <div class="forecast">
                        ${forecast.map(day => `
                            <div class="forecast-day">
                                <div class="forecast-date">${day.date}</div>
                                <div class="forecast-icon">
                                    <i class="${getWeatherIcon(day.condition)}"></i>
                                </div>
                                <div class="forecast-temp">
                                    ${convertTemp(day.max_temp, currentUnit)}°/${convertTemp(day.min_temp, currentUnit)}°
                                </div>
                                <div class="forecast-condition">${day.condition}</div>
                            </div>
                        `).join('')}
                    </div>
                `;
            }
            
            // Show loading state
            function showLoading() {
                weatherContainer.innerHTML = `
                    <div class="loading">
                        <i class="fas fa-spinner fa-spin"></i> Loading weather data...
                    </div>
                `;
            }
            
            // Show error state
            function showError(message) {
                weatherContainer.innerHTML = `
                    <div class="error">
                        <i class="fas fa-exclamation-circle"></i> ${message}
                    </div>
                `;
            }
            
            // Convert temperature based on selected unit
            function convertTemp(temp, unit) {
                if (unit === 'fahrenheit') {
                    return Math.round((temp * 9/5) + 32);
                }
                return Math.round(temp);
            }
            
            // Get appropriate weather icon
            function getWeatherIcon(condition) {
                condition = condition.toLowerCase();
                if (condition.includes('sun') || condition.includes('clear')) {
                    return 'fas fa-sun';
                } else if (condition.includes('cloud')) {
                    return 'fas fa-cloud';
                } else if (condition.includes('rain')) {
                    return 'fas fa-cloud-rain';
                } else if (condition.includes('snow')) {
                    return 'fas fa-snowflake';
                } else if (condition.includes('thunder') || condition.includes('storm')) {
                    return 'fas fa-bolt';
                } else if (condition.includes('fog') || condition.includes('mist')) {
                    return 'fas fa-smog';
                } else {
                    return 'fas fa-cloud';
                }
            }
            
            // Generate mock weather data for demonstration
            function generateMockWeatherData(city) {
                const conditions = ['Sunny', 'Partly Cloudy', 'Cloudy', 'Rainy', 'Thunderstorms', 'Snowy'];
                const currentCondition = conditions[Math.floor(Math.random() * conditions.length)];
                
                // Generate current weather
                const current = {
                    temp: Math.floor(Math.random() * 30) + 5, // 5° to 35°C
                    condition: currentCondition,
                    humidity: Math.floor(Math.random() * 50) + 30, // 30% to 80%
                    wind_speed: Math.floor(Math.random() * 30) + 5, // 5 to 35 km/h
                    pressure: Math.floor(Math.random() * 100) + 1000 // 1000 to 1100 hPa
                };
                
                // Generate forecast
                const forecast = [];
                const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
                const today = new Date();
                
                for (let i = 1; i <= 6; i++) {
                    const date = new Date();
                    date.setDate(today.getDate() + i);
                    const condition = conditions[Math.floor(Math.random() * conditions.length)];
                    
                    forecast.push({
                        date: days[date.getDay()],
                        condition: condition,
                        max_temp: Math.floor(Math.random() * 15) + current.temp - 5,
                        min_temp: Math.floor(Math.random() * 10) + current.temp - 10
                    });
                }
                
                return {
                    city: city,
                    current: current,
                    forecast: forecast
                };
            }
            
            // Initialize the application
            init();
        });
    