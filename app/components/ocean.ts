import * as THREE from 'three';
import { Water } from 'three/examples/jsm/objects/Water.js';
import { SVGLoader } from 'three/examples/jsm/loaders/SVGLoader.js';

// Path data copied from the original zin-logo.svg, so the mark keeps its own proportions and letterforms.
const LOGO = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
<path d="M50,98.32C23.36,98.32,1.68,76.64,1.68,50C1.68,23.36,23.36,1.68,50,1.68c26.64,0,48.32,21.68,48.32,48.32C98.32,76.64,76.64,98.32,50,98.32z M50,3.31C24.25,3.31,3.31,24.25,3.31,50c0,25.74,20.95,46.69,46.69,46.69c25.75,0,46.69-20.95,46.69-46.69C96.69,24.25,75.75,3.31,50,3.31z"/>
<polygon points="49.64,31.54 53.21,31.54 53.21,68.44 49.64,68.44"/>
<polygon points="43.91,35.03 45.5,31.54 43.97,31.54 25.82,31.54 25.82,34.99 40.07,34.99 27.41,64.94 25.82,68.43 27.2,68.43 45.37,68.43 45.37,65.27 31.3,65.27"/>
<polygon points="74.17,68.43 74.18,68.43 74.18,31.54 70.61,31.54 70.61,58.36 61.14,31.54 57.44,31.54 57.37,31.57 57.37,68.46 60.94,68.46 60.94,41.7 70.38,68.43"/>
</svg>`;

const KEYS = [
  { h: '#eeb06c', m: '#3f6a7c', z: '#12364d', sun: '#ffe0ae', water: '#0d3b40', el: 0.17 },
  { h: '#f0873f', m: '#5d3f58', z: '#14233c', sun: '#ffb066', water: '#0c2b33', el: 0.055 },
  { h: '#8f4030', m: '#2c2340', z: '#080d1f', sun: '#e0633a', water: '#07151d', el: -0.05 },
].map((k) => ({ h: new THREE.Color(k.h), m: new THREE.Color(k.m), z: new THREE.Color(k.z), sun: new THREE.Color(k.sun), water: new THREE.Color(k.water), el: k.el }));

const skyFrag = /* glsl */ `
varying vec3 vW;
uniform vec3 uH,uM,uZ,uSun,uDir; uniform float uTime,uNight;
float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<6;i++){s+=a*noise(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return s;}
void main(){
  vec3 d=normalize(vW); float y=max(d.y,0.);
  vec3 c=mix(uH,uM,smoothstep(-.01,.1,y)); c=mix(c,uZ,smoothstep(.07,.36,y));
  float s=max(dot(d,normalize(uDir)),0.);
  c+=uSun*(pow(s,22.)*.28+pow(s,180.)*.4)*(1.-uNight*.65);
  vec2 q=d.xz/(y+.09);
  float n=fbm(q*vec2(.42,1.1)+vec2(uTime*.006,3.)+fbm(q*.7)*.9);
  float cl=smoothstep(.47,.82,n)*smoothstep(.015,.12,y)*(1.-smoothstep(.42,.8,y));
  vec3 lit=mix(uM*.55,mix(uH,uSun,.35)*1.1,pow(s,3.)*.9);
  c=mix(c,lit,cl*.46);
  float disc=smoothstep(.99935,.9996,s)*step(.0,d.y);
  c=mix(c,uSun*2.6,disc*(1.-cl*.46));
  vec2 sa=vec2(atan(d.x,-d.z),asin(clamp(d.y,-1.,1.)))*64.; vec2 si=floor(sa); float sr=hash(si);
  vec2 so=vec2(hash(si+7.),hash(si+19.))*.6+.2;
  c+=step(.93,sr)*(1.-smoothstep(.02,.075,length(fract(sa)-so)))*uNight*smoothstep(.08,.3,y)*(1.-cl)*(sr-.9)*8.;
  gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

export type Ocean = { setTime(t: number): void; setScroll(p: number): void; setPointer(x: number, y: number): void; run(on: boolean): void; dispose(): void };

export function createOcean(host: HTMLElement, opts: { still: boolean; onReady: () => void }): Ocean {
  const small = host.clientWidth < 760;
  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, small ? 1.5 : 1.6));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.02;
  renderer.domElement.setAttribute('aria-hidden', 'true');
  host.appendChild(renderer.domElement);

  let compiled = false, dead = false;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 4000);

  const sunDir = new THREE.Vector3(0, 0.05, -1);
  const skyU = {
    uH: { value: new THREE.Color() }, uM: { value: new THREE.Color() }, uZ: { value: new THREE.Color() },
    uSun: { value: new THREE.Color() }, uDir: { value: sunDir }, uTime: { value: 0 }, uNight: { value: 0 },
  };
  const skyMat = new THREE.ShaderMaterial({
    uniforms: skyU, side: THREE.BackSide, depthWrite: false,
    vertexShader: 'varying vec3 vW;void main(){vW=(modelMatrix*vec4(position,0.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: skyFrag,
  });
  const skyGeo = new THREE.SphereGeometry(1800, 48, 24);
  const sky = new THREE.Mesh(skyGeo, skyMat);
  scene.add(sky);

  const normals = new THREE.TextureLoader().load('/img/water-normal.webp', () => { dirty = true; if (opts.still && compiled) draw(0); });
  normals.wrapS = normals.wrapT = THREE.RepeatWrapping;
  const waterGeo = new THREE.PlaneGeometry(3600, 3600);
  const water = new Water(waterGeo, {
    textureWidth: small ? 320 : 640, textureHeight: small ? 320 : 640, waterNormals: normals,
    sunDirection: sunDir, sunColor: 0xffffff, waterColor: 0x0c2b33, distortionScale: 1.15, fog: false,
  });
  const wu = (water.material as THREE.ShaderMaterial).uniforms;
  wu.size.value = 8;
  water.rotation.x = -Math.PI / 2;
  scene.add(water);

  // Monogram
  const mark = new THREE.Group();
  const metal = new THREE.MeshPhysicalMaterial({ color: '#a08a6c', metalness: 1, roughness: 0.24, clearcoat: 0.5, clearcoatRoughness: 0.18, envMapIntensity: 1.25 });
  const geos: THREE.BufferGeometry[] = [];
  for (const p of new SVGLoader().parse(LOGO).paths) {
    for (const s of p.toShapes()) {
      const g = new THREE.ExtrudeGeometry(s, { depth: 4.2, bevelEnabled: true, bevelThickness: 0.22, bevelSize: 0.16, bevelSegments: 3, curveSegments: small ? 48 : 96 });
      g.translate(-50, -50, -2.1);
      geos.push(g);
      mark.add(new THREE.Mesh(g, metal));
    }
  }
  const K = 0.082;
  mark.scale.set(K, -K, K);
  const pivot = new THREE.Group();
  pivot.add(mark);
  scene.add(pivot);
  metal.side = THREE.DoubleSide;

  const key = new THREE.DirectionalLight('#dfe6ff', 1.1); key.position.set(-6, 7, 14); scene.add(key);
  const rim = new THREE.DirectionalLight('#ff9d55', 4); scene.add(rim);

  // Image-based light comes from the same sky, so the bronze always matches the hour.
  const pm = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  const envSky = new THREE.Mesh(new THREE.SphereGeometry(50, 32, 16), skyMat);
  envScene.add(envSky);
  let env: THREE.WebGLRenderTarget | null = null, envAt = -1;

  let t = 0.42, scroll = 0, px = 0, py = 0, cx = 0, cy = 0, zoom = 0, spin = opts.still ? 0 : 1;
  let dirty = true, running = false, raf = 0, last = 0, ready = false, markX = 4, dist = 17, baseY = 4;

  function applyTime() {
    const a = t < 0.5 ? KEYS[0] : KEYS[1], b = t < 0.5 ? KEYS[1] : KEYS[2], f = (t % 0.5) * 2 || (t >= 1 ? 1 : 0);
    const k = t >= 1 ? 1 : f;
    skyU.uH.value.copy(a.h).lerp(b.h, k); skyU.uM.value.copy(a.m).lerp(b.m, k); skyU.uZ.value.copy(a.z).lerp(b.z, k); skyU.uSun.value.copy(a.sun).lerp(b.sun, k);
    skyU.uNight.value = Math.max(0, (t - 0.55) / 0.45);
    const el = THREE.MathUtils.lerp(a.el, b.el, k);
    sunDir.set((markX - 0.2) / dist, el, -1).normalize();
    wu.sunDirection.value.copy(sunDir);
    wu.sunColor.value.copy(skyU.uSun.value).multiplyScalar(el > 0 ? 0.9 : 0.15);
    wu.waterColor.value.copy(a.water).lerp(b.water, k);
    rim.position.set(markX + sunDir.x * 12, 2 + el * 20, -12);
    rim.color.copy(skyU.uSun.value);
    rim.intensity = 4 * (1 - skyU.uNight.value * 0.7);
    key.intensity = 1.1 + skyU.uNight.value * 1.6;
    if (Math.abs(envAt - t) > 0.04) {
      const next = pm.fromScene(envScene, 0.02, 0.1, 100);
      env?.dispose(); env = next; scene.environment = next.texture; envAt = t;
    }
  }
  function resize() {
    const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return;
    renderer.setSize(w, h, false);
    const asp = w / h; camera.aspect = asp;
    const wide = asp > 1.15;
    dist = wide ? 17 : 23;
    const vw = 2 * Math.tan(THREE.MathUtils.degToRad(19)) * dist * asp;
    markX = wide ? Math.min(vw * 0.235, 6.4) : 0;
    const sc = wide ? 1 : Math.min(1, (vw * 0.6) / 8.1);
    pivot.scale.setScalar(sc);
    baseY = wide ? 4.06 : 4.02 * sc;
    pivot.position.set(markX, baseY, 0);
    camera.setViewOffset(w, h, 0, wide ? -h * 0.05 : -h * 0.25, w, h);
    camera.updateProjectionMatrix(); envAt = -1; dirty = true;
  }
  function draw(dt: number) {
    if (dirty) { applyTime(); dirty = false; }
    const ease = 1 - Math.exp(-dt * 3);
    cx += (px - cx) * ease; cy += (py - cy) * ease; zoom += (scroll - zoom) * (1 - Math.exp(-dt * 8));
    spin += (0 - spin) * (1 - Math.exp(-dt * 2.4));
    skyU.uTime.value += dt; wu.time.value += dt * 0.42;
    camera.position.set(cx * 0.9 + markX * zoom * 0.75, 2.5 - cy * 0.35 + zoom * 0.9, dist - zoom * dist * 0.5);
    camera.lookAt(markX * zoom * 0.75, 3.3 + zoom * 0.6, 0);
    pivot.rotation.y = -0.2 + spin * 0.85 + cx * 0.16 + Math.sin(skyU.uTime.value * 0.35) * 0.05;
    renderer.render(scene, camera);
    if (!ready) { ready = true; opts.onReady(); }
  }
  function loop(now: number) { raf = requestAnimationFrame(loop); const dt = Math.min((now - last) / 1000, 0.05); last = now; draw(dt); }

  resize();
  const ro = new ResizeObserver(() => { resize(); if (opts.still && compiled) draw(0); }); ro.observe(host);
  // Compile off the main thread where the driver allows it, and only then start drawing.
    renderer.compileAsync(scene, camera).catch(() => {}).then(() => { if (dead) return; compiled = true; if (opts.still) draw(0); else if (running) { last = performance.now(); raf = requestAnimationFrame(loop); } });

  return {
    setTime(v) { t = v; dirty = true; if (opts.still && compiled) { envAt = -1; draw(0); } },
    setScroll(p) { scroll = p; },
    setPointer(x, y) { px = x; py = y; },
    run(on) { if (opts.still || on === running) return; running = on; if (on) { if (!compiled) return; last = performance.now(); raf = requestAnimationFrame(loop); } else cancelAnimationFrame(raf); },
    dispose() {
      dead = true;      cancelAnimationFrame(raf); ro.disconnect(); geos.forEach((g) => g.dispose()); metal.dispose(); skyGeo.dispose(); envSky.geometry.dispose(); skyMat.dispose();
      waterGeo.dispose(); (water.material as THREE.Material).dispose(); normals.dispose(); env?.dispose(); pm.dispose(); renderer.dispose(); renderer.domElement.remove();
    },
  };
}
