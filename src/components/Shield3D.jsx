import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

export default function Shield3D() {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 320;
    const height = container.clientHeight || 340;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0, 0, 5.2);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.35;
    container.appendChild(renderer.domElement);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTexture = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTexture;

    const group = new THREE.Group();
    scene.add(group);

    // 3D Extruded Shield Shape
    const shape = new THREE.Shape();
    shape.moveTo(0, 1.45);
    shape.lineTo(1.15, 0.98);
    shape.lineTo(1.15, 0.05);
    shape.quadraticCurveTo(1.1, -0.85, 0, -1.45);
    shape.quadraticCurveTo(-1.1, -0.85, -1.15, 0.05);
    shape.lineTo(-1.15, 0.98);
    shape.closePath();

    const extrudeGeo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.22,
      bevelEnabled: true,
      bevelThickness: 0.08,
      bevelSize: 0.06,
      bevelSegments: 4,
    });
    extrudeGeo.center();

    const shieldMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#0f172a'),
      emissive: new THREE.Color('#1e1b4b'),
      emissiveIntensity: 0.45,
      metalness: 0.94,
      roughness: 0.09,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      sheen: 0.7,
      sheenColor: new THREE.Color('#38bdf8'),
      envMapIntensity: 1.9,
    });
    const shieldMesh = new THREE.Mesh(extrudeGeo, shieldMat);
    group.add(shieldMesh);

    // Glowing cyan/violet wireframe rim
    const wireMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color('#38bdf8'),
      wireframe: true,
      transparent: true,
      opacity: 0.25,
    });
    const wireMesh = new THREE.Mesh(extrudeGeo, wireMat);
    wireMesh.scale.setScalar(1.02);
    group.add(wireMesh);

    // Raised 3D AVARAN "A" emblem on the front face of the shield
    const aShape = new THREE.Shape();
    aShape.moveTo(0, 0.58);
    aShape.lineTo(0.45, -0.45);
    aShape.lineTo(0.24, -0.45);
    aShape.lineTo(0, 0.14);
    aShape.lineTo(-0.24, -0.45);
    aShape.lineTo(-0.45, -0.45);
    aShape.closePath();

    const aGeo = new THREE.ExtrudeGeometry(aShape, {
      depth: 0.08,
      bevelEnabled: true,
      bevelThickness: 0.02,
      bevelSize: 0.02,
      bevelSegments: 2,
    });
    const aMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#38bdf8'),
      emissive: new THREE.Color('#2563eb'),
      emissiveIntensity: 0.65,
      metalness: 0.85,
      roughness: 0.12,
      clearcoat: 1.0,
    });
    const aMesh = new THREE.Mesh(aGeo, aMat);
    aMesh.position.set(0, 0.02, 0.18);
    group.add(aMesh);

    // Lighting
    const ambient = new THREE.AmbientLight('#38bdf8', 0.9);
    scene.add(ambient);

    const keyLight = new THREE.PointLight('#60a5fa', 18, 12);
    keyLight.position.set(2.5, 2.5, 4);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight('#d946ef', 14, 12);
    rimLight.position.set(-2.5, -2.0, 3);
    scene.add(rimLight);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 320;
      const h = container.clientHeight || 340;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    let animId;
    const clock = new THREE.Clock();
    const animate = () => {
      const t = clock.getElapsedTime();
      group.rotation.y = Math.sin(t * 0.65) * 0.38;
      group.rotation.x = Math.cos(t * 0.45) * 0.08;
      group.position.y = Math.sin(t * 0.9) * 0.08;

      renderer.render(scene, camera);
      animId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      extrudeGeo.dispose();
      shieldMat.dispose();
      wireMat.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-label="3D AVARAN Security Shield"
      className="w-full h-[300px] sm:h-[340px] relative z-10"
    />
  );
}
