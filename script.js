let next = document.querySelector('.next')
let prev = document.querySelector('.prev')

next.addEventListener('click', function () {
    let items = document.querySelectorAll('.item')
    document.querySelector('.slide').appendChild(items[0])
})

prev.addEventListener('click', function () {
    let items = document.querySelectorAll('.item')
    document.querySelector('.slide').prepend(items[items.length - 1])
});

document.addEventListener("DOMContentLoaded", function () {
    // Initialize map
    var map = L.map('leaflet-map').setView([25.276987, 55.296249], 5);

    // Add OpenStreetMap tile layer
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors'
    }).addTo(map);

    // Locations
    var locations = [
        { name: "Cairo", coords: [30.0444, 31.2357] },
        { name: "Sharm El Sheikh", coords: [27.9158, 34.3299] },
        { name: "NEOM", coords: [28.0686, 35.3252] },
        { name: "Al-Ula", coords: [26.6980, 37.9338] },
        { name: "Jeddah", coords: [21.4858, 39.1925] },
        { name: "Riyadh HQ", coords: [24.7136, 46.6753] },
        { name: "Dammam", coords: [26.3927, 50.0570] },
        { name: "Bahrain", coords: [26.0667, 50.5577] },
        { name: "Doha", coords: [25.2854, 51.5310] },
        { name: "Dubai", coords: [25.276987, 55.296249] }
    ];

    // Add markers with permanent tooltips
    locations.forEach(location => {
        L.marker(location.coords)
            .addTo(map)
            .bindTooltip(`<b>${location.name}</b>`, { permanent: true, direction: "top" })
            .openTooltip();
    });

    // Make map responsive
    function resizeMap() {
        var mapContainer = document.getElementById('leaflet-map');
        if (window.innerWidth < 640) {
            mapContainer.style.height = '300px';
        } else if (window.innerWidth < 1024) {
            mapContainer.style.height = '400px';
        } else {
            mapContainer.style.height = '500px';
        }
        map.invalidateSize(); // Refresh Leaflet map size
    }

    window.addEventListener('resize', resizeMap);
    resizeMap(); // initial call
});
