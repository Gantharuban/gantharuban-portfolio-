import * as THREE from 'three';

/**
 * Procedural Realistic Earth Texture Generator
 * Generates high-resolution (2048x1024) equirectangular textures:
 * 1. Realistic surface diffuse map with recognizable continents, biomes (ice, deserts, forests), mountains, and shallow coastal shelves.
 * 2. Emissive city night-lights map for the dark hemisphere.
 * 3. Procedural meteorological cloud map with swirling trade-wind bands and cyclone spirals.
 */

// Geographic polygon outlines (lon: -180 to 180, lat: -90 to 90)
const CONTINENT_POLYGONS = {
  northAmerica: [
    [-168, 65], [-165, 71], [-148, 71], [-140, 69], [-125, 70], [-105, 68],
    [-85, 70], [-70, 62], [-60, 58], [-64, 46], [-70, 42], [-76, 36],
    [-80, 31], [-80, 25], [-82, 25], [-82, 30], [-88, 30], [-97, 26],
    [-97, 19], [-90, 19], [-87, 21], [-82, 22], [-83, 14], [-78, 8],
    [-82, 8.5], [-85, 12], [-96, 16], [-105, 23], [-110, 24], [-115, 30],
    [-117, 33], [-122, 37], [-124, 48], [-130, 55], [-140, 60], [-152, 59],
    [-160, 55], [-168, 65]
  ],
  bajaCalifornia: [
    [-110, 23], [-114, 29], [-115, 32], [-113, 29], [-109, 23]
  ],
  greenland: [
    [-55, 60], [-45, 60], [-35, 65], [-20, 74], [-22, 83], [-50, 83],
    [-58, 76], [-55, 68], [-55, 60]
  ],
  southAmerica: [
    [-77, 8], [-72, 11], [-62, 10], [-52, 4], [-45, -2], [-36, -5],
    [-35, -7], [-35, -10], [-38, -13], [-40, -20], [-48, -27], [-55, -34],
    [-58, -38], [-65, -43], [-67, -50], [-66, -55], [-74, -50], [-73, -40],
    [-71, -30], [-70, -18], [-78, -10], [-81, -5], [-80, 0], [-78, 4], [-77, 8]
  ],
  africa: [
    [-5, 36], [0, 36], [10, 37], [12, 33], [20, 32], [25, 32], [32, 31],
    [34, 31], [33, 28], [38, 22], [43, 13], [51, 12], [51, 10], [45, 2],
    [40, -4], [39, -10], [35, -20], [32, -28], [28, -33], [20, -35],
    [18, -34], [17, -30], [14, -23], [12, -15], [9, 0], [4, 5], [0, 6],
    [-5, 5], [-15, 11], [-17, 15], [-16, 21], [-13, 27], [-10, 30],
    [-6, 35], [-5, 36]
  ],
  madagascar: [
    [44, -12], [50, -13], [48, -25], [44, -25], [43, -16], [44, -12]
  ],
  europe: [
    [-9, 36], [-9, 43], [-2, 43], [-4, 48], [1, 50], [5, 53], [10, 54],
    [14, 54], [19, 54], [25, 58], [28, 65], [28, 71], [22, 70], [15, 68],
    [10, 60], [5, 58], [8, 54], [5, 48], [3, 42], [-1, 37], [-6, 36], [-9, 36]
  ],
  britishIsles: [
    [-5, 50], [1, 51], [0, 55], [-3, 58], [-5, 57], [-3, 53], [-5, 50]
  ],
  ireland: [
    [-10, 52], [-6, 52], [-6, 55], [-10, 54], [-10, 52]
  ],
  italy: [
    [9, 45], [12, 44], [15, 42], [18, 40], [16, 38], [14, 41], [10, 44], [9, 45]
  ],
  greeceBalkans: [
    [19, 42], [24, 41], [24, 38], [21, 37], [20, 39], [19, 42]
  ],
  scandinavia: [
    [5, 58], [10, 60], [18, 68], [28, 71], [30, 65], [24, 60], [15, 56],
    [10, 57], [5, 58]
  ],
  arabianPeninsula: [
    [35, 30], [40, 27], [45, 23], [55, 25], [60, 22], [55, 17], [48, 14],
    [43, 13], [35, 30]
  ],
  indiaSubcontinent: [
    [68, 24], [70, 22], [72, 19], [74, 15], [76, 10], [77.5, 8.1],
    [80, 13], [82, 17], [86, 20], [89, 22], [90, 24], [90, 28],
    [82, 30], [75, 35], [70, 32], [68, 24]
  ],
  sriLanka: [
    [80, 9.8], [81.5, 8.5], [81.8, 6.8], [80.5, 6], [79.8, 7.5], [80, 9.8]
  ],
  asiaMainland: [
    [28, 65], [45, 66], [60, 70], [90, 75], [120, 74], [140, 72], [160, 70],
    [175, 65], [160, 55], [156, 51], [140, 52], [130, 48], [122, 40],
    [120, 36], [122, 31], [120, 25], [114, 23], [106, 22], [98, 24],
    [90, 28], [75, 35], [68, 24], [62, 25], [56, 26], [48, 30], [40, 37],
    [30, 42], [28, 55], [28, 65]
  ],
  indochina: [
    [92, 22], [98, 17], [98, 10], [102, 3], [104, 1], [104, 10], [109, 13],
    [108, 19], [106, 22], [98, 24], [92, 22]
  ],
  korea: [
    [125, 40], [128, 39], [129, 36], [127, 34], [126, 37], [125, 40]
  ],
  japan: [
    [131, 33], [135, 34], [140, 37], [141, 41], [144, 44], [141, 45],
    [139, 41], [136, 36], [131, 33]
  ],
  indonesia: [
    [96, 5], [104, -5], [106, -6], [114, -8], [114, -7], [118, 4],
    [116, -4], [110, -3], [98, 2], [96, 5]
  ],
  philippines: [
    [120, 18], [123, 14], [126, 8], [122, 7], [120, 14], [120, 18]
  ],
  australia: [
    [115, -22], [122, -18], [130, -12], [136, -12], [136, -16], [142, -11],
    [145, -16], [150, -22], [153, -28], [151, -34], [148, -38], [140, -38],
    [135, -34], [128, -32], [120, -34], [115, -34], [114, -28], [113, -25], [115, -22]
  ],
  tasmania: [
    [145, -41], [148, -41], [147, -43.5], [145, -43], [145, -41]
  ],
  newZealand: [
    [174, -36], [178, -38], [176, -40], [171, -44], [168, -46], [170, -43],
    [173, -41], [174, -36]
  ],
  antarctica: [
    [-180, -70], [-120, -72], [-65, -64], [-55, -63], [-20, -72], [40, -68],
    [100, -66], [150, -68], [180, -70], [180, -90], [-180, -90], [-180, -70]
  ]
};

// Major desert coordinates for realistic biome tinting
const DESERT_REGIONS = [
  { minLon: -15, maxLon: 35, minLat: 16, maxLat: 30, name: 'Sahara' },
  { minLon: 36, maxLon: 56, minLat: 15, maxLat: 30, name: 'Arabian' },
  { minLon: 90, maxLon: 110, minLat: 38, maxLat: 46, name: 'Gobi' },
  { minLon: 118, maxLon: 140, minLat: -30, maxLat: -20, name: 'Outback' },
  { minLon: 15, maxLon: 25, minLat: -28, maxLat: -18, name: 'Kalahari' },
];

// Major polar / glaciated zones
const GLACIER_REGIONS = [
  { minLon: -180, maxLon: 180, minLat: -90, maxLat: -62, name: 'Antarctica' },
  { minLon: -55, maxLon: -20, minLat: 60, maxLat: 85, name: 'Greenland' },
  { minLon: -180, maxLon: 180, minLat: 72, maxLat: 90, name: 'Arctic' }
];

// Major populated city lights clusters (lon, lat, intensity, radius)
const CITY_CLUSTERS = [
  // North America
  [-74, 40.7, 1.0, 18],   // NYC / Northeast corridor
  [-87.6, 41.8, 0.9, 14], // Chicago / Great Lakes
  [-118.2, 34, 0.95, 16], // Los Angeles / SoCal
  [-122.4, 37.7, 0.85, 12], // San Francisco Bay
  [-95.3, 29.7, 0.8, 12], // Houston / Texas
  [-84.3, 33.7, 0.75, 11], // Atlanta
  [-79.3, 43.6, 0.8, 11], // Toronto
  // Europe
  [0, 51.5, 1.0, 18],     // London / UK
  [2.3, 48.8, 0.95, 16],  // Paris
  [8.6, 50.1, 0.95, 16],  // Rhine-Ruhr / Frankfurt
  [12.5, 41.9, 0.8, 12],  // Rome / Italy
  [-3.7, 40.4, 0.85, 12], // Madrid
  [37.6, 55.7, 0.9, 14],  // Moscow
  // India & South Asia (Extremely prominent!)
  [77.2, 28.6, 1.0, 18],  // New Delhi / NCR
  [72.8, 19.0, 1.0, 18],  // Mumbai
  [80.2, 13.0, 0.95, 16], // Chennai (User's home!)
  [77.5, 12.9, 0.95, 16], // Bangalore
  [88.3, 22.5, 0.9, 15],  // Kolkata
  [78.4, 17.3, 0.85, 14], // Hyderabad
  // East Asia
  [121.4, 31.2, 1.0, 20], // Shanghai / Yangtze Delta
  [116.4, 39.9, 1.0, 18], // Beijing
  [113.2, 23.1, 1.0, 18], // Pearl River / Hong Kong / Shenzhen
  [139.6, 35.6, 1.0, 22], // Tokyo / Kanto
  [126.9, 37.5, 0.95, 16], // Seoul
  // Southeast Asia & Australia
  [100.5, 13.7, 0.85, 14], // Bangkok
  [103.8, 1.3, 0.9, 12],  // Singapore
  [106.8, -6.2, 0.85, 15], // Jakarta
  [151.2, -33.8, 0.85, 14], // Sydney
  [144.9, -37.8, 0.8, 13],  // Melbourne
  // South America & Africa
  [-46.6, -23.5, 0.9, 16], // São Paulo
  [-43.1, -22.9, 0.85, 14], // Rio de Janeiro
  [-58.3, -34.6, 0.85, 14], // Buenos Aires
  [31.2, 30.0, 0.9, 16],  // Cairo / Nile Delta
  [28.0, -26.2, 0.85, 14], // Johannesburg
  [3.3, 6.5, 0.8, 14]     // Lagos
];

/**
 * Converts Lon/Lat degrees to Equirectangular Canvas Coordinates (X, Y)
 */
function geoToCanvas(lon, lat, width, height) {
  const x = ((lon + 180) / 360) * width;
  const y = ((90 - lat) / 180) * height;
  return { x, y };
}

/**
 * Creates the full suite of Realistic Earth Textures
 * @param {number} width Default 2048
 * @param {number} height Default 1024
 */
export function createRealisticEarthTextures(width = 2048, height = 1024) {
  if (typeof document === 'undefined') {
    return { diffuseMap: null, nightMap: null, cloudsMap: null };
  }

  // ---------------------------------------------------------------------------
  // 1. DIFFUSE SURFACE MAP (Realistic Oceans, Biomes, Continents, Ice)
  // ---------------------------------------------------------------------------
  const diffuseCanvas = document.createElement('canvas');
  diffuseCanvas.width = width;
  diffuseCanvas.height = height;
  const ctx = diffuseCanvas.getContext('2d');

  // A. Deep Oceanic Base with Multi-Layer Gradients
  const oceanGrad = ctx.createLinearGradient(0, 0, 0, height);
  oceanGrad.addColorStop(0, '#091526');     // Arctic deep ocean
  oceanGrad.addColorStop(0.25, '#0b1d36');  // North Atlantic
  oceanGrad.addColorStop(0.5, '#0d2240');   // Equatorial tropics
  oceanGrad.addColorStop(0.75, '#0a1a33');  // Southern ocean
  oceanGrad.addColorStop(1, '#081324');     // Antarctic deep ocean
  ctx.fillStyle = oceanGrad;
  ctx.fillRect(0, 0, width, height);

  // Subtle oceanic water highlights and currents
  for (let i = 0; i < 40; i++) {
    const rx = Math.random() * width;
    const ry = height * 0.2 + Math.random() * height * 0.6;
    const rad = 60 + Math.random() * 120;
    const radGrad = ctx.createRadialGradient(rx, ry, 5, rx, ry, rad);
    radGrad.addColorStop(0, 'rgba(24, 75, 120, 0.12)');
    radGrad.addColorStop(1, 'rgba(13, 34, 64, 0)');
    ctx.fillStyle = radGrad;
    ctx.beginPath();
    ctx.arc(rx, ry, rad, 0, Math.PI * 2);
    ctx.fill();
  }

  // B. Draw Shallow Continental Shelves (Coastal Turquoise Glow)
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  Object.values(CONTINENT_POLYGONS).forEach((polygon) => {
    if (polygon.length < 3) return;
    ctx.beginPath();
    const first = geoToCanvas(polygon[0][0], polygon[0][1], width, height);
    ctx.moveTo(first.x, first.y);

    for (let i = 1; i < polygon.length; i++) {
      const pt = geoToCanvas(polygon[i][0], polygon[i][1], width, height);
      ctx.lineTo(pt.x, pt.y);
    }
    ctx.closePath();

    // Soft outer shallow shelf
    ctx.strokeStyle = 'rgba(28, 92, 138, 0.55)';
    ctx.lineWidth = 14;
    ctx.stroke();

    // Inner bright coastal fringe
    ctx.strokeStyle = 'rgba(42, 132, 184, 0.75)';
    ctx.lineWidth = 6;
    ctx.stroke();
  });

  // C. Draw Realistic Landmass Continents with Biome Gradients
  Object.entries(CONTINENT_POLYGONS).forEach(([name, polygon]) => {
    if (polygon.length < 3) return;

    ctx.save();
    ctx.beginPath();
    const first = geoToCanvas(polygon[0][0], polygon[0][1], width, height);
    ctx.moveTo(first.x, first.y);

    for (let i = 1; i < polygon.length; i++) {
      const pt = geoToCanvas(polygon[i][0], polygon[i][1], width, height);
      ctx.lineTo(pt.x, pt.y);
    }
    ctx.closePath();

    // Default lush temperate/tropical vegetation
    const landGrad = ctx.createLinearGradient(0, 0, 0, height);
    landGrad.addColorStop(0, '#425838');     // Tundra
    landGrad.addColorStop(0.35, '#355c32');  // Temperate forests
    landGrad.addColorStop(0.5, '#2a4c28');   // Equatorial rainforests
    landGrad.addColorStop(0.7, '#485e34');   // Savannas
    landGrad.addColorStop(1, '#d8e5ec');     // Polar ice
    ctx.fillStyle = landGrad;
    ctx.fill();

    // Border definition
    ctx.strokeStyle = '#1b3419';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // Clip to continent for biome details
    ctx.clip();

    // Apply Deserts (Sahara, Arabian, Gobi, Outback)
    DESERT_REGIONS.forEach((d) => {
      const p1 = geoToCanvas(d.minLon, d.maxLat, width, height);
      const p2 = geoToCanvas(d.maxLon, d.minLat, width, height);
      const dw = p2.x - p1.x;
      const dh = p2.y - p1.y;

      const dGrad = ctx.createRadialGradient(
        p1.x + dw * 0.5, p1.y + dh * 0.5, 10,
        p1.x + dw * 0.5, p1.y + dh * 0.5, Math.max(dw, dh) * 0.65
      );
      dGrad.addColorStop(0, '#c7a96e');     // Sandy desert core
      dGrad.addColorStop(0.55, '#b09156');  // Arid scrub
      dGrad.addColorStop(1, 'rgba(68, 92, 54, 0)');
      ctx.fillStyle = dGrad;
      ctx.fillRect(p1.x - 20, p1.y - 20, dw + 40, dh + 40);
    });

    // Apply Mountain Relief Ridges (Himalayas, Andes, Rockies)
    const drawMountainRidge = (coords) => {
      ctx.beginPath();
      const st = geoToCanvas(coords[0][0], coords[0][1], width, height);
      ctx.moveTo(st.x, st.y);
      for (let k = 1; k < coords.length; k++) {
        const p = geoToCanvas(coords[k][0], coords[k][1], width, height);
        ctx.lineTo(p.x, p.y);
      }
      ctx.strokeStyle = 'rgba(92, 85, 76, 0.7)';
      ctx.lineWidth = 5;
      ctx.stroke();
      ctx.strokeStyle = 'rgba(225, 235, 240, 0.85)'; // Snowcaps
      ctx.lineWidth = 2;
      ctx.stroke();
    };

    // Himalayas
    if (name === 'asiaMainland' || name === 'indiaSubcontinent') {
      drawMountainRidge([[75, 35], [80, 32], [88, 28], [95, 28]]);
    }
    // Andes
    if (name === 'southAmerica') {
      drawMountainRidge([[-75, 5], [-77, -5], [-72, -20], [-70, -35], [-72, -50]]);
    }
    // Rockies
    if (name === 'northAmerica') {
      drawMountainRidge([[-145, 62], [-125, 52], [-115, 42], [-105, 32]]);
    }

    // Apply Polar Glaciers & Ice Sheets
    GLACIER_REGIONS.forEach((g) => {
      const p1 = geoToCanvas(g.minLon, g.maxLat, width, height);
      const p2 = geoToCanvas(g.maxLon, g.minLat, width, height);
      const gw = Math.abs(p2.x - p1.x);
      const gh = Math.abs(p2.y - p1.y);

      const iceGrad = ctx.createLinearGradient(0, p1.y, 0, p2.y);
      iceGrad.addColorStop(0, '#f2f8fb');
      iceGrad.addColorStop(0.6, '#d8eaf3');
      iceGrad.addColorStop(1, '#bed7e6');
      ctx.fillStyle = iceGrad;
      ctx.fillRect(p1.x, p1.y, gw, gh);
    });

    ctx.restore();
  });

  // D. Subtle Major River Systems
  const drawRiver = (coords) => {
    ctx.beginPath();
    const st = geoToCanvas(coords[0][0], coords[0][1], width, height);
    ctx.moveTo(st.x, st.y);
    for (let k = 1; k < coords.length; k++) {
      const p = geoToCanvas(coords[k][0], coords[k][1], width, height);
      ctx.lineTo(p.x, p.y);
    }
    ctx.strokeStyle = '#143552';
    ctx.lineWidth = 2.2;
    ctx.stroke();
  };

  drawRiver([[31, 31], [31, 25], [32, 15], [31, 5]]); // Nile
  drawRiver([[-50, 0], [-60, -3], [-68, -4], [-73, -4]]); // Amazon
  drawRiver([[90, 22], [85, 25], [80, 27], [78, 30]]); // Ganges
  drawRiver([[-89, 29], [-90, 35], [-90, 42], [-94, 47]]); // Mississippi

  // ---------------------------------------------------------------------------
  // 2. NIGHT LIGHTS MAP (Emissive Golden City Clusters)
  // ---------------------------------------------------------------------------
  const nightCanvas = document.createElement('canvas');
  nightCanvas.width = width;
  nightCanvas.height = height;
  const nCtx = nightCanvas.getContext('2d');

  nCtx.fillStyle = '#000000';
  nCtx.fillRect(0, 0, width, height);

  CITY_CLUSTERS.forEach(([lon, lat, intensity, radius]) => {
    const pt = geoToCanvas(lon, lat, width, height);
    const rad = radius * 1.5;

    const cityGrad = nCtx.createRadialGradient(pt.x, pt.y, 1, pt.x, pt.y, rad);
    cityGrad.addColorStop(0, `rgba(255, 230, 160, ${intensity})`);
    cityGrad.addColorStop(0.35, `rgba(235, 175, 75, ${intensity * 0.75})`);
    cityGrad.addColorStop(0.7, `rgba(180, 110, 40, ${intensity * 0.3})`);
    cityGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');

    nCtx.fillStyle = cityGrad;
    nCtx.beginPath();
    nCtx.arc(pt.x, pt.y, rad, 0, Math.PI * 2);
    nCtx.fill();
  });

  // Minor highway network connecting lights
  nCtx.strokeStyle = 'rgba(215, 155, 60, 0.18)';
  nCtx.lineWidth = 1.0;
  // US corridor
  nCtx.beginPath();
  const c1 = geoToCanvas(-74, 40.7, width, height);
  const c2 = geoToCanvas(-87.6, 41.8, width, height);
  const c3 = geoToCanvas(-118.2, 34, width, height);
  nCtx.moveTo(c1.x, c1.y);
  nCtx.lineTo(c2.x, c2.y);
  nCtx.lineTo(c3.x, c3.y);
  nCtx.stroke();

  // Europe corridor
  nCtx.beginPath();
  const e1 = geoToCanvas(0, 51.5, width, height);
  const e2 = geoToCanvas(2.3, 48.8, width, height);
  const e3 = geoToCanvas(8.6, 50.1, width, height);
  const e4 = geoToCanvas(12.5, 41.9, width, height);
  nCtx.moveTo(e1.x, e1.y);
  nCtx.lineTo(e2.x, e2.y);
  nCtx.lineTo(e3.x, e3.y);
  nCtx.lineTo(e4.x, e4.y);
  nCtx.stroke();

  // India Golden Quadrilateral
  nCtx.beginPath();
  const iDelhi = geoToCanvas(77.2, 28.6, width, height);
  const iMumbai = geoToCanvas(72.8, 19.0, width, height);
  const iChennai = geoToCanvas(80.2, 13.0, width, height);
  const iKolkata = geoToCanvas(88.3, 22.5, width, height);
  nCtx.moveTo(iDelhi.x, iDelhi.y);
  nCtx.lineTo(iMumbai.x, iMumbai.y);
  nCtx.lineTo(iChennai.x, iChennai.y);
  nCtx.lineTo(iKolkata.x, iKolkata.y);
  nCtx.closePath();
  nCtx.stroke();

  // ---------------------------------------------------------------------------
  // 3. CLOUDS MAP (Meteorological Swirls, Cyclones, Trade Wind Bands)
  // ---------------------------------------------------------------------------
  const cloudsCanvas = document.createElement('canvas');
  cloudsCanvas.width = width;
  cloudsCanvas.height = height;
  const cCtx = cloudsCanvas.getContext('2d');

  cCtx.fillStyle = 'rgba(0, 0, 0, 0)';
  cCtx.fillRect(0, 0, width, height);

  // Equatorial Trade Wind Bands (ITCZ)
  for (let y = height * 0.42; y <= height * 0.58; y += 12) {
    cCtx.beginPath();
    cCtx.moveTo(0, y);
    for (let x = 0; x < width; x += 30) {
      const wave = Math.sin((x / width) * Math.PI * 8) * 14 + (Math.random() - 0.5) * 8;
      cCtx.lineTo(x, y + wave);
    }
    cCtx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
    cCtx.lineWidth = 16;
    cCtx.stroke();
  }

  // Mid-Latitude Storm Fronts
  const drawStormSpiral = (cx, cy, radius, turns) => {
    cCtx.save();
    cCtx.translate(cx, cy);
    cCtx.beginPath();
    for (let a = 0; a < Math.PI * 2 * turns; a += 0.15) {
      const r = (a / (Math.PI * 2 * turns)) * radius;
      const x = Math.cos(a) * r;
      const y = Math.sin(a) * r;
      if (a === 0) cCtx.moveTo(x, y);
      else cCtx.lineTo(x, y);
    }
    cCtx.strokeStyle = 'rgba(255, 255, 255, 0.35)';
    cCtx.lineWidth = 14;
    cCtx.stroke();
    cCtx.restore();
  };

  // Cyclones across Atlantic, Pacific, and Indian Oceans
  drawStormSpiral(width * 0.32, height * 0.35, 75, 2.5); // North Atlantic
  drawStormSpiral(width * 0.18, height * 0.42, 90, 3.0); // North Pacific
  drawStormSpiral(width * 0.72, height * 0.62, 85, 2.5); // South Indian Ocean
  drawStormSpiral(width * 0.88, height * 0.38, 70, 2.0); // West Pacific typhoon

  // Diffuse wispy cloud streaks
  for (let i = 0; i < 70; i++) {
    const cx = Math.random() * width;
    const cy = Math.random() * height;
    const cw = 60 + Math.random() * 140;
    const ch = 20 + Math.random() * 45;

    const cloudGrad = cCtx.createRadialGradient(cx, cy, 2, cx, cy, cw * 0.6);
    cloudGrad.addColorStop(0, 'rgba(255, 255, 255, 0.28)');
    cloudGrad.addColorStop(0.6, 'rgba(255, 255, 255, 0.12)');
    cloudGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');

    cCtx.fillStyle = cloudGrad;
    cCtx.beginPath();
    cCtx.ellipse(cx, cy, cw, ch, Math.random() * 0.5 - 0.25, 0, Math.PI * 2);
    cCtx.fill();
  }

  // ---------------------------------------------------------------------------
  // Build Three.js Texture Instances
  // ---------------------------------------------------------------------------
  const diffuseMap = new THREE.CanvasTexture(diffuseCanvas);
  diffuseMap.wrapS = THREE.RepeatWrapping;
  diffuseMap.wrapT = THREE.ClampToEdgeWrapping;
  diffuseMap.generateMipmaps = true;
  diffuseMap.minFilter = THREE.LinearMipmapLinearFilter;

  const nightMap = new THREE.CanvasTexture(nightCanvas);
  nightMap.wrapS = THREE.RepeatWrapping;
  nightMap.wrapT = THREE.ClampToEdgeWrapping;
  nightMap.generateMipmaps = true;
  nightMap.minFilter = THREE.LinearMipmapLinearFilter;

  const cloudsMap = new THREE.CanvasTexture(cloudsCanvas);
  cloudsMap.wrapS = THREE.RepeatWrapping;
  cloudsMap.wrapT = THREE.ClampToEdgeWrapping;
  cloudsMap.generateMipmaps = true;
  cloudsMap.minFilter = THREE.LinearMipmapLinearFilter;

  return { diffuseMap, nightMap, cloudsMap };
}
