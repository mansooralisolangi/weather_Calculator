
// < 10 ==> too cold you may ill
// < 20 ==> too cold dont go outside
// < 30 ==> cold take a jacket
// < 35 ==> normal temperature
// < 40 ==> too much heat take a water bottle
// >50 ==> too much heat, you may have a heat stroke

// let temperature = prompt("enter temperature of your area")

// if (temperature >= 50) {
//     alert("too much heat, you may have a heat stroke")

// } else if (temperature >= 40 && temperature < 50) {
//     alert("too much heat take a water bottle")

// } else if (temperature >= 30 && temperature < 40) {
//     alert("normal temperature")

// } else if (temperature >= 20 && temperature < 30) {
//     alert("cold take a jacket")

// } else if (temperature >= 10 && temperature < 20) {
//     alert("too cold dont go outside")

// } else {
//     alert("too cold you may ill")
// }

function weatherCity() {
    let city_N = document.getElementById("propmt_weather").value.toLowerCase();
    document.getElementById("result").style.display = "block"; 
    let now = new Date();
    let formattedDate = now.toLocaleString();

    if (city_N === "karachi") {
        document.getElementById("city_name").innerHTML = "Karachi";
        document.getElementById("current_date_and_time").innerHTML = formattedDate;
        document.getElementById("weather_info").innerHTML = "Sunny, 32°C 🌞";
    } else if (city_N === "lahore") {
        document.getElementById("city_name").innerHTML = "Lahore";
        document.getElementById("current_date_and_time").innerHTML = formattedDate;
        document.getElementById("weather_info").innerHTML = "Hot, 35°C 🌡️";
    } else if (city_N === "islamabad") {
        document.getElementById("city_name").innerHTML = "Islamabad";
        document.getElementById("current_date_and_time").innerHTML = formattedDate;
        document.getElementById("weather_info").innerHTML = "Cloudy, 28°C ☁️";
    } else if (city_N === "quetta") {
        document.getElementById("city_name").innerHTML = "Quetta";
        document.getElementById("current_date_and_time").innerHTML = formattedDate;
        document.getElementById("weather_info").innerHTML = "Cool, 22°C 🌤️";
    } else if (city_N === "peshawar") {
        document.getElementById("city_name").innerHTML = "Peshawar";
        document.getElementById("current_date_and_time").innerHTML = formattedDate;
        document.getElementById("weather_info").innerHTML = "Warm, 30°C 🌞";
    } else if (city_N === "hydrabad") {
        document.getElementById("city_name").innerHTML = "hydrabad";
        document.getElementById("current_date_and_time").innerHTML = formattedDate;
        document.getElementById("weather_info").innerHTML = "Hot, 35°C 🌡️";
    } 
    else {
        document.getElementById("result").innerHTML = "City not found Here ❌";
       
    }
}
