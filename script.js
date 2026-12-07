
/* =========================================
   1. API KEY
========================================= */

let apiKey = "";

try {
    apiKey = localStorage.getItem("openWeatherApiKey") || "";
} catch (error) {
    console.warn("Local storage is unavailable.");
}


/* =========================================
   2. MOUNTAIN DATABASE
========================================= */

const mountains = [
    // LUZON
    { name: "Mt. Pulag", location: "Benguet / Ifugao", elevation: 2926, lat: 16.5975, lon: 120.8992 },
    { name: "Mt. Tabayoc", location: "Benguet", elevation: 2842, lat: 16.70, lon: 120.90 },
    { name: "Mt. Amuyao", location: "Mountain Province", elevation: 2702, lat: 17.03, lon: 121.03 },
    { name: "Mt. Tapulao", location: "Zambales", elevation: 2037, lat: 15.482, lon: 120.1205 },
    { name: "Mt. Arayat", location: "Pampanga", elevation: 1026, lat: 15.20, lon: 120.75 },
    { name: "Mt. Pinatubo", location: "Zambales / Pampanga", elevation: 1486, lat: 15.142, lon: 120.35 },
    { name: "Mt. Mayon", location: "Albay", elevation: 2462, lat: 13.2558, lon: 123.6858 },
    { name: "Mt. Isarog", location: "Camarines Sur", elevation: 1966, lat: 13.66, lon: 123.38 },
    { name: "Mt. Bulusan", location: "Sorsogon", elevation: 1565, lat: 12.77, lon: 124.05 },
    { name: "Mt. Banahaw", location: "Quezon / Laguna", elevation: 2158, lat: 14.07, lon: 121.49 },
    { name: "Mt. Makiling", location: "Laguna", elevation: 1090, lat: 14.136, lon: 121.195 },
    { name: "Mt. Batulao", location: "Batangas", elevation: 811, lat: 14.07, lon: 120.80 },
    { name: "Mt. Ulap", location: "Benguet", elevation: 1846, lat: 16.370, lon: 120.630 },
    { name: "Mt. Pico de Loro", location: "Cavite / Batangas", elevation: 688, lat: 14.19, lon: 120.62 },

    // VISAYAS
    { name: "Mt. Kanlaon", location: "Negros Occidental / Negros Oriental", elevation: 2465, lat: 10.4100, lon: 123.1300 },
    { name: "Mt. Madja-as", location: "Antique", elevation: 2117, lat: 11.3892, lon: 122.1625 },
    { name: "Mt. Guiting-Guiting", location: "Romblon", elevation: 2058, lat: 12.4167, lon: 122.5692 },
    { name: "Mt. Halcon", location: "Oriental Mindoro", elevation: 2582, lat: 13.2625, lon: 120.9950 },
    { name: "Mt. Baco", location: "Oriental / Occidental Mindoro", elevation: 2488, lat: 13.35, lon: 120.97 },

    // MINDANAO
    { name: "Mt. Apo", location: "Davao del Sur / Cotabato", elevation: 2954, lat: 6.98734, lon: 125.27103 },
    { name: "Mt. Dulang-Dulang", location: "Bukidnon", elevation: 2938, lat: 8.1167, lon: 124.9233 },
    { name: "Mt. Kitanglad", location: "Bukidnon", elevation: 2899, lat: 8.136, lon: 124.915 },
    { name: "Mt. Kalatungan", location: "Bukidnon", elevation: 2880, lat: 7.95, lon: 124.75 },
    { name: "Mt. Ragang", location: "Lanao del Sur", elevation: 2815, lat: 7.68, lon: 124.50 },
    { name: "Mt. Malindang", location: "Misamis Occidental", elevation: 2404, lat: 8.2175, lon: 123.6367 },
    { name: "Mt. Matutum", location: "South Cotabato", elevation: 2286, lat: 6.37, lon: 125.07 },
    { name: "Mt. Hamiguitan", location: "Davao Oriental", elevation: 1620, lat: 6.72, lon: 126.17 },
    { name: "Mt. Hibok-Hibok", location: "Camiguin", elevation: 1332, lat: 9.22, lon: 124.67 },
    { name: "Mt. Musuan", location: "Bukidnon", elevation: 646, lat: 7.877, lon: 125.068 }
];


/* =========================================
   3. CHECK HTML ELEMENTS
========================================= */

function getElement(id) {
    const element = document.getElementById(id);

    if (!element) {
        console.error("Missing HTML element: #" + id);
    }

    return element;
}


/* =========================================
   4. SELECTED MOUNTAIN
========================================= */

let selectedMountain = mountains[0];
let markers = [];
let map = null;

// Philippines boundaries
const philippinesBounds = L.latLngBounds(
    [4.0, 114.0],
    [22.5, 128.0]
);


/* =========================================
   5. INITIALIZE WEBSITE
========================================= */

function initializeWebsite() {

    const mountainCount = getElement("mountainCount");

    if (mountainCount) {
        mountainCount.textContent = mountains.length + "+";
    }

    // Check Leaflet
    if (typeof L === "undefined") {

        console.error("Leaflet is not loaded.");

        const status = getElement("status");

        if (status) {
            status.textContent =
                "Map error. Please check your Leaflet library.";
        }

        return;
    }

    // Check map element
    const mapElement = getElement("map");

    if (!mapElement) return;

    // =====================================
    // PHILIPPINES ONLY MAP
    // =====================================

    map = L.map("map", {
        center: [12.2, 122.0],
        zoom: 5,

        // Restrict map movement
        maxBounds: philippinesBounds,
        maxBoundsViscosity: 1.0,

        // Zoom restrictions
        minZoom: 5,
        maxZoom: 12
    });

    // Load map tiles
    L.tileLayer(
        "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
        {
            attribution: "&copy; OpenStreetMap contributors",
            maxZoom: 19
        }
    ).addTo(map);

    // Show entire Philippines
    map.fitBounds(philippinesBounds);

    // =====================================
    // CREATE MOUNTAIN MARKERS
    // =====================================

    mountains.forEach(function(mountain) {

        const marker = L.marker([
            mountain.lat,
            mountain.lon
        ]);

        marker.bindPopup(
            "<b>" + mountain.name + "</b><br>" +
            mountain.location + "<br>" +
            mountain.elevation.toLocaleString() + " meters"
        );

        marker.on("click", function() {
            selectMountain(mountain);
        });

        markers.push(marker);

    });

    // Initialize other features
    initializeSearch();
    initializeAPISettings();
    initializeButtons();

    selectMountain(mountains[0], false);

    console.log("Bundok Check initialized successfully.");
}


/* =========================================
   6. SELECT MOUNTAIN
========================================= */

function selectMountain(mountain, showMarker) {

    if (!mountain) return;

    const mountainChanged = selectedMountain !== mountain;
    selectedMountain = mountain;

    const selectedMarker = markers[mountains.indexOf(mountain)];

    markers.forEach(function(marker) {
        if (marker !== selectedMarker && map.hasLayer(marker)) {
            marker.remove();
        }
    });

    if (showMarker !== false && selectedMarker && !map.hasLayer(selectedMarker)) {
        selectedMarker.addTo(map);
    }

    const name = getElement("mountainName");
    const location = getElement("mountainLocation");
    const status = getElement("status");

    if (name) {
        name.textContent = mountain.name;
    }

    if (location) {
        location.textContent =
            mountain.location + " · " +
            mountain.elevation.toLocaleString() +
            " meters";
    }

    if (mountainChanged) {
        displaySafetyIndex(null);
    }

    if (status) {
        status.textContent =
            "Mountain selected. Click Check Conditions.";
    }
}


/* =========================================
   7. MOUNTAIN SEARCH
========================================= */

function initializeSearch() {

    const form = getElement("mountainSearchForm");
    const input = getElement("mountainSearch");
    const options = getElement("mountainSearchOptions");
    const searchStatus = getElement("mountainSearchStatus");

    if (!form || !input || !options) return;


    // Populate mountain options

    options.innerHTML = "";

    mountains.forEach(function(mountain) {

        const option = document.createElement("option");

        option.value = mountain.name;
        option.label = mountain.location;

        options.appendChild(option);

    });


    // Search event

    form.addEventListener("submit", function(event) {

        event.preventDefault();

        const query = input.value.trim().toLowerCase();

        if (!query) {

            if (searchStatus) {
                searchStatus.textContent =
                    "Enter a mountain name or location.";
            }

            return;
        }

        const mountain = mountains.find(function(item) {

            return item.name.toLowerCase() === query;

        }) || mountains.find(function(item) {

            return item.name.toLowerCase().includes(query) ||
                   item.location.toLowerCase().includes(query);

        });

        if (!mountain) {

            if (searchStatus) {
                searchStatus.textContent =
                    "No mountain found. Try another search.";
            }

            return;
        }

        selectMountain(mountain);

        if (searchStatus) {
            searchStatus.textContent =
                "Showing " + mountain.name + ".";
        }

        const index = mountains.indexOf(mountain);
        const marker = markers[index];

        if (map) {

            map.setView(
                [mountain.lat, mountain.lon],
                9
            );

            if (marker) {
                marker.openPopup();
            }

        }

    });

}


/* =========================================
   8. TEMPERATURE
========================================= */

function getSummitTemperature(temperature) {

    // Weather API temperature estimate.
    // This is not a measured summit temperature.

    return temperature;
}


/* =========================================
   9. WEATHER VERDICT
========================================= */

function getVerdict(weather) {

    const wind = (weather.wind?.speed || 0) * 3.6;
    const rain = weather.rain?.["1h"] || 0;

    const visibility =
        typeof weather.visibility === "number"
            ? weather.visibility / 1000
            : null;

    let danger = false;
    let caution = false;
    let riskPoints = 0;

    const reasons = [];

    // WIND
    if (wind >= 40) {

        danger = true;
        riskPoints += 55;
        reasons.push("Strong wind");

    } else if (wind >= 25) {

        caution = true;
        riskPoints += 25;
        reasons.push("Moderate to strong wind");

    }

    // RAIN
    if (rain >= 4) {

        danger = true;
        riskPoints += 50;
        reasons.push("Heavy rain");

    } else if (rain > 0) {

        caution = true;
        riskPoints += 10;
        reasons.push("Rain");

    }

    // VISIBILITY
    if (visibility !== null) {

        if (visibility < 1) {

            danger = true;
            riskPoints += 50;
            reasons.push("Very low visibility");

        } else if (visibility < 3) {

            caution = true;
            riskPoints += 15;
            reasons.push("Reduced visibility");

        }

    }

    // THUNDERSTORM
    const condition =
        weather.weather?.[0]?.main?.toLowerCase() || "";

    if (condition === "thunderstorm") {

        danger = true;
        riskPoints += 60;
        reasons.push("Thunderstorm");

    }

    // FINAL VERDICT
    let level = "Go";

    if (danger) {

        level = "Don't go";

    } else if (caution) {

        level = "Careful";

    }

    return {
        level: level,
        reasons: reasons,
        wind: wind,
        visibility: visibility,
        safetyIndex: Math.max(0, 100 - riskPoints)
    };
}


/* =========================================
   10. SAFETY INDEX AND VERDICT
========================================= */

function displaySafetyIndex(score) {

    const container = getElement("safetyIndex");
    const scoreElement = getElement("safetyScore");
    const track = getElement("safetyIndexTrack");
    const fill = getElement("safetyIndexFill");
    const note = getElement("safetyIndexNote");

    if (!container || !scoreElement || !track || !fill || !note) return;

    container.classList.remove("caution", "high-risk");

    if (score === null) {
        scoreElement.textContent = "--";
        fill.style.width = "0%";
        track.removeAttribute("aria-valuenow");
        track.setAttribute("aria-valuetext", "Not calculated");
        note.textContent =
            "Check conditions to calculate a weather estimate.";
        return;
    }

    scoreElement.textContent = String(score);
    fill.style.width = score + "%";
    track.setAttribute("aria-valuenow", String(score));
    track.setAttribute("aria-valuetext", score + " out of 100");
    note.textContent =
        "Weather-only estimate; trail conditions may differ.";

    if (score <= 50) {
        container.classList.add("high-risk");
    } else if (score < 80) {
        container.classList.add("caution");
    }
}


function displayVerdict(level, reason) {

    const verdict = getElement("verdict");
    const title = getElement("verdictTitle");
    const description = getElement("verdictReason");

    if (!verdict || !title || !description) return;

    verdict.className = "verdict";

    if (level === "Careful") {

        verdict.classList.add("yellow");

    } else if (level === "Don't go") {

        verdict.classList.add("red");

    }

    title.textContent = level;
    description.textContent = reason;
}


/* =========================================
   11. WEATHER ICON
========================================= */

function getWeatherIcon(condition) {

    condition = (condition || "").toLowerCase();

    if (condition.includes("thunder")) return "⛈";
    if (condition.includes("rain")) return "🌧";
    if (condition.includes("drizzle")) return "🌦";
    if (condition.includes("cloud")) return "☁️";

    if (condition.includes("fog") ||
        condition.includes("mist") ||
        condition.includes("haze")) return "🌫";

    if (condition.includes("snow")) return "❄️";

    return "☀️";
}


/* =========================================
   12. FORECAST DATE
========================================= */

function getLocalDate(timestamp, offset) {

    const date = new Date(
        (timestamp + offset) * 1000
    );

    return date.toISOString().slice(0, 10);
}


/* =========================================
   13. DISPLAY FORECAST
========================================= */

function displayForecast(data) {

    const forecast = getElement("forecast");

    if (!forecast || !data.list || !data.city) return;

    const daily = {};
    const offset = data.city.timezone || 0;

    // Group forecasts by local date
    data.list.forEach(function(item) {

        const date = getLocalDate(item.dt, offset);

        if (!daily[date]) {
            daily[date] = [];
        }

        daily[date].push(item);

    });

    const dates = Object.keys(daily)
        .sort()
        .slice(0, 3);

    // Build forecast cards
    forecast.innerHTML = dates.map(function(date, index) {

        const items = daily[date];

        const averageTemp = items.reduce(function(sum, item) {

            return sum + item.main.temp;

        }, 0) / items.length;

        const representative =
            items[Math.floor(items.length / 2)];

        const rainChance = Math.round(
            Math.max(
                ...items.map(function(item) {
                    return item.pop || 0;
                })
            ) * 100
        );

        const dayName = new Date(date + "T12:00:00Z")
            .toLocaleDateString("en-US", {
                weekday: "short",
                timeZone: "UTC"
            });

        const label = index === 0
            ? "TODAY"
            : dayName.toUpperCase();

        const icon = getWeatherIcon(
            representative.weather?.[0]?.main
        );

        return `
            <div class="day">
                <p>${label}</p>
                <h3>${icon}</h3>
                <strong>${getSummitTemperature(averageTemp).toFixed(0)}°C</strong>
                <br>
                <small>${rainChance}% rain chance</small>
            </div>
        `;

    }).join("");

}


/* =========================================
   14. CHECK WEATHER
========================================= */

async function checkWeather() {

    const status = getElement("status");
    const button = getElement("checkBtn");

    if (!status || !button) return;

    if (!apiKey) {

        status.textContent =
            "Enter and save your OpenWeather API key first.";

        return;
    }

    if (!selectedMountain) {

        status.textContent =
            "Please select a mountain first.";

        return;
    }

    const weatherMountain = selectedMountain;

    if (button.disabled) return;

    button.disabled = true;
    button.textContent = "Checking...";

    status.textContent =
        "Getting mountain weather information...";

    try {

        const baseURL =
            "https://api.openweathermap.org/data/2.5/";

        const parameters =
            "?lat=" + weatherMountain.lat +
            "&lon=" + weatherMountain.lon +
            "&appid=" + encodeURIComponent(apiKey) +
            "&units=metric";

        const urls = [
            baseURL + "weather" + parameters,
            baseURL + "forecast" + parameters
        ];

        // FETCH WEATHER
        const responses = await Promise.all(
            urls.map(function(url) {
                return fetch(url);
            })
        );

        // CHECK ERRORS
        for (const response of responses) {

            if (!response.ok) {

                let message = "Weather request failed.";

                try {
                    const errorData = await response.json();
                    message = errorData.message || message;
                } catch (error) {
                    // Use default error message.
                }

                throw new Error(message);
            }

        }

        // READ DATA
        const current = await responses[0].json();
        const forecast = await responses[1].json();

        if (!current.main || !current.weather?.length) {
            throw new Error("Invalid current weather data.");
        }

        if (!forecast.list?.length) {
            throw new Error("Forecast data is unavailable.");
        }

        if (selectedMountain !== weatherMountain) return;

        // TEMPERATURE
        const temperature =
            getSummitTemperature(current.main.temp);

        const temperatureElement =
            getElement("temperature");

        if (temperatureElement) {
            temperatureElement.textContent =
                temperature.toFixed(1) + "°C";
        }

        // VERDICT
        const result = getVerdict(current);
        displaySafetyIndex(result.safetyIndex);

        const windElement = getElement("wind");

        if (windElement) {
            windElement.textContent =
                Math.round(result.wind) + " km/h";
        }

        const visibilityElement =
            getElement("visibility");

        if (visibilityElement) {

            visibilityElement.textContent =
                result.visibility === null
                    ? "Unavailable"
                    : result.visibility.toFixed(1) + " km";

        }

        const reason = result.reasons.length > 0
            ? result.reasons.join(", ") +
              " reported near the mountain."
            : "No major threshold triggered by available data.";

        displayVerdict(result.level, reason);

        // FORECAST
        displayForecast(forecast);

        status.textContent =
            "Weather updated for " +
            weatherMountain.name +
            ". Conditions are estimates, not a safety guarantee.";

    } catch (error) {

        console.error("Weather Error:", error);

        status.textContent =
            "Unable to get weather: " + error.message;

    } finally {

        button.disabled = false;
        button.textContent = "Check Conditions";

    }

}


/* =========================================
   15. API KEY SETTINGS
========================================= */

function initializeAPISettings() {

    const input = getElement("apiKey");
    const form = getElement("apiKeyForm");
    const keyStatus = getElement("apiKeyStatus");

    if (!input || !form) return;

    if (apiKey) {

        input.value = apiKey;

        if (keyStatus) {
            keyStatus.textContent = "API key saved";
        }

    }

    form.addEventListener("submit", function(event) {

        event.preventDefault();

        const newKey = input.value.trim();

        if (!newKey) {

            apiKey = "";

            try {
                localStorage.removeItem("openWeatherApiKey");
            } catch (error) {
                console.warn("Unable to remove API key.");
            }

            if (keyStatus) {
                keyStatus.textContent = "API key removed";
            }

            const status = getElement("status");

            if (status) {
                status.textContent =
                    "Enter and save your OpenWeather API key first.";
            }

            return;
        }

        apiKey = newKey;

        try {

            localStorage.setItem(
                "openWeatherApiKey",
                apiKey
            );

        } catch (error) {

            console.error("Unable to save API key:", error);

        }

        if (keyStatus) {
            keyStatus.textContent = "API key saved";
        }

        const status = getElement("status");

        if (status) {
            status.textContent =
                "API key saved. Select Check Conditions.";
        }

    });

}


/* =========================================
   16. BUTTONS
========================================= */

function initializeButtons() {

    const checkButton = getElement("checkBtn");

    if (checkButton) {
        checkButton.addEventListener("click", checkWeather);
    }

    const mapButton = getElement("mapBtn");

    if (mapButton) {

        mapButton.addEventListener("click", function() {

            if (!map) return;

            // Show the entire Philippines only
            map.fitBounds(
                philippinesBounds,
                {
                    padding: [20, 20]
                }
            );

        });

    }

}


/* =========================================
   17. START WEBSITE
========================================= */

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        initializeWebsite
    );

} else {

    initializeWebsite();

}
