"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import * as THREE from "three";
import { SITE_INFO } from "@/lib/site-data";

interface GlobeProps {
  className?: string;
  reducedMotion?: boolean;
}

const emptySubscribe = () => () => {};

let cachedWebglSupport: boolean | null = null;
function getWebglSnapshot(): boolean {
  if (cachedWebglSupport !== null) return cachedWebglSupport;
  try {
    const testCanvas = document.createElement("canvas");
    cachedWebglSupport = Boolean(
      testCanvas.getContext("webgl2", { alpha: true }) ||
        testCanvas.getContext("webgl", { alpha: true })
    );
  } catch {
    cachedWebglSupport = false;
  }
  return cachedWebglSupport;
}

function latLonToVector3(lat: number, lon: number, radius: number): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  const x = -radius * Math.sin(phi) * Math.cos(theta);
  const y = radius * Math.cos(phi);
  const z = radius * Math.sin(phi) * Math.sin(theta);
  return new THREE.Vector3(x, y, z);
}

export function Globe({ className = "", reducedMotion = false }: GlobeProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const reducedRef = useRef<boolean>(reducedMotion);
  const webglAvailable = useSyncExternalStore(
    emptySubscribe,
    getWebglSnapshot,
    () => true
  );

  useEffect(() => {
    reducedRef.current = reducedMotion;
  }, [reducedMotion]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host || !webglAvailable) return;

    const canvas = document.createElement("canvas");
    canvas.setAttribute("aria-hidden", "true");
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    canvas.style.display = "block";
    host.replaceChildren(canvas);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      host.replaceChildren();
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    const rect = host.getBoundingClientRect();
    const initialSize = Math.max(240, Math.round(rect.width || 480));
    renderer.setSize(initialSize, initialSize, false);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
    camera.position.set(0, 0, 3.85);

    // Natural daylight illumination for realistic matte Earth depth without harsh glare
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.35);
    scene.add(ambientLight);

    const sunLight = new THREE.DirectionalLight(0xfffdf7, 2.05);
    sunLight.position.set(4.5, 2.4, 5.2);
    scene.add(sunLight);

    const fillLight = new THREE.DirectionalLight(0xd6e9f2, 0.55);
    fillLight.position.set(-4.0, -2.0, 2.0);
    scene.add(fillLight);

    const earthGroup = new THREE.Group();
    // Tilt northern hemisphere subtly and orient North America forward
    earthGroup.rotation.x = 0.24;
    earthGroup.rotation.y = 0.38;
    scene.add(earthGroup);

    let isDisposed = false;
    const renderFrame = () => {
      if (!isDisposed) {
        renderer.render(scene, camera);
      }
    };

    const textureLoader = new THREE.TextureLoader();

    const dayTexture = textureLoader.load("/earth-day.jpg", renderFrame);
    dayTexture.colorSpace = THREE.SRGBColorSpace;
    dayTexture.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());

    const cloudsTexture = textureLoader.load("/earth-clouds.png", renderFrame);
    cloudsTexture.colorSpace = THREE.SRGBColorSpace;

    const earthGeometry = new THREE.SphereGeometry(1, 64, 64);
    const earthMaterial = new THREE.MeshStandardMaterial({
      map: dayTexture,
      roughness: 0.78,
      metalness: 0.04,
    });
    const earthMesh = new THREE.Mesh(earthGeometry, earthMaterial);
    earthGroup.add(earthMesh);

    const cloudsGeometry = new THREE.SphereGeometry(1.012, 64, 64);
    const cloudsMaterial = new THREE.MeshStandardMaterial({
      map: cloudsTexture,
      transparent: true,
      opacity: 0.32,
      roughness: 0.95,
      metalness: 0,
      depthWrite: false,
    });
    const cloudsMesh = new THREE.Mesh(cloudsGeometry, cloudsMaterial);
    earthGroup.add(cloudsMesh);

    // Fontana, California marker pinned to the Earth surface
    const [lat, lon] = SITE_INFO.fontanaCoords;
    const markerPos = latLonToVector3(lat, lon, 1.016);
    const markerGeo = new THREE.SphereGeometry(0.022, 16, 16);
    const markerMat = new THREE.MeshBasicMaterial({ color: 0x1c7896 });
    const markerMesh = new THREE.Mesh(markerGeo, markerMat);
    markerMesh.position.copy(markerPos);
    earthMesh.add(markerMesh);

    const resizeObserver = new ResizeObserver(() => {
      const box = host.getBoundingClientRect();
      const nextSize = Math.max(240, Math.round(box.width || 480));
      renderer.setSize(nextSize, nextSize, false);
      renderFrame();
    });
    resizeObserver.observe(host);

    let rafId: number | null = null;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!document.hidden && !reducedRef.current) {
        earthMesh.rotation.y += dt * 0.14;
        cloudsMesh.rotation.y += dt * 0.165;
      }

      renderFrame();

      if (!document.hidden && !reducedRef.current) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    };

    const startLoop = () => {
      if (rafId === null && !document.hidden) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const stopLoop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        stopLoop();
      } else {
        startLoop();
      }
    };

    document.addEventListener("visibilitychange", onVisibilityChange);
    // Render immediately and run animation loop
    renderFrame();
    if (!reducedRef.current) {
      startLoop();
    }

    return () => {
      isDisposed = true;
      stopLoop();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      resizeObserver.disconnect();
      earthGeometry.dispose();
      earthMaterial.dispose();
      cloudsGeometry.dispose();
      cloudsMaterial.dispose();
      markerGeo.dispose();
      markerMat.dispose();
      dayTexture.dispose();
      cloudsTexture.dispose();
      renderer.dispose();
      host.replaceChildren();
    };
  }, [webglAvailable]);

  if (!webglAvailable) {
    return (
      <div
        aria-hidden="true"
        className={`relative aspect-square w-full rounded-full bg-[#DCE5EA] ${className}`}
      />
    );
  }

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className={`relative aspect-square w-full select-none ${className}`}
    />
  );
}
