import React, { useEffect, useRef, useState, useCallback } from "react";
import * as THREE from "three";
import { 
  MapPin, 
  Globe, 
  RefreshCw, 
  Navigation, 
  Info, 
  Satellite, 
  Eye, 
  EyeOff, 
  Layers, 
  Sparkles,
  Check
} from "lucide-react";
import {
  createEarthDayTexture,
  createEarthNightTexture,
  createEarthCloudsTexture,
  createEarthRoughnessTexture,
  createEarthBumpTexture,
  createAtmosphereMaterial
} from "./globe/earthTextures";

interface HubLocation {
  city: string;
  lat: number;
  lng: number;
  label: string;
  desc: string;
  tier: string;
}

interface NetworkArc {
  from: string;
  to: string;
  speed: number;
  color: number;
}

export default function SpinningGlobe() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const [hoveredHub, setHoveredHub] = useState<HubLocation | null>(null);
  const [hudPos, setHudPos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isRotating, setIsRotating] = useState<boolean>(true);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  
  // NASA Info & Layers states
  const [showNasaInfo, setShowNasaInfo] = useState<boolean>(false);
  const [cloudsVisible, setCloudsVisible] = useState<boolean>(true);
  const [nightLightsMode, setNightLightsMode] = useState<"standard" | "enhanced">("standard");

  // Core Sovereign High-Value Global Hubs
  const hubs: HubLocation[] = [
    { city: "Addis Ababa", lat: 9.03, lng: 38.74, label: "ADD", desc: "Sovereign African Intake Hub", tier: "Tier-1 Sovereign Desk" },
    { city: "Dubai", lat: 25.20, lng: 55.27, label: "DXB", desc: "Middle East Fiduciary Liquidity Desk", tier: "Liquidity Corridor" },
    { city: "Tokyo", lat: 35.67, lng: 139.65, label: "TYO", desc: "Asiatic High-Yield Capital Outpost", tier: "Asia-Pacific Outpost" },
    { city: "London", lat: 51.50, lng: -0.12, label: "LON", desc: "UK & European Compliance Desk", tier: "European Gateway" },
    { city: "New York", lat: 40.71, lng: -74.00, label: "NYC", desc: "Global Asset Exchange Centre", tier: "Flagship Exchange" },
    { city: "Atlanta", lat: 33.74, lng: -84.38, label: "ATL", desc: "Corporate Intake Operations HQ", tier: "Operations Base" },
    { city: "Denver", lat: 39.73, lng: -104.99, label: "DEN", desc: "Lending Underwriting Desk", tier: "Credit Underwriting" },
    { city: "Los Angeles", lat: 34.05, lng: -118.24, label: "LAX", desc: "Automotive Management Org Base", tier: "Asset Management" }
  ];

  // Active sovereign financial network corridors
  const arcs: NetworkArc[] = [
    { from: "NYC", to: "LON", speed: 0.008, color: 0x00f0ff },
    { from: "LON", to: "DXB", speed: 0.012, color: 0xe2cd95 },
    { from: "DXB", to: "ADD", speed: 0.015, color: 0x00f0ff },
    { from: "ADD", to: "TYO", speed: 0.010, color: 0xe2cd95 },
    { from: "TYO", to: "LAX", speed: 0.007, color: 0x00f0ff },
    { from: "LAX", to: "DEN", speed: 0.016, color: 0xe2cd95 },
    { from: "DEN", to: "ATL", speed: 0.013, color: 0x00f0ff },
    { from: "ATL", to: "NYC", speed: 0.011, color: 0xe2cd95 },
    { from: "NYC", to: "TYO", speed: 0.006, color: 0x00f0ff },
    { from: "LON", to: "ADD", speed: 0.009, color: 0xe2cd95 },
    { from: "DXB", to: "TYO", speed: 0.014, color: 0x00f0ff },
    { from: "NYC", to: "LAX", speed: 0.012, color: 0xe2cd95 },
    { from: "LON", to: "DEN", speed: 0.008, color: 0x00f0ff }
  ];

  // Convert latitude and longitude to 3D Cartesian coordinates on sphere
  const latLngToVector3 = (lat: number, lng: number, radius: number): THREE.Vector3 => {
    const phi = (90 - lat) * (Math.PI / 180);
    const theta = (lng + 180) * (Math.PI / 180);
    const x = -(radius * Math.sin(phi) * Math.cos(theta));
    const z = radius * Math.sin(phi) * Math.sin(theta);
    const y = radius * Math.cos(phi);
    return new THREE.Vector3(x, y, z);
  };

  // Dragging and interaction refs
  const isDraggingRef = useRef(false);
  const previousPointerPosition = useRef({ x: 0, y: 0 });
  const targetRotation = useRef({ x: 0.15, y: -0.8 });
  const currentRotation = useRef({ x: 0.15, y: -0.8 });
  const rotationVelocity = useRef({ x: 0, y: 0 });
  const isRotatingRef = useRef(isRotating);
  isRotatingRef.current = isRotating;

  // Layer refs for dynamic toggles
  const cloudsMeshRef = useRef<THREE.Mesh | null>(null);
  const cloudShadowsMeshRef = useRef<THREE.Mesh | null>(null);
  const earthMaterialRef = useRef<THREE.MeshStandardMaterial | null>(null);

  // Raycasting refs
  const mouseNDC = useRef(new THREE.Vector2(-10, -10));
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const hubInteractiveMeshes = useRef<THREE.Mesh[]>([]);

  // Toggle clouds mesh visibility
  useEffect(() => {
    if (cloudsMeshRef.current) cloudsMeshRef.current.visible = cloudsVisible;
    if (cloudShadowsMeshRef.current) cloudShadowsMeshRef.current.visible = cloudsVisible;
  }, [cloudsVisible]);

  // Toggle night lights intensity
  useEffect(() => {
    if (earthMaterialRef.current) {
      earthMaterialRef.current.emissiveIntensity = nightLightsMode === "enhanced" ? 2.2 : 1.35;
    }
  }, [nightLightsMode]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    let animationFrameId: number;
    const width = container.clientWidth || 450;
    const height = container.clientHeight || 450;

    // 1. Scene, Camera & WebGL Renderer setup
    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(42, width / height, 1, 2000);
    camera.position.set(0, 15, 275);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: "high-performance"
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    // 2. Hierarchical Globe Group with Authentic NASA Earth Obliquity (23.439° Axial Tilt)
    const globeRoot = new THREE.Group();
    scene.add(globeRoot);

    const globeAxis = new THREE.Group();
    // Earth's authentic axial tilt relative to the orbital plane (NASA specification)
    globeAxis.rotation.z = 23.439 * (Math.PI / 180);
    globeRoot.add(globeAxis);

    const globeSpinGroup = new THREE.Group();
    globeAxis.add(globeSpinGroup);

    // 3. Realistic Terrestrial Earth Mesh with Authentic NASA Visible Earth Textures
    const earthRadius = 82;
    const earthGeometry = new THREE.SphereGeometry(earthRadius, 64, 64);

    // Procedural Fallbacks for offline resilience
    const fallbackDay = createEarthDayTexture();
    const fallbackNight = createEarthNightTexture();
    const fallbackRoughness = createEarthRoughnessTexture();
    const fallbackBump = createEarthBumpTexture();
    const fallbackClouds = createEarthCloudsTexture();

    const textureLoader = new THREE.TextureLoader();

    // Authentic NASA Blue Marble Equirectangular Texture
    const dayTexture = textureLoader.load(
      "/textures/earth-blue-marble.jpg",
      (tex) => {
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = 8;
        earthMaterial.map = tex;
        earthMaterial.needsUpdate = true;
      },
      undefined,
      () => {
        earthMaterial.map = fallbackDay;
        earthMaterial.needsUpdate = true;
      }
    );
    dayTexture.colorSpace = THREE.SRGBColorSpace;

    // Authentic NASA Black Marble Suomi NPP VIIRS Night Radiance Texture
    const nightTexture = textureLoader.load(
      "/textures/earth-night.jpg",
      (tex) => {
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = 8;
        earthMaterial.emissiveMap = tex;
        earthMaterial.needsUpdate = true;
      },
      undefined,
      () => {
        earthMaterial.emissiveMap = fallbackNight;
        earthMaterial.needsUpdate = true;
      }
    );
    nightTexture.colorSpace = THREE.SRGBColorSpace;

    // Authentic NASA SRTM Topography & Elevation Bump Map
    const bumpTexture = textureLoader.load(
      "/textures/earth-topology.png",
      (tex) => {
        tex.anisotropy = 4;
        earthMaterial.bumpMap = tex;
        earthMaterial.needsUpdate = true;
      },
      undefined,
      () => {
        earthMaterial.bumpMap = fallbackBump;
        earthMaterial.needsUpdate = true;
      }
    );

    // NASA Specular Liquid Water Reflection Mask
    const specularTexture = textureLoader.load(
      "/textures/earth-specular.jpg",
      (tex) => {
        tex.anisotropy = 4;
        earthMaterial.roughnessMap = tex;
        earthMaterial.needsUpdate = true;
      },
      undefined,
      () => {
        earthMaterial.roughnessMap = fallbackRoughness;
        earthMaterial.needsUpdate = true;
      }
    );

    const earthMaterial = new THREE.MeshStandardMaterial({
      map: dayTexture || fallbackDay,
      roughnessMap: specularTexture || fallbackRoughness,
      bumpMap: bumpTexture || fallbackBump,
      bumpScale: 0.65,
      emissiveMap: nightTexture || fallbackNight,
      emissive: new THREE.Color(0xffde9e),
      emissiveIntensity: 1.35,
      roughness: 0.88,
      metalness: 0.08,
    });
    earthMaterialRef.current = earthMaterial;

    // NASA Day/Night Terminator Physics: City lights ignite accurately at twilight and shine on dark hemisphere
    earthMaterial.onBeforeCompile = (shader) => {
      shader.fragmentShader = shader.fragmentShader.replace(
        '#include <emissivemap_fragment>',
        `#ifdef USE_EMISSIVEMAP
          vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
          // Direction to main solar radiation in view space
          float sunDot = dot(normalize(vNormal), directionalLights[0].direction);
          // NASA atmospheric dusk/twilight extinction curve
          float nightFactor = smoothstep(0.06, -0.16, sunDot);
          totalEmissiveRadiance *= emissiveColor.rgb * nightFactor * 2.8;
        #endif`
      );
    };

    const earthMesh = new THREE.Mesh(earthGeometry, earthMaterial);
    globeSpinGroup.add(earthMesh);

    // 4. Authentic NASA MODIS Cloud Layer & Terrain Cast Shadows
    const cloudsTexture = textureLoader.load(
      "/textures/earth-clouds.png",
      (tex) => {
        tex.anisotropy = 4;
        cloudsMaterial.map = tex;
        cloudShadowsMaterial.map = tex;
        cloudsMaterial.needsUpdate = true;
        cloudShadowsMaterial.needsUpdate = true;
      },
      undefined,
      () => {
        cloudsMaterial.map = fallbackClouds;
        cloudShadowsMaterial.map = fallbackClouds;
        cloudsMaterial.needsUpdate = true;
        cloudShadowsMaterial.needsUpdate = true;
      }
    );

    // Projected cloud shadow layer
    const cloudShadowsRadius = earthRadius + 0.35;
    const cloudShadowsGeometry = new THREE.SphereGeometry(cloudShadowsRadius, 64, 64);
    const cloudShadowsMaterial = new THREE.MeshBasicMaterial({
      map: cloudsTexture || fallbackClouds,
      transparent: true,
      opacity: 0.26,
      color: 0x010308,
      blending: THREE.NormalBlending,
      depthWrite: false
    });
    const cloudShadowsMesh = new THREE.Mesh(cloudShadowsGeometry, cloudShadowsMaterial);
    cloudShadowsMesh.rotation.y = -0.015;
    cloudShadowsMeshRef.current = cloudShadowsMesh;
    globeSpinGroup.add(cloudShadowsMesh);

    // Concentric Atmospheric Cloud Layer with Parallax & Coriolis Drift
    const cloudsRadius = earthRadius + 1.25;
    const cloudsGeometry = new THREE.SphereGeometry(cloudsRadius, 64, 64);
    const cloudsMaterial = new THREE.MeshStandardMaterial({
      map: cloudsTexture || fallbackClouds,
      transparent: true,
      opacity: 0.58,
      blending: THREE.NormalBlending,
      depthWrite: false
    });
    const cloudsMesh = new THREE.Mesh(cloudsGeometry, cloudsMaterial);
    cloudsMeshRef.current = cloudsMesh;
    globeSpinGroup.add(cloudsMesh);

    // 5. NASA Rayleigh & Mie Scattering Outer Atmosphere (Atmospheric Limb Halo)
    const atmosphereGeometry = new THREE.SphereGeometry(earthRadius * 1.14, 64, 64);
    const atmosphereMaterial = createAtmosphereMaterial();
    const atmosphereMesh = new THREE.Mesh(atmosphereGeometry, atmosphereMaterial);
    globeSpinGroup.add(atmosphereMesh);

    // Soft celestial cosmic background glow
    const celestialBackdropGeo = new THREE.PlaneGeometry(380, 380);
    const celestialBackdropMat = new THREE.ShaderMaterial({
      uniforms: {
        color: { value: new THREE.Color(0x00c8ff) }
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 color;
        varying vec2 vUv;
        void main() {
          float dist = length(vUv - vec2(0.5));
          float alpha = smoothstep(0.5, 0.0, dist) * 0.14;
          gl_FragColor = vec4(color, alpha);
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });
    const celestialBackdrop = new THREE.Mesh(celestialBackdropGeo, celestialBackdropMat);
    celestialBackdrop.position.set(0, 0, -110);
    scene.add(celestialBackdrop);

    // 6. Deep Cosmic Starfield Particles
    const starCount = 950;
    const starGeometry = new THREE.BufferGeometry();
    const starPositions = new Float32Array(starCount * 3);
    const starColors = new Float32Array(starCount * 3);

    for (let i = 0; i < starCount; i++) {
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r = 380 + Math.random() * 450;

      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = r * Math.sin(phi) * Math.sin(theta);
      const z = r * Math.cos(phi);

      starPositions[i * 3] = x;
      starPositions[i * 3 + 1] = y;
      starPositions[i * 3 + 2] = z;

      // Realistic stellar classes (O/B blue-white, G yellow, M red-amber)
      const colorRand = Math.random();
      if (colorRand > 0.75) {
        starColors[i * 3] = 0.75;
        starColors[i * 3 + 1] = 0.92;
        starColors[i * 3 + 2] = 1.0;
      } else if (colorRand > 0.45) {
        starColors[i * 3] = 1.0;
        starColors[i * 3 + 1] = 0.95;
        starColors[i * 3 + 2] = 0.8;
      } else {
        starColors[i * 3] = 0.9;
        starColors[i * 3 + 1] = 0.9;
        starColors[i * 3 + 2] = 0.95;
      }
    }

    starGeometry.setAttribute("position", new THREE.BufferAttribute(starPositions, 3));
    starGeometry.setAttribute("color", new THREE.BufferAttribute(starColors, 3));

    const starMaterial = new THREE.PointsMaterial({
      size: 1.25,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      depthWrite: false
    });
    const starField = new THREE.Points(starGeometry, starMaterial);
    scene.add(starField);

    // 7. Interactive 3D Hub Beacons
    const hubMarkersGroup = new THREE.Group();
    globeSpinGroup.add(hubMarkersGroup);

    const hitBoxes: THREE.Mesh[] = [];

    hubs.forEach(hub => {
      const pos = latLngToVector3(hub.lat, hub.lng, earthRadius);
      const normal = pos.clone().normalize();

      // Beacon Dot
      const beaconGeo = new THREE.SphereGeometry(1.65, 16, 16);
      const beaconMat = new THREE.MeshBasicMaterial({ color: 0xffd27d });
      const beaconMesh = new THREE.Mesh(beaconGeo, beaconMat);
      beaconMesh.position.copy(pos);
      hubMarkersGroup.add(beaconMesh);

      // Vertical Altitude Laser Pin
      const pinHeight = 5.5;
      const pinGeo = new THREE.CylinderGeometry(0.2, 0.4, pinHeight, 8);
      const pinMat = new THREE.MeshBasicMaterial({ color: 0x00f0ff, transparent: true, opacity: 0.85 });
      const pinMesh = new THREE.Mesh(pinGeo, pinMat);
      const pinPos = pos.clone().add(normal.clone().multiplyScalar(pinHeight / 2));
      pinMesh.position.copy(pinPos);
      pinMesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), normal);
      hubMarkersGroup.add(pinMesh);

      // Pulsing concentric radar ring
      const ringGeo = new THREE.RingGeometry(1.8, 3.2, 24);
      const ringMat = new THREE.MeshBasicMaterial({
        color: 0x00f0ff,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.75
      });
      const ringMesh = new THREE.Mesh(ringGeo, ringMat);
      ringMesh.position.copy(pos.clone().add(normal.clone().multiplyScalar(0.2)));
      ringMesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), normal);
      ringMesh.userData = { isPulseRing: true, baseScale: 1, hub, ringMat };
      hubMarkersGroup.add(ringMesh);

      // Interactive hit box for raycasting
      const hitGeo = new THREE.SphereGeometry(5.2, 8, 8);
      const hitMat = new THREE.MeshBasicMaterial({ visible: false });
      const hitMesh = new THREE.Mesh(hitGeo, hitMat);
      hitMesh.position.copy(pos);
      hitMesh.userData = { hub, worldPos: pos };
      hubMarkersGroup.add(hitMesh);
      hitBoxes.push(hitMesh);
    });

    hubInteractiveMeshes.current = hitBoxes;

    // 8. Transcontinental 3D Arcs with Traveling Packet Pulses
    const arcsGroup = new THREE.Group();
    globeSpinGroup.add(arcsGroup);

    const arcPulses: Array<{
      curve: THREE.QuadraticBezierCurve3;
      pulseMesh: THREE.Mesh;
      speed: number;
      offset: number;
    }> = [];

    arcs.forEach((arc) => {
      const fromHub = hubs.find(h => h.label === arc.from);
      const toHub = hubs.find(h => h.label === arc.to);
      if (!fromHub || !toHub) return;

      const v1 = latLngToVector3(fromHub.lat, fromHub.lng, earthRadius);
      const v2 = latLngToVector3(toHub.lat, toHub.lng, earthRadius);

      const distance = v1.distanceTo(v2);
      const midPoint = v1.clone().add(v2).multiplyScalar(0.5);
      const midLength = midPoint.length();
      // Altitude proportional to geodesic arc distance
      const altitude = earthRadius + Math.min(distance * 0.35, 38);
      midPoint.normalize().multiplyScalar(altitude);

      const curve = new THREE.QuadraticBezierCurve3(v1, midPoint, v2);
      const points = curve.getPoints(45);
      const curveGeo = new THREE.BufferGeometry().setFromPoints(points);

      const curveMat = new THREE.LineBasicMaterial({
        color: arc.color,
        transparent: true,
        opacity: 0.42,
        blending: THREE.AdditiveBlending
      });
      const lineMesh = new THREE.Line(curveGeo, curveMat);
      arcsGroup.add(lineMesh);

      // Packet pulse bead
      const pulseGeo = new THREE.SphereGeometry(1.2, 8, 8);
      const pulseMat = new THREE.MeshBasicMaterial({
        color: 0xffffff,
        blending: THREE.AdditiveBlending
      });
      const pulseMesh = new THREE.Mesh(pulseGeo, pulseMat);
      arcsGroup.add(pulseMesh);

      arcPulses.push({
        curve,
        pulseMesh,
        speed: arc.speed,
        offset: Math.random()
      });
    });

    // 9. Authentic NASA Solar Illumination
    // Solar constant: 1,361 W/m² (simulated with 3.4 intensity at realistic solar angle)
    const sunLight = new THREE.DirectionalLight(0xfffaed, 3.4);
    sunLight.position.set(280, 110, 230);
    scene.add(sunLight);

    // Deep space twilight ambient light
    const spaceAmbient = new THREE.AmbientLight(0x050d1e, 0.75);
    scene.add(spaceAmbient);

    // Soft celestial rim light
    const rimLight = new THREE.DirectionalLight(0x00d8ff, 0.35);
    rimLight.position.set(-200, -80, -180);
    scene.add(rimLight);

    // 10. Raycaster for Hub Hover
    const raycaster = new THREE.Raycaster();

    // 11. Main Animation & Render Loop
    let time = 0;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      time += 0.016;

      // Smooth Orbit Rotation with Inertia
      if (isDraggingRef.current) {
        currentRotation.current.x = targetRotation.current.x;
        currentRotation.current.y = targetRotation.current.y;
      } else {
        if (isRotatingRef.current) {
          targetRotation.current.y += 0.0016;
        }

        // Apply damping inertia
        rotationVelocity.current.x *= 0.94;
        rotationVelocity.current.y *= 0.94;
        targetRotation.current.x += rotationVelocity.current.x;
        targetRotation.current.y += rotationVelocity.current.y;

        // Smooth easing towards target
        currentRotation.current.x += (targetRotation.current.x - currentRotation.current.x) * 0.08;
        currentRotation.current.y += (targetRotation.current.y - currentRotation.current.y) * 0.08;
      }

      globeRoot.rotation.x = currentRotation.current.x;
      globeSpinGroup.rotation.y = currentRotation.current.y;

      // Realistic Coriolis differential velocity: clouds drift independently over landmasses
      cloudsMesh.rotation.y = currentRotation.current.y * 1.05 + time * 0.014;
      cloudShadowsMesh.rotation.y = cloudsMesh.rotation.y - 0.015;

      // Celestial star drift
      starField.rotation.y = time * 0.0005;

      // Pulse Radar Rings without material reallocations
      hubMarkersGroup.children.forEach(child => {
        if (child.userData?.isPulseRing && child.userData.ringMat) {
          const pulse = (Math.sin(time * 3.5) + 1) * 0.5;
          child.scale.set(1 + pulse * 0.45, 1 + pulse * 0.45, 1);
          child.userData.ringMat.opacity = 0.75 - pulse * 0.45;
        }
      });

      // Animate Arcs Energy Packets
      arcPulses.forEach(pulse => {
        const t = (time * pulse.speed * 60 + pulse.offset) % 1;
        const pos = pulse.curve.getPoint(t);
        pulse.pulseMesh.position.copy(pos);
      });

      // Raycasting for Hub Hover Detection
      raycaster.setFromCamera(mouseNDC.current, camera);
      const intersects = raycaster.intersectObjects(hitBoxes);

      if (intersects.length > 0) {
        const hit = intersects[0];
        const hub = hit.object.userData.hub as HubLocation;
        if (hub) {
          const projected = hit.point.clone().project(camera);
          const screenX = (projected.x * 0.5 + 0.5) * width;
          const screenY = (-projected.y * 0.5 + 0.5) * height;

          setHoveredHub(hub);
          setHudPos({ x: screenX, y: screenY });
        }
      } else {
        setHoveredHub(null);
      }

      renderer.render(scene, camera);
    };

    animate();

    // Resize Handler
    const handleResize = () => {
      const containerWidth = container.clientWidth || 450;
      const containerHeight = container.clientHeight || 450;

      camera.aspect = containerWidth / containerHeight;
      camera.updateProjectionMatrix();

      renderer.setSize(containerWidth, containerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);

      renderer.dispose();
      earthGeometry.dispose();
      earthMaterial.dispose();
      dayTexture.dispose();
      nightTexture.dispose();
      cloudsGeometry.dispose();
      cloudsMaterial.dispose();
      cloudsTexture.dispose();
      atmosphereGeometry.dispose();
      atmosphereMaterial.dispose();
      celestialBackdropGeo.dispose();
      celestialBackdropMat.dispose();
      starGeometry.dispose();
      starMaterial.dispose();
    };
  }, []);

  // Pointer Interaction Handlers for Intuitive Orbit Dragging
  const handlePointerDown = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = true;
    setIsDragging(true);
    previousPointerPosition.current = { x: e.clientX, y: e.clientY };
    rotationVelocity.current = { x: 0, y: 0 };
  }, []);

  const handlePointerMove = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    const container = containerRef.current;
    if (!container) return;

    const rect = container.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    mouseNDC.current.set(x, y);

    if (isDraggingRef.current) {
      const deltaX = e.clientX - previousPointerPosition.current.x;
      const deltaY = e.clientY - previousPointerPosition.current.y;

      targetRotation.current.y += deltaX * 0.007;
      targetRotation.current.x += deltaY * 0.007;

      // Clamp vertical pitch to prevent gimbal flipping
      targetRotation.current.x = Math.max(-Math.PI / 3, Math.min(Math.PI / 3, targetRotation.current.x));

      rotationVelocity.current = {
        x: deltaY * 0.004,
        y: deltaX * 0.004
      };

      previousPointerPosition.current = { x: e.clientX, y: e.clientY };
    }
  }, []);

  const handlePointerUp = useCallback(() => {
    isDraggingRef.current = false;
    setIsDragging(false);
  }, []);

  const handlePointerLeave = useCallback(() => {
    isDraggingRef.current = false;
    setIsDragging(false);
    mouseNDC.current.set(-10, -10);
    setHoveredHub(null);
  }, []);

  return (
    <div 
      ref={containerRef}
      className="relative w-full aspect-square flex items-center justify-center pointer-events-auto h-full"
    >
      {/* Upper holographic technical NASA telemetry badge */}
      <div className="absolute top-4 left-4 z-20 flex items-center gap-2 text-[9px] font-mono uppercase bg-[#030612]/92 border border-white/10 py-1 px-3 rounded-lg text-gray-300 backdrop-blur-md select-none transition-all duration-300 ease-out hover:-translate-y-0.5 hover:text-white hover:border-cyan-400/40 shadow-lg">
        <Satellite className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
        <span className="font-semibold tracking-wider text-cyan-300">NASA BLUE MARBLE</span>
        <span className="text-gray-500 font-light">•</span>
        <span className="text-gray-400">AXIAL TILT 23.44°</span>
      </div>

      {/* Top right quick layer toggles */}
      <div className="absolute top-4 right-4 z-20 flex items-center gap-1.5">
        <button
          onClick={() => setCloudsVisible(!cloudsVisible)}
          className={`flex items-center gap-1 text-[8px] font-mono uppercase py-1 px-2 rounded-md border transition-all cursor-pointer backdrop-blur-md ${
            cloudsVisible 
              ? "bg-cyan-500/15 border-cyan-400/30 text-cyan-300 hover:bg-cyan-500/25" 
              : "bg-[#030612]/90 border-white/10 text-gray-400 hover:text-white hover:border-white/20"
          }`}
          title={cloudsVisible ? "Hide MODIS Cloud Layer" : "Show MODIS Cloud Layer"}
        >
          {cloudsVisible ? <Eye className="w-2.5 h-2.5" /> : <EyeOff className="w-2.5 h-2.5" />}
          <span>CLOUDS</span>
        </button>

        <button
          onClick={() => setNightLightsMode(nightLightsMode === "standard" ? "enhanced" : "standard")}
          className={`flex items-center gap-1 text-[8px] font-mono uppercase py-1 px-2 rounded-md border transition-all cursor-pointer backdrop-blur-md ${
            nightLightsMode === "enhanced"
              ? "bg-amber-500/20 border-amber-400/40 text-amber-300 shadow-[0_0_12px_rgba(245,158,11,0.2)]"
              : "bg-[#030612]/90 border-white/10 text-gray-400 hover:text-white hover:border-white/20"
          }`}
          title="Toggle NASA Suomi NPP VIIRS Night Radiance Amplification"
        >
          <Sparkles className="w-2.5 h-2.5" />
          <span>VIIRS {nightLightsMode === "enhanced" ? "HI" : "STD"}</span>
        </button>

        <button
          onClick={() => setShowNasaInfo(!showNasaInfo)}
          className={`p-1 rounded-md border transition-all cursor-pointer backdrop-blur-md ${
            showNasaInfo 
              ? "bg-cyan-400/20 border-cyan-400 text-cyan-300" 
              : "bg-[#030612]/90 border-white/10 text-gray-400 hover:text-white hover:border-cyan-400/40"
          }`}
          title="NASA Planetary Specifications"
        >
          <Info className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Orbit Toggle Controls */}
      <button 
        onClick={() => setIsRotating(!isRotating)}
        className="absolute bottom-4 left-4 z-20 flex items-center gap-1.5 text-[8px] font-mono uppercase bg-[#030612]/92 border border-white/10 py-1 px-2.5 rounded text-gray-400 hover:text-white hover:border-cyan-500/30 transition-all cursor-pointer backdrop-blur-sm active:scale-95"
        title={isRotating ? "Lock Globe rotation" : "Re-engage auto-rotation"}
      >
        <RefreshCw className={`w-2.5 h-2.5 ${isRotating ? "animate-spin" : ""}`} style={{ animationDuration: "6s" }} />
        <span>{isRotating ? "ORBIT ACTIVE" : "ORBIT LOCKED"}</span>
      </button>

      {/* Visual Canvas panel with Subtle High-Transparency Glass-Morphism Overlay */}
      <div 
        className={`w-full h-full ${isDragging ? "cursor-grabbing" : "cursor-grab"} flex items-center justify-center relative group rounded-2xl backdrop-blur-md bg-gradient-to-b from-white/[0.035] via-white/[0.012] to-[#020512]/35 border border-white/[0.08] shadow-[inset_0_1px_1px_rgba(255,255,255,0.12),0_20px_50px_rgba(0,0,0,0.4)] transition-all duration-300 hover:border-cyan-400/25 hover:shadow-[inset_0_1px_2px_rgba(255,255,255,0.18),0_25px_60px_rgba(0,240,255,0.08)]`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerLeave}
      >
        {/* Selected Canvas: Photorealistic NASA Earth Presentation */}
        <canvas 
          ref={canvasRef} 
          className="block select-none rounded-full overflow-hidden shadow-[0_0_100px_rgba(0,162,255,0.28),0_0_40px_rgba(30,144,255,0.18),inset_0_0_45px_rgba(0,0,0,0.85)] ring-1 ring-cyan-400/20 transition-all duration-700 w-full h-full filter drop-shadow-[0_10px_35px_rgba(0,180,255,0.15)]" 
        />

        {/* NASA Planetary Specifications HUD Modal Drawer */}
        {showNasaInfo && (
          <div className="absolute inset-x-4 top-14 z-30 p-4 rounded-xl bg-[#030614]/96 border border-cyan-500/30 backdrop-blur-xl shadow-2xl text-left animate-in fade-in slide-in-from-top-2 duration-200">
            <div className="flex items-center justify-between border-b border-white/10 pb-2 mb-2.5">
              <div className="flex items-center gap-2">
                <Satellite className="w-4 h-4 text-cyan-400" />
                <span className="text-[10px] font-mono uppercase tracking-widest text-cyan-300 font-bold">
                  NASA VISIBLE EARTH SPECIFICATIONS
                </span>
              </div>
              <button 
                onClick={() => setShowNasaInfo(false)}
                className="text-[10px] text-gray-400 hover:text-white px-1.5 py-0.5 rounded hover:bg-white/10 font-mono"
              >
                ✕
              </button>
            </div>

            <p className="text-[9px] text-gray-300 leading-relaxed font-sans mb-3">
              Rendered using high-resolution imagery composites from the NASA Earth Observatory:
              Blue Marble: Next Generation (MODIS sensor on Terra & Aqua satellites) combined with
              Suomi NPP VIIRS Day/Night Band radiance and SRTM topographic elevation mapping.
            </p>

            <div className="grid grid-cols-2 gap-2 text-[8px] font-mono">
              <div className="p-2 rounded bg-white/[0.03] border border-white/5">
                <span className="text-gray-400 block uppercase">Equatorial Radius</span>
                <span className="text-cyan-300 font-semibold text-[9px]">6,378.137 km (WGS-84)</span>
              </div>
              <div className="p-2 rounded bg-white/[0.03] border border-white/5">
                <span className="text-gray-400 block uppercase">Axial Obliquity</span>
                <span className="text-gold-300 font-semibold text-[9px]">23° 26′ 14″ (23.44°)</span>
              </div>
              <div className="p-2 rounded bg-white/[0.03] border border-white/5">
                <span className="text-gray-400 block uppercase">Orbital Velocity</span>
                <span className="text-emerald-300 font-semibold text-[9px]">29.78 km/s (107,200 km/h)</span>
              </div>
              <div className="p-2 rounded bg-white/[0.03] border border-white/5">
                <span className="text-gray-400 block uppercase">Atmospheric Scale</span>
                <span className="text-blue-300 font-semibold text-[9px]">Rayleigh 8.5 km</span>
              </div>
              <div className="p-2 rounded bg-white/[0.03] border border-white/5">
                <span className="text-gray-400 block uppercase">Solar Constant</span>
                <span className="text-amber-300 font-semibold text-[9px]">1,361 W/m² (1 AU)</span>
              </div>
              <div className="p-2 rounded bg-white/[0.03] border border-white/5">
                <span className="text-gray-400 block uppercase">Global Cloud Albedo</span>
                <span className="text-white font-semibold text-[9px]">0.306 (MODIS)</span>
              </div>
            </div>

            <div className="mt-2.5 pt-2 border-t border-white/10 flex items-center justify-between text-[8px] font-mono text-gray-400">
              <span className="flex items-center gap-1 text-emerald-400">
                <Check className="w-3 h-3" /> Photorealistic Terminator
              </span>
              <span>DATA: NASA GSFC & NOAA</span>
            </div>
          </div>
        )}

        {/* Subtle Animated Floating Label with Slide-Up Metadata Reveal */}
        <div className="absolute bottom-4 right-4 z-20 pointer-events-none transition-all duration-300 ease-out group-hover:-translate-y-2">
          <div className="animate-floating-label">
            <div className="px-3 py-2 rounded-xl bg-[#030612]/92 group-hover:bg-[#050b1d]/98 border border-white/10 group-hover:border-cyan-400/50 backdrop-blur-md shadow-xl transition-all duration-300 max-w-[270px] text-left">
              {/* Floating Label Header */}
              <div className="flex items-center justify-between gap-2.5">
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold-400" />
                  <span className="text-[10px] font-mono tracking-widest text-gold-300 uppercase font-bold">
                    GLOBAL DESK NETWORK
                  </span>
                </div>
                <span className="text-[8px] font-mono px-1.5 py-0.5 rounded bg-white/5 border border-white/10 text-gray-300 tracking-wider">
                  WGS-84
                </span>
              </div>

              {/* Base text that slides upward to reveal metadata */}
              <div className="mt-1 text-[10px] text-gray-300 font-light leading-snug">
                <span>Holdings & Global Operations Overview</span>
              </div>

              {/* Additional metadata revealed on container hover */}
              <div className="max-h-0 opacity-0 group-hover:max-h-48 group-hover:opacity-100 overflow-hidden transition-all duration-300 ease-out border-t border-transparent group-hover:border-white/10 group-hover:mt-2 group-hover:pt-2 space-y-1.5">
                <div className="flex items-center justify-between text-[8px] font-mono">
                  <span className="text-gray-400 uppercase">Operating Arms:</span>
                  <span className="text-white font-semibold">5 Dedicated Divisions</span>
                </div>
                <div className="flex items-center justify-between text-[8px] font-mono">
                  <span className="text-gray-400 uppercase">Global Desks:</span>
                  <span className="text-gold-300 font-semibold">8 Sovereign Hubs</span>
                </div>
                <div className="flex items-center justify-between text-[8px] font-mono">
                  <span className="text-gray-400 uppercase">Lending Licensure:</span>
                  <span className="text-gold-300 font-semibold">NMLS ID: 2643979</span>
                </div>
                <div className="pt-0.5 text-[8px] font-mono text-gray-400 leading-tight">
                  <span className="text-gold-400 font-semibold">Focus:</span> Strategy · Capital · Operations · Intelligence
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Realtime 3D Projected Hover Popup HUD */}
      {hoveredHub && (
        <div 
          className="absolute z-30 pointer-events-none p-3.5 rounded-xl bg-gradient-to-b from-[#0a1128]/95 to-[#04060e]/95 border border-gold-450/40 shadow-2xl backdrop-blur-md max-w-[220px] transition-all duration-150"
          style={{
            left: `${Math.min(Math.max(12, hudPos.x - 110), (containerRef.current?.clientWidth || 360) - 230)}px`,
            top: `${Math.min(Math.max(12, hudPos.y - 120), (containerRef.current?.clientHeight || 360) - 130)}px`
          }}
        >
          <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-1.5 mb-1.5">
            <span className="text-[10px] font-mono text-gold-300 font-bold tracking-widest flex items-center gap-1">
              <Navigation className="w-3 h-3 text-gold-400" />
              DESK: {hoveredHub.label}
            </span>
            <div className="flex items-center gap-1 text-[8px] font-mono text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20 uppercase font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              ACTIVE
            </div>
          </div>
          <h4 className="font-display font-medium text-xs text-white tracking-tight flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5 text-gold-400 shrink-0" />
            {hoveredHub.city}
          </h4>
          <p className="text-[9px] font-mono text-cyan-400/80 mt-0.5">
            {hoveredHub.tier}
          </p>
          <p className="text-[10px] text-gray-300 font-light leading-snug mt-1 font-sans">
            {hoveredHub.desc}
          </p>
        </div>
      )}

      {/* Concentric planetary orbital rings */}
      <div className="absolute inset-0 border border-white/[0.02] rounded-full pointer-events-none scale-105" />
      <div className="absolute inset-4 border border-dashed border-cyan-500/[0.025] rounded-full pointer-events-none scale-100" />
    </div>
  );
}
