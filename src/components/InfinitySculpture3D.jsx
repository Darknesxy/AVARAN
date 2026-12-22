import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

export default function InfinitySculpture3D() {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 580;
    const height = container.clientHeight || 500;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0, 7.6);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.4;
    container.appendChild(renderer.domElement);

    // Real studio environment reflections for metallic silver & dark blue
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTexture = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTexture;

    const group = new THREE.Group();
    group.scale.setScalar(0.92);
    scene.add(group);

    // Core smooth infinity-style geometry
    const geometry = new THREE.TorusKnotGeometry(1.42, 0.3, 260, 48, 2, 3);

    // 1. Metallic silver + dark blue physical material with electric-blue sheen
    const coreMaterial = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#1e293b'),
      emissive: new THREE.Color('#0c1e3e'),
      emissiveIntensity: 0.35,
      metalness: 0.96,
      roughness: 0.09,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      sheen: 0.65,
      sheenColor: new THREE.Color('#38bdf8'),
      sheenRoughness: 0.25,
      envMapIntensity: 1.9,
    });
    const coreMesh = new THREE.Mesh(geometry, coreMaterial);
    group.add(coreMesh);

    // 2. Electric-blue glowing edge shell
    const edgeMaterial = new THREE.MeshBasicMaterial({
      color: new THREE.Color('#3b82f6'),
      transparent: true,
      opacity: 0.22,
      blending: THREE.AdditiveBlending,
      side: THREE.BackSide,
    });
    const edgeMesh = new THREE.Mesh(geometry, edgeMaterial);
    edgeMesh.scale.setScalar(1.035);
    group.add(edgeMesh);

    // Lighting for electric-blue inner glow & crisp silver highlights
    const keyLight = new THREE.DirectionalLight('#ffffff', 2.8);
    keyLight.position.set(4, 5, 4);
    scene.add(keyLight);

    const blueCoreLight = new THREE.PointLight('#2563eb', 18, 12);
    blueCoreLight.position.set(-0.4, -0.6, 2.2);
    scene.add(blueCoreLight);

    const cyanRimLight = new THREE.PointLight('#38bdf8', 14, 14);
    cyanRimLight.position.set(3.2, 2.2, -1.5);
    scene.add(cyanRimLight);

    const underFillLight = new THREE.PointLight('#1d4ed8', 10, 10);
    underFillLight.position.set(0, -3.0, 1.5);
    scene.add(underFillLight);

    // Subtle mouse parallax
    const target = { x: 0, y: 0 };
    const onMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      target.x = nx * 0.22;
      target.y = ny * 0.16;
    };
    window.addEventListener('mousemove', onMouseMove);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 580;
      const h = container.clientHeight || 500;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    let animId;
    const clock = new THREE.Clock();
    const animate = () => {
      const t = clock.getElapsedTime();
      group.rotation.y = -0.45 + t * 0.16 + target.x;
      group.rotation.x = 0.35 + Math.sin(t * 0.4) * 0.1 + target.y;
      group.position.y = -0.14 + Math.sin(t * 0.75) * 0.07;

      renderer.render(scene, camera);
      animId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', onResize);
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      geometry.dispose();
      coreMaterial.dispose();
      edgeMaterial.dispose();
      envTexture.dispose();
      pmrem.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-label="3D metallic silver and electric blue infinity sculpture"
      className="w-full h-[340px] sm:h-[420px] lg:h-[460px] xl:h-[500px] relative overflow-visible"
    />
  );
}
