import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { CSS2DRenderer, CSS2DObject } from 'three/examples/jsm/renderers/CSS2DRenderer.js';
import { heroSkills } from './data.js';

// Gráfico de barras 3D das habilidades: cada linha é uma área, cada barra uma habilidade.
// A área escolhida na legenda fica em destaque, com o nome de cada habilidade sobre a barra.
const BASE_Y = 0.35;
const MUTED = new THREE.Color('#dfe3f3');
const CYCLE_MS = 3500;
const PAUSE_MS = 9000;

export default function Hero3D() {
  const mount = useRef(null);
  const activeRef = useRef(0);
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const pausedUntil = useRef(0);
  const hovering = useRef(false);

  // fromUser: uma escolha manual pausa a troca automática por um tempo
  const choose = (i, fromUser = true) => {
    if (fromUser) pausedUntil.current = Date.now() + PAUSE_MS;
    activeRef.current = i;
    setActive(i);
  };

  // Troca automática de área a cada CYCLE_MS; pausa com o ponteiro sobre o gráfico
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setAuto(false);
      return;
    }
    const id = setInterval(() => {
      const running = !hovering.current && Date.now() > pausedUntil.current;
      setAuto(running);
      if (running) choose((activeRef.current + 1) % heroSkills.length, false);
    }, CYCLE_MS);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const el = mount.current;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    el.appendChild(renderer.domElement);

    const labelRenderer = new CSS2DRenderer();
    labelRenderer.domElement.className = 'hero-labels';
    el.appendChild(labelRenderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);

    scene.add(new THREE.HemisphereLight('#ffffff', '#c9d2ff', 1.6));
    const sun = new THREE.DirectionalLight('#ffffff', 2.4);
    sun.position.set(6, 12, 8);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    Object.assign(sun.shadow.camera, { left: -10, right: 10, top: 10, bottom: -10 });
    sun.shadow.radius = 6;
    sun.shadow.bias = -0.0005;
    scene.add(sun);
    const rim = new THREE.DirectionalLight('#ffd7e3', 0.8);
    rim.position.set(-8, 4, -6);
    scene.add(rim);

    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(40, 40),
      new THREE.ShadowMaterial({ color: '#1b2a8a', opacity: 0.14 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    scene.add(floor);

    const group = new THREE.Group();
    scene.add(group);

    const base = new THREE.Mesh(
      new RoundedBoxGeometry(9.6, 0.35, 7, 4, 0.16),
      new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.5 })
    );
    base.position.y = 0.175;
    base.receiveShadow = true;
    base.castShadow = true;
    group.add(base);

    const geo = new RoundedBoxGeometry(1, 1, 1, 4, 0.15);
    geo.translate(0, 0.5, 0); // cresce a partir da base
    const bars = [];
    heroSkills.forEach((row, r) => {
      const color = new THREE.Color(row.color);
      [...row.items].sort((a, b) => b[1] - a[1]).forEach(([name, h], c) => {
        const mat = new THREE.MeshStandardMaterial({ color: color.clone(), roughness: 0.32, metalness: 0.05 });
        const m = new THREE.Mesh(geo, mat);
        m.position.set(-3.6 + c * 1.8, BASE_Y, -2.55 + r * 1.7);
        m.castShadow = true;
        m.receiveShadow = true;

        const tag = document.createElement('span');
        tag.className = 'bar-label';
        tag.textContent = name;
        tag.style.setProperty('--dot', row.color);
        const label = new CSS2DObject(tag);
        group.add(label);

        m.userData = { h, row: r, delay: (c + r) * 0.07, lift: 0, focus: r === 0 ? 1 : 0, color, tag, label };
        m.scale.y = reduce ? h : 0.001;
        group.add(m);
        bars.push(m);
      });
    });

    const resize = () => {
      const { clientWidth: w, clientHeight: h } = el;
      renderer.setSize(w, h);
      labelRenderer.setSize(w, h);
      camera.aspect = w / h;
      const dist = w / h < 0.9 ? 1.45 : 1.18; // em telas estreitas, afasta a câmera
      camera.position.set(11 * dist, 10.5 * dist, 14 * dist);
      camera.lookAt(0, 1.2, 0);
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(el);

    // Interação: a cena acompanha o ponteiro; a barra sob o cursor se eleva; clique escolhe a área
    const pointer = new THREE.Vector2(9, 9);
    const target = { x: 0, y: 0 };
    const ray = new THREE.Raycaster();
    let hovered = null;
    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      pointer.x = ((e.clientX - r.left) / r.width) * 2 - 1;
      pointer.y = -((e.clientY - r.top) / r.height) * 2 + 1;
      target.y = pointer.x * 0.3;
      target.x = pointer.y * 0.06;
    };
    const onLeave = () => {
      pointer.set(9, 9);
      target.x = target.y = 0;
    };
    const onClick = () => {
      if (hovered) choose(hovered.userData.row);
    };
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);
    el.addEventListener('click', onClick);

    const clock = new THREE.Clock();
    let raf;
    const ease = (t) => 1 - Math.pow(1 - t, 4);
    const tmp = new THREE.Color();
    const tick = () => {
      const t = clock.getElapsedTime();
      const act = activeRef.current;

      ray.setFromCamera(pointer, camera);
      const hit = ray.intersectObjects(bars, false)[0];
      hovered = hit ? hit.object : null;
      el.style.cursor = hovered ? 'pointer' : 'default';

      bars.forEach((b) => {
        const u = b.userData;
        const k = reduce ? 1 : 0.12;
        u.focus += ((u.row === act ? 1 : 0) - u.focus) * k;
        u.lift += ((b === hovered ? 0.7 : 0) - u.lift) * (reduce ? 1 : 0.15);
        const grow = reduce ? 1 : ease(Math.min(Math.max((t - 0.25 - u.delay) / 1.1, 0), 1));
        // fora de foco: barras mais baixas e claras
        const height = u.h * (0.42 + 0.58 * u.focus) * grow + u.lift;
        b.scale.y = Math.max(height, 0.001);
        tmp.copy(MUTED).lerp(u.color, 0.45 + 0.55 * u.focus);
        b.material.color.copy(tmp);
        b.material.emissive.copy(tmp);
        b.material.emissiveIntensity = u.lift * 0.3;

        u.label.position.set(b.position.x, BASE_Y + height + 0.35, b.position.z);
        const show = grow > 0.9 && (u.row === act || b === hovered);
        u.tag.classList.toggle('on', show);
      });

      const idle = reduce ? 0 : Math.sin(t * 0.3) * 0.22;
      group.rotation.y += (target.y + idle - group.rotation.y) * 0.05;
      group.rotation.x += (target.x - group.rotation.x) * 0.05;

      renderer.render(scene, camera);
      labelRenderer.render(scene, camera);
      raf = requestAnimationFrame(tick);
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
      el.removeEventListener('click', onClick);
      bars.forEach((b) => b.material.dispose());
      geo.dispose();
      renderer.dispose();
      el.removeChild(renderer.domElement);
      el.removeChild(labelRenderer.domElement);
    };
  }, []);

  const current = heroSkills[active];

  return (
    <div className="hero-visual">
      <div
        ref={mount}
        className="hero-3d"
        aria-hidden="true"
        onPointerEnter={() => (hovering.current = true)}
        onPointerLeave={() => (hovering.current = false)}
      />
      <div
        className="skill-legend"
        role="group"
        aria-label="Escolha uma área de habilidades"
        onPointerEnter={() => (hovering.current = true)}
        onPointerLeave={() => (hovering.current = false)}
      >
        {heroSkills.map((g, i) => (
          <button
            key={g.group}
            type="button"
            aria-pressed={i === active}
            style={{ '--dot': g.color, '--cycle': `${CYCLE_MS}ms` }}
            onClick={() => choose(i)}
          >
            {g.group}
            {auto && i === active && <span className="progress" key={active} aria-hidden="true" />}
          </button>
        ))}
      </div>
      <p className="legend-note" aria-live={auto ? 'off' : 'polite'}>
        <span className="sr-only">{current.group}: {current.items.map(([n]) => n).join(', ')}. </span>
        A altura de cada barra mostra o quanto uso a habilidade no dia a dia.
      </p>
    </div>
  );
}
