import * as THREE from "three";

/**
 * Procedural Earth Textures Generator
 * Creates realistic day color, night lights, and cloud layer textures
 * without external asset dependencies or 404 network risks.
 */

// Helper to convert lat/lng to canvas x/y in equirectangular projection
function geoToCanvas(lng: number, lat: number, width: number, height: number): [number, number] {
  const x = ((lng + 180) / 360) * width;
  const y = ((90 - lat) / 180) * height;
  return [x, y];
}

// Draw a polygon given array of [lng, lat] coordinates
function drawGeoPolygon(
  ctx: CanvasRenderingContext2D,
  coords: [number, number][],
  width: number,
  height: number,
  close = true
) {
  if (coords.length === 0) return;
  const [firstX, firstY] = geoToCanvas(coords[0][0], coords[0][1], width, height);
  ctx.beginPath();
  ctx.moveTo(firstX, firstY);

  for (let i = 1; i < coords.length; i++) {
    const [x, y] = geoToCanvas(coords[i][0], coords[i][1], width, height);
    ctx.lineTo(x, y);
  }

  if (close) ctx.closePath();
}

/**
 * Generates high-definition realistic Earth Day surface texture
 */
export function createEarthDayTexture(): THREE.CanvasTexture {
  const width = 2048;
  const height = 1024;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return new THREE.CanvasTexture(canvas);

  // 1. Deep Oceanic Gradient with Bathymetric Depth
  const oceanGrad = ctx.createLinearGradient(0, 0, 0, height);
  oceanGrad.addColorStop(0, "#081d3f"); // Arctic waters
  oceanGrad.addColorStop(0.35, "#061838"); // Temperate north
  oceanGrad.addColorStop(0.5, "#041432"); // Deep tropics
  oceanGrad.addColorStop(0.65, "#061838"); // Temperate south
  oceanGrad.addColorStop(1, "#0a2245"); // Antarctic waters
  ctx.fillStyle = oceanGrad;
  ctx.fillRect(0, 0, width, height);

  // Subtle ocean wave texture
  ctx.fillStyle = "rgba(12, 38, 77, 0.4)";
  for (let i = 0; i < 400; i++) {
    const ox = Math.random() * width;
    const oy = Math.random() * height;
    const ow = 30 + Math.random() * 80;
    const oh = 2 + Math.random() * 4;
    ctx.fillRect(ox, oy, ow, oh);
  }

  // 2. Continental Landmass Definitions
  const continents: {
    name: string;
    coords: [number, number][];
    baseColor: string;
    innerColor?: string;
    biomes?: Array<{ type: "desert" | "mountain" | "snow" | "rainforest"; coords: [number, number][] }>;
  }[] = [
    // North America
    {
      name: "North America",
      coords: [
        [-168, 65], [-160, 71], [-140, 70], [-130, 69], [-120, 68], [-110, 68],
        [-95, 68], [-85, 66], [-75, 62], [-65, 58], [-55, 50], [-60, 44],
        [-65, 44], [-70, 42], [-75, 35], [-80, 25], [-82, 25], [-80, 28],
        [-85, 30], [-90, 30], [-97, 26], [-97, 20], [-90, 16], [-83, 10],
        [-77, 8], [-81, 8], [-85, 12], [-92, 16], [-100, 20], [-105, 23],
        [-110, 28], [-115, 32], [-122, 37], [-124, 43], [-125, 50], [-130, 54],
        [-136, 58], [-145, 60], [-155, 58], [-165, 60], [-168, 65]
      ],
      baseColor: "#1d4423",
      biomes: [
        // Great Plains / Western Arid
        { type: "desert", coords: [[-115, 32], [-102, 32], [-98, 42], [-112, 42]] },
        // Rocky Mountains
        { type: "mountain", coords: [[-120, 52], [-112, 45], [-106, 36], [-112, 36], [-118, 45]] },
        // Northern Tundra / Snow
        { type: "snow", coords: [[-140, 68], [-95, 68], [-85, 65], [-130, 65]] }
      ]
    },
    // Greenland
    {
      name: "Greenland",
      coords: [
        [-52, 60], [-40, 60], [-30, 65], [-20, 70], [-20, 78], [-30, 83],
        [-45, 83], [-55, 78], [-60, 70], [-52, 60]
      ],
      baseColor: "#dcebf2"
    },
    // South America
    {
      name: "South America",
      coords: [
        [-77, 8], [-72, 12], [-62, 11], [-52, 5], [-45, 0], [-35, -5],
        [-35, -10], [-38, -15], [-42, -22], [-48, -28], [-52, -34], [-60, -40],
        [-65, -45], [-68, -52], [-74, -54], [-75, -45], [-72, -35], [-70, -25],
        [-74, -18], [-80, -5], [-81, 0], [-77, 8]
      ],
      baseColor: "#1b4d24",
      biomes: [
        // Amazon Basin (Deep Lush Green)
        { type: "rainforest", coords: [[-70, -2], [-50, -2], [-45, -10], [-65, -10]] },
        // Andes Mountains
        { type: "mountain", coords: [[-78, 5], [-72, -15], [-68, -35], [-72, -50], [-74, -35], [-76, -15]] },
        // Patagonia Arid
        { type: "desert", coords: [[-68, -40], [-62, -40], [-65, -50], [-70, -50]] }
      ]
    },
    // Europe
    {
      name: "Europe",
      coords: [
        [-10, 36], [0, 37], [10, 37], [16, 38], [24, 35], [28, 41],
        [32, 45], [38, 46], [42, 50], [50, 52], [55, 58], [60, 62],
        [50, 68], [40, 68], [30, 70], [25, 71], [15, 68], [8, 62],
        [5, 58], [0, 50], [-5, 48], [-8, 44], [-9, 38], [-10, 36]
      ],
      baseColor: "#2a592e",
      biomes: [
        // Alps Mountains
        { type: "mountain", coords: [[5, 45], [15, 45], [14, 47], [6, 47]] },
        // Southern Mediterranean Arid
        { type: "desert", coords: [[-6, 37], [0, 38], [5, 40], [-3, 40]] }
      ]
    },
    // British Isles
    {
      name: "British Isles",
      coords: [[-10, 51], [-5, 50], [1, 51], [1, 54], [-2, 58], [-6, 58], [-10, 54], [-10, 51]],
      baseColor: "#2f6834"
    },
    // Scandinavia
    {
      name: "Scandinavia",
      coords: [[5, 58], [12, 56], [18, 60], [25, 65], [30, 70], [22, 71], [14, 66], [5, 62], [5, 58]],
      baseColor: "#1d4725"
    },
    // Africa
    {
      name: "Africa",
      coords: [
        [-10, 36], [-5, 36], [10, 37], [25, 32], [32, 31], [35, 28],
        [43, 12], [51, 11], [46, 0], [40, -10], [35, -20], [32, -30],
        [28, -34], [20, -35], [16, -30], [12, -20], [8, -5], [2, 5],
        [-10, 5], [-16, 12], [-17, 20], [-13, 28], [-10, 36]
      ],
      baseColor: "#594726",
      biomes: [
        // Sahara Desert (Golden ochre)
        { type: "desert", coords: [[-12, 28], [32, 28], [34, 18], [-14, 18]] },
        // Congo Rainforest (Vibrant emerald)
        { type: "rainforest", coords: [[10, 4], [30, 4], [28, -6], [12, -6]] },
        // East African Rift
        { type: "mountain", coords: [[35, 12], [38, 2], [35, -12], [32, -5], [34, 5]] }
      ]
    },
    // Madagascar
    {
      name: "Madagascar",
      coords: [[44, -12], [50, -14], [48, -25], [44, -25], [44, -12]],
      baseColor: "#2f5c2b"
    },
    // Asia
    {
      name: "Asia",
      coords: [
        [32, 31], [35, 28], [43, 12], [55, 22], [60, 25], [68, 24],
        [75, 10], [80, 10], [88, 21], [92, 16], [100, 10], [104, 1],
        [106, 10], [108, 16], [118, 22], [122, 30], [122, 38], [128, 42],
        [135, 48], [140, 55], [145, 60], [160, 60], [170, 65], [175, 68],
        [150, 72], [120, 75], [90, 75], [60, 70], [50, 52], [42, 50],
        [38, 46], [32, 45], [32, 31]
      ],
      baseColor: "#334e2c",
      biomes: [
        // Arabian Desert
        { type: "desert", coords: [[38, 28], [55, 24], [52, 16], [42, 14]] },
        // Gobi Desert
        { type: "desert", coords: [[85, 45], [110, 45], [105, 38], [90, 38]] },
        // Tibetan Plateau & Himalayas (High alpine snow and rock)
        { type: "mountain", coords: [[75, 35], [95, 35], [92, 28], [78, 28]] },
        { type: "snow", coords: [[80, 33], [90, 33], [88, 30], [82, 30]] },
        // Siberian Taiga
        { type: "rainforest", coords: [[60, 62], [130, 62], [125, 52], [65, 52]] }
      ]
    },
    // Japan
    {
      name: "Japan",
      coords: [[130, 32], [136, 35], [142, 43], [140, 45], [134, 38], [129, 33]],
      baseColor: "#27502b"
    },
    // Australia
    {
      name: "Australia",
      coords: [
        [114, -22], [120, -18], [130, -12], [136, -12], [142, -10],
        [146, -15], [150, -22], [153, -28], [150, -36], [140, -38],
        [132, -32], [125, -34], [116, -34], [113, -28], [114, -22]
      ],
      baseColor: "#6c4323",
      biomes: [
        // Outback Red Desert
        { type: "desert", coords: [[120, -22], [140, -22], [138, -30], [122, -30]] },
        // East Coast Greenery
        { type: "rainforest", coords: [[145, -15], [152, -24], [148, -36], [144, -30]] }
      ]
    },
    // Antarctica
    {
      name: "Antarctica",
      coords: [
        [-180, -68], [-120, -72], [-60, -65], [0, -68], [60, -66],
        [120, -68], [180, -70], [180, -90], [-180, -90]
      ],
      baseColor: "#e6f2f8"
    }
  ];

  // Draw Shallow Continental Shelves (Light Cyan Glow around coasts)
  ctx.save();
  ctx.shadowColor = "rgba(18, 142, 178, 0.4)";
  ctx.shadowBlur = 18;
  continents.forEach(cont => {
    ctx.fillStyle = "rgba(14, 88, 128, 0.45)";
    drawGeoPolygon(ctx, cont.coords, width, height);
    ctx.fill();
  });
  ctx.restore();

  // Draw Continents Base Terrain
  continents.forEach(cont => {
    ctx.fillStyle = cont.baseColor;
    drawGeoPolygon(ctx, cont.coords, width, height);
    ctx.fill();

    // Draw Biomes
    if (cont.biomes) {
      cont.biomes.forEach(biome => {
        if (biome.type === "desert") {
          ctx.fillStyle = "rgba(184, 145, 83, 0.75)";
        } else if (biome.type === "mountain") {
          ctx.fillStyle = "rgba(102, 85, 68, 0.7)";
        } else if (biome.type === "snow") {
          ctx.fillStyle = "rgba(235, 245, 250, 0.85)";
        } else if (biome.type === "rainforest") {
          ctx.fillStyle = "rgba(18, 66, 26, 0.65)";
        }
        drawGeoPolygon(ctx, biome.coords, width, height);
        ctx.fill();
      });
    }

    // Coastal outline definition
    ctx.strokeStyle = "rgba(225, 245, 215, 0.25)";
    ctx.lineWidth = 1.2;
    drawGeoPolygon(ctx, cont.coords, width, height);
    ctx.stroke();
  });

  // 3. Fiduciary Navigation Graticules (Equator, Prime Meridian, Tropics)
  ctx.strokeStyle = "rgba(255, 255, 255, 0.04)";
  ctx.lineWidth = 1;
  // Parallels
  for (let lat = -60; lat <= 60; lat += 30) {
    const y = ((90 - lat) / 180) * height;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }
  // Meridians
  for (let lng = -150; lng <= 180; lng += 30) {
    const x = ((lng + 180) / 360) * width;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();
  }

  // Equator Highlight
  ctx.strokeStyle = "rgba(212, 175, 55, 0.12)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(0, height / 2);
  ctx.lineTo(width, height / 2);
  ctx.stroke();

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.generateMipmaps = true;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  return texture;
}

/**
 * Generates Night City Lights texture ("Earth at Night" / Black Marble)
 */
export function createEarthNightTexture(): THREE.CanvasTexture {
  const width = 2048;
  const height = 1024;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return new THREE.CanvasTexture(canvas);

  // Deep black background
  ctx.fillStyle = "#000000";
  ctx.fillRect(0, 0, width, height);

  // Clusters of metropolitan cities and urban corridors
  const cityClusters: { lng: number; lat: number; radius: number; intensity: number; count: number }[] = [
    // US Megalopolis (Boston - NYC - DC)
    { lng: -74, lat: 40.7, radius: 28, intensity: 1.0, count: 45 },
    { lng: -71, lat: 42.3, radius: 18, intensity: 0.9, count: 25 },
    { lng: -77, lat: 38.9, radius: 22, intensity: 0.95, count: 35 },
    // US Midwest / South / West
    { lng: -87.6, lat: 41.8, radius: 22, intensity: 0.9, count: 35 }, // Chicago
    { lng: -84.3, lat: 33.7, radius: 20, intensity: 0.9, count: 30 }, // Atlanta
    { lng: -96.8, lat: 32.7, radius: 20, intensity: 0.85, count: 28 }, // Dallas
    { lng: -104.9, lat: 39.7, radius: 16, intensity: 0.8, count: 20 }, // Denver
    { lng: -118.2, lat: 34.0, radius: 26, intensity: 0.95, count: 40 }, // Los Angeles
    { lng: -122.4, lat: 37.7, radius: 20, intensity: 0.9, count: 30 }, // San Francisco
    { lng: -122.3, lat: 47.6, radius: 16, intensity: 0.85, count: 22 }, // Seattle
    // Europe
    { lng: -0.1, lat: 51.5, radius: 25, intensity: 1.0, count: 40 }, // London
    { lng: 2.3, lat: 48.8, radius: 24, intensity: 1.0, count: 38 }, // Paris
    { lng: 6.9, lat: 50.9, radius: 22, intensity: 0.95, count: 35 }, // Rhine-Ruhr
    { lng: 4.9, lat: 52.3, radius: 18, intensity: 0.9, count: 25 }, // Amsterdam
    { lng: 9.1, lat: 45.4, radius: 18, intensity: 0.85, count: 25 }, // Milan
    { lng: -3.7, lat: 40.4, radius: 18, intensity: 0.85, count: 22 }, // Madrid
    { lng: 37.6, lat: 55.7, radius: 22, intensity: 0.9, count: 30 }, // Moscow
    // Middle East
    { lng: 55.2, lat: 25.2, radius: 22, intensity: 1.0, count: 35 }, // Dubai
    { lng: 46.7, lat: 24.7, radius: 18, intensity: 0.85, count: 22 }, // Riyadh
    { lng: 51.5, lat: 25.2, radius: 15, intensity: 0.85, count: 18 }, // Doha
    // Africa
    { lng: 38.7, lat: 9.0, radius: 16, intensity: 0.9, count: 22 }, // Addis Ababa
    { lng: 31.2, lat: 30.0, radius: 24, intensity: 0.95, count: 35 }, // Cairo & Nile
    { lng: 3.3, lat: 6.5, radius: 20, intensity: 0.85, count: 25 }, // Lagos
    { lng: 28.0, lat: -26.2, radius: 18, intensity: 0.85, count: 22 }, // Johannesburg
    // Asia
    { lng: 139.6, lat: 35.6, radius: 32, intensity: 1.0, count: 55 }, // Tokyo
    { lng: 135.5, lat: 34.6, radius: 24, intensity: 0.95, count: 35 }, // Osaka
    { lng: 126.9, lat: 37.5, radius: 24, intensity: 0.95, count: 35 }, // Seoul
    { lng: 121.4, lat: 31.2, radius: 28, intensity: 1.0, count: 45 }, // Shanghai
    { lng: 116.4, lat: 39.9, radius: 26, intensity: 0.95, count: 40 }, // Beijing
    { lng: 113.2, lat: 23.1, radius: 28, intensity: 0.95, count: 42 }, // Guangzhou/HK
    { lng: 103.8, lat: 1.3, radius: 18, intensity: 0.9, count: 25 }, // Singapore
    { lng: 72.8, lat: 18.9, radius: 24, intensity: 0.9, count: 35 }, // Mumbai
    { lng: 77.2, lat: 28.6, radius: 24, intensity: 0.9, count: 35 }, // Delhi
    // Australia & South America
    { lng: 151.2, lat: -33.8, radius: 20, intensity: 0.9, count: 28 }, // Sydney
    { lng: 144.9, lat: -37.8, radius: 18, intensity: 0.85, count: 24 }, // Melbourne
    { lng: -46.6, lat: -23.5, radius: 26, intensity: 0.95, count: 40 }, // São Paulo
    { lng: -43.1, lat: -22.9, radius: 22, intensity: 0.9, count: 30 }, // Rio de Janeiro
    { lng: -58.3, lat: -34.6, radius: 22, intensity: 0.9, count: 30 } // Buenos Aires
  ];

  // Draw glowing urban light nodes
  cityClusters.forEach(cluster => {
    const [cx, cy] = geoToCanvas(cluster.lng, cluster.lat, width, height);

    // Core glow halo
    const halo = ctx.createRadialGradient(cx, cy, 0, cx, cy, cluster.radius);
    halo.addColorStop(0, `rgba(255, 210, 120, ${cluster.intensity * 0.9})`);
    halo.addColorStop(0.35, `rgba(255, 170, 60, ${cluster.intensity * 0.5})`);
    halo.addColorStop(1, "rgba(255, 150, 40, 0)");
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(cx, cy, cluster.radius, 0, Math.PI * 2);
    ctx.fill();

    // Individual bright light sparks
    for (let i = 0; i < cluster.count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const dist = Math.pow(Math.random(), 1.5) * cluster.radius;
      const px = cx + Math.cos(angle) * dist;
      const py = cy + Math.sin(angle) * dist;
      const size = 0.6 + Math.random() * 1.5;

      ctx.fillStyle = Math.random() > 0.3 ? "#fff5d6" : "#ffd27d";
      ctx.fillRect(px, py, size, size);
    }
  });

  // Highway transportation ribbons connecting major hubs (interstate & trans-continental networks)
  ctx.strokeStyle = "rgba(255, 185, 75, 0.22)";
  ctx.lineWidth = 0.8;
  const corridors: [[number, number], [number, number]][] = [
    [[-74, 40.7], [-87.6, 41.8]], // NYC to Chicago
    [[-87.6, 41.8], [-104.9, 39.7]], // Chicago to Denver
    [[-104.9, 39.7], [-118.2, 34.0]], // Denver to LA
    [[-74, 40.7], [-84.3, 33.7]], // NYC to Atlanta
    [[-0.1, 51.5], [2.3, 48.8]], // London to Paris
    [[2.3, 48.8], [6.9, 50.9]], // Paris to Rhine
    [[6.9, 50.9], [9.1, 45.4]], // Rhine to Milan
    [[116.4, 39.9], [121.4, 31.2]], // Beijing to Shanghai
    [[121.4, 31.2], [113.2, 23.1]], // Shanghai to Guangzhou
    [[139.6, 35.6], [135.5, 34.6]] // Tokyo to Osaka
  ];

  corridors.forEach(([start, end]) => {
    const [x1, y1] = geoToCanvas(start[0], start[1], width, height);
    const [x2, y2] = geoToCanvas(end[0], end[1], width, height);
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
  });

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  return texture;
}

/**
 * Generates concentric swirling Earth Cloud Layer texture
 */
export function createEarthCloudsTexture(): THREE.CanvasTexture {
  const width = 1024;
  const height = 512;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return new THREE.CanvasTexture(canvas);

  ctx.clearRect(0, 0, width, height);

  // Swirling atmospheric cloud bands
  const cloudBands = [
    { yCenter: 0.15, height: 45, density: 0.55 }, // Arctic swirl
    { yCenter: 0.32, height: 70, density: 0.65 }, // Northern mid-latitude storm tracks
    { yCenter: 0.50, height: 50, density: 0.8 },  // Intertropical Convergence Zone (ITCZ)
    { yCenter: 0.68, height: 75, density: 0.7 },  // Roaring Forties / Southern storm systems
    { yCenter: 0.85, height: 40, density: 0.5 }   // Antarctic swirl
  ];

  cloudBands.forEach(band => {
    const cy = band.yCenter * height;
    const bandHeight = band.height;

    for (let x = 0; x < width; x += 3) {
      // Harmonic wave superposition to generate natural meteorological cloud shapes
      const wave1 = Math.sin(x * 0.015) * 15;
      const wave2 = Math.cos(x * 0.038) * 10;
      const wave3 = Math.sin(x * 0.08) * 6;
      const offset = wave1 + wave2 + wave3;

      const clumpIntensity = Math.sin(x * 0.008) * 0.35 + 0.65;
      if (clumpIntensity < 0.4) continue;

      const py = cy + offset;
      const cloudGrad = ctx.createRadialGradient(x, py, 2, x, py, bandHeight * 0.5);
      cloudGrad.addColorStop(0, `rgba(255, 255, 255, ${0.45 * band.density * clumpIntensity})`);
      cloudGrad.addColorStop(0.5, `rgba(240, 248, 255, ${0.25 * band.density * clumpIntensity})`);
      cloudGrad.addColorStop(1, "rgba(255, 255, 255, 0)");

      ctx.fillStyle = cloudGrad;
      ctx.beginPath();
      ctx.ellipse(x, py, 14, bandHeight * 0.4, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  });

  // Add 2-3 prominent cyclones / hurricanes
  const storms = [
    { x: width * 0.35, y: height * 0.38, r: 35 }, // Atlantic Hurricane
    { x: width * 0.82, y: height * 0.32, r: 40 }, // Pacific Typhoon
    { x: width * 0.62, y: height * 0.72, r: 38 }  // Southern Indian Ocean Cyclone
  ];

  storms.forEach(storm => {
    for (let arm = 0; arm < 4; arm++) {
      ctx.save();
      ctx.translate(storm.x, storm.y);
      ctx.rotate(arm * (Math.PI / 2));
      for (let step = 0; step < 20; step++) {
        const radius = (step / 20) * storm.r;
        const angle = step * 0.3;
        const sx = Math.cos(angle) * radius;
        const sy = Math.sin(angle) * radius;
        const puffSize = 3 + step * 0.4;

        ctx.fillStyle = `rgba(255, 255, 255, ${0.45 - (step / 20) * 0.25})`;
        ctx.beginPath();
        ctx.arc(sx, sy, puffSize, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  });

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  return texture;
}

/**
 * Creates Rayleigh/Mie atmospheric scattering custom shader material
 */
export function createAtmosphereMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    vertexShader: `
      varying vec3 vNormal;
      varying vec3 vPosition;
      void main() {
        vNormal = normalize(normalMatrix * normal);
        vPosition = (modelViewMatrix * vec4(position, 1.0)).xyz;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      varying vec3 vNormal;
      varying vec3 vPosition;
      void main() {
        // Fresnel calculation: intensity increases towards the grazing silhouette edges
        vec3 viewDir = normalize(-vPosition);
        float intensity = pow(1.0 - abs(dot(vNormal, viewDir)), 2.8);
        
        // Rayleigh scattering gradient: cyan-azure to royal electric blue
        vec3 atmosphereColor = mix(vec3(0.0, 0.94, 1.0), vec3(0.12, 0.45, 0.95), intensity * 0.7);
        
        gl_FragColor = vec4(atmosphereColor, intensity * 0.85);
      }
    `,
    blending: THREE.AdditiveBlending,
    side: THREE.BackSide,
    transparent: true,
    depthWrite: false
  });
}

/**
 * Creates photorealistic Earth Roughness / Specular Map fallback
 * Oceans: smooth specular (dark), Continents: rough matte (light)
 */
export function createEarthRoughnessTexture(): THREE.CanvasTexture {
  const width = 1024;
  const height = 512;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");

  if (!ctx) {
    return new THREE.CanvasTexture(canvas);
  }

  // Liquid oceans base: low roughness (high specular reflection)
  ctx.fillStyle = "#1e2229";
  ctx.fillRect(0, 0, width, height);

  // Matte continental landmasses: higher roughness
  ctx.fillStyle = "#d0d5dd";

  // Americas
  ctx.beginPath();
  ctx.ellipse(280, 160, 100, 70, -0.2, 0, Math.PI * 2);
  ctx.fill();

  ctx.beginPath();
  ctx.ellipse(330, 320, 65, 110, 0.25, 0, Math.PI * 2);
  ctx.fill();

  // Eurasia & Africa
  ctx.beginPath();
  ctx.ellipse(540, 270, 75, 100, 0.1, 0, Math.PI * 2);
  ctx.fill();

  ctx.beginPath();
  ctx.ellipse(650, 150, 150, 80, -0.05, 0, Math.PI * 2);
  ctx.fill();

  // Australia
  ctx.beginPath();
  ctx.ellipse(830, 340, 50, 40, -0.1, 0, Math.PI * 2);
  ctx.fill();

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  return texture;
}

/**
 * Creates Earth Elevation Topographic Bump Map fallback
 */
export function createEarthBumpTexture(): THREE.CanvasTexture {
  const width = 1024;
  const height = 512;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");

  if (!ctx) {
    return new THREE.CanvasTexture(canvas);
  }

  // Sea level neutral base
  ctx.fillStyle = "#808080";
  ctx.fillRect(0, 0, width, height);

  // Mountain ridges with higher elevation (lighter)
  ctx.strokeStyle = "#e8e8e8";
  ctx.lineWidth = 12;
  ctx.filter = "blur(6px)";

  // Rockies / Andes
  ctx.beginPath();
  ctx.moveTo(220, 100);
  ctx.lineTo(240, 220);
  ctx.lineTo(310, 290);
  ctx.lineTo(320, 420);
  ctx.stroke();

  // Himalayas & Tibetan Plateau
  ctx.beginPath();
  ctx.moveTo(670, 170);
  ctx.lineTo(760, 180);
  ctx.stroke();

  // Alps
  ctx.beginPath();
  ctx.moveTo(520, 140);
  ctx.lineTo(550, 145);
  ctx.stroke();

  ctx.filter = "none";

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  return texture;
}

