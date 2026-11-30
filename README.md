WeatherWise

weatherwise is simple weather application that helps users check current weather conditions and plan their days.

Features

.Search for weather by city name
.View current temperature and weather conditions
.Check humidity , wind speed and feels like temperature
.View a 7-days weather forecast
.Sort forecast by temperature
.Display error message when city cannot be found(error handling)
.Responsive design for mobile and desktop

Technologies used:

.HTML
.CSS
.JavaScript
.Open-Meteo API

API used:

WeatherWise uses Open-Meteo API to retrieve weather information.

Two APIs used are:
1.Geocoding API - Finds the coordinates for searched city
2.Weather Forecast API - Provides current weather and a 7-day forecast.

Project Structure

weatherwise/
├── index.html
├── style.css
├── script.js
├── .gitignore
└── README.md

How to Run Locally

1.Clone the repository

git clone https://github.com/undegeya/weatherwise

2.Open the project folder

cd weatherwise

3.Open index.html in your browser
4.Enter a city name and click search

How To Use
1.Enter a city name in the search box
2.Click search to view current weather
3.Check the weather details
4.View the 7-days forecast
5.Use the sorting option to arrange temperature

Deployment

The application has been deployed on two web servers(Web01 and Web02).
HAProxy has been configured on LB01 to distribute incoming requests between both servers.
Detailed deployment instructions and server configurations documented here.

Testing

The application has been tested for:
.City search
.Current weather display
.7-day forecast
.Temperature sorting
.Invalid city input
.Mobile responsiveness

Demo Video

watch full video here: https://youtu.be/Zb_uqB28O7I

Live Application

Link: http://3.9.14.74

Credits

Weather data is provided by Open-Meteo.
WeatherWise was developed as part of a Software Engineering assignment by:
Full Name: NDEGEYA Nina UWASE
Email: u.ndegeya@alustudent.com
