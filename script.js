// ============================
// CALIBRATED MAP CONFIGURATION (ZOOM 13.0 - FULLY INTERACTIVE)
// ============================
const map = new maplibregl.Map({
    container: 'map',
    style: 'https://tiles.openfreemap.org/styles/liberty',
    center: [9.2123, 45.4824], 
    zoom: 13.0,                
    minZoom: 10.0,             
    maxZoom: 16.0,             
    
    // EXPERIMENTAL CONTROLS: UNLOCKED INTERACTIVE VIEWPORT
    dragPan: true,            
    doubleClickZoom: true,    
    boxZoom: true,            
    keyboard: true,           
    touchZoomRotate: true,    
    
    pixelRatio: window.devicePixelRatio || 2 
});

// ============================
// GREEN-GREY MAP DESATURATION FILTER
// ============================
map.on('style.load', () => {
    const mapCanvas = map.getCanvas();
    mapCanvas.style.filter = 'grayscale(0.6) contrast(1.1) brightness(0.95) hue-rotate(25deg)';
    
    setTimeout(() => { map.resize(); }, 100);
});

// ============================
// CLEAN EXPERIMENTAL COORDINATE NODES
// ============================
const positions = {
    userNode: [9.2123, 45.4824] // Me (Blue Pulse Core)
};

// ============================
// MARKER RENDER ENGINE (SINGLE USER ATOM)
// ============================
function createUserMarker() {
    const clusterEl = document.createElement("div");
    clusterEl.className = "marker-cluster";

    const agentEl = document.createElement("div");
    agentEl.className = "agent-node";

    const mapsDotContainer = document.createElement("div");
    mapsDotContainer.className = "google-maps-dot-container";

    const breathingPulse = document.createElement("div");
    breathingPulse.className = "google-maps-pulse";

    const solidCore = document.createElement("div");
    solidCore.className = "google-maps-core";

    mapsDotContainer.appendChild(breathingPulse);
    mapsDotContainer.appendChild(solidCore);
    agentEl.appendChild(mapsDotContainer);
    clusterEl.appendChild(agentEl);
    
    return clusterEl;
}

// ============================
// EXPERIMENTAL TIMER ENGINE (30s DYNAMIC TRIGGER)
// ============================
let timerStartTime = null;
let textChanged = false;

function startExperimentalTimer(timestamp) {
    if (!timerStartTime) timerStartTime = timestamp;
    
    const elapsedSeconds = (timestamp - timerStartTime) / 1000;

    // Trigger alteration exactly at 30 seconds mark
    if (elapsedSeconds >= 30 && !textChanged) {
        const titleEl = document.getElementById("countdown-title");
        if (titleEl) {
            titleEl.textContent = "44 min left";
            
            // Visual feedback anchoring pulse flash
            titleEl.style.color = "#4cd964"; 
            setTimeout(() => { titleEl.style.color = "#1a1a1a"; }, 500);
            
            textChanged = true; 
        }
    }

    requestAnimationFrame(startExperimentalTimer);
}

// ============================
// INIT EXPERIMENT SCENE
// ============================
function runEngine() {
    // Render environmental active nodes
    new maplibregl.Marker({ element: createUserMarker(), anchor: "center" }).setLngLat(positions.userNode).addTo(map);

    // Bootstrap timing verification loop
    requestAnimationFrame(startExperimentalTimer);
}

// Async Load Guard Benchmarks
if (map.loaded()) {
    runEngine();
} else {
    map.on('load', runEngine);
}