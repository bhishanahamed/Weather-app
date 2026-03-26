# Weather App 🌤️

A responsive weather application that provides real-time weather information and forecasts using the OpenWeatherMap API.

## Features

- 🔍 **Search by City** - Enter any city name to get current weather and forecast
- 📍 **Geolocation** - Get weather for your current location using GPS
- 🌡️ **Current Weather** - View temperature, humidity, and wind speed
- 📅 **5-Day Forecast** - See upcoming weather predictions
- 🎨 **Dynamic Backgrounds** - Background changes based on weather conditions (Sunny, Cloudy, Rainy)
- ✨ **Animations** - Smooth transitions and floating weather icons
- 📱 **Fully Responsive** - Works seamlessly on mobile, tablet, and desktop devices

## Project Structure

```
app/
├── index.html      # HTML structure
├── style.css       # Styling and responsive design
├── script.js       # JavaScript functionality
└── README.md       # This file
```

## Tech Stack

- **HTML5** - Semantic markup
- **CSS3** - Flexbox layout, gradients, animations, media queries
- **JavaScript** - API integration and DOM manipulation
- **OpenWeatherMap API** - Real-time weather data

## Getting Started

### Prerequisites

- Modern web browser (Chrome, Firefox, Safari, Edge)
- Internet connection
- Allows geolocation (for location button)

### Installation

1. Clone or download this project
2. Open `index.html` in your web browser
3. No additional setup required!

## Usage

### Search Weather by City
1. Enter a city name in the search box
2. Click the 🔍 search button
3. View the current weather and 5-day forecast

### Get Weather for Your Location
1. Click the 📍 location button
2. Allow browser permission for geolocation
3. Weather for your current location will automatically load

## API Information

This app uses the **OpenWeatherMap API** (Free Tier)
- Current Weather Data
- 5-Day Forecast
- Units: Metric (Celsius)

## Responsive Design

The app is optimized for all screen sizes:

- **Mobile** (<480px) - Compact layout with vertical stacking
- **Tablet** (480px - 768px) - Medium spacing with 3-column forecast
- **Desktop** (>768px) - Full-size layout with 4-column forecast

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Features in Detail

### Weather Information Displayed
- City name and date
- Current temperature
- Weather condition with emoji icon
- Humidity percentage
- Wind speed
- 5-day forecast with temperatures

### Dynamic Styling
- **Sunny** - Yellow/orange gradient
- **Cloudy** - Gray gradient
- **Rainy** - Blue gradient with rain animation

## Future Enhancements

- Temperature unit toggle (Celsius/Fahrenheit)
- Favorites/bookmarks for cities
- Weather alerts
- Hourly forecast
- Air quality index
- UV index

## Troubleshooting

**"City not found" message**
- Check spelling of city name
- Try searching for a major city

**Location button not working**
- Ensure browser has geolocation enabled
- Check website permissions in browser settings

**Weather not updating**
- Refresh the page
- Check internet connection

## License

This project is open source and available for personal and educational use.

## Credits

- Weather data provided by [OpenWeatherMap](https://openweathermap.org/)
- Icons and emojis for visual enhancement
