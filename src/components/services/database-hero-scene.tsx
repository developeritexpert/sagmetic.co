"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export function DatabaseHeroScene() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "low-power",
      });
    } catch (error) {
      console.error("Unable to initialize the database hero WebGL scene.", error);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.set(0, 0, 7.5);

    const database = new THREE.Group();
    database.rotation.x = -0.2;
    scene.add(database);

    const outline = new THREE.LineBasicMaterial({
      color: 0xdc2e27,
      transparent: true,
      opacity: 0.38,
      depthWrite: false,
    });
    const softOutline = new THREE.LineBasicMaterial({
      color: 0x7f8e91,
      transparent: true,
      opacity: 0.28,
      depthWrite: false,
    });

    for (const y of [-1.05, -0.35, 0.35, 1.05]) {
      const points = Array.from({ length: 96 }, (_, index) => {
        const angle = (index / 96) * Math.PI * 2;
        return new THREE.Vector3(
          Math.cos(angle) * 1.35,
          0,
          Math.sin(angle) * 1.35,
        );
      });
      const ring = new THREE.LineLoop(
        new THREE.BufferGeometry().setFromPoints(points),
        y === 1.05 ? outline : softOutline,
      );
      ring.position.y = y;
      database.add(ring);
    }

    const spinePoints: number[] = [];
    for (let index = 0; index < 18; index += 1) {
      const angle = (index / 18) * Math.PI * 2;
      const x = Math.cos(angle) * 1.39;
      const z = Math.sin(angle) * 1.39;
      spinePoints.push(x, -1.05, z, x, 1.05, z);
    }
    const spines = new THREE.BufferGeometry();
    spines.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(spinePoints, 3),
    );
    database.add(new THREE.LineSegments(spines, softOutline));

    const nodeGeometry = new THREE.SphereGeometry(0.055, 10, 8);
    const nodeMaterial = new THREE.MeshBasicMaterial({
      color: 0xdc2e27,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
    });
    for (let index = 0; index < 12; index += 1) {
      const angle = (index / 12) * Math.PI * 2;
      const node = new THREE.Mesh(nodeGeometry, nodeMaterial);
      node.position.set(
        Math.cos(angle) * 1.48,
        Math.sin(index * 2.4) * 0.78,
        Math.sin(angle) * 1.48,
      );
      database.add(node);
    }

    const particlePositions: number[] = [];
    for (let index = 0; index < 72; index += 1) {
      const angle = index * 2.399;
      const radius = 1.8 + (index % 7) * 0.19;
      particlePositions.push(
        Math.cos(angle) * radius,
        Math.sin(index * 1.73) * 2.25,
        Math.sin(angle) * radius,
      );
    }
    const particles = new THREE.BufferGeometry();
    particles.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(particlePositions, 3),
    );
    const particleField = new THREE.Points(
      particles,
      new THREE.PointsMaterial({
        color: 0xdc2e27,
        size: 0.045,
        transparent: true,
        opacity: 0.32,
        depthWrite: false,
        sizeAttenuation: true,
      }),
    );
    scene.add(particleField);

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let animationFrame = 0;
    let previousWidth = 0;
    let previousHeight = 0;

    const resize = () => {
      const bounds = mount.getBoundingClientRect();
      const width = Math.round(bounds.width);
      const height = Math.round(bounds.height);
      if (!width || !height) return;
      if (width === previousWidth && height === previousHeight) return;
      previousWidth = width;
      previousHeight = height;

      camera.aspect = width / height;
      camera.position.x = 0;
      camera.position.z = width < 760 ? 8.5 : 7.5;
      camera.updateProjectionMatrix();
      database.position.x = Math.min(width / height, 2.15) * 0.9;
      database.scale.setScalar(width < 760 ? 0.72 : 1);
      renderer.setSize(width, height, false);
      renderer.render(scene, camera);
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(mount);
    resize();

    const animate = (time: number) => {
      database.rotation.y = Math.sin(time * 0.0001) * 0.055;
      particleField.rotation.y = Math.sin(time * 0.00008) * 0.025;
      renderer.render(scene, camera);
      animationFrame = window.requestAnimationFrame(animate);
    };

    if (!reducedMotion) {
      animationFrame = window.requestAnimationFrame(animate);
    }

    return () => {
      window.cancelAnimationFrame(animationFrame);
      resizeObserver.disconnect();
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh || object instanceof THREE.Points) {
          object.geometry.dispose();
          const materials = Array.isArray(object.material)
            ? object.material
            : [object.material];
          materials.forEach((material) => material.dispose());
        } else if (object instanceof THREE.Line) {
          object.geometry.dispose();
          object.material.dispose();
        }
      });
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 opacity-80 max-[760px]:opacity-35"
    />
  );
}
