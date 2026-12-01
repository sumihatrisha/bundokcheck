let apiKey = localStorage.getItem("openWeatherApiKey") || "";
const mountains = [
    {
        name: "Mt. Pulag",
        location: "Benguet / Ifugao",
        elevation: 2926,
        lat: 16.5975,
        lon: 120.8992
    },
    {
        name: "Mt. Tabayoc",
        location: "Benguet",
        elevation: 2842,
        lat: 16.70,
        lon: 120.90
    },
    {
        name: "Mt. Amuyao",
        location: "Mountain Province",
        elevation: 2702,
        lat: 17.03,
        lon: 121.03
    },
    {
        name: "Mt. Tapulao",
        location: "Zambales",
        elevation: 2037,
        lat: 15.482,
        lon: 120.1205
    },
    {
        name: "Mt. Arayat",
        location: "Pampanga",
        elevation: 1026,
        lat: 15.20,
        lon: 120.75
    },
    {
        name: "Mt. Pinatubo",
        location: "Zambales / Pampanga",
        elevation: 1486,
        lat: 15.142,
        lon: 120.35
    },
    {
        name: "Mt. Mayon",
        location: "Albay",
        elevation: 2462,
        lat: 13.2558,
        lon: 123.6858
    },
    {
        name: "Mt. Isarog",
        location: "Camarines Sur",
        elevation: 1966,
        lat: 13.66,
        lon: 123.38
    },
    {
        name: "Mt. Bulusan",
        location: "Sorsogon",
        elevation: 1565,
        lat: 12.77,
        lon: 124.05
    },
    {
        name: "Mt. Banahaw",
        location: "Quezon / Laguna",
        elevation: 2158,
        lat: 14.07,
        lon: 121.49
    },
    {
        name: "Mt. Makiling",
        location: "Laguna",
        elevation: 1090,
        lat: 14.136,
        lon: 121.195
    },
    {
        name: "Mt. Batulao",
        location: "Batangas",
        elevation: 811,
        lat: 14.07,
        lon: 120.80
    },
    {
        name: "Mt. Ulap",
        location: "Benguet",
        elevation: 1846,
        lat: 16.370,
        lon: 120.630
    },
    {
        name: "Mt. Pico de Loro",
        location: "Cavite / Batangas",
        elevation: 688,
        lat: 14.19,
        lon: 120.62
    },

    {
        name: "Mt. Kanlaon",
        location: "Negros Occidental / Negros Oriental",
        elevation: 2465,
        lat: 10.4100,
        lon: 123.1300
    },
    {
        name: "Mt. Madja-as",
        location: "Antique",
        elevation: 2117,
        lat: 11.3892,
        lon: 122.1625
    },
    {
        name: "Mt. Guiting-Guiting",
        location: "Romblon",
        elevation: 2058,
        lat: 12.4167,
        lon: 122.5692
    },

    {
        name: "Mt. Halcon",
        location: "Oriental Mindoro",
        elevation: 2582,
        lat: 13.2625,
        lon: 120.9950
    },
    {
        name: "Mt. Baco",
        location: "Oriental / Occidental Mindoro",
        elevation: 2488,
        lat: 13.35,
        lon: 120.97
    },

    {
        name: "Mt. Apo",
        location: "Davao del Sur / Cotabato",
        elevation: 2954,
        lat: 6.98734,
        lon: 125.27103
    },
    {
        name: "Mt. Dulang-Dulang",
        location: "Bukidnon",
        elevation: 2938,
        lat: 8.1167,
        lon: 124.9233
    },
    {
        name: "Mt. Kitanglad",
        location: "Bukidnon",
        elevation: 2899,
        lat: 8.136,
        lon: 124.915
    },
    {
        name: "Mt. Kalatungan",
        location: "Bukidnon",
        elevation: 2880,
        lat: 7.95,
        lon: 124.75
    },
    {
        name: "Mt. Ragang",
        location: "Lanao del Sur",
        elevation: 2815,
        lat: 7.68,
        lon: 124.50
    },
    {
        name: "Mt. Malindang",
        location: "Misamis Occidental",
        elevation: 2404,
        lat: 8.2175,
        lon: 123.6367
    },
    {
        name: "Mt. Matutum",
        location: "South Cotabato",
        elevation: 2286,
        lat: 6.37,
        lon: 124.48
    },
    {
        name: "Mt. Hamiguitan",
        location: "Davao Oriental",
        elevation: 1620,
        lat: 6.72,
        lon: 126.17
    },
    {
        name: "Mt. Hibok-Hibok",
        location: "Camiguin",
        elevation: 1332,
        lat: 9.22,
        lon: 124.67
    },
    {
        name: "Mt. Mantalingajan",
        location: "Palawan",
        elevation: 2085,
        lat: 8.8183,
        lon: 117.675
    },
    {
        name: "Mt. Kalawitan",
        location: "Mountain Province",
        elevation: 2714,
        lat: 17.105,
        lon: 120.967
    },
    {
        name: "Mt. Sicapoo",
        location: "Ilocos Norte",
        elevation: 2354,
        lat: 18.18,
        lon: 120.80
    },
    {
        name: "Mt. Balatukan",
        location: "Misamis Oriental",
        elevation: 2450,
        lat: 8.78,
        lon: 125.00
    },
    {
        name: "Mt. Parker",
        location: "South Cotabato",
        elevation: 1824,
        lat: 6.11,
        lon: 124.89
    },
    {
        name: "Mt. Talinis",
        location: "Negros Oriental",
        elevation: 1903,
        lat: 9.20,
        lon: 123.20
    },
    {
        name: "Mt. Timpoong",
        location: "Camiguin",
        elevation: 1580,
        lat: 9.18,
        lon: 124.72
    },
    {
        name: "Mt. Napulak",
        location: "Iloilo",
        elevation: 1239,
        lat: 11.03,
        lon: 122.11
    },
    {
        name: "Mt. Manunggal",
        location: "Cebu",
        elevation: 1003,
        lat: 10.46,
        lon: 123.77
    },
    {
        name: "Mt. Lantoy",
        location: "Cebu",
        elevation: 593,
        lat: 9.95,
        lon: 123.45
    },
    {
        name: "Mt. Kiamo",
        location: "Bukidnon",
        elevation: 1800,
        lat: 8.15,
        lon: 124.93
    }
]; 

document.getElementById("mountainCount").textContent =
    mountains.length + "+";

const map = L.map("map").setView(
    [12.2, 122.0],
    5
);

L.tileLayer(
    "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
    {
        attribution: "&copy; OpenStreetMap contributors"
    }
).addTo(map);

let selectedMountain = mountains[0];

let markers = [];

mountains.forEach(function(mountain) {

    let marker = L.marker([
        mountain.lat,
        mountain.lon
    ]).addTo(map);

    marker.bindPopup(
        "<b>" + mountain.name + "</b><br>" +
        mountain.location + "<br>" +
        mountain.elevation + " meters"
    );

    marker.on("click", function() {

        selectMountain(mountain);

    });

    markers.push(marker);

});

const mountainSearchForm =
    document.getElementById("mountainSearchForm");
const mountainSearch =
    document.getElementById("mountainSearch");
const mountainSearchOptions =
    document.getElementById("mountainSearchOptions");
const mountainSearchStatus =
    document.getElementById("mountainSearchStatus");

mountains.forEach(function(mountain) {
    const option = document.createElement("option");
    option.value = mountain.name;
    option.label = mountain.location;
    mountainSearchOptions.appendChild(option);
});

mountainSearchForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const query = mountainSearch.value.trim().toLocaleLowerCase();
    if (!query) {
        mountainSearchStatus.textContent =
            "Enter a mountain name or location to search.";
        return;
    }

    const mountain = mountains.find(function(item) {
        return item.name.toLocaleLowerCase() === query;
    }) || mountains.find(function(item) {
        return item.name.toLocaleLowerCase().includes(query) ||
            item.location.toLocaleLowerCase().includes(query);
    });

    if (!mountain) {
        mountainSearchStatus.textContent =
            "No mountain found. Try a mountain name or location.";
        return;
    }

    selectMountain(mountain);
    mountainSearchStatus.textContent = "Showing " + mountain.name + ".";

    const marker = markers[mountains.indexOf(mountain)];
    map.setView([mountain.lat, mountain.lon], 9);
    marker.openPopup();
});


function selectMountain(mountain) {

    selectedMountain = mountain;

    document.getElementById("mountainName")
        .textContent = mountain.name;

    document.getElementById("mountainLocation")
        .textContent =
        mountain.location + " · " +
        mountain.elevation.toLocaleString() +
        " meters";

    document.getElementById("status")
        .textContent =
        "Mountain selected. Click Check Conditions.";

}

function getSummitTemperature(
    temperature,
    elevation
) {

    const adjustment =
        6.5 * (elevation / 1000);

    return temperature - adjustment;

}

function getVerdict(weather) {

    const wind =
        weather.wind.speed * 3.6;

    const rain =
        weather.rain?.["1h"] || 0;

    const visibility =
        weather.visibility / 1000;

    let danger = false;
    let caution = false;

    let reasons = [];

    if (wind >= 40) {

        danger = true;
        reasons.push("Strong wind");

    }

    else if (wind >= 25) {

        caution = true;
        reasons.push("Moderate to strong wind");

    }

    if (rain >= 4) {

        danger = true;
        reasons.push("Heavy rain");

    }

    else if (rain > 0) {

        caution = true;
        reasons.push("Rain");

    }

    if (visibility < 1) {

        danger = true;
        reasons.push("Very low visibility");

    }

    else if (visibility < 3) {

        caution = true;
        reasons.push("Reduced visibility");

    }


    let level;

    if (danger) {

        level = "Major";

    }

    else if (caution) {

        level = "Moderate";

    }

    else {

        level = "Minor";

    }


    return {
        level: level,
        reasons: reasons,
        wind: wind,
        visibility: visibility
    };

}

function displayVerdict(level, reason) {

    const verdict =
        document.getElementById("verdict");

    verdict.className = "verdict";


    if (level === "Careful") {

        verdict.classList.add("yellow");

    }

    else if (level === "Don't go") {

        verdict.classList.add("red");

    }


    document.getElementById("verdictTitle")
        .textContent = level;

    document.getElementById("verdictReason")
        .textContent = reason;

}


/* =====================================
   WEATHER ICON
===================================== */

function getWeatherIcon(condition) {

    condition = condition.toLowerCase();

    if (condition.includes("rain")) {
        return "🌧";
    }

    if (condition.includes("cloud")) {
        return "☁️";
    }

    if (condition.includes("thunder")) {
        return "⛈";
    }

    if (
        condition.includes("fog") ||
        condition.includes("mist")
    ) {
        return "🌫";
    }

    if (condition.includes("snow")) {
        return "❄️";
    }

    return "☀️";

}

async function checkWeather() {

    const status =
        document.getElementById("status");

    const button =
        document.getElementById("checkBtn");


    // CHECK API KEY

    if (!apiKey) {

        status.textContent =
            "Enter and save your OpenWeather API key first.";

        return;

    }


    button.disabled = true;
    button.textContent = "Checking...";

    status.textContent =
        "Getting mountain weather information...";


    try {

        const currentURL =
            "https://api.openweathermap.org/data/2.5/weather" +
            "?lat=" + selectedMountain.lat +
            "&lon=" + selectedMountain.lon +
            "&appid=" + encodeURIComponent(apiKey) +
            "&units=metric";

        const forecastURL =
            "https://api.openweathermap.org/data/2.5/forecast" +
            "?lat=" + selectedMountain.lat +
            "&lon=" + selectedMountain.lon +
            "&appid=" + encodeURIComponent(apiKey) +
            "&units=metric";

        const responses = await Promise.all([

            fetch(currentURL),

            fetch(forecastURL)

        ]);


        if (!responses[0].ok || !responses[1].ok) {

            throw new Error(
                "Weather API error. Check your API key."
            );

        }


        const currentWeather =
            await responses[0].json();

        const forecastData =
            await responses[1].json();

        const summitTemp =
            getSummitTemperature(
                currentWeather.main.temp,
                selectedMountain.elevation
            );

        const result =
            getVerdict(currentWeather);

        document.getElementById("temperature")
            .textContent =
            summitTemp.toFixed(1) + "°C";

        document.getElementById("wind")
            .textContent =
            Math.round(result.wind) + " km/h";

        document.getElementById("visibility")
            .textContent =
            result.visibility.toFixed(1) + " km";

        const reason = result.reasons.length
            ? result.reasons.join(", ") +
              " reported near the mountain."
            : "No major threshold triggered by available data.";

        displayVerdict(
            result.level,
            reason
        );

        const dailyWeather = {};


        forecastData.list.forEach(function(item) {

            const date =
                new Date(item.dt * 1000)
                .toLocaleDateString("en-CA");

            if (!dailyWeather[date]) {

                dailyWeather[date] = [];

            }

            dailyWeather[date].push(item);

        });


        const days =
            Object.values(dailyWeather).slice(0, 3);

        const forecastHTML = days.map(
            function(items, index) {

                const averageTemp =
                    items.reduce(
                        (sum, item) =>
                            sum + item.main.temp,
                        0
                    ) / items.length;


                const summitForecast =
                    getSummitTemperature(
                        averageTemp,
                        selectedMountain.elevation
                    );


                const representative =
                    items[Math.floor(items.length / 2)];


                const rainChance =
                    Math.round(
                        Math.max(
                            ...items.map(item => item.pop || 0)
                        ) * 100
                    );


                const dayName =
                    new Date(items[0].dt * 1000)
                    .toLocaleDateString(
                        "en-US",
                        { weekday: "short" }
                    );


                const label =
                    index === 0
                    ? "TODAY"
                    : dayName.toUpperCase();


                const icon =
                    getWeatherIcon(
                        representative.weather[0].main
                    );


                return `
                    <div class="day">

                        <p>${label}</p>

                        <h3>${icon}</h3>

                        <strong>
                            ${summitForecast.toFixed(0)}°C
                        </strong>

                        <br>

                        <small>
                            ${rainChance}% rain chance
                        </small>

                    </div>
                `;

            }

        ).join("");


        document.getElementById("forecast")
            .innerHTML = forecastHTML;


        status.textContent =
            "Weather updated for " +
            selectedMountain.name +
            ". Conditions are estimates.";

    }


    catch(error) {

        status.textContent =
            error.message;

    }


    finally {

        button.disabled = false;

        button.textContent =
            "Check Conditions";

    }

}

document.getElementById("checkBtn")
    .addEventListener(
        "click",
        checkWeather
    );

const apiKeyInput = document.getElementById("apiKey");
const apiKeyStatus = document.getElementById("apiKeyStatus");

if (apiKey) {
    apiKeyInput.value = apiKey;
    apiKeyStatus.textContent = "API key saved";
}

document.getElementById("apiKeyForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        apiKey = apiKeyInput.value.trim();

        if (!apiKey) {
            localStorage.removeItem("openWeatherApiKey");
            apiKeyStatus.textContent = "API key removed";
            apiKeyInput.value = "";
            document.getElementById("status").textContent =
                "Enter and save your OpenWeather API key first.";
            return;
        }

        localStorage.setItem("openWeatherApiKey", apiKey);
        apiKeyStatus.textContent = "API key saved";
        document.getElementById("status").textContent =
            "API key saved. Select Check Conditions.";

    });

document.getElementById("mapBtn")
    .addEventListener("click", function() {

        map.fitBounds(
            mountains.map(m => [
                m.lat,
                m.lon
            ]),
            { padding: [20, 20] }
        );

    });

selectMountain(mountains[0]);