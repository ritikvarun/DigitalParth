"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function Centerpiece3D() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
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
      42,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      50
    );
    camera.position.set(0, 0.15, 5.2);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const ambient = new THREE.AmbientLight(0xffffff, 1.6);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(4, 5, 5);
    scene.add(keyLight);

    const warmLight = new THREE.PointLight(0xf97316, 16, 15);
    warmLight.position.set(-3, 2, 3);
    scene.add(warmLight);

    const blueLight = new THREE.PointLight(0x2563eb, 14, 15);
    blueLight.position.set(3, -2, 3);
    scene.add(blueLight);

    // 3D Interactive Growth Core Sculpture
    const group = new THREE.Group();
    scene.add(group);

    // Glossy Obsidian Core Sphere
    const sphereGeo = new THREE.IcosahedronGeometry(0.92, 2);
    const sphereMat = new THREE.MeshPhysicalMaterial({
      color: 0x18181b,
      roughness: 0.18,
      metalness: 0.65,
      clearcoat: 1.0,
      clearcoatRoughness: 0.12,
    });
    const sphere = new THREE.Mesh(sphereGeo, sphereMat);
    group.add(sphere);

    // Tangerine Wireframe Cage
    const cageGeo = new THREE.IcosahedronGeometry(1.18, 1);
    const cageMat = new THREE.MeshBasicMaterial({
      color: 0xf97316,
      wireframe: true,
      transparent: true,
      opacity: 0.55,
    });
    const cage = new THREE.Mesh(cageGeo, cageMat);
    group.add(cage);

    // Tilted Glassy Growth Rings
    const ring1Geo = new THREE.TorusGeometry(1.58, 0.045, 20, 100);
    const ring1Mat = new THREE.MeshStandardMaterial({
      color: 0xf97316,
      roughness: 0.2,
      metalness: 0.4,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.x = Math.PI / 2.7;
    ring1.rotation.y = 0.35;
    group.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(1.88, 0.032, 18, 100);
    const ring2Mat = new THREE.MeshStandardMaterial({
      color: 0x2563eb,
      roughness: 0.25,
      metalness: 0.4,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.x = -Math.PI / 3;
    ring2.rotation.y = -0.4;
    group.add(ring2);

    // Orbiting 3D Nodes
    const nodeGeo = new THREE.SphereGeometry(0.14, 20, 20);
    const nodes = [
      { color: 0xffffff, radius: 1.58, speed: 0.9, angle: 0, tilt: 0.5 },
      { color: 0xf97316, radius: 1.88, speed: -0.7, angle: 2.1, tilt: -0.6 },
      { color: 0x2563eb, radius: 1.7, speed: 0.55, angle: 4.2, tilt: 0.25 },
    ].map((cfg) => {
      const mat = new THREE.MeshStandardMaterial({
        color: cfg.color,
        roughness: 0.15,
        metalness: 0.3,
      });
      const mesh = new THREE.Mesh(nodeGeo, mat);
      group.add(mesh);
      return { ...cfg, mesh };
    });

    const onResize = () => {
      const w = container.clientWidth;
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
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

      pointer.x += (pointer.tx - pointer.x) * 0.07;
      pointer.y += (pointer.ty - pointer.y) * 0.07;

      sphere.rotation.y = t * 0.35;
      sphere.rotation.x = Math.sin(t * 0.5) * 0.15;
      cage.rotation.y = -t * 0.25;
      cage.rotation.z = t * 0.18;

      ring1.rotation.z = t * 0.45;
      ring2.rotation.z = -t * 0.35;

      nodes.forEach((n) => {
        const a = t * n.speed + n.angle;
        n.mesh.position.x = Math.cos(a) * n.radius;
        n.mesh.position.y = Math.sin(a) * Math.sin(n.tilt) * n.radius;
        n.mesh.position.z = Math.sin(a) * Math.cos(n.tilt) * n.radius;
      });

      group.rotation.y = pointer.x * 0.45;
      group.rotation.x = pointer.y * 0.3;
      group.position.y = Math.sin(t * 1.4) * 0.08;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("mousemove", onMove);
      ro.disconnect();
      sphereGeo.dispose();
      sphereMat.dispose();
      cageGeo.dispose();
      cageMat.dispose();
      ring1Geo.dispose();
      ring1Mat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      nodeGeo.dispose();
      nodes.forEach((n) => (n.mesh.material as THREE.Material).dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className="h-full w-full" aria-hidden="true" />;
}
