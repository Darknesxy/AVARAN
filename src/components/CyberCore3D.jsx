import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function CyberCore3D() {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 440;
    const height = container.clientHeight || 380;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0, 6.0);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    container.appendChild(renderer.domElement);

    const globeGroup = new THREE.Group();
    scene.add(globeGroup);

    // 1. Dark inner shield sphere
    const innerGeo = new THREE.SphereGeometry(1.32, 32, 32);
    const innerMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color('#070b16'),
      transparent: true,
      opacity: 0.92,
    });
    globeGroup.add(new THREE.Mesh(innerGeo, innerMat));

    // 2. Wireframe cyber-grid latitude/longitude globe
    const wireGeo = new THREE.SphereGeometry(1.35, 24, 18);
    const wireMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color('#1d4ed8'),
      wireframe: true,
      transparent: true,
      opacity: 0.25,
    });
    globeGroup.add(new THREE.Mesh(wireGeo, wireMat));

    // 3. High-density Fibonacci cyber-node point cloud on globe surface
    const nodeCount = 750;
    const positions = new Float32Array(nodeCount * 3);
    const colors = new Float32Array(nodeCount * 3);
    const cCyan = new THREE.Color('#38bdf8');
    const cPurple = new THREE.Color('#a855f7');
    const cWhite = new THREE.Color('#e0f2fe');
    const cDanger = new THREE.Color('#ef4444');

    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < nodeCount; i++) {
      const y = 1 - (i / (nodeCount - 1)) * 2;
      const radius = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      const r = 1.37;

      positions[i * 3] = Math.cos(theta) * radius * r;
      positions[i * 3 + 1] = y * r;
      positions[i * 3 + 2] = Math.sin(theta) * radius * r;

      const col =
        i % 19 === 0
          ? cDanger
          : i % 5 === 0
          ? cPurple
          : i % 3 === 0
          ? cWhite
          : cCyan;
      colors[i * 3] = col.r;
      colors[i * 3 + 1] = col.g;
      colors[i * 3 + 2] = col.b;
    }

    const pointsGeo = new THREE.BufferGeometry();
    pointsGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    pointsGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const pointsMat = new THREE.PointsMaterial({
      size: 0.042,
      vertexColors: true,
      transparent: true,
      opacity: 0.9,
    });
    globeGroup.add(new THREE.Points(pointsGeo, pointsMat));

    // 3b. Animated 3D Threat-Intel Arcs + Traveling Data Packets
    const arcCurves = [];
    const arcPackets = [];
    const arcMeshes = [];
    const arcCount = 7;

    for (let a = 0; a < arcCount; a++) {
      const idx1 = Math.floor(Math.random() * nodeCount);
      const idx2 = Math.floor(Math.random() * nodeCount);
      const p1 = new THREE.Vector3(
        positions[idx1 * 3],
        positions[idx1 * 3 + 1],
        positions[idx1 * 3 + 2]
      );
      const p2 = new THREE.Vector3(
        positions[idx2 * 3],
        positions[idx2 * 3 + 1],
        positions[idx2 * 3 + 2]
      );
      const mid = p1.clone().add(p2).multiplyScalar(0.5).normalize().multiplyScalar(1.95);
      const curve = new THREE.QuadraticBezierCurve3(p1, mid, p2);
      arcCurves.push({ curve, speed: 0.006 + Math.random() * 0.006, t: Math.random() });

      const tubeGeo = new THREE.TubeGeometry(curve, 32, 0.006, 6, false);
      const isDanger = a % 2 === 0;
      const tubeMat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(isDanger ? '#ef4444' : '#38bdf8'),
        transparent: true,
        opacity: 0.45,
      });
      const tube = new THREE.Mesh(tubeGeo, tubeMat);
      globeGroup.add(tube);
      arcMeshes.push({ geo: tubeGeo, mat: tubeMat });

      const pktGeo = new THREE.SphereGeometry(0.032, 8, 8);
      const pktMat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(isDanger ? '#fca5a5' : '#e0f2fe'),
      });
      const pkt = new THREE.Mesh(pktGeo, pktMat);
      globeGroup.add(pkt);
      arcPackets.push({ mesh: pkt, geo: pktGeo, mat: pktMat });
    }

    // 4. Dual tilted cybersecurity orbital rings + moving packet nodes
    const ring1Geo = new THREE.TorusGeometry(1.78, 0.012, 16, 120);
    const ring1Mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color('#38bdf8'),
      transparent: true,
      opacity: 0.5,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.x = Math.PI / 2.6;
    ring1.rotation.y = 0.35;
    scene.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(1.98, 0.01, 16, 120);
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color('#ef4444'),
      transparent: true,
      opacity: 0.45,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.x = -Math.PI / 2.9;
    ring2.rotation.y = -0.4;
    scene.add(ring2);

    // 5. Pulsing Threat Shockwave Rings on globe surface
    const shockwaves = [];
    for (let s = 0; s < 4; s++) {
      const swGeo = new THREE.RingGeometry(0.03, 0.048, 24);
      const swMat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(s % 2 === 0 ? '#ef4444' : '#38bdf8'),
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.85,
      });
      const swMesh = new THREE.Mesh(swGeo, swMat);
      const idx = Math.floor((s + 1) * (nodeCount / 5));
      const pos = new THREE.Vector3(
        positions[idx * 3],
        positions[idx * 3 + 1],
        positions[idx * 3 + 2]
      );
      swMesh.position.copy(pos);
      swMesh.lookAt(pos.clone().multiplyScalar(2));
      globeGroup.add(swMesh);
      shockwaves.push({ mesh: swMesh, mat: swMat, phase: s * 0.25 });
    }

    // 6. Black-Hole Gravitational Flex on Hover/Rub (no scattering)
    const velocities = new Float32Array(nodeCount * 3);
    const origins = new Float32Array(positions);
    const mouseNDC = new THREE.Vector2(999, 999);
    const raycaster = new THREE.Raycaster();
    const targetPoint = new THREE.Vector3();
    let isHovering = false;

    const dom = renderer.domElement;
    dom.style.cursor = 'pointer';

    const onPointerMove = (e) => {
      const rect = dom.getBoundingClientRect();
      mouseNDC.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouseNDC.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      isHovering = true;
    };
    const onPointerLeave = () => {
      isHovering = false;
    };

    dom.addEventListener('pointermove', onPointerMove);
    dom.addEventListener('pointerleave', onPointerLeave);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 440;
      const h = container.clientHeight || 380;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    let animId;
    const clock = new THREE.Clock();
    const animate = () => {
      const t = clock.getElapsedTime();
      globeGroup.rotation.y = t * 0.18;
      globeGroup.rotation.x = 0.18 + Math.sin(t * 0.3) * 0.06;
      ring1.rotation.z = t * 0.25;
      ring2.rotation.z = -t * 0.18;

      // Black-hole gravitational pull toward cursor + elastic spring-back
      if (isHovering) {
        raycaster.setFromCamera(mouseNDC, camera);
        raycaster.ray.at(6.0, targetPoint);
        globeGroup.worldToLocal(targetPoint);
      }

      const posAttr = pointsGeo.attributes.position;
      for (let i = 0; i < nodeCount; i++) {
        const ix = i * 3;
        if (isHovering) {
          const dx = targetPoint.x - positions[ix];
          const dy = targetPoint.y - positions[ix + 1];
          const dz = targetPoint.z - positions[ix + 2];
          const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
          if (dist < 1.25 && dist > 0.05) {
            const pull = (1.25 - dist) * 0.018;
            velocities[ix] += dx * pull;
            velocities[ix + 1] += dy * pull;
            velocities[ix + 2] += dz * pull;
          }
        }

        // Elastic spring back to sphere origin
        velocities[ix] += (origins[ix] - positions[ix]) * 0.06;
        velocities[ix + 1] += (origins[ix + 1] - positions[ix + 1]) * 0.06;
        velocities[ix + 2] += (origins[ix + 2] - positions[ix + 2]) * 0.06;

        velocities[ix] *= 0.85;
        velocities[ix + 1] *= 0.85;
        velocities[ix + 2] *= 0.85;

        positions[ix] += velocities[ix];
        positions[ix + 1] += velocities[ix + 1];
        positions[ix + 2] += velocities[ix + 2];
      }
      posAttr.needsUpdate = true;

      // Animate pulsing threat shockwaves
      for (let i = 0; i < shockwaves.length; i++) {
        const sw = shockwaves[i];
        sw.phase = (sw.phase + 0.012) % 1;
        const scale = 1 + sw.phase * 3.2;
        sw.mesh.scale.set(scale, scale, 1);
        sw.mat.opacity = (1 - sw.phase) * 0.85;
      }

      // Animate threat-intel packets along 3D arcs
      for (let i = 0; i < arcCurves.length; i++) {
        const ac = arcCurves[i];
        ac.t = (ac.t + ac.speed) % 1;
        const pos = ac.curve.getPointAt(ac.t);
        arcPackets[i].mesh.position.copy(pos);
      }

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
      innerGeo.dispose();
      innerMat.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      pointsGeo.dispose();
      pointsMat.dispose();
      ring1Geo.dispose();
      ring1Mat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-label="3D Cybersecurity Threat Intelligence Globe"
      className="w-full h-[360px] sm:h-[440px] relative overflow-visible"
    />
  );
}
