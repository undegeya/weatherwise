const cityInput=document.getElementById("city");
const searchBtn=document.getElementById("searchBtn");
const message=document.getElementById("message");

let forecastData=[];

async function getWeather(){
    const city=cityInput.value.trim();

    if(!city){
        message.textContent="please enter a city name";
        return;
    }

    message.textContent="Loading weather...";
    searchBtn.disabled = true;

    try{
        //find city
        const geoUrl=`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;

        const geoResponse=await fetch(geoUrl);

        if(!geoResponse.ok){
            throw new Error("could not find city");
        }
        const geoData=await geoResponse.json();

        if(!geoData.results || geoData.results.length===0){
            throw new Error("City not found. Try another name.");
        }
        const place=geoData.results[0];
        const latitude=place.latitude;
        const longitude=place.longitude;

        //get weather
        const weatherUrl=`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=7`;

        const weatherResponse=await fetch(weatherUrl);

        if(!weatherResponse.ok){
            throw new Error("weather service is unavailable");
        }

        const data=await weatherResponse.json();

        //display weather
        document.getElementById("location").textContent=`${place.name}, ${place.country}`;

        document.getElementById("temperature").textContent=`${Math.round(data.current.temperature_2m)}°C`;

        document.getElementById("description").textContent=`${getDescription(data.current.weather_code)} | Feels like ${Math.round(data.current.apparent_temperature)}°C | Humidity: ${data.current.relative_humidity_2m}% | Wind: ${data.current.wind_speed_10m} km/h`;

        //saving and displaying forecast

        forecastData=data.daily.time.map((date,i) =>({
            date: date,
            max: data.daily.temperature_2m_max[i],
            min: data.daily.temperature_2m_min[i],
            code: data.daily.weather_code[i]
        }));
        displayForecast();

        message.textContent="";
    }
    catch(error){
        message.textContent=error.message;
    }finally{
        searchBtn.disabled=false;
    }
}
// weather codes into description
function getDescription(code){
    if(code===0) return "Clear sky";
    if(code<=3) return "Partly cloudy";
    if(code<=48) return "foggy";
    if(code<=57) return "Drizzle";
    if(code<=67) return "Rain";
    if(code<=77) return "Snow";
    if(code<=82) return "Rain Showers";
    if(code<=86) return "Snow Showers";
    if(code<=99) return "Thunderstorm";
    return "Unknown weather";
}
//display 7-days forecast
function displayForecast(){
    const forecast=document.getElementById("forecast");
    const sort=document.getElementById("sort").value;

    let days=[...forecastData];

    if(sort === "asc"){
        days.sort((a,b)=>a.max-b.max);
    }else if(sort === "desc"){
        days.sort((a,b)=>b.max-a.max);
    }
    forecast.innerHTML="";
    days.forEach(day => {
        const card=document.createElement("div");
        card.className="day";

        const date=new Date(day.date + "T00:00:00");

        const dayName=date.toLocaleDateString("en",{
            weekday:"short",
            month:"short",
            day:"numeric"
        });

        const title=document.createElement("h3");
        title.textContent=dayName;

        const description=document.createElement("p");
        description.textContent=getDescription(day.code);
        const temperature=document.createElement("p");

        temperature.textContent=`${Math.round(day.max)}°C / ${Math.round(day.min)}°C`;

        card.append(title,description,temperature);
        forecast.appendChild(card);
    });
}
//btn and keyboard events
searchBtn.addEventListener("click",getWeather);
cityInput.addEventListener("keydown",event=>{
    if(event.key==="Enter"){
        getWeather();
    }
});
//sorting forecast
document.getElementById("sort").addEventListener("change",displayForecast);