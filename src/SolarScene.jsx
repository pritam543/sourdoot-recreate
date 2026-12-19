import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import * as THREE from "three";
gsap.registerPlugin(ScrollTrigger);

function cellTexture() {
  const c = document.createElement("canvas");
  c.width = 512; c.height = 320;
  const g = c.getContext("2d");
  const grad = g.createLinearGradient(0, 0, 512, 320);
  grad.addColorStop(0, "#1b56c9"); grad.addColorStop(1, "#08245e");
  g.fillStyle = grad; g.fillRect(0, 0, 512, 320);
  g.strokeStyle = "rgba(190,215,255,.55)"; g.lineWidth = 2;
  for (let x = 0; x <= 512; x += 64) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 320); g.stroke(); }
  for (let y = 0; y <= 320; y += 64) { g.beginPath(); g.moveTo(0, y); g.lineTo(512, y); g.stroke(); }
  return new THREE.CanvasTexture(c);
}

export default function SolarScene() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, el.clientWidth / el.clientHeight, 0.1, 100);
    camera.position.set(0, 0.4, 9);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(el.clientWidth, el.clientHeight);
    el.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xffffff, 0.7));
    const light = new THREE.PointLight(0xffb020, 80, 40);
    light.position.set(4, 3, 2);
    scene.add(light);

    // Sun + glow
    const sun = new THREE.Mesh(new THREE.SphereGeometry(0.9, 48, 48), new THREE.MeshBasicMaterial({ color: 0xffc233 }));
    sun.position.set(4.2, 2.6, -2);
    [1.3, 1.8, 2.5].forEach((r, i) =>
      sun.add(new THREE.Mesh(new THREE.SphereGeometry(r, 32, 32),
        new THREE.MeshBasicMaterial({ color: 0xff9d00, transparent: true, opacity: 0.16 - i * 0.045, depthWrite: false })))
    );
    scene.add(sun);

    // Solar panel array
    const panels = new THREE.Group();
    const cellMat = new THREE.MeshStandardMaterial({ map: cellTexture(), metalness: 0.7, roughness: 0.25 });
    const frameMat = new THREE.MeshStandardMaterial({ color: 0xcfd8dc, metalness: 0.9, roughness: 0.3 });
    for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) {
      const p = new THREE.Group();
      p.add(new THREE.Mesh(new THREE.BoxGeometry(1.6, 1, 0.06), frameMat));
      const cell = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.9), cellMat);
      cell.position.z = 0.04;
      p.add(cell);
      p.position.set(i * 1.75 - 1.75, j * 1.1 - 0.55, 0);
      panels.add(p);
    }
    panels.position.set(-1.8, -0.2, 0);
    panels.rotation.set(-0.25, -0.5, 0);
    scene.add(panels);

    // Floating light particles
    const N = 260, pos = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 16;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 9;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 8;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const dust = new THREE.Points(geo, new THREE.PointsMaterial({ color: 0xffd36b, size: 0.04, transparent: true, opacity: 0.8 }));
    scene.add(dust);

    // GSAP: entrance + scroll
    const mouse = { x: 0, y: 0 };
    const ctx = gsap.context(() => {
      gsap.from(panels.scale, { x: 0, y: 0, z: 0, duration: 1.6, ease: "back.out(1.6)", delay: 1.4 });
      gsap.from(panels.children.map((c) => c.position), { z: -6, y: "+=2", duration: 1.4, stagger: 0.12, ease: "power3.out", delay: 1.5 });
      gsap.from(sun.position, { y: -4, duration: 2.2, ease: "power2.out" });
      gsap.to(panels.rotation, { y: 0.9, x: 0.1, scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: 1 } });
      gsap.to(camera.position, { z: 5.5, scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: 1 } });
    });

    const onMove = (e) => {
      mouse.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", onMove);

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const tick = (t) => {
      const s = t * 0.001;
      if (!reduce) {
        sun.scale.setScalar(1 + Math.sin(s * 1.5) * 0.05);
        dust.rotation.y = s * 0.03;
        panels.position.y = -0.2 + Math.sin(s) * 0.08;
        camera.position.x += (mouse.x * 0.6 - camera.position.x) * 0.05;
        camera.position.y += (-mouse.y * 0.3 + 0.4 - camera.position.y) * 0.05;
      }
      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
    };
    gsap.ticker.add(tick);

    const onResize = () => {
      camera.aspect = el.clientWidth / el.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(el.clientWidth, el.clientHeight);
    };
    window.addEventListener("resize", onResize);

    return () => {
      gsap.ticker.remove(tick);
      ctx.revert();
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
      el.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={ref} className="scene" aria-hidden="true" />;
}