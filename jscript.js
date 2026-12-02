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
        lon: 124.80
    },
    {
        name: "Mt. Ragang",
        location: "Lanao del Sur",
        elevation: 2815,
        lat: 7.70,
        lon: 124.50
    },
    {
        name: "Mt. Talomo",
        location: "Davao del Sur",
        elevation: 2693,
        lat: 7.05,
        lon: 125.30
    },
    {
        name: "Mt. Tagubud",
        location: "Davao de Oro",
        elevation: 2670,
        lat: 7.445,
        lon: 126.2267
    },
    {
        name: "Mt. Mangabon",
        location: "Mindanao",
        elevation: 2480,
        lat: 8.50,
        lon: 125.10
    },
    {
        name: "Mt. Balatukan",
        location: "Misamis Oriental",
        elevation: 2450,
        lat: 8.77,
        lon: 124.98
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
        lon: 125.07
    },
    {
        name: "Mt. Hamiguitan",
        location: "Davao Oriental",
        elevation: 1620,
        lat: 6.72,
        lon: 126.17
    },
    {
        name: "Mt. Parker",
        location: "South Cotabato",
        elevation: 1824,
        lat: 6.113,
        lon: 124.892
    },
    {
        name: "Mt. Hibok-Hibok",
        location: "Camiguin",
        elevation: 1332,
        lat: 9.22,
        lon: 124.67
    },
    {
        name: "Mt. Musuan",
        location: "Bukidnon",
        elevation: 646,
        lat: 7.877,
        lon: 125.068
    },
    {
        name: "Mt. Makaturing",
        location: "Lanao del Sur",
        elevation: 1940,
        lat: 7.65,
        lon: 124.32
    },
    {
        name: "Mt. Busa",
        location: "South Cotabato / Sarangani",
        elevation: 2083,
        lat: 6.15,
        lon: 124.70
    }
];
]