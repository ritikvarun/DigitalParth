"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function Hero3DScene() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      100
    );
    camera.position.set(0, 0, 8.5);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // Lighting tailored for clean light editorial canvas
    const ambient = new THREE.AmbientLight(0xffffff, 1.3);
    scene.add(ambient);

    const orangeLight = new THREE.PointLight(0xf97316, 18, 22);
    orangeLight.position.set(3, 3, 5);
    scene.add(orangeLight);

    const blueLight = new THREE.PointLight(0x3b82f6, 16, 22);
    blueLight.position.set(-4, -2, 4);
    scene.add(blueLight);

    // 3D Floating Orbital System behind hero centerpiece
    const orbitGroup = new THREE.Group();
    orbitGroup.position.set(0, -0.5, -1.2);
    scene.add(orbitGroup);

    // Outer Tangerine Ring
    const ring1Geo = new THREE.TorusGeometry(2.75, 0.025, 16, 120);
    const ring1Mat = new THREE.MeshBasicMaterial({
      color: 0xf97316,
      transparent: true,
      opacity: 0.28,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.x = Math.PI / 2.8;
    ring1.rotation.y = 0.28;
    orbitGroup.add(ring1);

    // Inner Royal Blue Ring
    const ring2Geo = new THREE.TorusGeometry(3.35, 0.02, 16, 120);
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: 0x3b82f6,
      transparent: true,
      opacity: 0.22,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.x = -Math.PI / 3.1;
    ring2.rotation.y = -0.35;
    orbitGroup.add(ring2);

    // Floating 3D Geometric Satellites (representing Social, SEO, Ads, Brand)
    const shapes: { mesh: THREE.Mesh; baseX: number; baseY: number; baseZ: number; speed: number; phase: number }[] = [];

    const icoGeo = new THREE.IcosahedronGeometry(0.32, 0);
    const icoMat = new THREE.MeshStandardMaterial({
      color: 0xf97316,
      roughness: 0.25,
      metalness: 0.2,
      wireframe: true,
    });
    const ico = new THREE.Mesh(icoGeo, icoMat);
    scene.add(ico);
    shapes.push({ mesh: ico, baseX: -3.9, baseY: 1.4, baseZ: -0.5, speed: 0.9, phase: 0 });

    const octGeo = new THREE.OctahedronGeometry(0.28, 0);
    const octMat = new THREE.MeshStandardMaterial({
      color: 0x2563eb,
      roughness: 0.2,
      metalness: 0.3,
    });
    const oct = new THREE.Mesh(octGeo, octMat);
    scene.add(oct);
    shapes.push({ mesh: oct, baseX: 3.9, baseY: 1.2, baseZ: -0.6, speed: 1.1, phase: 1.4 });

    const boxGeo = new THREE.BoxGeometry(0.36, 0.36, 0.36);
    const boxMat = new THREE.MeshStandardMaterial({
      color: 0x18181b,
      roughness: 0.3,
      metalness: 0.4,
      wireframe: true,
    });
    const box = new THREE.Mesh(boxGeo, boxMat);
    scene.add(box);
    shapes.push({ mesh: box, baseX: -3.5, baseY: -1.5, baseZ: -0.4, speed: 0.8, phase: 2.6 });

    const torusSmallGeo = new THREE.TorusGeometry(0.24, 0.08, 14, 48);
    const torusSmallMat = new THREE.MeshStandardMaterial({
      color: 0xfb923c,
      roughness: 0.25,
      metalness: 0.35,
    });
    const torusSmall = new THREE.Mesh(torusSmallGeo, torusSmallMat);
    scene.add(torusSmall);
    shapes.push({ mesh: torusSmall, baseX: 3.6, baseY: -1.3, baseZ: -0.4, speed: 1.0, phase: 3.9 });

    // Subtle light-canvas particle dust
    const count = 260;
    const pos = new Float32Array(count * 3);
    const cols = new Float32Array(count * 3);
    const palette = [
      new THREE.Color(0xf97316),
      new THREE.Color(0x3b82f6),
      new THREE.Color(0x18181b),
    ];

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 16;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 10;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 6 - 1.5;
      const c = palette[i % palette.length];
      cols[i * 3] = c.r;
      cols[i * 3 + 1] = c.g;
      cols[i * 3 + 2] = c.b;
    }

    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    pGeo.setAttribute("color", new THREE.BufferAttribute(cols, 3));
    const pMat = new THREE.PointsMaterial({
      size: 0.045,
      vertexColors: true,
      transparent: true,
      opacity: 0.45,
    });
    const points = new THREE.Points(pGeo, pMat);
    scene.add(points);

    const onResize = () => {
      const w = container.clientWidth;
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      orbitGroup.scale.setScalar(w < 768 ? 0.68 : 1);
    };
    onResize();

    const ro = new ResizeObserver(onResize);
    ro.observe(container);

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const onMove = (e: MouseEvent) => {
      pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.ty = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", onMove, { passive: true });

    let frame = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      frame = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      pointer.x += (pointer.tx - pointer.x) * 0.05;
      pointer.y += (pointer.ty - pointer.y) * 0.05;

      ring1.rotation.z = t * 0.25;
      ring2.rotation.z = -t * 0.18;
      orbitGroup.rotation.y = pointer.x * 0.22;
      orbitGroup.rotation.x = pointer.y * 0.16;

      shapes.forEach((s) => {
        s.mesh.position.x = s.baseX + pointer.x * 0.25;
        s.mesh.position.y = s.baseY + Math.sin(t * s.speed + s.phase) * 0.22 + pointer.y * 0.2;
        s.mesh.rotation.x = t * 0.45 * s.speed;
        s.mesh.rotation.y = t * 0.6 * s.speed;
      });

      points.rotation.y = t * 0.02 + pointer.x * 0.04;
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("mousemove", onMove);
      ro.disconnect();
      ring1Geo.dispose();
      ring1Mat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      icoGeo.dispose();
      icoMat.dispose();
      octGeo.dispose();
      octMat.dispose();
      boxGeo.dispose();
      boxMat.dispose();
      torusSmallGeo.dispose();
      torusSmallMat.dispose();
      pGeo.dispose();
      pMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    />
  );
}
