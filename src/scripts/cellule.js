// Cellule robotisée en 3D : le robot prend un compteur d'eau sous la caméra et le dépose.
import * as T from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

const ORANGE = 0xff5a1c, GLACE = 0xbfe9ff;
const EPAULE = new T.Vector3(-1, 0.98, 0), A = 1.16, B = 1.04, PINCE = 0.36;
const PRISE = new T.Vector3(0.55, 0.86, 0), DEPOSE = new T.Vector3(-0.15, 0.7, 1.05);
// Positions de la caméra du visiteur : [position, point regardé, décalage horizontal]
const VUES = [
  [[0.75, 1.55, 6.3], [0.05, 1.18, 0], 0.235],
  [[2.05, 1.78, 3.1], [0.5, 1.36, 0], -0.16],
  [[-0.9, 0.6, 4.3], [-0.35, 1.2, 0.1], 0.19],
  [[0.75, 1.62, 2.7], [1.75, 1.62, -1], 0.17],
];

const mat = (color, roughness, metalness = 0, plus = {}) => new T.MeshPhysicalMaterial({ color, roughness, metalness, ...plus });
const lisse = (x) => x * x * (3 - 2 * x);

function segment(l, r1, r2, ep, m) {
  const s = new T.Shape(), k = Math.asin((r1 - r2) / l);
  s.absarc(0, 0, r1, Math.PI / 2 - k, Math.PI * 1.5 + k, false);
  s.absarc(l, 0, r2, -Math.PI / 2 + k, Math.PI / 2 - k, false);
  s.closePath();
  const trou = new T.Path(), a = l * 0.3, b = l * 0.7, h = r2 * 0.42;
  trou.absarc(a, 0, h, Math.PI / 2, Math.PI * 1.5, false); trou.absarc(b, 0, h, -Math.PI / 2, Math.PI / 2, false);
  s.holes.push(trou);
  const g = new T.ExtrudeGeometry(s, { depth: ep, bevelEnabled: true, bevelSize: 0.022, bevelThickness: 0.03, bevelSegments: 5, curveSegments: 40 });
  g.translate(0, 0, -ep / 2);
  return new T.Mesh(g, m);
}
function axe(r, h, m, m2) {
  const g = new T.Group();
  const c = new T.Mesh(new T.CylinderGeometry(r, r, h, 56), m); c.rotation.x = Math.PI / 2; g.add(c);
  for (const s of [-1, 1]) {
    const a = new T.Mesh(new T.TorusGeometry(r * 0.72, 0.008, 12, 56), m2); a.position.z = (s * h) / 2; g.add(a);
    const d = new T.Mesh(new T.CylinderGeometry(r * 0.42, r * 0.42, 0.02, 40), m2); d.rotation.x = Math.PI / 2; d.position.z = (s * h) / 2; g.add(d);
  }
  return g;
}
function texture(l, h, dessiner) {
  const c = document.createElement("canvas"); c.width = l; c.height = h;
  const x = c.getContext("2d"); dessiner(x, 0);
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4;
  return { t, maj: (v) => { dessiner(x, v); t.needsUpdate = true; } };
}

export function creerCellule(canvas, { avancement = () => 0, zone, cible, orbite = false, figer = false } = {}) {
  const rendu = new T.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  rendu.toneMapping = T.ACESFilmicToneMapping; rendu.toneMappingExposure = 1.12;
  rendu.shadowMap.enabled = true; rendu.shadowMap.type = T.PCFShadowMap;
  const scene = new T.Scene(), vue = new T.PerspectiveCamera(32, 1, 0.1, 40);
  const pm = new T.PMREMGenerator(rendu); scene.environment = pm.fromScene(new RoomEnvironment(), 0.03).texture; scene.environmentIntensity = 0.42;

  const cle = new T.SpotLight(0xfff1e4, 95, 14, 0.6, 0.7); cle.position.set(-2.6, 5.4, 4.2); cle.target.position.set(0, 0.8, 0);
  cle.castShadow = true; cle.shadow.mapSize.set(1536, 1536); cle.shadow.bias = -0.0004; cle.shadow.normalBias = 0.02; scene.add(cle, cle.target);
  const contre = new T.DirectionalLight(0xcfeaff, 2.6); contre.position.set(3, 3.2, -4); scene.add(contre);
  const contre2 = new T.DirectionalLight(0xffc9a8, 1.5); contre2.position.set(-4, 2, -3); scene.add(contre2);

  const orange = mat(ORANGE, 0.34, 0.05, { clearcoat: 0.8, clearcoatRoughness: 0.22 });
  const noir = mat(0x17191c, 0.42, 0.55), acier = mat(0xc9ced3, 0.26, 0.95), sombre = mat(0x24272b, 0.6, 0.4);
  const laiton = mat(0xc08a3e, 0.28, 0.95), bleu = mat(0x1c58d9, 0.3, 0.1, { clearcoat: 1 });
  const lumiere = new T.MeshBasicMaterial({ color: GLACE, toneMapped: false });

  const sol = new T.Mesh(new T.PlaneGeometry(40, 40), new T.ShadowMaterial({ opacity: 0.55 })); sol.rotation.x = -Math.PI / 2; sol.receiveShadow = true; scene.add(sol);
  // Zone de travail tracée au sol
  for (const [r, o] of [[1.15, 0.5], [2.2, 0.28], [2.23, 0.12]]) {
    const c = new T.Mesh(new T.RingGeometry(r, r + 0.008, 128), new T.MeshBasicMaterial({ color: GLACE, transparent: true, opacity: o })); c.rotation.x = -Math.PI / 2; c.position.set(-1, 0.004, 0); scene.add(c);
  }
  const ajout = (g, x, y, z, p = scene) => { g.position.set(x, y, z); p.add(g); return g; };
  const boite = (l, h, p, m, r = 0.02) => new T.Mesh(new RoundedBoxGeometry(l, h, p, 4, r), m);

  // Robot
  const profil = [[0, 0], [0.46, 0], [0.46, 0.05], [0.4, 0.09], [0.33, 0.14], [0.3, 0.42], [0.33, 0.46], [0.33, 0.52], [0, 0.52]].map((p) => new T.Vector2(...p));
  ajout(new T.Mesh(new T.LatheGeometry(profil, 72), noir), -1, 0, 0);
  for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; ajout(new T.Mesh(new T.CylinderGeometry(0.024, 0.024, 0.03, 6), acier), -1 + Math.cos(a) * 0.43, 0.06, Math.sin(a) * 0.43); }
  const lacet = ajout(new T.Group(), -1, 0, 0);
  const tour = new T.Mesh(new T.LatheGeometry([[0, 0.53], [0.34, 0.53], [0.35, 0.58], [0.33, 0.7], [0.24, 0.78], [0, 0.78]].map((p) => new T.Vector2(...p)), 72), orange); lacet.add(tour);
  for (const z of [-0.2, 0.2]) { const j = segment(0.34, 0.2, 0.2, 0.05, orange); j.rotation.z = Math.PI / 2; ajout(j, 0, 0.66, z, lacet); }
  ajout(axe(0.17, 0.53, noir, acier), 0, EPAULE.y, 0, lacet);
  const b1 = ajout(new T.Group(), 0, EPAULE.y, 0, lacet); b1.add(segment(A, 0.21, 0.155, 0.17, orange));
  const coude = ajout(new T.Group(), A, 0, 0, b1); coude.add(axe(0.135, 0.36, noir, acier));
  ajout(boite(0.3, 0.2, 0.24, noir, 0.05), -0.16, 0.05, 0, coude);
  coude.add(segment(B, 0.17, 0.092, 0.13, orange));
  const poignet = ajout(new T.Group(), B, 0, 0, coude); poignet.add(axe(0.083, 0.25, noir, acier));
  const outil = new T.Group(); poignet.add(outil);
  ajout(new T.Mesh(new T.CylinderGeometry(0.06, 0.075, 0.12, 40), acier), 0, -0.09, 0, outil);
  ajout(new T.Mesh(new T.TorusGeometry(0.074, 0.007, 10, 48), lumiere), 0, -0.135, 0, outil).rotation.x = Math.PI / 2;
  ajout(boite(0.38, 0.075, 0.12, noir), 0, -0.185, 0, outil);
  const doigts = [-1, 1].map((s) => { const g = ajout(new T.Group(), s * 0.16, -0.22, 0, outil); ajout(boite(0.035, 0.2, 0.08, acier, 0.01), 0, -0.09, 0, g); ajout(boite(0.03, 0.07, 0.085, sombre, 0.01), -s * 0.018, -0.155, 0, g); return g; });

  // Convoyeur
  const conv = ajout(new T.Group(), 0.95, 0, 0); ajout(boite(1.9, 0.09, 0.56, sombre, 0.045), 0, 0.655, 0, conv);
  for (const z of [-0.29, 0.29]) ajout(boite(1.94, 0.12, 0.03, acier, 0.012), 0, 0.655, z, conv);
  for (const x of [-0.75, 0.75]) for (const z of [-0.24, 0.24]) ajout(boite(0.05, 0.62, 0.05, noir, 0.01), x, 0.31, z, conv);
  ajout(boite(1.9, 0.012, 0.012, lumiere, 0.004), 0, 0.6, 0.309, conv);
  // Poste de dépose
  ajout(boite(0.5, 0.04, 0.5, acier, 0.012), DEPOSE.x, 0.55, DEPOSE.z); ajout(new T.Mesh(new T.CylinderGeometry(0.05, 0.09, 0.53, 40), noir), DEPOSE.x, 0.265, DEPOSE.z);

  // Compteurs d'eau
  const cadran = texture(256, 256, (x) => {
    x.fillStyle = "#f6f8f9"; x.fillRect(0, 0, 256, 256); x.fillStyle = "#14171a"; x.fillRect(48, 82, 160, 44);
    x.fillStyle = "#fff"; x.font = "600 34px monospace"; x.textAlign = "center"; x.fillText("00427", 128, 116);
    x.strokeStyle = "#14171a"; x.lineWidth = 4; for (const [cx, a] of [[88, 1], [168, 4]]) { x.beginPath(); x.arc(cx, 172, 26, 0, 7); x.stroke(); x.strokeStyle = "#e0401a"; x.beginPath(); x.moveTo(cx, 172); x.lineTo(cx + 20 * Math.cos(a), 172 + 20 * Math.sin(a)); x.stroke(); x.strokeStyle = "#14171a"; }
  });
  const compteur = () => {
    const g = new T.Group(), t = new T.Mesh(new T.CylinderGeometry(0.052, 0.052, 0.44, 40), laiton); t.rotation.x = Math.PI / 2; t.position.y = -0.06; g.add(t);
    for (const z of [-0.2, 0.2]) { const e = new T.Mesh(new T.CylinderGeometry(0.075, 0.075, 0.05, 6), laiton); e.rotation.x = Math.PI / 2; e.position.set(0, -0.06, z); g.add(e); }
    ajout(new T.Mesh(new T.CylinderGeometry(0.125, 0.105, 0.12, 56), laiton), 0, -0.05, 0, g);
    ajout(new T.Mesh(new T.CylinderGeometry(0.132, 0.132, 0.07, 56), bleu), 0, 0.035, 0, g);
    const d = ajout(new T.Mesh(new T.CircleGeometry(0.112, 56), new T.MeshPhysicalMaterial({ map: cadran.t, roughness: 0.25, clearcoat: 1 })), 0, 0.0715, 0, g); d.rotation.x = -Math.PI / 2;
    scene.add(g); return g;
  };
  const piece = compteur(); piece.position.copy(PRISE);
  ajout(compteur(), 1.2, PRISE.y, 0); ajout(compteur(), 1.68, PRISE.y, 0);

  // Caméra industrielle et son champ de vision
  ajout(boite(0.07, 2.62, 0.07, noir, 0.012), PRISE.x, 1.31, -0.72); ajout(boite(0.07, 0.07, 0.8, noir, 0.012), PRISE.x, 2.58, -0.35);
  const oeil = ajout(new T.Group(), PRISE.x, 2.4, 0); ajout(boite(0.2, 0.26, 0.2, acier, 0.03), 0, 0, 0, oeil);
  ajout(new T.Mesh(new T.CylinderGeometry(0.075, 0.085, 0.12, 48), noir), 0, -0.18, 0, oeil); ajout(new T.Mesh(new T.TorusGeometry(0.074, 0.009, 12, 48), lumiere), 0, -0.24, 0, oeil).rotation.x = Math.PI / 2;
  const haut = 1.44, champ = new T.ConeGeometry(0.42, haut, 4, 1, true); champ.rotateY(Math.PI / 4);
  const faisceau = new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending, uniforms: { f: { value: 0.3 }, c: { value: new T.Color(GLACE) } },
    vertexShader: "varying float h;void main(){h=uv.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}", fragmentShader: "varying float h;uniform float f;uniform vec3 c;void main(){gl_FragColor=vec4(c,f*(.05+.55*pow(h,2.2)));}" });
  const cone = ajout(new T.Mesh(champ, faisceau), PRISE.x, 2.15 - haut / 2, 0);
  const aretes = new T.LineSegments(new T.EdgesGeometry(champ), new T.LineBasicMaterial({ color: GLACE, transparent: true, opacity: 0.35 })); cone.add(aretes);
  const trait = ajout(new T.Mesh(new T.PlaneGeometry(0.58, 0.012), new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, toneMapped: false, side: T.DoubleSide })), PRISE.x, 0.712, 0); trait.rotation.x = -Math.PI / 2;

  // Écran de supervision
  const ecran = texture(1024, 640, (x, v) => {
    x.clearRect(0, 0, 1024, 640); x.fillStyle = "rgba(16,24,30,.86)"; x.fillRect(0, 0, 1024, 640);
    x.font = "300 38px Sora Variable, sans-serif"; x.fillStyle = "#eaf6fc"; x.fillText("Supervision", 48, 78);
    x.fillStyle = "#7de0a4"; x.beginPath(); x.arc(962, 65, 10, 0, 7); x.fill();
    x.strokeStyle = "rgba(191,233,255,.13)"; x.lineWidth = 2; for (let i = 0; i < 5; i++) { x.beginPath(); x.moveTo(48, 140 + i * 55); x.lineTo(976, 140 + i * 55); x.stroke(); }
    [["#bfe9ff", 1, 0], ["#ff6a2b", 1.7, 2]].forEach(([c, k, d]) => { x.strokeStyle = c; x.lineWidth = 5; x.beginPath(); for (let i = 0; i <= 116; i++) x.lineTo(48 + i * 8, 250 + 44 * Math.sin(i * 0.06 * k + v * 0.9 + d) + 22 * Math.sin(i * 0.17 + v * 1.3 + d)); x.stroke(); });
    for (let i = 0; i < 4; i++) { const cx = 145 + i * 245, q = 0.45 + 0.3 * Math.sin(v * 0.5 + i * 1.7); x.lineWidth = 13; x.lineCap = "round"; x.strokeStyle = "rgba(191,233,255,.15)"; x.beginPath(); x.arc(cx, 520, 66, Math.PI * 0.8, Math.PI * 2.2); x.stroke(); x.strokeStyle = i === 2 ? "#ff6a2b" : "#bfe9ff"; x.beginPath(); x.arc(cx, 520, 66, Math.PI * 0.8, Math.PI * (0.8 + 1.4 * q)); x.stroke(); }
  });
  const pan = ajout(new T.Group(), 1.85, 1.72, -1.05); pan.rotation.y = -0.3;
  pan.add(new T.Mesh(new T.PlaneGeometry(1.7, 1.06), new T.MeshBasicMaterial({ map: ecran.t, transparent: true, toneMapped: false, side: T.DoubleSide })));
  const bord = new T.LineSegments(new T.EdgesGeometry(new T.PlaneGeometry(1.74, 1.1)), new T.LineBasicMaterial({ color: GLACE, transparent: true, opacity: 0.55 })); pan.add(bord);
  const pied = ajout(boite(0.045, 1.2, 0.045, noir, 0.01), 1.85, 0.6, -1.05);

  // Trajectoire lumineuse de la pince
  const N = 90, pts = new Float32Array(N * 3), col = new Float32Array(N * 4);
  for (let i = 0; i < N; i++) col.set([1, 0.45, 0.2, Math.pow(1 - i / N, 1.6) * 0.9], i * 4);
  const trace = new T.BufferGeometry(); trace.setAttribute("position", new T.BufferAttribute(pts, 3)); trace.setAttribute("color", new T.BufferAttribute(col, 4));
  const ligne = new T.Line(trace, new T.LineBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, blending: T.AdditiveBlending, toneMapped: false })); ligne.frustumCulled = false; scene.add(ligne);

  scene.traverse((o) => { if (o.isMesh && o !== sol && !(o.material.transparent) && o.material !== lumiere) { o.castShadow = true; o.receiveShadow = true; } });

  // Mouvement
  const v = (p, h) => new T.Vector3(p.x, p.y + h, p.z);
  let de = PRISE, vers = DEPOSE, etape = 0, pause = 700, tenu = false, souris = null, dernier = -1e9;
  const p = v(PRISE, 0.62);
  const but = () => [v(de, 0.62), v(de, 0), v(de, 0), v(de, 0.62), v(vers, 0.62), v(vers, 0), v(vers, 0), v(vers, 0.62)][etape];
  const suivante = () => {
    if (etape === 2) tenu = true;
    if (etape === 6) { tenu = false; piece.position.copy(vers); piece.rotation.y = 0; }
    etape = etape + 1; if (etape > 7) { [de, vers] = [vers, de]; etape = 0; }
    pause = etape === 0 ? 900 : etape === 2 || etape === 6 ? 280 : 40;
  };
  const w = new T.Vector3(), ecart = new T.Vector3();
  const poser = () => {
    const dx = p.x - EPAULE.x, dz = p.z - EPAULE.z, h = Math.hypot(dx, dz), y = p.y + PINCE - EPAULE.y;
    const d = Math.min(Math.max(Math.hypot(h, y), 0.5), A + B - 0.01), dir = Math.atan2(y, h);
    const t1 = dir + Math.acos((A * A + d * d - B * B) / (2 * A * d));
    const t2 = Math.atan2(d * Math.sin(dir) - A * Math.sin(t1), d * Math.cos(dir) - A * Math.cos(t1));
    const l = Math.atan2(-dz, dx); lacet.rotation.y = l; b1.rotation.z = t1; coude.rotation.z = t2 - t1; poignet.rotation.z = -t2; outil.rotation.y = -l;
    doigts.forEach((g, i) => { const x = (i ? 1 : -1) * (tenu ? 0.152 : 0.2); g.position.x += (x - g.position.x) * 0.2; });
    scene.updateMatrixWorld(); outil.localToWorld(w.set(0, -PINCE, 0)); if (tenu) piece.position.copy(w);
  };

  let L = 1, H = 1, portrait = false;
  const taille = () => {
    L = canvas.clientWidth || 1; H = canvas.clientHeight || 1; portrait = L / H < 0.95;
    rendu.setPixelRatio(Math.min(devicePixelRatio, portrait ? 1.6 : 1.75)); rendu.setSize(L, H, false); vue.aspect = L / H;
  };
  const pos = new T.Vector3(), reg = new T.Vector3(), t1 = new T.Vector3(), regard = new T.Vector2(), vise = new T.Vector2();
  let q = avancement();
  const cadrer = (t) => {
    const s = Math.min(Math.max(q, 0), VUES.length - 1), i = Math.min(Math.floor(s), VUES.length - 2), f = lisse(Math.min(Math.max((s - i - 0.15) / 0.7, 0), 1));
    const [a, b] = [VUES[i], VUES[i + 1]];
    pos.fromArray(a[0]).lerp(t1.fromArray(b[0]), f); reg.fromArray(a[1]).lerp(t1.fromArray(b[1]), f);
    if (orbite) pos.applyAxisAngle(t1.set(0, 1, 0), Math.sin(t / 5200) * 0.32);
    regard.lerp(vise, 0.05); pos.x += regard.x * 0.28; pos.y -= regard.y * 0.16;
    if (portrait) pos.sub(reg).multiplyScalar(1.28).add(reg);
    vue.position.copy(pos); vue.lookAt(reg); vue.fov = portrait ? 44 : 32;
    const dec = a[2] + (b[2] - a[2]) * f;
    portrait ? vue.setViewOffset(L, H, 0, H * (s < 1 ? 0.07 * s + 0.03 : 0.1), L, H) : vue.setViewOffset(L, H, -L * dec, 0, L, H);
    vue.updateProjectionMatrix();
    return s;
  };
  let avant = 0, actif = false, n = 0;
  const image = (t, unique) => {
    if (!actif && !unique) return;
    const dt = Math.min(t - avant, 45); avant = t; n++;
    const guide = souris && t - dernier < 2200;
    if (souris && !guide) { souris = null; etape = tenu ? 4 : 0; pause = 0; }
    const c = guide ? souris : but(), k = 1 - Math.exp(-dt / (guide ? 130 : 230));
    ecart.copy(c).sub(p); p.addScaledVector(ecart, k);
    if (!guide && ecart.length() < 0.012 && (pause -= dt) <= 0) suivante();
    poser();
    pts.copyWithin(3, 0, (N - 1) * 3); if (n < 3) for (let i = 0; i < N; i++) w.toArray(pts, i * 3); w.toArray(pts, 0); trace.attributes.position.needsUpdate = true;
    q += (avancement() - q) * (1 - Math.exp(-dt / 120));
    const s = cadrer(t), voit = piece.position.distanceTo(PRISE) < 0.05 && !tenu;
    faisceau.uniforms.f.value += ((voit ? 0.62 : 0.26) - faisceau.uniforms.f.value) * 0.08;
    trait.position.z = Math.sin(t / 420) * 0.25; trait.material.opacity = voit ? 0.9 : 0.15;
    const vis = Math.min(Math.max((s - 2.1) / 0.5, 0), 1); pan.visible = vis > 0.01; pan.children[0].material.opacity = vis; bord.material.opacity = vis * 0.55; pied.visible = vis > 0.01;
    aretes.material.opacity = 0.35 * (1 - vis * 0.85); cone.visible = vis < 0.95;
    if (n % 3 === 0 && s > 1.6) ecran.maj(t / 1000); else if (n === 1) ecran.maj(1);
    if (cible) {
      t1.copy(piece.position).project(vue); const x = ((t1.x + 1) / 2) * L, y = ((1 - t1.y) / 2) * H;
      cible.style.transform = `translate(${x}px,${y}px)`; cible.classList.toggle("vu", voit && s > 0.55 && s < 1.5);
    }
    rendu.render(scene, vue);
    if (!unique) requestAnimationFrame(image);
  };
  taille(); image(0, true);
  new ResizeObserver(() => { taille(); if (!actif) image(performance.now(), true); }).observe(canvas);
  document.fonts?.ready.then(() => ecran.maj(1));
  if (figer) { window.addEventListener("scroll", () => image(performance.now(), true), { passive: true }); return; }
  new IntersectionObserver(([e]) => { const vu = e.isIntersecting; if (vu && !actif) { actif = true; avant = performance.now(); requestAnimationFrame(image); } actif = vu; }).observe(canvas);
  if (zone && matchMedia("(pointer: fine)").matches) {
    const rayon = new T.Raycaster(), plan = new T.Plane(new T.Vector3(0, 0, 1), -0.25), r = new T.Vector2(), m = new T.Vector3();
    zone.addEventListener("pointermove", (e) => {
      const b = canvas.getBoundingClientRect(); r.set(((e.clientX - b.left) / b.width) * 2 - 1, 1 - ((e.clientY - b.top) / b.height) * 2); vise.copy(r);
      if (q > 0.5 || e.target.closest("a")) return;
      rayon.setFromCamera(r, vue); if (!rayon.ray.intersectPlane(plan, m)) return;
      souris = new T.Vector3(Math.min(Math.max(m.x, -0.25), 0.95), Math.min(Math.max(m.y, 0.95), 1.95), 0.25); dernier = performance.now();
    });
  }
}
