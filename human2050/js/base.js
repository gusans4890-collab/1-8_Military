/* 군부대 (조감도 배치): 연구소가 본관. 본관 앞에 연병장, 왼쪽 앞 위병소(정문),
   왼쪽에 수송중대 정비고와 축구장, 본관 뒤에 생활관, 오른쪽 뒤에 식당·의무중대·통신중대,
   오른쪽 가운데 유류고, 오른쪽 앞 탄약고. 연구소 정면이 +z */
import { wavingFlag } from './flags.js';
export const BASE = { x0: -380, x1: 380, z0: -480, z1: 360 };
// 땅은 평평. 경사 느낌은 생활관 단(축대·비탈)으로 낸다
export const SLOPE = { z: -105, k: 0 }; export const terr = z => -1.6 + Math.max(0, SLOPE.z - z) * SLOPE.k;
export function buildBase({ T, scene, S, inst, BOX, sign, post }) {
  const LATE = [], WAVE = [], SHUT = [], G = -1.6, SPOTS = [], spot = (n, x0, x1, z0, z1, ex, ez) => SPOTS.push({ n, x0, x1, z0, z1, ex, ez }), bx = [], solid = [], trees = [], PI = Math.PI, g = new T.Group(); scene.add(g);
  let OY = 0; const at = z => (OY = terr(z) + 1.6), flat = () => (OY = 0), SLP = [], bg = [], GL = new Set([0x2b3640, 0x35506b, 0x9cc5ee, 0x1c2630]), GW = 0x3e5568, gw = [], B = (x, y, z, w, h, d, c, k = 1) => (GL.has(c) ? bg : c == GW ? gw : bx).push([x, y + OY, z, w, h, d, c, k]);
  const D = (x, y, z, w, h, d, c) => z < SLOPE.z ? SLP.push([x, y + terr(z) + 1.6, z, w, h, d, c]) : B(x, y, z, w, h, d, c); // 땅에 붙는 것(길·선)
  const blk = (x0, x1, z0, z1, h, c, y0 = G, hit = 1) => { B((x0 + x1) / 2, y0 + h / 2, (z0 + z1) / 2, x1 - x0, h, z1 - z0, c); if (hit) solid.push([x0, x1, z0, z1]); };
  const lbl = (t, x, y, z, ry, w = 6, bg = '#24384f', fg = '#ffffff') => post(g, sign(t, w, w * .2, bg, fg, .62), x, y, z, ry);
  const mesh = (geo, c, x, y, z, o = {}) => { const m = new T.Mesh(geo, S({ color: c, ...o })); m.position.set(x, y + OY, z); m.castShadow = m.receiveShadow = true; g.add(m); return m; };
  // 우진각 지붕(용마루가 긴 쪽으로)
  const hip = (x, y, z, w, d, h, c) => { const X = w >= d, a = (X ? w : d) / 2, b = (X ? d : w) / 2, r = a - b, P = (u, v, t) => X ? [u, t, v] : [v, t, u];
    const v = [], q = (p1, p2, p3) => v.push(...P(...p1), ...P(...p2), ...P(...p3));
    q([-a, b, 0], [a, b, 0], [r, 0, h]); q([-a, b, 0], [r, 0, h], [-r, 0, h]); q([a, -b, 0], [-a, -b, 0], [-r, 0, h]); q([a, -b, 0], [-r, 0, h], [r, 0, h]); q([a, b, 0], [a, -b, 0], [r, 0, h]); q([-a, -b, 0], [-a, b, 0], [-r, 0, h]);
    const geo = new T.BufferGeometry(); geo.setAttribute('position', new T.Float32BufferAttribute(v, 3)); geo.computeVertexNormals(); const m = mesh(geo, c, x, y, z, { roughness: .7, side: T.DoubleSide }); return m; };
  // 창: 한 면에 층별로 반복
  const wins = (x0, x1, z, s, floors, fh, y0, step, ww, wh, c = 0x2b3640, fr = 0xf2f2ee) => { for (let f = 0; f < floors; f++) for (let x = x0 + step / 2; x < x1 - step / 4; x += step) { B(x, y0 + f * fh + 1.6, z + s * .04, ww + .2, wh + .2, .06, fr); B(x, y0 + f * fh + 1.6, z + s * .07, ww, wh, .06, c); } };
  const winsZ = (z0, z1, x, s, floors, fh, y0, step, ww, wh, c = 0x2b3640, fr = 0xf2f2ee) => { for (let f = 0; f < floors; f++) for (let z = z0 + step / 2; z < z1 - step / 4; z += step) { B(x + s * .04, y0 + f * fh + 1.6, z, .06, wh + .2, ww + .2, fr); B(x + s * .07, y0 + f * fh + 1.6, z, .06, wh, ww, c); } };

  // ---------- 도로: 왕복 2차선(폭 10m), 가운데 흰 점선, 연석 ----------
  const RD = [
    [-366, 366, 336, 346], [-366, 366, -316, -306], [-366, -356, -466, 346], [356, 366, -466, 346], [-366, 366, -466, -456], // 부대 순환도로
    [-122, -112, 282, 430], // 정문 진입로 → 연병장 순환도로
    [-122, 122, 277, 287], [-122, 122, 133, 143], [-122, -112, 133, 287], [112, 122, 133, 287], // 연병장 순환도로
    [-5, 5, 110, 133], [-4, 4, -95, -72], // 본관 연결
    [-160, -150, -306, 336], [200, 210, -306, 336], // 서쪽·동쪽 간선
    [-356, 356, -100, -90], [-356, 200, -200, -190], [-356, -160, 130, 140], [210, 356, 0, 10], [122, 200, 205, 215], [-150, -122, 205, 215],
    [-356, -160, -63, -55], [-356, -160, -26, -18], [140, 147, -12, 205], [-356, -160, 244, 252]]; // 창고 단지·체육관 앞·정비고 앞 연결
  const RDS = RD.flatMap(([x0, x1, z0, z1]) => z0 < SLOPE.z && z1 > SLOPE.z && z1 - z0 > x1 - x0 ? [[x0, x1, z0, SLOPE.z], [x0, x1, SLOPE.z, z1]] : [[x0, x1, z0, z1]]);
  for (const [x0, x1, z0, z1] of RDS) {
    const X = x1 - x0 > z1 - z0, L = X ? x1 - x0 : z1 - z0, cz = (z0 + z1) / 2; if (z1 <= SLOPE.z && !X) { const n = Math.ceil(L / 6); for (let i = 0; i < n; i++) { const a = z0 + L * i / n, b = z0 + L * (i + 1) / n; D((x0 + x1) / 2, -1.6, (a + b) / 2, x1 - x0, .1, b - a + .02, 0x62686e); D((x0 + x1) / 2, -1.545, (a + b) / 2, .16, .02, 2.6, 0xf4f3ef); for (const s of [-1, 1]) D(s < 0 ? x0 - .25 : x1 + .25, -1.5, (a + b) / 2, .5, .22, b - a + .02, 0xc9c6bd); } continue; }
    D((x0 + x1) / 2, -1.6, cz, x1 - x0, .1, z1 - z0, 0x62686e);
    for (let t = 3; t < L - 2; t += 7) D(X ? x0 + t : (x0 + x1) / 2, -1.545, X ? cz : z0 + t, X ? 3 : .16, .02, X ? .16 : 3, 0xf4f3ef);
    for (const s of [-1, 1]) D(X ? (x0 + x1) / 2 : (s < 0 ? x0 : x1) + s * .25, -1.5, X ? (s < 0 ? z0 : z1) + s * .25 : cz, X ? L : .5, .22, X ? .5 : L, 0xc9c6bd);
  }
  const zebra = (x, z, X) => { for (let i = -4; i <= 4; i++) B(x + (X ? 0 : i * 1.1), -1.535, z + (X ? i * 1.1 : 0), X ? 7 : .6, .02, X ? .6 : 7, 0xf4f3ef); };
  zebra(-117, 230, true); zebra(117, 210, true); zebra(0, 282, false); zebra(0, 138, false); zebra(-117, 300, true); zebra(-155, 135, true); zebra(205, 5, true);

  // ---------- 담장과 감시탑 ----------
  const WC = 0xb9b6ad, WH3 = 10.4, wall = (x0, x1, z0, z1) => { blk(x0, x1, z0, z1, WH3, WC); const X = x1 - x0 > z1 - z0, L = X ? x1 - x0 : z1 - z0, c = (x0 + x1) / 2, e = (z0 + z1) / 2;
    for (let t = 0; t <= L; t += 6) B(X ? x0 + t : c, G + WH3 / 2, X ? e : z0 + t, X ? .6 : 1.4, WH3, X ? 1.4 : .6, 0xa9a69d); for (const y of [G + 3.5, G + 7]) B(c, y, e, X ? L : 1.1, .25, X ? 1.1 : L, 0xa29f96);
    for (let t = 0; t <= L; t += 4) B(X ? x0 + t : c, G + WH3 + .7, X ? e : z0 + t, .12, 1.4, .12, 0x3a3f44);
    for (const y of [.3, .75, 1.2]) B(c, G + WH3 + y, e, X ? L : .04, .03, X ? .04 : L, 0x55595e); };
  wall(-380, -133, 359.5, 360.5); wall(-101, 380, 359.5, 360.5); wall(-380, 380, -480.5, -479.5);
  for (const x of [-380, 379.5]) { wall(x, x + 1, SLOPE.z, 360); wall(x, x + 1, -480, SLOPE.z); flat(); }
  const tower = (x, z) => { at(z + 2); blk(x - 1.6, x + 1.6, z - 1.6, z + 1.6, 12.4, 0xb9b6ad); B(x, G + 14, z, 4.4, 3.2, 4.4, 0xe2ded4); for (const [a, b] of [[0, 2.22], [0, -2.22], [2.22, 0], [-2.22, 0]]) B(x + a, G + 14.6, z + b, a ? .06 : 3.6, 1.2, a ? 3.6 : .06, 0x2a3238); hip(x, G + 15.6, z, 5.4, 5.4, 1.6, 0x4a4f55); B(x, G + 12.5, z, 5.2, .3, 5.2, 0x8d897f); flat(); };
  for (const [x, z] of [[-372, -472], [372, -472], [-372, -322], [372, -322], [-372, -400], [372, -400], [-372, 352], [372, 352], [-372, 0], [372, 0], [-372, 180], [372, 180], [-372, -170], [372, -170], [-160, 352], [-60, 352], [120, 352], [250, 352], [-200, -472], [0, -472], [200, -472]]) tower(x, z);

  // ---------- 1. 부대 입구(위병소) ----------
  { const X = -117, Z = 360;
    for (const s of [-1, 1]) { const px = X + s * 13; blk(px - 1.8, px + 1.8, Z - 2, Z + 2, 13.4, 0xa8a49a); for (let k = 0; k < 4; k++) B(px, G + 1.6 + k * 1.8, Z + 2.02, 2.6, .12, .06, 0x8d897f); B(px, G + 13.6, Z, 4, .4, 4.4, 0x8d897f); }
    B(X, G + 11.6, Z, 30, 2.6, 3, 0x1f262c); B(X, G + 10.2, Z, 30.4, .2, 3.2, 0x8d897f);
    for (const r of [0, PI]) post(g, sign('★  육군 제13사단', 20, 1.7, '#1f262c', '#e6c065', .66), X, G + 11.6, Z + (r ? -1.52 : 1.52), r);
    for (const s of [-1, 1]) { const bxx = X + s * 22; LATE.push(() => pnl(bxx, Z - 9, 7, 7, '', { h: 3.4, doors: 1, rf: 0x4a4f55, wc: 0xe9e6de, kind: '초소' })); }
    lbl('위병소', X - 22, G + 2.9, Z - 5.38, 0, 2.6); lbl('초소', X + 22, G + 2.9, Z - 5.38, 0, 2.2);
    for (const s of [-1, 1]) { B(X + s * 1.2, -1.1, Z + 6, .6, 1, 1, 0xf2f2ee); B(X + s * 6, -.6, Z + 6, .3, 1.1, .3, 0xd8402f); B(X + s * 3.4, -.15, Z + 6, 5, .14, .14, 0xf4f3ef); for (let i = 0; i < 3; i++) B(X + s * (1.6 + i * 1.5), -.15, Z + 6.01, .6, .15, .15, 0xd8402f); }
    for (const z of [Z + 14, Z - 12]) for (const s of [-1, 1]) { B(X + s * 2.5, -1.53, z, .5, .02, 2.6, 0xf4f3ef); B(X + s * 2.5, -1.53, z - 1.6, 1.4, .02, .5, 0xf4f3ef); }
    for (let i = 0; i < 18; i++) for (const s of [-1, 1]) trees.push([X + s * (26 + (i % 3) * 7), Z - 18 - Math.floor(i / 3) * 9]); }

  // ---------- 2. 연병장과 사열대 ----------
  B(0, -1.58, 210, 214, .06, 124, 0xd3bf96); for (const [x, z, w, d] of [[0, 148.5, 214, .3], [0, 271.5, 214, .3], [-106.5, 210, .3, 124], [106.5, 210, .3, 124]]) B(x, -1.54, z, w, .02, d, 0xf4f3ef);
  for (let x = -105; x < 107; x += 4) if (Math.abs(x) > 30) for (const z of [147.5, 272.5]) B(x, -1.1, z, .06, .9, .06, 0x8d949b);
  { B(0, 9.4, 145.5, .35, 22, .35, 0xf2f2f2); B(0, -1.3, 145.5, 3, .5, 3, 0xd8d4c8); // 사열대 뒤로 // 태극기
    const c = document.createElement('canvas'); c.width = 300; c.height = 200; const k = c.getContext('2d'); k.fillStyle = '#fff'; k.fillRect(0, 0, 300, 200);
    k.save(); k.translate(150, 100); k.rotate(Math.atan2(2, 3)); k.fillStyle = '#cd2e3a'; k.beginPath(); k.arc(0, 0, 50, PI, 0); k.fill(); k.fillStyle = '#0047a0'; k.beginPath(); k.arc(0, 0, 50, 0, PI); k.fill();
    k.fillStyle = '#cd2e3a'; k.beginPath(); k.arc(-25, 0, 25, 0, 2 * PI); k.fill(); k.fillStyle = '#0047a0'; k.beginPath(); k.arc(25, 0, 25, 0, 2 * PI); k.fill(); k.restore();
    k.fillStyle = '#000'; for (const [x, y, r] of [[45, 40, -.59], [255, 160, -.59], [255, 40, .59], [45, 160, .59]]) { k.save(); k.translate(x, y); k.rotate(r); for (let i = 0; i < 3; i++) k.fillRect(-25, -18 + i * 13, 50, 8); k.restore(); }
    const tx = new T.CanvasTexture(c); tx.colorSpace = T.SRGBColorSpace; const f = wavingFlag('tg', 4.5, 3); f.position.set(.2, 18.6, 145.5); g.add(f); WAVE.push(f); }
  // 사열대: 뒤 기둥에서 앞으로 뻗은 경사 지붕, 계단식 관람석(등받이 의자), 가운데 앞으로 나온 단상과 연설대, 부대 마크 벽, 양옆 날개벽과 계단
  { const X = 0, Z = 152, W = 50, CON = 0xcfcac0, ST = 0x8d949b;
    blk(X - W / 2 - 2, X + W / 2 + 2, Z - 4, Z + 3.2, .9, 0xbfbab0, G, 0); solid.push([X - W / 2 - 2, X + W / 2 + 2, Z - 4.9, Z - 4.2]); B(X, G + .95, Z + 3.25, W + 4, .1, .15, 0xe9e6de);
    for (let i = 0; i < 5; i++) { const y = G + .9 + i * .55, z = Z + 2.4 - i * 1.35; B(X, y + .275, z - .1, W, .55, 1.6, CON); B(X, y + .56, z + .62, W, .03, .08, 0xe9e6de);
      for (let x = -W / 2 + 1; x <= W / 2 - 1; x += .9) if (Math.abs(x) > 4.2 || i > 1) { B(X + x, y + .82, z + .05, .46, .08, .44, 0x2f5fa0); B(X + x, y + 1.12, z - .17, .46, .5, .06, 0x2f5fa0); B(X + x, y + .68, z + .05, .06, .26, .06, 0x55595e); } }
    // 뒤 벽: 부대 마크 띠
    B(X, G + 4.2, Z - 4.4, W + 4, 6.6, .4, CON); B(X, G + 6.4, Z - 4.18, 22, 2, .06, 0x1f262c);
    // 지붕: 뒤 기둥 6개, 앞으로 갈수록 살짝 올라간다
    for (const x of [-25, -15, -5, 5, 15, 25]) { B(X + x, G + 4.6, Z - 4.9, .5, 9.2, .5, ST); const b = mesh(BOX, 0x6c7479, X + x, G + 9.6, Z, { roughness: .5, metalness: .4 }); b.scale.set(.3, .45, 10.6); b.rotation.x = -.09; }
    { const r = mesh(BOX, 0x9aa3a8, X, G + 9.95, Z, { roughness: .45, metalness: .3 }); r.scale.set(W + 6, .22, 11.4); r.rotation.x = -.09; const f = mesh(BOX, 0xe9e6de, X, G + 10.5, Z + 5.65, { roughness: .6 }); f.scale.set(W + 6.2, .8, .25); f.rotation.x = -.09; }
    // 가운데 단상: 앞으로 튀어나온 연단, 붉은 카펫, 연설대, 앞면 부대 마크
    blk(X - 4.2, X + 4.2, Z + 3.2, Z + 6.6, 1.7, CON, G, 0); B(X, G + 1.72, Z + 4.9, 8, .04, 3.2, 0x8a1f24); B(X, G + .95, Z + 6.62, 8.4, 1.5, .05, 0xe9e6de);
    B(X, G + 2.3, Z + 5.6, 1.1, 1.2, .6, 0x4a3020); B(X, G + 2.92, Z + 5.75, 1.2, .06, .7, 0x5c3f2d); B(X, G + 3.05, Z + 5.9, .04, .3, .04, 0x1c2229);
    for (const s of [-1, 1]) { for (let i = 0; i < 4; i++) B(X + s * 5.4, G + .2 + i * .42, Z + 6.2 - i * .7, 2.2, .42, .7, CON); B(X + s * (W / 2 + 2.2), G + 3, Z - .6, .5, 6, 7.4, CON); }
    // 앞 난간(유리)과 단상 장식
    for (const s of [-1, 1]) B(X + s * 15.5, G + 1.4, Z + 3.25, 19, .9, .04, 0x9cc5ee); }
  lbl('사 열 대', 0, G + 1.1, 152 + 6.66, 0, 2.6, '#4a3020', '#f0d890'); lbl('육군 제13사단', 0, G + 6.4, 152 - 4.14, 0, 9, '#1f262c', '#e6c065');
  // 사열대 뒤 깃대: 가운데 태극기(높게), 왼쪽 부대기, 오른쪽 별기
  for (const [x, kd] of [[-9, 'unit'], [9, 'star']]) { B(x, 6.4, 145.5, .25, 16, .25, 0xf2f2f2); const f = wavingFlag(kd, 3, 2); f.position.set(x + .15, 12.4, 145.5); g.add(f); WAVE.push(f); }
  // 연병장 병력: 사열대를 향해 차렷 (군복·전투모·얼굴이 있는 사람 모양, 부위별 인스턴스)
  const TROOPS = [], troops = (P, ry = PI) => { const fc = document.createElement('canvas'); fc.width = fc.height = 64; { const k = fc.getContext('2d'); k.fillStyle = '#2a211c'; k.strokeStyle = '#2a211c'; k.lineWidth = 3; for (const x of [21, 43]) { k.beginPath(); k.arc(x, 29, 4, 0, 7); k.fill(); k.beginPath(); k.moveTo(x - 7, 19); k.lineTo(x + 7, 20); k.stroke(); } k.beginPath(); k.moveTo(25, 47); k.lineTo(39, 47); k.stroke(); }
    const ft = new T.CanvasTexture(fc); ft.colorSpace = T.SRGBColorSpace; const U = 0x56603c, SK = 0xe9bf9c, CP = 0x4a5236, m4 = new T.Matrix4(), q = new T.Quaternion(), qr = new T.Quaternion().setFromAxisAngle(new T.Vector3(0, 1, 0), ry), v = new T.Vector3(), sc = new T.Vector3();
    const parts = [[new T.CapsuleGeometry(.27, .5, 6, 12), U, [[0, 1.02, 0]]], [new T.SphereGeometry(.23, 14, 10), SK, [[0, 1.68, 0]]], [new T.SphereGeometry(.245, 14, 10).scale(1, .85, 1), CP, [[0, 1.75, -.045]]], [new T.BoxGeometry(.34, .03, .16), 0x3f4630, [[0, 1.79, .22]]],
      [new T.CapsuleGeometry(.105, .46, 4, 10), U, [[-.13, .4, 0], [.13, .4, 0]]], [new T.SphereGeometry(.12, 10, 8).scale(.9, .6, 1.5), 0x1c2229, [[-.13, .07, .05], [.13, .07, .05]]], [new T.PlaneGeometry(.24, .24), 'face', [[0, 1.64, .229]]]];
    // 팔: 어깨 → 위팔 → 팔꿈치 → 아래팔 → 손. 오른팔(-x)은 경례 각도로 움직인다
    const AP = [[new T.CapsuleGeometry(.08, .16, 4, 8), U, 'u'], [new T.CapsuleGeometry(.075, .16, 4, 8), U, 'f'], [new T.SphereGeometry(.085, 10, 8), SK, 'h']].map(([geo, c, k]) => { const im = new T.InstancedMesh(geo, S({ color: c, roughness: .8 }), P.length * 2); im.castShadow = true; g.add(im); return [im, k]; });
    const R0 = new T.Object3D(), A = new T.Object3D(), E = new T.Object3D(), Up = new T.Object3D(), Fo = new T.Object3D(), Hd = new T.Object3D(); R0.add(A); A.add(Up, E); E.add(Fo, Hd); A.position.set(0, 1.31, 0); Up.position.set(0, -.15, 0); E.position.set(0, -.3, 0); Fo.position.set(0, -.12, 0); Hd.position.set(0, -.27, 0); R0.rotation.y = ry;
    const pose = k => { let i = 0; for (const [x, z] of P) for (const s of [-1, 1]) { const sal = s < 0 ? k : 0; R0.position.set(x, G, z); A.position.x = s * .31; A.rotation.set(.35 * sal, 0, s * .14 * (1 - sal) - 2.95 * sal); E.position.x = s * .03; E.rotation.set(-.15 * sal, 0, -.95 * sal); R0.updateMatrixWorld(true);
      for (const [im, kk] of AP) im.setMatrixAt(i, (kk == 'u' ? Up : kk == 'f' ? Fo : Hd).matrixWorld); i++; } for (const [im] of AP) im.instanceMatrix.needsUpdate = true; };
    pose(0); TROOPS.push(pose);
    for (const [geo, c, offs] of parts) { const im = new T.InstancedMesh(geo, c == 'face' ? new T.MeshBasicMaterial({ map: ft, transparent: true }) : S({ color: c, roughness: .8 }), P.length * offs.length); let i = 0;
      for (const [x, z] of P) for (const o of offs) { v.set(...o).applyQuaternion(qr).add(new T.Vector3(x, G, z)); m4.compose(v, qr, sc.set(1, 1, 1)); im.setMatrixAt(i++, m4); } im.castShadow = c != 'face'; g.add(im); } };
  { const P = []; for (let i = 0; i < 14; i++) for (let j = 0; j < 9; j++) P.push([-15.6 + i * 2.4, 172 + j * 2.2]); troops(P); const Q = []; for (const x of [-22, 22]) for (let j = 0; j < 9; j++) Q.push([x, 172 + j * 2.2]); troops(Q); }
  for (const x of [-95, -45, 45, 95]) for (const z of [128, 292]) { B(x, 4, z, .25, 11, .25, 0x8d949b); B(x, 9.6, z + (z < 200 ? 1 : -1), .6, .2, 2, 0xf2f2ee); }

  // ---------- 3. 병사 생활관 (베이지 외벽·흰 층 띠·짙은 지붕, 1층 생활관은 걸어 들어갈 수 있음) ----------
  // 땅은 평지. 사열대 위만 높다(단상 · 옆 계단 · 계단식 관람석)
  const gy = (x, z) => { const Z = 152, a = Math.abs(x); if (a <= 4.2 && z >= 155.2 && z <= 158.6) return G + 1.72; if (a >= 4.3 && a <= 6.5 && z > 155.75 && z < 158.55) return G + .41 + .42 * Math.max(0, Math.min(3, Math.floor((158.55 - z) / .7))); if (a <= 27 && z >= 148 && z <= 155.2) return G + .9 + .55 * (1 + Math.max(0, Math.min(4, Math.floor((Z + 3.2 - z) / 1.35)))); return G; };
  // 벽돌 질감: 줄눈이 보이는 적갈색 벽돌 (2m x 1m 한 장에 12켜)
  const BRK = document.createElement('canvas'); BRK.width = 256; BRK.height = 128; { const k = BRK.getContext('2d'); k.fillStyle = '#d9cfc2'; k.fillRect(0, 0, 256, 128); const ch = 128 / 12, cw = 256 / 9; let sd = 7; const rn = () => (sd = sd * 16807 % 2147483647) / 2147483647;
    for (let j = 0; j < 12; j++) for (let i = -1; i < 10; i++) { const x = i * cw + (j % 2) * cw / 2, l = 52 + rn() * 14; k.fillStyle = 'hsl(' + (16 + rn() * 8) + ',' + (40 + rn() * 14) + '%,' + (l * .82) + '%)'; k.fillRect(x + 1.2, j * ch + 1.2, cw - 2.4, ch - 2.4); } }
  const brick = (x, y, z, w, h, ry) => { const t = new T.CanvasTexture(BRK); t.colorSpace = T.SRGBColorSpace; t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(w / 2, h / 1); t.anisotropy = 4; const m = new T.Mesh(new T.PlaneGeometry(w, h), S({ map: t, roughness: .92 })); m.position.set(x, y + OY, z); m.rotation.y = ry; m.receiveShadow = true; g.add(m); };
  // 생활관: 속이 빈 벽돌 건물. 가운데 복도, 앞뒤로 방, 좌·중앙·우 계단. 1층 행정반·지휘통제실·화장실·세면장·샤워장, 층마다 10인 생활관
  // 구멍 뚫린 벽: ax 'x'면 x 방향으로 뻗은 벽(at = z), ops = [가운데, 폭, 아래, 위, 유리]
  const holeWall = (ax, at, a, b, y0, hh, th, col, ops) => { const P = (u, y, lu, ly, lt, c) => ax == 'x' ? B(u, y, at, lu, ly, lt, c) : B(at, y, u, lt, ly, lu, c);
    let px = a; for (const [c, ww, oa, ob, gl] of [...ops].sort((p, q) => p[0] - q[0])) { const l = c - ww / 2, r = c + ww / 2; if (l > px) P((px + l) / 2, y0 + hh / 2, l - px, hh, th, col); if (oa > 0) P(c, y0 + oa / 2, ww, oa, th, col); if (ob < hh) P(c, y0 + (ob + hh) / 2, ww, hh - ob, th, col); if (gl) P(c, y0 + (oa + ob) / 2, ww, ob - oa, .03, GW); px = r; }
    if (px < b) P((px + b) / 2, y0 + hh / 2, b - px, hh, th, col); };
  // 바깥 창틀: 흰 테두리, 가운데 세로살, 창턱
  const frame = (ax, at, s, c, y, ww, hh, col = 0xf4f1e8) => { const P = (u, yy, lu, ly, lt, o, cc = col) => ax == 'x' ? B(u, yy, at + s * o, lu, ly, lt, cc) : B(at + s * o, yy, u, lt, ly, lu, cc);
    P(c, y + hh + .04, ww + .16, .08, .12, .04); P(c, y - .04, ww + .3, .08, .3, .12, 0xd8d4c8); for (const q of [-1, 1]) P(c + q * (ww / 2 + .04), y + hh / 2, .08, hh + .16, .12, .04); P(c, y + hh / 2, .05, hh, .08, .02); P(c, y + hh * .7, ww, .04, .06, .02); };
  // 구멍 뚫린 벽돌 면 (같은 모양은 그림 하나로 함께 쓴다)
  const FACE = {}, face = (x, y, z, w, h, ry, key, holes) => { let t = FACE[key]; if (!t) { const pp = 32, c = document.createElement('canvas'); c.width = Math.min(4096, Math.ceil(w * pp)); c.height = Math.ceil(h * pp); const sx = c.width / w, sy = c.height / h, k = c.getContext('2d'); const pt = k.createPattern(BRK, 'repeat'); k.save(); k.scale(sx / 128, sy / 128); k.fillStyle = pt; k.fillRect(0, 0, w * 128, h * 128); k.restore();
      for (const [u0, u1, v0, v1] of holes) k.clearRect(u0 * sx, (h - v1) * sy, (u1 - u0) * sx, (v1 - v0) * sy); t = FACE[key] = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; }
    const m = new T.Mesh(new T.PlaneGeometry(w, h), S({ map: t, roughness: .95, alphaTest: .5, alphaToCoverage: true, side: T.DoubleSide })); m.position.set(x, y, z); m.rotation.y = ry; m.receiveShadow = true; g.add(m); };
  // 벽시계: 흰 판, 숫자 눈금, 시침·분침은 실제 시각
  const CLK = [], clock = (x, y, z, r) => { if (!clock.t) { const c = document.createElement('canvas'); c.width = c.height = 256; const k = c.getContext('2d'); k.fillStyle = '#f6f4ee'; k.beginPath(); k.arc(128, 128, 124, 0, 7); k.fill(); k.lineWidth = 10; k.strokeStyle = '#2b3036'; k.stroke(); k.fillStyle = '#2b3036'; k.font = '700 34px Pretendard, sans-serif'; k.textAlign = 'center'; k.textBaseline = 'middle'; for (let i = 1; i <= 12; i++) { const a = i * PI / 6; k.fillText(i, 128 + Math.sin(a) * 92, 128 - Math.cos(a) * 92); } for (let i = 0; i < 60; i++) { const a = i * PI / 30, q = i % 5 ? 112 : 106; k.lineWidth = i % 5 ? 2 : 5; k.beginPath(); k.moveTo(128 + Math.sin(a) * q, 128 - Math.cos(a) * q); k.lineTo(128 + Math.sin(a) * 118, 128 - Math.cos(a) * 118); k.stroke(); } clock.t = new T.CanvasTexture(c); clock.t.colorSpace = T.SRGBColorSpace; }
    const f = new T.Mesh(new T.CircleGeometry(r, 40), new T.MeshBasicMaterial({ map: clock.t })); f.position.set(x, y, z); g.add(f); const rim = new T.Mesh(new T.TorusGeometry(r, .06, 8, 40), S({ color: 0x2b3036, metalness: .5 })); rim.position.set(x, y, z); g.add(rim);
    const hand = (L, wd, c) => { const p = new T.Group(); p.position.set(x, y, z + .03); const m = new T.Mesh(BOX, new T.MeshBasicMaterial({ color: c })); m.scale.set(wd, L, .02); m.position.y = L / 2 - .08; p.add(m); g.add(p); return p; }; CLK.push([hand(r * .55, .09, 0x1f2328), hand(r * .82, .06, 0x1f2328), hand(r * .88, .02, 0xc81e1e)]); };
  // 건물 출입문: 가까이 가면 열리는 문짝(외짝·양짝). 닫히면 막힌다
  const AD = [], DP = [], adoor = (cx, cz, ax, wd, sw, y, H, col, box, dbl = 1) => { const lv = dbl ? [[-wd / 2, 1, wd / 2], [wd / 2, -1, wd / 2]] : [[-wd / 2, 1, wd]]; AD.push({ cx, cz, y, sw, H, col, box, b0: [...box], o: 0, lv: lv.map(([e, sg, L]) => ({ hx: ax == 'x' ? cx + e : cx, hz: ax == 'x' ? cz : cz + e, ax, s: sg, L })) }); };
  const BAR = [], RD2 = [];
  const barrack = (x, z, name, n = 4) => {
    spot(name, x - 42, x + 42, z - 11, z + 11, x - 24, z + 15);
    const w = 84, d = 22, fh = 3.4, h = fh * n + .6, BE = 0xc9a27a, WT = 0xf4f1e8, IN = 0xeeece6, FLR = 0xc9c6bc, TL = 0xdfe6ea, t = .3, x0 = x - w / 2, x1 = x + w / 2, z0 = z - d / 2, z1 = z + d / 2;
    const BW = [], E = k => G + .02 + k * fh, W = (a, b, c, e, y0, y1, col = IN) => { B((a + b) / 2, (y0 + y1) / 2, (c + e) / 2, b - a, y1 - y0, e - c, col); BW.push([a, b, c, e, y0, y1]); };
    const zb = z - 1.3, zf = z + 1.3, zL = zb - 1.3, zF0 = z0 + t + 1.2, r = fh / 2, gaps = [x - 24, x + 24];
    const ST = [[x0 + t, x0 + t + 4.6], [x - 2.3, x + 2.3], [x1 - t - 4.6, x1 - t]];
    const thirds = (a, b) => [0, 1, 2].map(i => [a + (b - a) * i / 3, a + (b - a) * (i + 1) / 3]);
    const back = [ST[0], ...thirds(ST[0][1], ST[1][0]), ST[1], ...thirds(ST[1][1], ST[2][0]), ST[2]];
    const front = [[x0 + t, x - 33.85], [x - 33.85, x - 25.7], [x - 25.7, x - 22.3], [x - 22.3, x - 11.15], [x - 11.15, x], [x, x + 11.15], [x + 11.15, x + 22.3], [x + 22.3, x + 25.7], [x + 25.7, x + 33.85], [x + 33.85, x1 - t]];
    const G0 = { b: [0, '행정반', '지휘통제실', '생활관', 0, '생활관', '생활관', '행정반', 0], f: ['화장실', '세면장', 0, '샤워장', '생활관', '생활관', '샤워장', 0, '세면장', '화장실'] };
    // 외벽: 창과 문은 실제로 뚫린 구멍 + 투명 유리. 바깥은 구멍 뚫린 벽돌 면
    const WY0 = .95, WY1 = 2.5, WWd = 2.2, winX = [], winZ = [z - 6, z + 6];
    for (let wx = x0 + 1.8; wx < x1 - 1; wx += 3.6) if (Math.abs(wx - x) > 3.4) winX.push(wx);
    const wet = wx => [[x0, x - 33.85], [x - 22.3, x - 11.15], [x + 11.15, x + 22.3], [x + 33.85, x1]].some(([p, q]) => wx > p - 1.2 && wx < q + 1.2), opsF = k => [...winX.filter(wx => k || gaps.every(gx => Math.abs(wx - gx) > 2.8) && !wet(wx)).map(c => [c, WWd, WY0, WY1, 1]), ...(k ? [] : gaps.map(c => [c, 3, 0, 2.75, 0]))];
    const opsB = () => winX.map(c => [c, WWd, WY0, WY1, 1]), sDoor = zb - .7, opsS = k => [...winZ.map(c => [c, 1.8, WY0, WY1, 1]), ...(k ? [] : [[sDoor, 1.2, 0, 2.4, 0]])];
    for (let k = 0; k < n; k++) { const y0 = G + k * fh;
      holeWall('x', z1 - t / 2, x0, x1, y0, fh, t, IN, opsF(k)); holeWall('x', z0 + t / 2, x0, x1, y0, fh, t, IN, opsB());
      for (const s of [-1, 1]) holeWall('z', s > 0 ? x1 - t / 2 : x0 + t / 2, z0 + t, z1 - t, y0, fh, t, IN, opsS(k));
      for (const [c, ww, a, b, gl] of opsF(k)) if (gl) frame('x', z1, 1, c, y0 + a, ww, b - a); for (const [c, ww, a, b] of opsB()) frame('x', z0, -1, c, y0 + a, ww, b - a); for (const s of [-1, 1]) for (const [c, ww, a, b, gl] of opsS(k)) if (gl) frame('z', s > 0 ? x1 : x0, s, c, y0 + a, ww, b - a); }
    BW.push([x0, x1, z0, z0 + t, G, G + n * fh], [x0, x0 + t, z0, z1, G + fh, G + n * fh], [x1 - t, x1, z0, z1, G + fh, G + n * fh]); for (const [p, q] of [[x0, x0 + t], [x1 - t, x1]]) BW.push([p, q, z0, sDoor - .6, G, G + fh], [p, q, sDoor + .6, z1, G, G + fh]); BW.push( [x0, x1, z1 - t, z1, G + fh, G + n * fh]); { let px = x0; for (const gx of [...gaps, x1 + 1.5]) { BW.push([px, Math.min(x1, gx - 1.5), z1 - t, z1, G, G + fh]); px = gx + 1.5; } }
    const holesOf = (ops, W0, flip) => ops.flatMap((k, f) => k.map(([c, ww, a, b]) => { const u = flip ? W0 - c : c; return [u - ww / 2, u + ww / 2, f * fh + a, f * fh + b]; }));
    const fr = [], bk = [], sd2 = []; for (let k = 0; k < n; k++) { fr.push(opsF(k).map(o => [o[0] - x0, ...o.slice(1)])); bk.push(opsB().map(o => [o[0] - x0, ...o.slice(1)])); sd2.push(opsS(k).map(o => [o[0] - z0, ...o.slice(1)])); }
    face(x, G + n * fh / 2, z1 + .02, w, n * fh, 0, 'F' + n + w, holesOf(fr, w, 0)); face(x, G + n * fh / 2, z0 - .02, w, n * fh, PI, 'B' + n + w, holesOf(bk, w, 1)); for (const s of [-1, 1]) { face(x + s * (w / 2 + .02), G + n * fh / 2, z, d, n * fh, s * PI / 2, 'S' + n + d + s, holesOf(sd2, d, s > 0)); const ex = s > 0 ? x1 : x0; B(ex + s * 1.2, G + 2.75, sDoor, 2.4, .15, 2.4, 0x6c7479); B(ex + s * .9, G + .1, sDoor, 1.8, .2, 2.2, 0xa8a59e); { const db = [ex - (s > 0 ? t : 0), ex + (s > 0 ? 0 : t), sDoor - .6, sDoor + .6, G, G + 2.4]; BW.push(db); adoor(ex - s * t / 2, sDoor, 'z', 1.2, -s, G, 2.35, 0x9aa1a6, db, 0); DP.push([ex + s * 2.2, sDoor, [s, 0]]); } B(ex + s * .06, G + 2.45, sDoor, .1, .1, 1.4, 0x8d949b); }
    { for (const gx of gaps) { const db = [gx - 1.5, gx + 1.5, z1 - t, z1, G, G + 2.75]; BW.push(db); adoor(gx, z1 - t / 2, 'x', 3, -1, G, 2.7, 0x46606f, db); DP.push([gx, z1 + 4.3, [0, 1]]); B(gx, G + fh - .3, z1 - t / 2, 3, .6, t, BE); B(gx, G + .1, z1 + 1.4, 5, .2, 2.8, 0xa8a59e); B(gx, G + .02, z1 + 3.2, 6, .04, 1.2, 0x9a9690); for (const s of [-1, 1]) { B(gx + s * 1.45, G + 1.35, z1 - .02, .08, 2.7, .12, 0x8d949b);  } } }
    for (let f = 1; f <= n; f++) { B(x, G + f * fh - .05, z1 + .08, w + .1, .22, .1, WT); B(x, G + f * fh - .05, z0 - .08, w + .1, .22, .1, WT); for (const s of [-1, 1]) B(x + s * (w / 2 + .08), G + f * fh - .05, z, .1, .22, d + .1, WT); }
    // 홈통·실외기
    for (const px of [x0 + .4, x - 12, x + 12, x1 - .4]) for (const s of [-1, 1]) { B(px, G + n * fh / 2, (s > 0 ? z1 : z0) + s * .22, .14, n * fh, .14, 0xd9d6cc); B(px, G + .25, (s > 0 ? z1 : z0) + s * .4, .3, .1, .5, 0xd9d6cc); }
    for (let i = 0; i < 6; i++) { const ax = x0 + 6 + i * 12.6; B(ax, G + .45, z0 - .7, 1.2, .9, .5, 0xe4e4e0); B(ax + .2, G + .45, z0 - .96, .6, .6, .02, 0x6b7177); }
    // 바닥판: 1층 바닥, 위층 바닥(계단실은 앞 계단참만), 지붕 밑 천장
    B(x, G + .02, z, w - .6, .04, d - .6, FLR); B(x, G + .045, z, w - .7, .01, 2.6, 0xb7b2a6);
    for (let k = 1; k <= n; k++) { const y = G + k * fh, pc = (a, b, c, e) => { B((a + b) / 2, y - .02, (c + e) / 2, b - a, .04, e - c, k < n ? FLR : WT); B((a + b) / 2, y - .14, (c + e) / 2, b - a, .2, e - c, 0xf2f2ee); };
      if (k == n) pc(x0 + t, x1 - t, z0 + t, z1 - t); else { pc(x0 + t, x1 - t, zL, z1 - t); let px = x0 + t; for (const [a, b] of ST) { if (a > px) pc(px, a, z0 + t, zL); px = b; } if (px < x1 - t) pc(px, x1 - t, z0 + t, zL); } }
    // 계단 (두 갈래 꺾임 계단)
    for (const [sa, sb] of ST) { const mid = (sa + sb) / 2, run = (zL - zF0) / 11;
      for (let k = 0; k < n - 1; k++) { const y = E(k);
        B(mid, y + r - .1, (z0 + t + zF0) / 2, sb - sa, .2, zF0 - z0 - t, 0xbdbab2); W(mid - .08, mid + .08, zF0, zL, y - .02, y + fh - .02, 0xd9d6cc);
        for (let i = 0; i < 11; i++) { B((sa + mid) / 2, y + r * (i + 1) / 11 - .1, zL - (i + .5) * run, mid - sa - .1, .2, run, 0xbdbab2); B((mid + sb) / 2, y + r + r * (i + 1) / 11 - .1, zF0 + (i + .5) * run, sb - mid - .1, .2, run, 0xbdbab2); }
      }
      W(sa, sb, zL - .05, zL, E(n - 1), E(n - 1) + 1, 0x8d949b); }
    // 방 꾸미기
    const fill = (ty, a, b, c, e, k, sd) => { // sd: 바깥벽 방향(+1 앞, -1 뒤)
      const y = E(k), mx = (a + b) / 2, mz = (c + e) / 2, ext = sd > 0 ? e : c, cor = sd > 0 ? c : e;
      for (const q of [.3, .7]) B(a + (b - a) * q, y + fh - .26, mz, 1.3, .05, .3, 0xffffff);
      if (ty == '생활관') { let i = 0; B(mx, y + .046, mz, b - a - .1, .012, e - c - .1, 0xe6e2d8); B(mx, y + fh - .17, mz, .9, .12, .9, 0xf4f4f2); B(mx, y + fh - .24, mz, .6, .02, .6, 0x9aa1a6);
        for (const s of [-1, 1]) { const wx = s < 0 ? a + .08 : b - .08, u = -s;
          for (let j = 0; j < 5; j++) { const z0b = c + .3 + j * (e - c - .5) / 5, lz = z0b + .28, bz = z0b + .55 + .62;
            // 열린 관물대: 옷걸이 칸·선반·서랍, 위에 더플백
            B(wx + u * .55, y + 1.05, lz - .26, 1.05, 2.1, .03, 0xf2f2ee); B(wx + u * .55, y + 1.05, lz + .26, 1.05, 2.1, .03, 0xf2f2ee); B(wx + u * .03, y + 1.05, lz, .03, 2.1, .52, 0xf2f2ee); B(wx + u * .55, y + 2.09, lz, 1.05, .03, .55, 0xf2f2ee); B(wx + u * .55, y + .35, lz, 1.05, .7, .55, 0xf2f2ee);
            for (const q of [.3, .75]) B(wx + u * .55, y + .25 + q * .2, lz + .28, .3, .03, .02, 0xb0b0aa); B(wx + u * .82, y + 1.3, lz, .02, .02, .5, 0x9aa1a6); B(wx + u * .3, y + 1.35, lz, .4, .02, .5, 0xf2f2ee);
            for (let k = 0; k < 3; k++) B(wx + u * (.62 + k * .1), y + 1.35, lz, .05, .8, .42, [0x3d4a2e, 0x1f2a3f, 0x4b5533][(k + j) % 3]); const bg2 = new T.Mesh(new T.CapsuleGeometry(.24, .5, 4, 8), S({ color: 0x4b5533, roughness: .95 })); bg2.rotation.z = PI / 2; bg2.position.set(wx + u * .55, y + 2.33, lz); g.add(bg2);
            // 침대: 나무 머리판, 흰 철제 틀, 국방색·회청색 매트, 베개·침낭
            const col = j % 2 ? 0x8a93a6 : 0x55633a, bx2 = wx + u * 1.05; B(wx + u * .06, y + .45, bz, .05, .7, 1, 0xc8a878); for (const q of [-1, 1]) { B(bx2, y + .32, bz + q * .48, 2.05, .05, .04, 0xeeeeea); B(wx + u * 2.05, y + .2, bz + q * .48, .05, .4, .05, 0xd8d8d4); }
            B(bx2, y + .38, bz, 2, .12, .96, col); B(wx + u * .35, y + .5, bz, .45, .16, .9, j % 2 ? 0x1f2a5a : 0x5f6a46); if (j % 2) B(wx + u * .5, y + .5, bz + .1, .6, .2, .7, 0x8a93a6); i++; }
          BW.push([Math.min(wx, wx + u * 2.1), Math.max(wx, wx + u * 2.1), c, e, y, y + 1.1]); }
        B(mx, y + .42, ext - sd * .3, 1.7, .84, .5, 0x8d949b); for (const q of [-.4, .4]) B(mx + q, y + .42, ext - sd * .56, .7, .7, .02, 0x9aa1a6); B(mx, y + 1.18, ext - sd * .32, 1.3, .72, .05, 0x15181c); BW.push([mx - .9, mx + .9, Math.min(ext, ext - sd * .6), Math.max(ext, ext - sd * .6), y, y + 1]); }
      else if (ty == '행정반') { for (const p of [-1, 1]) for (const q of [-.25, .25]) { const dx = mx + p * 2.2, dz = mz + q * (e - c) * .9; B(dx, y + .38, dz, 1.6, .76, .8, 0x9a8466); B(dx, y + 1, dz - .2, .6, .42, .04, 0x15181c); B(dx, y + .46, dz + .65, .5, .1, .5, 0x2c3a5c); BW.push([dx - .8, dx + .8, dz - .4, dz + .4, y, y + .8]); }
        B(a + .1, y + 1.7, mz, .04, 1.2, Math.min(3, e - c - 1), 0xf6f6f2); B(b - .1, y + 1.7, mz, .04, 1.1, 2, 0x2f5d3a); B(b - .45, y + .9, c + .6, .7, 1.8, .5, 0x8d949b); }
      else if (ty == '지휘통제실') { B(mx, y + 1.9, ext - sd * .06, b - a - 1.2, 1.7, .06, 0x0d1520); for (let i = 0; i < 3; i++) B(a + .6 + (b - a - 1.2) * (i + .5) / 3, y + 1.9, ext - sd * .1, (b - a - 1.6) / 3, 1.45, .02, [0x2f7fd8, 0x3f9f6f, 0x2a5fb0][i]);
        for (const q of [-.15, .2]) { const cz = mz + q * (e - c); B(mx, y + .4, cz, b - a - 3, .8, .8, 0x3a4048); for (let i = 0; i < 4; i++) B(a + 1.5 + (b - a - 3) * (i + .5) / 4, y + 1.05, cz + sd * .25, .55, .38, .04, 0x1a2633); BW.push([a + 1.5, b - 1.5, cz - .4, cz + .4, y, y + .9]); } }
      else if (ty == '화장실') { B(mx, y + .03, mz, b - a - .2, .02, e - c - .2, TL); const N = Math.floor((b - a - 3) / 1.2);
        for (let i = 0; i < N; i++) { const cx = a + 2.6 + i * 1.2; B(cx - .6, y + .95, ext - sd * .75, .05, 1.8, 1.5, 0xc9ced3); B(cx, y + .22, ext - sd * .35, .42, .44, .6, 0xffffff); B(cx, y + .95, ext - sd * 1.5, 1.05, 1.75, .04, 0x9fb3c8); }
        BW.push([a + 2, b, Math.min(ext, ext - sd * 1.55), Math.max(ext, ext - sd * 1.55), y, y + 2]); for (let i = 0; i < 4; i++) B(a + .2, y + .8, c + 1 + i * (e - c - 2) / 3, .3, .6, .35, 0xffffff); }
      else if (ty == '세면장') { B(mx, y + .03, mz, b - a - .2, .02, e - c - .2, TL);
        for (const s of [-1, 1]) { const wx = s < 0 ? a + .08 : b - .08, u = -s; B(wx + u * .3, y + .82, mz, .6, .08, e - c - .6, 0xe8e8e8); B(wx + u * .3, y + .42, mz, .5, .8, e - c - .8, 0xc9ced3); B(wx + u * .03, y + 1.55, mz, .02, .8, e - c - .8, 0xbcd6e4);
          for (let j = 0; j < 4; j++) { const zz = c + .7 + (e - c - 1.4) * (j + .5) / 4; B(wx + u * .32, y + .87, zz, .4, .04, .34, 0xffffff); B(wx + u * .1, y + 1, zz, .04, .2, .04, 0xb0b0b0); } BW.push([Math.min(wx, wx + u * .62), Math.max(wx, wx + u * .62), c, e, y, y + 1]); } }
      else if (ty == '샤워장') { B(mx, y + .03, mz, b - a - .2, .02, e - c - .2, 0xc2ced4); for (const s of [-1, 1]) B(s < 0 ? a + .1 : b - .1, y + 1.2, mz, .02, 2.2, e - c - .2, TL);
        const N = Math.floor((b - a - 1) / 1.1); for (let i = 0; i < N; i++) { const cx = a + 1 + i * 1.1; B(cx - .55, y + 1, ext - sd * .6, .04, 2, 1.2, 0xdfe5e8); B(cx, y + 2.2, ext - sd * .2, .16, .05, .25, 0xb0b0b0); B(cx, y + 1.5, ext - sd * .06, .04, 1.4, .04, 0xb0b0b0); }
        BW.push([a, b, Math.min(ext, ext - sd * 1.2), Math.max(ext, ext - sd * 1.2), y, y + 2]); B(mx, y + .25, mz + sd * -.4, b - a - 2, .1, .4, 0x8a6a4a); }
      // 복도 쪽 문패
      if (!k) lbl(ty, mx, y + 2.7, cor + (sd > 0 ? -.1 : .1), sd > 0 ? PI : 0, 1.6, '#4a5246'); else B(mx, y + 2.7, cor + (sd > 0 ? -.09 : .09), .9, .26, .02, 0xf4f4f0); };
    for (let k = 0; k < n; k++) { const y0 = E(k) - .02, y1 = y0 + fh;
      for (const [band, list, zc, sd] of [['b', back, zb, -1], ['f', front, zf, 1]]) {
        const c = sd < 0 ? z0 + t : zf + .075, e = sd < 0 ? zb - .075 : z1 - t;
        list.forEach(([a, b], i) => { const stair = sd < 0 && (i == 0 || i == 4 || i == 8), vest = sd > 0 && (i == 2 || i == 7);
          if (i) W(a - .075, a + .075, sd < 0 ? z0 + t : zf, sd < 0 ? zb : z1 - t, y0, y1);
          if (stair || vest) return; const m = (a + b) / 2;
          W(a, m - .6, zc - .075, zc + .075, y0, y1); W(m + .6, b, zc - .075, zc + .075, y0, y1); { const box = [m - .6, m + .6, zc - .07, zc + .07, y0, y0 + 2.3]; BW.push(box); RD2.push({ hx: m - .6, z: zc, y: y0, sd, o: 0, box, y0b: y0 }); } B(m, y0 + 2.3 + (fh - 2.3) / 2, zc, 1.2, fh - 2.3, .15, IN); B(m - .62, y0 + 1.15, zc, .06, 2.3, .2, 0x8a6a4a); B(m + .62, y0 + 1.15, zc, .06, 2.3, .2, 0x8a6a4a);
          fill(k ? '생활관' : G0[band][i] || '생활관', a + .075, b - .075, c, e, k, sd); }); }
      for (let u = x0 + 3; u < x1 - 2; u += 6) B(u, E(k) + fh - .26, z, 1.3, .05, .3, 0xffffff); }
    // 지붕·처마·현관 캐노피·이름
    B(x, G + h - .2, z, w + 2, .4, d + 2, WT); hip(x, G + h, z, w + 2, d + 2, 2.8, 0x4a4f55);
    gaps.forEach((e, i) => lbl(i ? '3·4중대' : '1·2중대', e, G + 3.35, z1 + .18, 0, 1.6, '#4a5246')); for (const e of gaps) { B(e, G + 3, z1 + 1.4, 4.6, .3, 2.8, 0x6c7479); for (const s of [-1, 1]) B(e + s * 2.1, G + 1.5, z1 + 2.6, .2, 3, .2, 0x8d949b); B(e - 1.6, G + 2.6, z1 + .2, .3, .2, .2, 0xfff4d0); }
    B(x, G + h / 2, z1 + .7, 6, h - .2, 1.4, BE); lbl(name, x, G + h - 1.6, z1 + 1.43, 0, 5, '#4a5246'); clock(x, G + h - 4.4, z1 + 1.42, 1.3);
    const ax = x - 30, az = z0 - 6.5; LATE.push(() => pnl(ax, az, 11, 7, '', { h: 3.4, doors: 1, rf: 0x4a4f55, wc: 0xe9e6de, kind: '보급 창고' }));
    D(x - 4, -1.588, z, w + 34, .02, d + 22, 0xb7b7b1); for (let i = 0; i < 9; i++) B(x0 + 4 + i * 8.5, G + .4, z1 + 1.2, 1.6, .8, .8, 0x4f7a3a);
    solid.push([x0, x1, z0, z1]); BAR.push({ x0, x1, z0, z1, BW, n, fh, E, ST, zL, zF0, r }); };
  // 생활관 안 바닥 높이 목록(층 + 계단). 생활관 밖이면 null
  const bFl = (x, z) => { for (const o of BAR) { if (x <= o.x0 + .3 || x >= o.x1 - .3 || z <= o.z0 + .3 || z >= o.z1 - .3) continue;
    const s = o.ST.find(([a, b]) => x > a && x < b); if (!s || z >= o.zL) return Array.from({ length: o.n }, (_, k) => o.E(k));
    const a = [], mid = (s[0] + s[1]) / 2; for (let k = 0; k < o.n - 1; k++) { const y = o.E(k); if (z <= o.zF0) a.push(y + o.r); else { const u = (o.zL - z) / (o.zL - o.zF0); a.push(x < mid ? y + o.r * u : y + o.r + o.r * (1 - u)); } } return a; } return null; };
  const bFree = (x, z, q, e) => { for (const o of BAR) { if (x < o.x0 - q - .6 || x > o.x1 + q + .6 || z < o.z0 - q - .6 || z > o.z1 + q + .6) continue;
    if (e > o.E(0) + .6 && (x < o.x0 + .3 || x > o.x1 - .3 || z < o.z0 + .3 || z > o.z1 - .3)) return false;
    return !o.BW.some(b => x > b[0] - q && x < b[1] + q && z > b[2] - q && z < b[3] + q && b[4] < e + 1.65 && b[5] > e + .55); } return null; };
  const DIM = { m4: new T.Matrix4(), q: new T.Quaternion(), p: new T.Vector3(), s: new T.Vector3(1.15, 2.25, .05), up: new T.Vector3(0, 1, 0) };
  const setDoor = (i, d) => { const th = d.o * 1.45, dx = Math.cos(th), dz = d.sd * Math.sin(th); DIM.p.set(d.hx + dx * .575, d.y + 1.13, d.z + dz * .575); DIM.q.setFromAxisAngle(DIM.up, -d.sd * th); DIM.m4.compose(DIM.p, DIM.q, DIM.s); DIM.im.setMatrixAt(i, DIM.m4); };
  barrack(-300, -140, '1대대 생활관', 5); barrack(-205, -140, '2대대 생활관', 5); barrack(-80, -140, '3대대 생활관', 5);
  barrack(-300, -250, '본부근무대 생활관'); barrack(-80, -250, '수송대대 생활관');
  barrack(90, -250, '통신대대 생활관', 5); barrack(285, -250, '의무대대 생활관', 5);
  // 출입문 그리기
  const ADI = { m: new T.Matrix4(), q: new T.Quaternion(), p: new T.Vector3(), s: new T.Vector3(), c: new T.Color() }, ADL = [];
  const setAD = d => { for (const l of d.lv) { const th = d.o * 1.4, ux = l.ax == 'x' ? l.s : 0, uz = l.ax == 'x' ? 0 : l.s, nx = l.ax == 'x' ? 0 : d.sw, nz = l.ax == 'x' ? d.sw : 0, dx = ux * Math.cos(th) + nx * Math.sin(th), dz = uz * Math.cos(th) + nz * Math.sin(th);
    ADI.p.set(l.hx + dx * l.L / 2, d.y + d.H / 2, l.hz + dz * l.L / 2); ADI.q.setFromAxisAngle(DIM.up, -Math.atan2(dz, dx)); ADI.s.set(l.L - .03, d.H, .06); ADI.m.compose(ADI.p, ADI.q, ADI.s); ADI.im.setMatrixAt(l.i, ADI.m); } };
  // 생활관 방문: 나무 문짝. 가까이 가면 안쪽으로 열린다
  // 대대마다 생활관 앞 간이 연병장: 모래 바닥·흰 선, 작은 사열 단상(지붕), 태극기 깃대
  const MINI = [], mini = (x, zf, zt) => { MINI.push([x - 34, x + 34, zf, zt]); const cz = (zf + zt) / 2, L = zt - zf; B(x, -1.576, cz, 66, .03, L, 0xd3bf96); for (const [xx, zz, ww, dd] of [[x, zf + .4, 64, .15], [x, zt - .4, 64, .15], [x - 32, cz, .15, L - .8], [x + 32, cz, .15, L - .8], [x, cz, .15, L - .8]]) B(xx, -1.555, zz, ww, .02, dd, 0xf4f3ef);
    const sz = zf + 2.4; B(x, G + .4, sz, 6, .8, 3, 0xcfcac0); solid.push([x - 3, x + 3, sz - 1.5, sz + 1.5]); for (let i = 0; i < 2; i++) B(x + 3.6, G + .2 + i * .2, sz + .6 - i * .5, 1.2, .4 + i * .4, .5, 0xcfcac0); for (const s of [-1, 1]) for (const q of [-1, 1]) B(x + s * 2.8, G + 1.95, sz + q * 1.3, .15, 2.3, .15, 0x55595e); B(x, G + 3.15, sz, 6.8, .14, 3.8, 0x5b6168); B(x, G + 1.25, sz - 1.45, 6, .9, .05, 0xb4b8b8);
    B(x + 12, G + 5, zf + 1.2, .15, 10, .15, 0xf2f2f2); B(x + 12, G + .15, zf + 1.2, 1, .3, 1, 0xcfcac0); const f = wavingFlag('tg', 1.8, 1.2); f.position.set(x + 12.08, G + 9.3, zf + 1.2); g.add(f); WAVE.push(f); };
  for (const x of [-300, -205, -80]) mini(x, -127, -100); for (const x of [-300, -80, 90, 285]) mini(x, -237, -208);
  // 대대마다 1~4중대 행정반: 생활관 뒤에 단층 판넬 건물 4동
  const COY = []; for (const [x, z, bn] of [[-300, -140, '1대대'], [-205, -140, '2대대'], [-80, -140, '3대대'], [-300, -250, '본부근무대'], [-80, -250, '수송대대'], [90, -250, '통신대대'], [285, -250, '의무대대']]) for (let i = 0; i < 4; i++) COY.push([x - 28.5 + i * 19, z < -200 ? z - 36 : z - 27, bn + ' ' + (i + 1) + '중대']);

  // 작은 부속 건물 (흰 벽, 짙은 지붕)
  // 파란 지붕 1층 조립식 판넬 건물 (정비고처럼: 흰 골판 벽, 골강판 박공지붕)
  const PSC = document.createElement('canvas'); PSC.width = 64; PSC.height = 8; { const k = PSC.getContext('2d'); k.fillStyle = '#fff'; k.fillRect(0, 0, 64, 8); k.fillStyle = '#9aa6b4'; for (let i = 0; i < 64; i += 16) k.fillRect(i, 0, 3, 8); }
  const ptex = r => { const t = new T.CanvasTexture(PSC); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(r, 1); return t; };
  const pnl = (x, z, w, d, name, { h = 4.2, rf = 0x2f68b0, wc = 0xeef0ee, doors = 2, lc = '#2b3640', kind } = {}) => {
    if (name) spot(name, x - w / 2, x + w / 2, z - d / 2, z + d / 2, x, z + d / 2 + 3.5); MINI.push([x - w / 2 - 1, x + w / 2 + 1, z - d / 2 - 1, z + d / 2 + 3]); const rh = Math.min(2.4, d * .17), a = Math.atan2(rh, d / 2), L = Math.hypot(rh, d / 2) + .7;
    const dX = i => x + (i - (doors - 1) / 2) * (w / doors), T2 = .2, xa = x - w / 2, xb = x + w / 2, za = z - d / 2, zb = z + d / 2;
    // 속이 빈 판넬 건물: 벽 네 면(앞면에 출입문), 바닥, 천장
    const wxs = [], wzs = []; for (let t = 2.2; t < w - 1.5; t += 3.4) wxs.push(xa + t); for (let t = 2; t < d - 1.5; t += 3.6) wzs.push(za + t);
    const dOps = [...Array(doors).keys()].map(i => [dX(i), 2, 0, 2.3, 0]), wOp = c => [c, 1.4, 1.65, 2.75, 1], fW = wxs.filter(c => dOps.every(o => Math.abs(c - o[0]) > 2)).map(wOp);
    holeWall('x', za + T2 / 2, xa, xb, G, h, T2, wc, wxs.map(wOp)); holeWall('x', zb - T2 / 2, xa, xb, G, h, T2, wc, [...fW, ...dOps]); for (const s of [-1, 1]) holeWall('z', s > 0 ? xb - T2 / 2 : xa + T2 / 2, za + T2, zb - T2, G, h, T2, wc, wzs.map(wOp));
    solid.push([xa, xb, za, za + T2], [xa, xa + T2, za, zb], [xb - T2, xb, za, zb]); { let px = xa; for (const [c] of dOps) { solid.push([px, c - 1, zb - T2, zb]); const db = [c - 1, c + 1, zb - T2, zb]; solid.push(db); adoor(c, zb - T2 / 2, 'x', 2, -1, G, 2.28, 0x9aa1a6, db); DP.push([c, zb + 1.9, [0, 1]]); px = c + 1; } solid.push([px, xb, zb - T2, zb]); }
    B(x, G + .03, z, w - .4, .06, d - .4, 0xc4c0b6); B(x, G + h - .06, z, w - .4, .08, d - .4, 0xf4f4f0); for (let u = xa + 3; u < xb - 2; u += 4.5) for (const q of [-.25, .25]) B(u, G + h - .12, z + q * d, 1.3, .05, .3, 0xffffff);
    for (const s of [-1, 1]) { const m = mesh(BOX, rf, x, G + h + rh / 2, z + s * d / 4, { map: ptex(w / 4), roughness: .45, metalness: .35 }); m.scale.set(w + 1.2, .14, L); m.rotation.x = s * a; }
    { const v = []; for (const s of [-1, 1]) v.push(s * w / 2, 0, -d / 2, s * w / 2, 0, d / 2, s * w / 2, rh, 0); const geo = new T.BufferGeometry(); geo.setAttribute('position', new T.Float32BufferAttribute(v, 3)); geo.computeVertexNormals(); mesh(geo, wc, x, G + h, z, { side: T.DoubleSide }); }
    const near = (u, L) => L.some(c => Math.abs(u - c) < 1.1); for (const s of [-1, 1]) { for (let t = .6; t < w; t += 1.2) if (!near(xa + t, s > 0 ? [...fW.map(o => o[0]), ...dOps.map(o => o[0])] : wxs)) B(xa + t, G + h / 2, z + s * (d / 2 + .03), .1, h, .06, 0xd7dbd9); for (let t = .6; t < d; t += 1.2) if (!near(za + t, wzs)) B(x + s * (w / 2 + .03), G + h / 2, za + t, .06, h, .1, 0xd7dbd9);
      for (const o of s > 0 ? fW : wxs.map(wOp)) frame('x', z + s * d / 2, s, o[0], G + o[2], o[1], o[3] - o[2], 0xf6f6f4);
      for (const c of wzs) frame('z', x + s * w / 2, s, c, G + 1.65, 1.4, 1.1, 0xf6f6f4); }
    // 문(열린 유리문틀)·차양·계단, 홈통, 실외기, 바닥 띠
    for (let i = 0; i < doors; i++) { const c = dX(i); for (const s of [-1, 1]) B(c + s * 1, G + 1.15, zb + .08, .1, 2.3, .14, 0x8d949b); B(c, G + 2.33, zb + .08, 2.1, .1, .14, 0x8d949b); B(c, G + 2.7, zb + .9, 2.8, .12, 1.8, rf); B(c, G + .06, zb + 1, 2.8, .12, 1.6, 0xb4b0a8); B(c + 1.25, G + 2.55, zb + .1, .25, .18, .12, 0xfff4d0); }
    for (const px of [xa + .3, xb - .3]) for (const s of [-1, 1]) B(px, G + h / 2, z + s * (d / 2 + .18), .12, h, .12, 0xd9d6cc);
    for (let i = 0; i < Math.max(1, Math.floor(w / 14)); i++) { const ux = xa + 4 + i * 14; B(ux, G + .4, za - .55, 1, .8, .45, 0xe4e4e0); B(ux + .15, G + .42, za - .78, .5, .5, .02, 0x6b7177); }
    B(x, G + .15, z, w + .2, .3, d + .2, 0xb8b4aa);
    D(x, -1.588, z, w + 12, .02, d + 12, 0xb7b7b1); if (name) lbl(name, x + (doors % 2 ? w / 4 : 0), G + h - .7, zb + .12, 0, Math.min(6, w * .22), lc);
    // 마감: 처마 홈통, 용마루, 박공 환기구, 콘크리트 걸레받이, 소화기함, 안쪽 걸레받이·게시판
    for (const s of [-1, 1]) B(x, G + h - .02, z + s * (d / 2 + .62), w + 1.2, .16, .2, 0xd9d6cc); B(x, G + h + rh + .06, z, w + 1.3, .12, .55, 0x9aa1a6);
    for (const s of [-1, 1]) { B(x + s * (w / 2 + .06), G + h + rh * .42, z, .05, .55, 1, 0x9aa1a6); for (let i = 0; i < 4; i++) B(x + s * (w / 2 + .09), G + h + rh * .42 - .2 + i * .13, z, .03, .04, .9, 0x6b7177); }
    for (const s of [-1, 1]) { B(x, G + .2, z + s * (d / 2 + .05), w + .2, .4, .1, 0xa8a59e); B(x + s * (w / 2 + .05), G + .2, z, .1, .4, d + .2, 0xa8a59e); }
    B(dX(0) + 1.7, G + 1.1, zb + .12, .4, .65, .2, 0xc81e1e); B(dX(0) + 1.7, G + 1.1, zb + .23, .3, .5, .02, 0xf4f4f0);
    for (const s of [-1, 1]) { B(x, G + .06, z + s * (d / 2 - T2 - .02), w - .5, .12, .03, 0x55595e); B(x + s * (w / 2 - T2 - .02), G + .06, z, .03, .12, d - .5, 0x55595e); }
    if (w > 12) { B(xa + T2 + .03, G + 1.6, z, .04, 1, Math.min(3, d - 3), 0x8a6a4a); B(xa + T2 + .06, G + 1.6, z, .02, .85, Math.min(2.8, d - 3.2), 0xe8e0c8); }
    furnish(kind ?? name ?? '', xa + T2, xb - T2, za + T2, zb - T2, h, dOps.map(o => o[0])); };
  // 안 꾸미기: 이름에 따라 사무실·창고·식당·의무실·취사장·매점
  const desk = (dx, dz, ry = 0) => { B(dx, G + .38, dz, 1.5, .76, .75, 0x9a8466); B(dx, G + .77, dz, 1.56, .03, .8, 0xd8cdb8); B(dx, G + 1.02, dz - .22, .56, .38, .04, 0x15181c); B(dx, G + .46, dz + .62, .48, .1, .48, 0x2c3a5c); B(dx, G + .75, dz + .85, .48, .5, .06, 0x2c3a5c); solid.push([dx - .78, dx + .78, dz - .4, dz + .4]); };
  const furnish = (n, a, b, c, e, h, dxs = []) => { const W = b - a, Dp = e - c, mx = (a + b) / 2, mz = (c + e) / 2;
    if (/창고|장비고|자재|보급|격납고|화생방|탄약|부품|보관/.test(n)) { // 선반: 앞에서 들어가는 통로
      for (let u = a + 1.2; u < b - 1; u += 3) { if (dxs.some(q => Math.abs(q - u) < 1.6)) continue; const len = Dp - 3.2, cz = c + .3 + len / 2; B(u, G + 1.1, cz, .9, .05, len, 0x6c7479); for (const y of [.3, 1.1, 1.9]) B(u, G + y, cz, 1, .05, len, 0x8d949b); for (const s of [-1, 1]) for (const zz of [cz - len / 2, cz + len / 2]) B(u + s * .45, G + 1.2, zz, .06, 2.4, .06, 0x55595e);
        for (let q = 0; q < len - .6; q += .8) for (const y of [.33, 1.13, 1.93]) if ((q * 7 + y * 3 + u) % 3 > .6) B(u, G + y + .25, c + .6 + q, .7, .45, .6, [0x6b5a3a, 0x4b5320, 0x8a7a5a, 0x5a6236][Math.floor(q + u) & 3]); solid.push([u - .5, u + .5, cz - len / 2, cz + len / 2]); } return; }
    if (/식당/.test(n)) { // 배식대·주방 벽, 긴 식탁과 의자
      B(mx, G + h / 2, c + 4, W, h, .2, 0xeef0ee); solid.push([a, b, c + 3.9, c + 4.1]); B(mx, G + .5, c + 4.7, W - 6, 1, .8, 0xc9ced3); B(mx, G + 1.02, c + 4.7, W - 6, .04, .9, 0xe0e4e8); B(mx, G + 1.5, c + 4.55, W - 6, .03, .5, 0xcfe3ee); solid.push([a + 3, b - 3, c + 4.1, c + 5.2]);
      for (let u = a + 4; u < b - 4; u += 2.4) B(u, G + 1.08, c + 4.7, .5, .08, .35, 0xb0b8c0); for (let u = a + 2; u < b - 2; u += 4) { B(u, G + 1.2, c + 2, 1.4, 1.1, 1, 0xc9ced3); B(u, G + 2.6, c + 2, 1.6, .6, 1.2, 0xb0b8c0); }
      B(a + 1.2, G + .9, c + 5.6, .8, 1.8, .6, 0xc9ced3); B(b - 1.2, G + .6, c + 5.6, .7, 1.2, .5, 0x6aa0d8); solid.push([a + .7, a + 1.7, c + 5.2, c + 6]);
      for (let u = a + 3; u < b - 3; u += 5.2) for (let v = c + 7.5; v < e - 3; v += 3.2) { B(u, G + .74, v, 3.6, .05, .9, 0xe8e6e0); for (const s of [-1, 1]) B(u + s * 1.6, G + .36, v, .08, .72, .7, 0x8d949b); for (let i = 0; i < 4; i++) for (const s of [-1, 1]) { const cx = u - 1.35 + i * .9, cz = v + s * .75; B(cx, G + .45, cz, .42, .05, .42, 0x8d949b); B(cx, G + .75, cz + s * .2, .42, .5, .04, 0x8d949b); B(cx, G + .22, cz, .04, .45, .04, 0x55595e); } solid.push([u - 1.9, u + 1.9, v - 1, v + 1]); }
      return; }
    if (/취사장/.test(n)) { for (let u = a + 3; u < b - 3; u += 6) { B(u, G + .45, mz - 2, 4.5, .9, 1.2, 0xc9ced3); B(u, G + .92, mz - 2, 4.6, .04, 1.3, 0xe0e4e8); const k = new T.Mesh(new T.CylinderGeometry(.7, .6, .9, 20), S({ color: 0xb0b8c0, metalness: .6, roughness: .3 })); k.position.set(u, G + 1.4, mz - 2); g.add(k); solid.push([u - 2.3, u + 2.3, mz - 2.7, mz - 1.3]); }
      for (let u = a + 2; u < b - 2; u += 3) B(u, G + 1, c + .5, 2.6, 2, .6, 0xc9ced3); solid.push([a, b, c, c + .9]); for (let u = a + 3; u < b - 3; u += 6) B(u, G + h - .6, mz - 2, 3, .6, 1.8, 0xb0b8c0); return; }
    if (/의무/.test(n)) { B(mx, G + .55, e - 2.5, 4, 1.1, .7, 0xe8e6e0); solid.push([mx - 2, mx + 2, e - 2.9, e - 2.1]);
      for (let u = a + 2; u < b - 2; u += 3.2) { B(u, G + .35, c + 1.3, .95, .55, 2, 0xf2f2ee); B(u, G + .66, c + 1.3, .9, .1, 1.9, 0xdfe9ef); B(u, G + .72, c + .5, .6, .12, .35, 0xffffff); B(u + 1.5, G + 1.3, c + 1.6, .03, 2.2, 2.6, 0xcfe0d6); solid.push([u - .5, u + .5, c + .2, c + 2.4]); }
      for (const s of [-1, 1]) B(s < 0 ? a + .05 : b - .05, G + 1.6, mz, .02, .9, 1.2, 0xffffff); return; }
    if (/PX|마트/.test(n)) { for (let v = c + 1.2; v < e - 4; v += 2.6) { B(mx - 2, G + .9, v, W - 8, 1.8, .7, 0xe8e6e0); for (const y of [.5, 1, 1.5]) for (let u = a + 3; u < b - 7; u += .5) B(u, G + y + .12, v, .4, .22, .5, [0xd8402f, 0x2f68b0, 0xe6c065, 0x3fa060, 0xf2f2ee][Math.floor(u * 2 + y * 3) % 5]); solid.push([a + 2, b - 6, v - .4, v + .4]); }
      for (let v = c + 1; v < e - 2; v += 1.5) { B(b - .5, G + 1, v, .8, 2, 1.3, 0xcfe3ee); solid.push([b - .9, b, v - .7, v + .7]); } B(b - 3, G + .5, e - 2, 2.4, 1, .8, 0x4a5246); solid.push([b - 4.2, b - 1.8, e - 2.4, e - 1.6]); return; }
    if (/위병/.test(n)) { B(mx, G + .55, e - 3, W - 8, 1.1, .8, 0x6c7479); B(mx, G + 1.12, e - 3, W - 7.8, .05, .95, 0x2b3036); solid.push([a + 4, b - 4, e - 3.4, e - 2.6]); for (let u = a + 5; u < b - 5; u += 2.2) { B(u, G + 1.4, e - 3.2, .8, .5, .05, 0x15181c); B(u, G + 1.42, e - 3.17, .74, .44, .02, 0x3f7fbf); }
      B(mx, G + 2.2, c + .06, W - 6, 1.6, .05, 0x15181c); for (let i = 0; i < 12; i++) B(a + 3.5 + (i % 6) * (W - 7) / 6 + .4, G + 1.75 + Math.floor(i / 6) * .8, c + .1, (W - 7) / 6 - .2, .7, .02, [0x3a6a8a, 0x4a7a5a][i % 2]);
      for (const s of [-1, 1]) { B(s < 0 ? a + .5 : b - .5, G + 1, mz, .8, 2, 3, 0x55595e); for (let i = 0; i < 6; i++) B(s < 0 ? a + .9 : b - .9, G + 1.1, mz - 1.2 + i * .48, .04, 1.4, .1, 0x1c1f22); solid.push([s < 0 ? a : b - .9, s < 0 ? a + .9 : b, mz - 1.5, mz + 1.5]); }
      for (let u = a + 4; u < b - 4; u += 2.4) { B(u, G + .45, c + 2.4, .5, .1, .5, 0x2c3a5c); } return; }
    if (/면회/.test(n)) { B(a + 3, G + .55, e - 2.2, 4, 1.1, .7, 0xd6c09a); solid.push([a + 1, a + 5, e - 2.6, e - 1.8]); for (let i = 0; i < 2; i++) { B(b - .6, G + .95, c + 1 + i * 1.1, .8, 1.9, 1, [0xd8402f, 0x2f68b0][i]); } solid.push([b - 1, b, c + .5, c + 2.7]);
      for (let u = a + 2.5; u < b - 2.5; u += 3.2) for (let v = c + 1.6; v < e - 3.4; v += 2.8) { B(u, G + .74, v, 1.4, .05, .9, 0xe8e6e0); B(u, G + .37, v, .1, .72, .1, 0x8d949b); for (const s of [-1, 1]) { B(u + s * .5, G + .45, v, .42, .05, .42, 0x4a5246); B(u + s * .5, G + .45, v + s * -0 + .0, .42, .05, .42, 0x4a5246); B(u + s * .95, G + .45, v, .42, .05, .42, 0x4a5246); B(u + s * 1.15, G + .75, v, .05, .5, .42, 0x4a5246); } solid.push([u - .75, u + .75, v - .5, v + .5]); }
      for (let u = a + 3; u < b - 3; u += 6) B(u, G + 1.8, c + .05, 2.4, 1.3, .04, 0x5d7387); return; }
    if (/교회|성당|법당|교육장|대기|회관|도서관/.test(n)) { B(mx, G + .3, c + 1.2, 4, .6, 1.6, 0x8a6a4a); B(mx, G + 1.1, c + 1.5, 1, 1, .6, 0x6b4a35); solid.push([mx - 2, mx + 2, c + .4, c + 2]);
      for (let v = c + 3.4; v < e - 2.2; v += 1.3) for (const s of [-1, 1]) { const cx = mx + s * (W / 4 + .6), L2 = W / 2 - 2.6; B(cx, G + .45, v, L2, .08, .45, 0x8a6a4a); B(cx, G + .75, v + .22, L2, .5, .06, 0x8a6a4a); B(cx, G + .22, v, L2 - .4, .44, .06, 0x6b4a35); solid.push([cx - L2 / 2, cx + L2 / 2, v - .25, v + .28]); } return; }
    // 사무실: 책상 줄, 상황판, 서류장, 태극기
    const rows = Math.max(1, Math.floor((Dp - 3) / 2.4)), cols = Math.max(1, Math.floor((W - 2) / 3.4));
    for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) { const dx = a + 1.7 + (W - 3.4) * (cols > 1 ? i / (cols - 1) : .5), dz = c + 1.1 + j * 2.4; if (dz > e - 2.6) continue; desk(dx, dz); }
    B(mx, G + 1.7, c + .05, Math.min(4, W - 2), 1.2, .04, 0xf6f6f2); B(a + .4, G + .9, e - 1.2, .7, 1.8, .5, 0x8d949b); solid.push([a, a + .8, e - 1.5, e - .9]); };
  // 간부·독신자 숙소: 속이 빈 벽돌 5층. 가운데 복도, 뒤 가운데 계단, 층마다 1인실(침대·책상·옷장)과 방문
  const apt = (x, z, name, n = 5, w = 30, d = 14) => {
    spot(name, x - w / 2, x + w / 2, z - d / 2, z + d / 2, x, z + d / 2 + 5);
    const fh = 3.4, t = .3, x0 = x - w / 2, x1 = x + w / 2, z0 = z - d / 2, z1 = z + d / 2, IN = 0xefede6, FLR = 0xcdc6b8, WT = 0xf4f1e8, BE = 0xc9a27a, BW = [], E = k => G + .02 + k * fh, r = fh / 2;
    const W = (a, b, c, e, y0, y1, col = IN) => { B((a + b) / 2, (y0 + y1) / 2, (c + e) / 2, b - a, y1 - y0, e - c, col); BW.push([a, b, c, e, y0, y1]); };
    const zb = z - 1.2, zf = z + 1.2, zL = zb - 1.3, zF0 = z0 + t + 1.2, ST = [[x - 2.3, x + 2.3]];
    const back = [[x0 + t, x - 8.6], [x - 8.6, x - 2.3], ST[0], [x + 2.3, x + 8.6], [x + 8.6, x1 - t]], front = [[x0 + t, x - 8.6], [x - 8.6, x - 2], [x - 2, x + 2], [x + 2, x + 8.6], [x + 8.6, x1 - t]];
    const winX = []; for (let wx = x0 + 2.2; wx < x1 - 1; wx += 3.6) if (Math.abs(wx - x) > 2.8) winX.push(wx);
    const wo = c => [c, 1.8, .95, 2.45, 1], opsF = k => [...winX.map(wo), ...(k ? [[x, 1.8, .95, 2.45, 1]] : [[x, 2.4, 0, 2.6, 0]])], opsB = () => winX.map(wo), opsS = () => [[z + 3.5, 1.6, .95, 2.45, 1], [z - 3.5, 1.6, .95, 2.45, 1]];
    for (let k = 0; k < n; k++) { const y0 = G + k * fh; holeWall('x', z1 - t / 2, x0, x1, y0, fh, t, IN, opsF(k)); holeWall('x', z0 + t / 2, x0, x1, y0, fh, t, IN, opsB()); for (const s of [-1, 1]) holeWall('z', s > 0 ? x1 - t / 2 : x0 + t / 2, z0 + t, z1 - t, y0, fh, t, IN, opsS());
      for (const [c, ww, a, b, gl] of opsF(k)) if (gl) frame('x', z1, 1, c, y0 + a, ww, b - a); for (const [c, ww, a, b] of opsB()) frame('x', z0, -1, c, y0 + a, ww, b - a); for (const s of [-1, 1]) for (const [c, ww, a, b] of opsS()) frame('z', s > 0 ? x1 : x0, s, c, y0 + a, ww, b - a);
      if (k) { B(x, y0 + 1.7, z1 + .5, 3.2, .08, 1, 0xd8d4c8); for (const s of [-1, 1]) B(x + s * 1.55, y0 + 2.2, z1 + .95, .05, 1, .05, 0x8d949b); B(x, y0 + 2.7, z1 + .95, 3.1, .05, .05, 0x8d949b); } }
    BW.push([x0, x1, z0, z0 + t, G, G + n * fh], [x0, x0 + t, z0, z1, G, G + n * fh], [x1 - t, x1, z0, z1, G, G + n * fh], [x0, x1, z1 - t, z1, G + fh, G + n * fh], [x0, x - 1.2, z1 - t, z1, G, G + fh], [x + 1.2, x1, z1 - t, z1, G, G + fh]);
    const hol = (ops, W0, flip, k) => ops.map(([c, ww, a, b]) => { const u = flip ? W0 - c : c; return [u - ww / 2, u + ww / 2, k * fh + a, k * fh + b]; });
    { const fr = [], bk = [], sd2 = []; for (let k = 0; k < n; k++) { fr.push(...hol(opsF(k).map(o => [o[0] - x0, ...o.slice(1)]), w, 0, k)); bk.push(...hol(opsB().map(o => [o[0] - x0, ...o.slice(1)]), w, 1, k)); sd2.push(...hol(opsS().map(o => [o[0] - z0, ...o.slice(1)]), d, 0, k)); }
      face(x, G + n * fh / 2, z1 + .02, w, n * fh, 0, 'AF' + n + w, fr); face(x, G + n * fh / 2, z0 - .02, w, n * fh, PI, 'AB' + n + w, bk); for (const s of [-1, 1]) face(x + s * (w / 2 + .02), G + n * fh / 2, z, d, n * fh, s * PI / 2, 'AS' + n + d, sd2); }
    for (let f = 1; f <= n; f++) for (const [zz, ww, dd] of [[z1 + .08, w + .1, .1], [z0 - .08, w + .1, .1]]) B(x, G + f * fh - .05, zz, ww, .22, dd, WT);
    // 현관: 유리 양짝문, 캐노피, 계단, 이름
    { const db = [x - 1.2, x + 1.2, z1 - t, z1, G, G + 2.6]; BW.push(db); adoor(x, z1 - t / 2, 'x', 2.4, -1, G, 2.55, 0x46606f, db); DP.push([x, z1 + 3.4, [0, 1]]); B(x, G + 2.9, z1 + 1.3, 4.2, .25, 2.6, 0x6c7479); for (const s of [-1, 1]) B(x + s * 1.9, G + 1.4, z1 + 2.4, .18, 2.8, .18, 0x8d949b); B(x, G + .1, z1 + 1.3, 4, .2, 2.4, 0xa8a59e); B(x - 1.5, G + 2.5, z1 + .2, .3, .2, .2, 0xfff4d0); }
    lbl(name, x, G + 3.5, z1 + .18, 0, 4, '#4a5246');
    // 바닥판·천장
    B(x, G + .02, z, w - .6, .04, d - .6, FLR); B(x, G + .045, z, w - .7, .01, 2.4, 0xb7b2a6);
    for (let k = 1; k <= n; k++) { const y = G + k * fh, pc = (a, b, c, e) => { B((a + b) / 2, y - .02, (c + e) / 2, b - a, .04, e - c, k < n ? FLR : WT); B((a + b) / 2, y - .14, (c + e) / 2, b - a, .2, e - c, 0xf2f2ee); };
      if (k == n) pc(x0 + t, x1 - t, z0 + t, z1 - t); else { pc(x0 + t, x1 - t, zL, z1 - t); pc(x0 + t, x - 2.3, z0 + t, zL); pc(x + 2.3, x1 - t, z0 + t, zL); } }
    // 계단
    { const [sa, sb] = ST[0], mid = x, run = (zL - zF0) / 11;
      for (let k = 0; k < n - 1; k++) { const y = E(k); B(mid, y + r - .1, (z0 + t + zF0) / 2, sb - sa, .2, zF0 - z0 - t, 0xbdbab2); W(mid - .08, mid + .08, zF0, zL, y - .02, y + fh - .02, 0xd9d6cc);
        for (let i = 0; i < 11; i++) { B((sa + mid) / 2, y + r * (i + 1) / 11 - .1, zL - (i + .5) * run, mid - sa - .1, .2, run, 0xbdbab2); B((mid + sb) / 2, y + r + r * (i + 1) / 11 - .1, zF0 + (i + .5) * run, sb - mid - .1, .2, run, 0xbdbab2); } }
      W(sa, sb, zL - .05, zL, E(n - 1), E(n - 1) + 1, 0x8d949b); }
    // 방: 복도 벽(방문), 칸막이, 침대·책상·옷장·냉장고
    for (let k = 0; k < n; k++) { const y0 = E(k) - .02, y1 = y0 + fh;
      for (const [list, zc, sd] of [[back, zb, -1], [front, zf, 1]]) { const c = sd < 0 ? z0 + t : zf + .075, e = sd < 0 ? zb - .075 : z1 - t;
        list.forEach(([a, b], i) => { if (i) W(a - .075, a + .075, sd < 0 ? z0 + t : zf, sd < 0 ? zb : z1 - t, y0, y1); if (sd < 0 && i == 2 || sd > 0 && i == 2) return; const m = (a + b) / 2;
          W(a, m - .55, zc - .075, zc + .075, y0, y1); W(m + .55, b, zc - .075, zc + .075, y0, y1); B(m, y0 + 2.3 + (fh - 2.3) / 2, zc, 1.1, fh - 2.3, .15, IN); { const box = [m - .55, m + .55, zc - .07, zc + .07, y0, y0 + 2.3]; BW.push(box); RD2.push({ hx: m - .55, z: zc, y: y0, sd, o: 0, box, y0b: y0 }); }
          const yy = E(k), ext = sd > 0 ? e : c, aa = a + .1, bb = b - .1; B(aa + .55, yy + .25, ext - sd * 1.15, 1, .45, 2.05, 0x8a6a4a); B(aa + .55, yy + .5, ext - sd * 1.15, .95, .14, 2, 0xe8e6dc); B(aa + .55, yy + .6, ext - sd * 1.15 + sd * .75, .7, .12, .35, 0xffffff); B(aa + .55, yy + .58, ext - sd * 1.35, .97, .08, 1.3, 0x4b5533); BW.push([aa, aa + 1.1, Math.min(ext, ext - sd * 2.2), Math.max(ext, ext - sd * 2.2), yy, yy + 1]);
          B(bb - .35, yy + .38, ext - sd * 1.1, .7, .76, 1.4, 0x9a8466); B(bb - .5, yy + 1, ext - sd * 1.1, .04, .38, .56, 0x15181c); B(bb - 1, yy + .46, ext - sd * 1.1, .48, .1, .48, 0x2c3a5c); BW.push([bb - .7, bb, Math.min(ext, ext - sd * 1.9), Math.max(ext, ext - sd * 1.9), yy, yy + .8]);
          B(bb - .3, yy + 1, (c + e) / 2 + (sd > 0 ? -1 : 1) * ((e - c) / 2 - .5), .6, 2, .9, 0xe8e6e0); B(aa + .35, yy + .45, (c + e) / 2 + (sd > 0 ? -1 : 1) * ((e - c) / 2 - .5), .55, .9, .55, 0xf4f4f2); B((a + b) / 2, yy + fh - .26, (c + e) / 2, 1.2, .05, .3, 0xffffff);
          if (!k) lbl(name.slice(0, 2) + (k + 1) + '0' + (i + 1 + (sd > 0 ? 5 : 0)), m, y0 + 2.7, zc + (sd > 0 ? -.1 : .1), sd > 0 ? PI : 0, .9, '#4a5246'); }); }
      for (let u = x0 + 3; u < x1 - 2; u += 6) B(u, E(k) + fh - .26, z, 1.2, .05, .3, 0xffffff); }
    B(x, G + n * fh + .2, z, w + 1.2, .4, d + 1.2, WT); hip(x, G + n * fh + .4, z, w + 1.2, d + 1.2, 2.4, 0x4a4f55); for (const px of [x0 + .4, x1 - .4]) for (const s of [-1, 1]) B(px, G + n * fh / 2, (s > 0 ? z1 : z0) + s * .2, .14, n * fh, .14, 0xd9d6cc);
    D(x, -1.588, z, w + 14, .02, d + 16, 0xb7b7b1); solid.push([x0, x1, z0, z1]); BAR.push({ x0, x1, z0, z1, BW, n, fh, E, ST, zL, zF0, r }); };
  const small = (x, z, w, d, name, fl = 4) => { at(z + d / 2); const h = fl * 3.4 + .4; blk(x - w / 2, x + w / 2, z - d / 2, z + d / 2, h, 0xc07a52); hip(x, G + h, z, w + 1, d + 1, 2.2, 0x4a4f55); wins(x - w / 2, x + w / 2, z + d / 2, 1, fl, 3.4, G, 3.6, 1.8, 1.3); wins(x - w / 2, x + w / 2, z - d / 2, -1, fl, 3.4, G, 3.6, 1.8, 1.3); for (const t of [-1, 1]) winsZ(z - d / 2, z + d / 2, x + t * w / 2, t, fl, 3.4, G, 3.6, 1.8, 1.3); D(x, -1.588, z, w + 14, .02, d + 14, 0xb7b7b1); B(x, G + 1.3, z + d / 2 + .06, 1.8, 2.6, .08, 0x3a2a20); if (name) lbl(name, x, G + h - .9 + OY, z + d / 2 + .1, 0, Math.min(5, w * .5)); flat(); };
  for (const [x, z, n] of COY) pnl(x, z, 17, 8, n, { doors: 1, h: 3.6 });
  // 대대 본부: 생활관 앞(앞줄)·뒤 도로 건너(뒷줄)
  for (const [x, z, n] of [[-300, -181, '1대대 본부'], [-205, -181, '2대대 본부'], [-80, -181, '3대대 본부'], [-300, -298, '본부근무대 본부'], [-80, -298, '수송대대 본부'], [90, -298, '통신대대 본부'], [285, -298, '의무대대 본부']]) pnl(x, z, 34, 10, n, { doors: 2 });
  // 지원 시설: 단층 판넬 건물들
  for (const [x, z, w, d, n] of [[-330, -45, 30, 10, '피복 창고'], [-285, -45, 30, 10, '군수 창고'], [-240, -45, 30, 10, '장비 창고'], [-195, -45, 26, 10, '공병 자재 창고'],
    [-330, -72, 30, 10, '화생방 장비고'], [-285, -72, 30, 10, '차량 부품 창고'], [-240, -72, 30, 10, '보급 수송 창고'], [-195, -72, 26, 10, '탄약 정비실'],
    [-330, 12, 30, 10, '예비군 교육장'], [-285, 12, 30, 10, '사격 통제실'], [-240, 12, 30, 10, '교육 대기실'], [-195, 12, 26, 10, '전투 장비 창고'],
    [-118, -40, 30, 11, '군인 교회'], [-118, -8, 30, 11, '군 성당'], [-118, 24, 30, 11, '호국 법당'], [-118, 56, 30, 11, '사단 복지회관'], [-118, 90, 30, 11, '충성마트(PX)'],
    [122, 25, 30, 11, '국방 AI 관제소'], [165, 25, 30, 11, '드론 운용대'], [122, 60, 30, 11, '드론 격납고'], [165, 60, 30, 11, '무인 차량 정비소'], [122, 95, 30, 11, '사이버 작전실'], [165, 95, 30, 11, '위성 통신소'],
    [240, -78, 26, 10, '통신 자재 창고'], [330, -78, 30, 10, '정보통신 장비고'], [330, 25, 30, 9, '유류 보급소'], [250, 140, 26, 10, '소방대'], [330, 140, 30, 10, '화학 물자 창고']]) pnl(x, z, w, d, n, { doors: w > 28 ? 2 : 1 });
  pnl(-205, -250, 60, 24, '병사 식당', { h: 5, doors: 3, wc: 0xe3d3b4, rf: 0x4a4f55, lc: '#4a3020' }); for (let u = -225; u <= -185; u += 10) { B(u, G + 6.4, -258, 2, 1.2, 2, 0xb0b8c0); B(u, G + 7.2, -258, 1.2, .5, 1.2, 0x8d949b); }
  pnl(-84, 322, 28, 12, '면회실', { h: 4.2, doors: 2, wc: 0xe3d3b4, rf: 0x4a4f55, lc: '#4a3020' }); pnl(-152, 322, 30, 13, '위병소 (부대 위병 본부)', { h: 4.6, doors: 2, wc: 0xe0ddd4, rf: 0x4a4f55, lc: '#1f262c', kind: '위병' });
 apt(-25, -172, '간부 숙소', 5); apt(40, -172, '독신자 숙소', 5);
  pnl(-300, 160, 30, 10, '정비 사무실', { doors: 1 }); pnl(-200, 60, 24, 9, '체육 창고', { doors: 1 }); pnl(330, -110, 36, 12, '보급 창고'); pnl(250, 40, 24, 9, '유류 관리실', { doors: 1 });

  // ---------- 실내 체육관: 둥근 강판 지붕, 회색 판넬 외벽, 유리 정면·돌출 캐노피·넓은 계단, 안은 농구·배구·배드민턴 코트 ----------
  { const X = 150, Z = -54, W = 56, Dd = 70, H = 16, R0 = 6, xa = X - W / 2, xb = X + W / 2, za = Z - Dd / 2, zb = Z + Dd / 2, GP = 0xc9cccb, DG = 0x5b6168, TH = .3;
    spot('실내 체육관', xa, xb, za, zb, X, zb + 6); MINI.push([xa - 1, xb + 1, za - 1, zb + 7]);
    const arc = u => H + R0 * (1 - (2 * u / W) ** 2); // 지붕 높이 (u = x - X)
    // 판넬 줄눈 질감
    const pc = document.createElement('canvas'); pc.width = 128; pc.height = 128; { const k = pc.getContext('2d'); k.fillStyle = '#cfd2d1'; k.fillRect(0, 0, 128, 128); k.fillStyle = '#b4b8b8'; k.fillRect(0, 0, 3, 128); k.fillRect(0, 0, 128, 2); k.fillStyle = 'rgba(255,255,255,.12)'; k.fillRect(60, 0, 3, 128); }
    const ptx = (rx, ry) => { const t = new T.CanvasTexture(pc); t.colorSpace = T.SRGBColorSpace; t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(rx, ry); return t; };
    // 벽: 뒤·옆은 통, 앞은 가운데 유리 출입구(8m)
    blk(xa, xb, za, za + TH, H, GP); blk(xa, xa + TH, za, zb, H, GP); blk(xb - TH, xb, za, zb, H, GP); blk(xa, X - 4, zb - TH, zb, H, GP); blk(X + 4, xb, zb - TH, zb, H, GP); B(X, G + 3.2 + (H - 3.2) / 2, zb - TH / 2, 8, H - 3.2, TH, GP);
    for (const s of [-1, 1]) { const m = mesh(new T.PlaneGeometry(Dd, H), 0xffffff, X + s * (W / 2 + .02), G + H / 2, Z, { map: ptx(Dd / 3, H / 3), roughness: .8 }); m.rotation.y = s * PI / 2; }
    { const m = mesh(new T.PlaneGeometry(W, H), 0xffffff, X, G + H / 2, za - .02, { map: ptx(W / 3, H / 3), roughness: .8 }); m.rotation.y = PI; }
    // 앞·뒤 박공(아치) 면
    for (const s of [-1, 1]) { const sh = new T.Shape(); sh.moveTo(-W / 2, 0); for (let i = 0; i <= 24; i++) { const u = -W / 2 + W * i / 24; sh.lineTo(u, arc(u) - H); } sh.lineTo(W / 2, 0); const m = mesh(new T.ShapeGeometry(sh), 0xffffff, X, G + H, s > 0 ? zb + .01 : za - .01, { map: ptx(.33, .33), side: T.DoubleSide, roughness: .8 }); m.material.map.repeat.set(1 / 3, 1 / 3); }
    // 둥근 지붕: 원호를 따라 늘인 판 (앞뒤로 조금 튀어나옴)
    { const N = 28, v = [], ix = []; for (let i = 0; i <= N; i++) { const u = -W / 2 - .6 + (W + 1.2) * i / N, y = arc(Math.max(-W / 2, Math.min(W / 2, u))) - (Math.abs(u) > W / 2 ? .3 : 0); v.push(u, y, -Dd / 2 - .8, u, y, Dd / 2 + .8); if (i) { const k = 2 * i; ix.push(k - 2, k - 1, k, k - 1, k + 1, k); } }
      const geo = new T.BufferGeometry(); geo.setAttribute('position', new T.Float32BufferAttribute(v, 3)); geo.setIndex(ix); geo.computeVertexNormals(); mesh(geo, 0x8f979e, X, G, Z, { side: T.DoubleSide, roughness: .4, metalness: .55 });
      for (let i = 0; i <= 40; i++) { const u = -W / 2 + W * i / 40; B(X + u, G + arc(u) + .06, Z, .06, .06, Dd + 1.6, 0x7b838a); }
      for (const s of [-1, 1]) { B(X + s * (W / 2 + .5), G + H + .1, Z, .3, .25, Dd + 1.6, 0xa9b0b5); for (const zz of [za + .4, Z, zb - .4]) B(X + s * (W / 2 + .45), G + H / 2, zz, .16, H, .16, 0xa9b0b5); } }
    // 옆면: 기둥과 위아래 두 줄 높은 창, 짙은 회색 띠
    for (const s of [-1, 1]) for (let t = 2; t < Dd; t += 4) { const zz = za + t, xx = X + s * (W / 2 + .05); B(xx + s * .15, G + H / 2, zz - 2, .3, H, .6, 0xd8dbda); for (const [y, hh] of [[2.6, 2.2], [6.8, 2.4], [11.2, 2.4]]) { B(xx, G + y, zz, .08, hh + .15, 2.9, 0xe9ebea); B(xx + s * .03, G + y, zz, .05, hh, 2.7, 0x35506b); B(xx - s * (TH + .1), G + y, zz, .03, hh, 2.7, 0x9cc5ee); } B(xx, G + 4.6, zz, .07, 1.4, 3.4, DG); }
    // 정면: 유리 커튼월, 짙은 회색 돌출 캐노피, 기둥, '체육관' 글자와 부대 마크, 넓은 계단과 난간
    for (const s of [-1, 1]) { B(X + s * 11, G + H / 2, zb + .35, 1.6, H, .7, 0xd8dbda); B(X + s * 17, G + 5.5, zb + .05, 6, 6, .06, 0x35506b); for (let i = 0; i < 4; i++) B(X + s * (14.2 + i * 1.9), G + 5.5, zb + .09, .08, 6, .06, 0xb4b8b8); B(X + s * 17, G + 5.5, zb - TH - .05, 6, 6, .03, 0x9cc5ee); }
    B(X, G + 6.2, zb + .05, 18, 3.6, .06, 0x35506b); for (let i = -4; i <= 4; i++) B(X + i * 2, G + 6.2, zb + .09, .08, 3.6, .06, 0xb4b8b8); B(X, G + 6.2, zb - TH - .05, 18, 3.6, .03, 0x9cc5ee);
    B(X, G + 4.1, zb + 2.6, 22, 1.1, 5.2, DG); B(X, G + 3.52, zb + 2.6, 21.6, .06, 5, 0xe8e8e4); for (const s of [-1, 1]) B(X + s * 10, G + 1.8, zb + 4.8, .5, 3.6, .5, 0xd8dbda);
    { const db = [X - 1.7, X + 1.7, zb - .3, zb]; solid.push([X - 4, X - 1.7, zb - .3, zb], [X + 1.7, X + 4, zb - .3, zb], db); adoor(X, zb - .15, 'x', 3.4, -1, G, 3, 0x46606f, db); DP.push([X, zb + 6, [0, 1]]); } for (let i = -3; i <= 3; i++) if (Math.abs(i) > 1) { B(X + i * 1.15, G + 1.6, zb + .06, 1.05, 3.1, .05, 0x35506b); B(X + i * 1.15, G + 1.6, zb + .1, .05, 3.1, .05, 0xb4b8b8); }
    for (let i = 0; i < 4; i++) B(X, G + .06 + i * .04, zb + 1.2 + (3 - i) * .9, 20 - i * .4, .12, .9, 0xc2bfb8); for (const s of [-1, 1]) B(X + s * 4.2, G + .55, zb + 2.6, .05, .9, 4.6, 0xb4b8b8);
    lbl('체 육 관', X, G + 16.6, zb + .1, 0, 7, '#cfd2d1', '#2b3036');
    { const c = document.createElement('canvas'); c.width = c.height = 128; const k = c.getContext('2d'); k.fillStyle = '#c9a94a'; k.beginPath(); k.arc(64, 64, 60, 0, 7); k.fill(); k.fillStyle = '#5a4a1c'; k.beginPath(); k.arc(64, 64, 50, 0, 7); k.fill(); k.fillStyle = '#e6c065'; k.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 16 : 40, a = -PI / 2 + i * PI / 5; k.lineTo(64 + r * Math.cos(a), 64 + r * Math.sin(a)); } k.fill();
      const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; const m = new T.Mesh(new T.CircleGeometry(1.5, 32), new T.MeshStandardMaterial({ map: t, metalness: .5, roughness: .35 })); m.position.set(X, G + 20, zb + .08); g.add(m); }
    for (const s of [-1, 1]) for (const zz of [zb + 8]) { B(X + s * 14, G + 2.5, zz, .12, 5, .12, 0x55595e); B(X + s * 14 - s * .5, G + 5, zz, 1, .12, .3, 0x55595e); }
    for (let i = 0; i < 12; i++) B(X - 20 + i * 3.6 + (Math.abs(i - 5.5) < 3 ? 99 : 0), G + .4, zb + 1, 2.4, .8, 1, 0x4f7a3a);
    D(X, -1.586, Z + 6, W + 16, .02, Dd + 24, 0xb7b7b1);
    // 안: 나무 바닥에 코트 선(농구·배구·배드민턴), 골대, 접이식 관람석, 전광판, 강철 트러스, LED 조명, 비상구, 장비 보관대
    { const c = document.createElement('canvas'); c.width = 1024; c.height = 768; const k = c.getContext('2d'); const sx = 1024 / (W - .6), sz = 768 / (Dd - .6), P2 = (u, v) => [(u + (W - .6) / 2) * sx, (v + (Dd - .6) / 2) * sz];
      for (let i = 0; i < 64; i++) { k.fillStyle = `hsl(32,${45 + (i * 7) % 10}%,${54 + (i * 13) % 8}%)`; k.fillRect(i * 16, 0, 16, 768); } k.strokeStyle = 'rgba(80,50,20,.25)'; k.lineWidth = 1; for (let y = 0; y < 768; y += 64) for (let i = 0; i < 64; i++) { k.beginPath(); k.moveTo(i * 16, y + (i % 4) * 16); k.lineTo(i * 16 + 16, y + (i % 4) * 16); k.stroke(); }
      const rect = (u0, v0, u1, v1, col, lw = 4) => { const [a, b] = P2(u0, v0), [cc, d] = P2(u1, v1); k.strokeStyle = col; k.lineWidth = lw; k.strokeRect(a, b, cc - a, d - b); }, line = (u0, v0, u1, v1, col, lw = 4) => { const [a, b] = P2(u0, v0), [cc, d] = P2(u1, v1); k.strokeStyle = col; k.lineWidth = lw; k.beginPath(); k.moveTo(a, b); k.lineTo(cc, d); k.stroke(); };
      rect(-14, -7.5, 14, 7.5, '#ffffff', 5); line(0, -7.5, 0, 7.5, '#ffffff', 5); { const [a, b] = P2(0, 0); k.beginPath(); k.arc(a, b, 1.8 * sx, 0, 7); k.stroke(); }
      for (const s of [-1, 1]) { const [a, b] = P2(s * 14, 0); k.fillStyle = 'rgba(180,60,40,.55)'; k.fillRect(s < 0 ? a : a - 5.8 * sx, b - 2.45 * sz, 5.8 * sx, 4.9 * sz); k.beginPath(); k.arc(a - s * 5.8 * sx, b, 1.8 * sx, 0, 7); k.stroke(); k.beginPath(); k.arc(a, b, 6.75 * sx, s < 0 ? -PI / 2 : PI / 2, s < 0 ? PI / 2 : 3 * PI / 2); k.stroke(); }
      rect(-9, -4.5, 9, 4.5, '#f2d24a', 3); line(0, -4.5, 0, 4.5, '#f2d24a', 3); for (const s of [-1, 1]) line(s * 3, -4.5, s * 3, 4.5, '#f2d24a', 3);
      for (const s of [-1, 1]) { rect(s * 8.2 - 3.05, 8.6 - 6.7 / 2 - 2, s * 8.2 + 3.05, 8.6 + 6.7 / 2 - 2, '#3a8fd8', 2); }
      const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; const m = new T.Mesh(new T.PlaneGeometry(W - .6, Dd - .6), S({ map: t, roughness: .35 })); m.rotation.x = -PI / 2; m.position.set(X, G + .07, Z); m.receiveShadow = true; g.add(m); }
    for (const s of [-1, 1]) { B(X + s * 15.6, G + .3, Z, 1.6, .6, 1.6, 0x2f68b0); B(X + s * 15.4, G + 2, Z, .25, 3.4, .25, 0x2f68b0); B(X + s * 14.1, G + 3.6, Z, 2.6, .2, .2, 0x2f68b0); B(X + s * 12.85, G + 3.55, Z, .06, 1.05, 1.8, 0xf6f6f6); B(X + s * 12.55, G + 3.05, Z, .45, .03, .45, 0xe05a1a); solid.push([X + s * 15.6 - .8, X + s * 15.6 + .8, Z - .8, Z + .8]); }
    for (const s of [-1, 1]) B(X + s * 9, G + 1.2, Z, .1, 2.4, .1, 0x8d949b);
    // 관람석 1,000석: 뒤쪽 10단 x 100석 (계단식, 등받이 의자)
    // 관람석 1,080석: 양옆 6단 x 90석 (계단식, 등받이 의자). 로비 벽(zb-8)과 무대(za+9) 사이
    { const z0s = za + 10, z1s = zb - 9.5, N = 90; for (const s of [-1, 1]) { for (let i = 0; i < 6; i++) { const hh = .45 * (i + 1), xx = X + s * (W / 2 - .3 - 4.6 + .4 + i * .75); B(xx, G + hh / 2, (z0s + z1s) / 2, .75, hh, z1s - z0s, 0x8d949b); B(xx - s * .37, G + hh + .005, (z0s + z1s) / 2, .03, .01, z1s - z0s, 0xe6c065);
        for (let j = 0; j < N; j++) { const zz = z0s + (z1s - z0s) * (j + .5) / N, c = [0x2f68b0, 0xd8402f][(i + (j > N / 2 ? 1 : 0)) & 1]; B(xx - s * .05, G + hh + .07, zz, .42, .1, .44, c); B(xx + s * .22, G + hh + .3, zz, .05, .42, .44, c); } }
      for (const zz of [z0s - .5, (z0s + z1s) / 2, z1s + .5]) for (let i = 0; i < 6; i++) B(X + s * (W / 2 - .3 - 4.6 + .4 + i * .75), G + .45 * (i + 1) / 2, zz, .75, .45 * (i + 1) - .2, 1.1, 0xb4b8b8);
      solid.push([s < 0 ? xa : xb - 4.9, s < 0 ? xa + 4.9 : xb, z0s - 1, z1s + 1]); } }
    // 무대(사열대): 뒤쪽 벽 앞, 계단·연설대·태극기·부대기·붉은 휘장
    { const sz = za + 4.5; B(X, G + .6, sz, 26, 1.2, 8, 0x8a6a4a); B(X, G + 1.22, sz, 26.2, .04, 8.2, 0x6b2a2a); B(X, G + .6, sz + 4.02, 26, 1.2, .05, 0x5b4030); solid.push([X - 13, X + 13, sz - 4, sz + 4]);
      for (let i = 0; i < 4; i++) for (const s of [-1, 1]) B(X + s * 10, G + .15 + i * .3, sz + 4.3 + (3 - i) * .35, 3, .3, .35, 0xb0a08a);
      B(X, G + 6, za + .5, 30, 9.6, .12, 0x7a1f24); for (let i = 0; i < 30; i++) B(X - 14.5 + i, G + 6, za + .58, .3, 9.6, .05, 0x6b1a1f); B(X, G + 10.6, za + .7, 30, .7, .2, 0xe6c065);
      lbl('육군 제13사단', X, G + 8.4, za + .65, 0, 10, '#7a1f24', '#e6c065');
      B(X, G + 1.75, sz + 2.2, 1.1, 1.1, .6, 0x4a3020); B(X, G + 2.32, sz + 2.35, 1.2, .06, .7, 0x5c3f2d);
      for (const [s, kd] of [[-1, 'tg'], [1, 'unit']]) { B(X + s * 8, G + 3.2, sz - 1, .08, 4, .08, 0xc9a94a); const f = wavingFlag(kd, 1.8, 1.2); f.position.set(X + s * 8 + .05, G + 4.4, sz - 1); g.add(f); WAVE.push(f); } }
    // 전광판(옆벽), 장비 보관대, 비상구(뒤쪽 양 모서리)
    B(xa + .45, G + 9, Z, .3, 2, 6, 0x15181c); B(xa + .62, G + 9.1, Z - 1.5, .02, .8, 2, 0xd8402f); B(xa + .62, G + 9.1, Z + 1.5, .02, .8, 2, 0xe6c065); B(xa + .62, G + 9.1, Z, .02, .6, .7, 0x3fbf7f);
    for (let i = 0; i < 3; i++) { const sx = X - 20 + i * 1.6; B(sx, G + .6, zb - 10.5, 1.2, 1.2, .8, 0x6c7479); for (let j = 0; j < 4; j++) { const b = new T.Mesh(new T.SphereGeometry(.12, 10, 8), S({ color: [0xe05a1a, 0xffffff, 0xf2d24a][i] })); b.position.set(sx - .4 + j * .27, G + 1.32, zb - 10.5); g.add(b); } } solid.push([X - 21, X - 15.5, zb - 11, zb - 10]);
    for (const s of [-1, 1]) { B(X + s * (W / 2 - 2), G + 1.1, za + .2, 1.6, 2.2, .1, 0x8a6a4a); B(X + s * (W / 2 - 2), G + 2.5, za + .25, .7, .3, .06, 0x2fa060); }
    // 로비: 정면 유리문 안쪽 8m, 안쪽 벽에 문 3개, 안내 데스크·트로피장·의자
    { const lz = zb - 8; holeWall('x', lz, xa + .3, xb - .3, G, 4.6, .25, 0xe9ebea, [[X - 9, 2, 0, 2.4, 0], [X, 3, 0, 2.6, 0], [X + 9, 2, 0, 2.4, 0], [X - 4.5, 2.4, 1, 2.6, 1], [X + 4.5, 2.4, 1, 2.6, 1]]); { let px = xa; for (const [c, ww] of [[X - 9, 2], [X, 3], [X + 9, 2]]) { solid.push([px, c - ww / 2, lz - .12, lz + .12]); const db = [c - ww / 2, c + ww / 2, lz - .12, lz + .12]; solid.push(db); adoor(c, lz, 'x', ww, -1, G, 2.35, 0x9aa1a6, db); px = c + ww / 2; } solid.push([px, xb, lz - .12, lz + .12]); }
      for (const [c, ww] of [[X - 9, 2], [X, 3], [X + 9, 2]]) { for (const s of [-1, 1]) B(c + s * (ww / 2 + .05), G + 1.25, lz, .1, 2.5, .3, 0x8d949b); B(c, G + 2.55, lz, ww + .2, .1, .3, 0x8d949b); B(c - ww / 2 + .1, G + 1.2, lz + .5, .05, 2.3, 1, GW); }
      B(X, G + 4.65, (lz + zb) / 2, W - .6, .1, 8, 0xf4f4f0); for (let u = -20; u <= 20; u += 6) B(X + u, G + 4.58, (lz + zb) / 2, 1.2, .04, 1.2, 0xffffff); B(X, G + .07, (lz + zb) / 2, W - .6, .02, 7.6, 0xd8d4cc);
      B(X + 14, G + .55, lz + 3, 4, 1.1, .8, 0xd6c09a); B(X + 14, G + 1.12, lz + 3, 4.2, .05, .95, 0x4a3020); solid.push([X + 12, X + 16, lz + 2.6, lz + 3.4]);
      B(X - 15, G + 1.1, lz + .5, 5, 2.2, .6, 0x4a3020); B(X - 15, G + 1.2, lz + .82, 4.6, 1.8, .03, GW); for (let i = 0; i < 6; i++) { const c = new T.Mesh(new T.CylinderGeometry(.08, .14, .4, 10), S({ color: 0xc9a94a, metalness: .6, roughness: .3 })); c.position.set(X - 17 + i * .8, G + 1.1 + (i % 2) * .7, lz + .5); g.add(c); } solid.push([X - 17.5, X - 12.5, lz + .1, lz + .9]);
      for (const s of [-1, 1]) { B(X + s * 6, G + .45, zb - 2.5, 3, .1, .5, 0x2f68b0); for (const q of [-1, 1]) B(X + s * 6 + q * 1.3, G + .22, zb - 2.5, .06, .44, .4, 0x8d949b); } lbl('체육관 로비', X, G + 3.6, lz + .14, 0, 3, '#2b3036'); } }
  // ---------- 4. 수송중대 정비고 (흰 샌드위치 패널, 회색 골강판 박공지붕, 정비 셔터 3개, 양쪽 부속동) ----------
  { const X = -270, Z = 200, w = 84, d = 36, h = 11, rh = 4.5, WP = 0xeef0ee, RF = 0xa3adb5;
    const sc = document.createElement('canvas'); sc.width = 64; sc.height = 8; const k2 = sc.getContext('2d'); k2.fillStyle = '#fff'; k2.fillRect(0, 0, 64, 8); k2.fillStyle = '#8f969c'; for (let i = 0; i < 64; i += 16) k2.fillRect(i, 0, 3, 8);
    const tex = (r, rot = 0) => { const t = new T.CanvasTexture(sc); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(r, 1); t.center.set(.5, .5); t.rotation = rot; return t; };
    const gable = (x, y, z, w, d, rh) => { const a = Math.atan2(rh, d / 2), L = Math.hypot(rh, d / 2) + .8; for (const s of [-1, 1]) { const m = mesh(BOX, RF, x, y + rh / 2, z + s * d / 4, { map: tex(w / 4), roughness: .45, metalness: .5 }); m.scale.set(w + 1, .14, L); m.rotation.x = s * a; }
      const v = []; for (const s of [-1, 1]) v.push(s * w / 2, 0, -d / 2, s * w / 2, 0, d / 2, s * w / 2, rh, 0); const geo = new T.BufferGeometry(); geo.setAttribute('position', new T.Float32BufferAttribute(v, 3)); geo.computeVertexNormals(); mesh(geo, WP, x, y, z, { side: T.DoubleSide }); };
    const ribs = (x0, x1, z0, z1, hh) => { const X = x1 - x0 > z1 - z0, L = X ? x1 - x0 : z1 - z0; for (let t = .6; t < L; t += 1.2) B(X ? x0 + t : x0, G + hh / 2, X ? z0 : z0 + t, X ? .07 : .12, hh, X ? .12 : .07, 0xd7dbd9); };
    // 속이 빈 정비고: 앞면 셔터 3개(다가가면 말려 올라감), 안에 정비 피트·리프트·작업대
    blk(X - w / 2, X + w / 2, Z - d / 2, Z - d / 2 + .3, h, WP); blk(X - w / 2, X - w / 2 + .3, Z - d / 2, Z + d / 2, h, WP); blk(X + w / 2 - .3, X + w / 2, Z - d / 2, Z + d / 2, h, WP); gable(X, G + h, Z, w, d, rh);
    { let px = X - w / 2; for (const dx of [-26, 0, 26]) { blk(px, X + dx - 7, Z + d / 2 - .3, Z + d / 2, h, WP); B(X + dx, G + 8 + (h - 8) / 2, Z + d / 2 - .15, 14, h - 8, .3, WP); px = X + dx + 7; } blk(px, X + w / 2, Z + d / 2 - .3, Z + d / 2, h, WP); }
    ribs(X - w / 2, X + w / 2, Z - d / 2 - .02, Z - d / 2 - .02, h); ribs(X - w / 2 - .02, X - w / 2 - .02, Z - d / 2, Z + d / 2, h); ribs(X + w / 2 + .02, X + w / 2 + .02, Z - d / 2, Z + d / 2, h);
    for (const dx of [-26, 0, 26]) { const m = mesh(BOX, 0xe4e6e6, X + dx, G + 4, Z + d / 2 + .02, { map: tex(14, PI / 2), roughness: .5, metalness: .4 }); m.scale.set(14, 8, .12); const box = [X + dx - 7, X + dx + 7, Z + d / 2 - .2, Z + d / 2 + .2]; solid.push(box); SHUT.push({ m, box, o: 0, x: X + dx, z: Z + d / 2, b0: [...box] });
      B(X + dx, G + 8.35, Z + d / 2 + .35, 14.6, .7, .7, 0xc3c8cb); for (const s of [-1, 1]) B(X + dx + s * 7.15, G + 4, Z + d / 2 + .12, .3, 8, .3, 0xc3c8cb); B(X + dx + 7.8, G + 1.3, Z + d / 2 + .1, .3, .45, .12, 0xe6c065); for (let i = 0; i < 5; i++) B(X + dx - 3.2 + i * 1.6, G + 6.8, Z + d / 2 + .1, .9, .3, .03, 0x35506b); }
    for (const dx of [-39, -13, 13, 39]) B(X + dx, G + 4.5, Z + d / 2 + .3, dx % 39 ? 6 : 4, 9, .5, WP);
    B(X, G + 9.4, Z + d / 2 + 1.8, w - 2, .18, 3.6, RF); for (const dx of [-39, 39]) B(X + dx, G + 4.7, Z + d / 2 + 3.4, .18, 9.4, .18, 0x8d949b);
    for (const dx of [-20, 0, 20]) { const c = new T.Mesh(new T.CylinderGeometry(.5, .6, 1, 14), S({ color: 0xd8dcdf, metalness: .5 })); c.position.set(X + dx, G + h + rh + .3, Z); g.add(c); }
    for (const dx of [-36, 36]) { B(X + dx, G + h - 1.5, Z - d / 2 - .4, 1.6, 1.6, .6, 0xb4b8bb); B(X + dx, G + h - 1.5, Z - d / 2 - .72, 1.2, 1.2, .04, 0x55595e); }
    // 안
    B(X, G + .03, Z, w - .6, .06, d - .6, 0xb6b4ae); for (let u = -36; u <= 36; u += 6) for (const q of [-.25, .25]) B(X + u, G + h - .3, Z + q * d, .5, .12, 2.4, 0xffffff);
    for (const dx of [-26, 0, 26]) { B(X + dx, G + .065, Z + 2, 1.4, .01, 9, 0x3a3a38); for (const s of [-1, 1]) B(X + dx + s * .75, G + .07, Z + 2, .08, .01, 9, 0xe6c065); }
    for (const dx of [-13, 13]) { for (const s of [-1, 1]) { B(X + dx + s * 2, G + 2, Z - 2, .35, 4, .35, 0x2f68b0); B(X + dx + s * 2, G + .5, Z - 2 + 1.5, .15, .1, 3, 0xd8402f); } solid.push([X + dx - 2.2, X + dx - 1.8, Z - 2.2, Z - 1.8], [X + dx + 1.8, X + dx + 2.2, Z - 2.2, Z - 1.8]); }
    for (let u = -38; u <= 38; u += 4) { B(X + u, G + .45, Z - d / 2 + .9, 3.4, .9, 1, 0x6c7479); B(X + u, G + .92, Z - d / 2 + .9, 3.5, .05, 1.1, 0x8a6a4a); B(X + u, G + 1.9, Z - d / 2 + .4, 3.2, 1.6, .05, 0x55595e); for (let i = 0; i < 6; i++) B(X + u - 1.2 + i * .5, G + 1.9, Z - d / 2 + .45, .06, .5, .04, 0xd8402f); }
    solid.push([X - w / 2, X + w / 2, Z - d / 2, Z - d / 2 + 1.5]);
    for (let i = 0; i < 8; i++) { const c = new T.Mesh(new T.CylinderGeometry(.3, .3, .9, 12), S({ color: [0x2f68b0, 0xd8402f, 0x4b5320][i % 3], roughness: .6 })); c.position.set(X + w / 2 - 1.2 - (i % 2) * .7, G + .45, Z - 6 + Math.floor(i / 2) * .7); g.add(c); } solid.push([X + w / 2 - 2, X + w / 2, Z - 6.4, Z - 3.4]);
    for (let i = 0; i < 10; i++) { const tr = new T.Mesh(new T.TorusGeometry(.48, .2, 8, 16), S({ color: 0x1c2229, roughness: .9 })); tr.position.set(X - w / 2 + .9, G + .55 + (i % 5) * .02, Z - 8 + i * .9); tr.rotation.y = PI / 2; g.add(tr); } solid.push([X - w / 2, X - w / 2 + 1.5, Z - 8.6, Z + 1]);
    for (const s of [-1, 1]) { const wx = X + s * (w / 2 + 6), dx0 = wx - s * 3; blk(wx - 6, wx + 6, Z - 10, Z - 9.8, 6.2, WP); blk(wx - 6, wx - 5.8, Z - 10, Z + 8, 6.2, WP); blk(wx + 5.8, wx + 6, Z - 10, Z + 8, 6.2, WP); blk(wx - 6, dx0 - .7, Z + 7.8, Z + 8, 6.2, WP); blk(dx0 + .7, wx + 6, Z + 7.8, Z + 8, 6.2, WP); B(dx0, G + 2.35 + 1.95, Z + 7.9, 1.4, 3.9, .2, WP); { const db = [dx0 - .7, dx0 + .7, Z + 7.8, Z + 8]; solid.push(db); adoor(dx0, Z + 7.9, 'x', 1.4, -1, G, 2.3, 0x9aa1a6, db, 0); DP.push([dx0, Z + 9.5, [0, 1]]); } B(wx, G + .03, Z - 1, 11.6, .06, 17.6, 0xc4c0b6); B(wx, G + 6.1, Z - 1, 11.6, .08, 17.6, 0xf4f4f0); furnish(s < 0 ? '부품 창고' : '정비 사무', wx - 5.8, wx + 5.8, Z - 9.8, Z + 7.8, 6.2, [dx0]); ribs(wx - 6, wx + 6, Z + 8.02, Z + 8.02, 6.2); ribs(wx - 6, wx + 6, Z - 10.02, Z - 10.02, 6.2);
      const a = Math.atan2(2.2, 12), m = mesh(BOX, RF, wx, G + 6.2 + 1.1, Z - 1, { map: tex(5, PI / 2), roughness: .45, metalness: .5 }); m.scale.set(Math.hypot(12, 2.2) + .8, .14, 19.4); m.rotation.z = -s * a;
      for (const zz of [Z - 5, Z + 2]) { B(wx + s * 6.05, G + 2.6, zz, .06, 1.2, 1.6, WP); B(wx + s * 6.08, G + 2.6, zz, .05, 1, 1.4, 0x35506b); } B(wx, G + 2.6, Z + 8.06, 1.4, 1.1, .05, 0x35506b); }
    B(X, -1.585, Z + d / 2 + 9, w + 36, .03, 18, 0xc2c2bc);
    const ox = X - w / 2 - 24; pnl(ox, Z + 2, 16, 28, '수송대대 본부', { doors: 1 });
    lbl('수송대대 정비고', X, G + h - 1.1, Z + d / 2 + .16, 0, 8, '#2b3640'); }
  // 군용 트럭 범퍼 표기: 보는 쪽 기준 왼쪽 부대, 오른쪽 몇 호차
  const btx = t => { const c = document.createElement('canvas'); c.width = 256; c.height = 64; const k = c.getContext('2d'); k.fillStyle = '#f2f2ee'; k.font = '800 44px Pretendard, sans-serif'; k.textAlign = 'center'; k.textBaseline = 'middle'; k.fillText(t, 128, 34); const x = new T.CanvasTexture(c); x.colorSpace = T.SRGBColorSpace; return new T.MeshBasicMaterial({ map: x, transparent: true, depthWrite: false }); }, UNIT = btx('13수송'); let tno = 1;
  const TRK = [], truck = (x, z, r) => { const q = new T.Group(); q.position.set(x, G, z); q.rotation.y = r; g.add(q); const m = c => S({ color: c, roughness: .7 }), bq = (w, h, d, X, Y, Z, c) => { const k = new T.Mesh(BOX, m(c)); k.scale.set(w, h, d); k.position.set(X, Y, Z); k.castShadow = true; q.add(k); };
    bq(2.4, 2.1, 2.2, 0, 1.75, -3, 0x4b5320); bq(2.4, .3, 5.6, 0, .85, 1, 0x2f3524); bq(2.5, 2.2, 5.4, 0, 2.15, 1.1, 0x5a6236); bq(2.2, .7, .05, 0, 2.2, -4.12, 0x1c2630); bq(2.1, .3, .1, 0, .9, -4.12, 0x1c2229); { const N = btx(String(tno++)); for (const [s, zz, y] of [[-1, -4.18, .9], [1, 3.82, .95]]) for (const [m, side] of [[UNIT, 1], [N, -1]]) { const p = new T.Mesh(new T.PlaneGeometry(.55, .14), m); p.position.set(side * -s * .68, y, zz); p.rotation.y = s > 0 ? 0 : PI; q.add(p); } }
    for (const z of [-3, .2, 2.4]) for (const s of [-1, 1]) { const w = new T.Mesh(new T.CylinderGeometry(.55, .55, .45, 16), m(0x1c2229)); w.rotation.z = PI / 2; w.position.set(s * 1.1, .55, z); q.add(w); } TRK.push({ g: q, x, z, h: r }); };
  // 여러 군용 차량: 소형전술차량, 1¼톤 카고, 2½톤 트럭, 부대 버스(회색, 번호판), 구급차, 유조차. 군용차는 앞뒤 범퍼에 부대·번호
  const UNITS = {}; const unitM = t => UNITS[t] ??= btx(t);
  const plateM = t => { const c = document.createElement('canvas'); c.width = 256; c.height = 56; const k = c.getContext('2d'); k.fillStyle = '#f4f4f0'; k.fillRect(0, 0, 256, 56); k.strokeStyle = '#222'; k.lineWidth = 4; k.strokeRect(3, 3, 250, 50); k.fillStyle = '#111'; k.font = '800 36px Pretendard, sans-serif'; k.textAlign = 'center'; k.textBaseline = 'middle'; k.fillText(t, 128, 30); const x = new T.CanvasTexture(c); x.colorSpace = T.SRGBColorSpace; return new T.MeshBasicMaterial({ map: x }); };
  const WHG = new T.CylinderGeometry(1, 1, 1, 20), HUB = new T.CylinderGeometry(1, 1, 1, 10);
  const veh = (type, unit) => { const q = new T.Group(), mats = {}, m = (c, r = .72, mt = .05) => mats[c + '_' + r] ??= S({ color: c, roughness: r, metalness: mt }), bq = (w, h, d, X, Y, Z, c, r, mt) => { const k = new T.Mesh(BOX, m(c, r, mt)); k.scale.set(w, h, d); k.position.set(X, Y, Z); k.castShadow = true; q.add(k); return k; };
    const bus = type == 'bus', OL = bus ? 0xc4c8cb : 0x4b5320, OD = bus ? 0xb6babd : 0x5a6236, DK = 0x2f3524, GL2 = 0x1c2630, glass = (w, h, d, X, Y, Z) => bq(w, h, d, X, Y, Z, GL2, .1, .6);
    const wheel = (x, z, r = .5) => { const w = new T.Mesh(WHG, m(0x1c2229, .9)); w.scale.set(r, .42, r); w.rotation.z = PI / 2; w.position.set(x, r, z); q.add(w); const hb = new T.Mesh(HUB, m(bus ? 0xb8bcc0 : 0x3f4630, .5, .4)); hb.scale.set(r * .55, .44, r * .55); hb.rotation.z = PI / 2; hb.position.set(x, r, z); q.add(hb); bq(.5, .12, r * 2.2, x + Math.sign(x) * .05, r * 2 + .08, z, bus ? OL : DK); };
    const lights = (L, y, W2) => { for (const s of [-1, 1]) { const sl = new T.Mesh(new T.CircleGeometry(.14, 14), new T.MeshBasicMaterial({ color: 0xfff6d8 })); sl.position.set(s * W2 * .36, y, -L / 2 - .06); sl.rotation.y = PI; q.add(sl); const tl = new T.Mesh(new T.PlaneGeometry(.22, .12), new T.MeshBasicMaterial({ color: 0xc81e1e })); tl.position.set(s * W2 * .4, y, L / 2 + .06); q.add(tl); } };
    const mirrors = (z, y, W2) => { for (const s of [-1, 1]) { bq(.35, .05, .05, s * (W2 / 2 + .17), y, z, 0x1c2229); bq(.06, .3, .2, s * (W2 / 2 + .34), y, z, 0x1c2229); } };
    const grille = (w, h, y, z) => { bq(w, h, .06, 0, y, z, 0x1f241a); for (let i = 0; i < 6; i++) bq(w * .9, .025, .07, 0, y - h / 2 + h * (i + .5) / 6, z - .01, 0x3a4130); };
    let L = 5, W2 = 2.2, by = .9;
    if (type == 'k151') { L = 4.9; bq(2.1, .9, 4.8, 0, .95, 0, OL); const hd = bq(2.05, .2, 1.6, 0, 1.45, -1.55, OL); hd.rotation.x = -.06; bq(2, .95, 2.9, 0, 1.92, .55, OD); glass(1.82, .62, .05, 0, 2.05, -.92); for (const s of [-1, 1]) { glass(.05, .55, 1.1, s * 1.005, 2.05, -.25); glass(.05, .55, 1, s * 1.005, 2.05, 1.05); bq(.03, .85, .03, s * 1.06, 1.35, .3, 0x2f3524); bq(.08, .06, .25, s * 1.07, 1.25, -.1, 0x1c2229); bq(.08, .06, .25, s * 1.07, 1.25, 1.1, 0x1c2229); }
      grille(1.4, .45, 1.15, -2.42); bq(2.2, .22, .18, 0, .62, -2.45, DK); bq(2.2, .22, .18, 0, .62, 2.45, DK); bq(.9, .5, .25, 0, 1.6, 2.5, DK); mirrors(-.95, 2.05, 2); for (const z of [-1.5, 1.5]) for (const s of [-1, 1]) wheel(s * 1, z, .45); bq(.08, 1.4, .08, -.8, 2.6, 1.8, 0x1c2229); lights(4.9, 1.2, 2); by = .62; }
    else if (type == 'k311') { L = 5.2; bq(2.1, 1.1, 1.9, 0, 1.4, -1.55, OL); const hd = bq(2.05, .18, 1.2, 0, 1.25, -2.05, OL); hd.rotation.x = -.08; bq(2.05, .7, 1.2, 0, 2.15, -1.1, OD); glass(1.9, .55, .05, 0, 2.15, -1.72); for (const s of [-1, 1]) glass(.05, .5, .9, s * 1.03, 2.15, -1.1); grille(1.3, .5, 1.05, -2.66);
      bq(2.2, .25, 3.4, 0, .9, 1, DK); for (const s of [-1, 1]) bq(.08, .6, 3.2, s * 1.08, 1.35, 1.1, OD); bq(2.2, .6, .08, 0, 1.35, 2.68, OD); for (let i = 0; i < 4; i++) { const a = new T.Mesh(new T.TorusGeometry(1.1, .03, 6, 16, PI), m(DK)); a.position.set(0, 1.65, -.2 + i * .95); q.add(a); } const cv = new T.Mesh(new T.CylinderGeometry(1.12, 1.12, 3, 16, 1, true, -PI / 2, PI), m(0x56613b, .9)); cv.rotation.x = PI / 2; cv.position.set(0, 1.65, 1.2); q.add(cv);
      bq(2.2, .22, .18, 0, .62, -2.7, DK); mirrors(-1.6, 2.1, 2); for (const z of [-1.6, 1.6]) for (const s of [-1, 1]) wheel(s * 1, z, .45); lights(5.2, 1.15, 2); by = .62; }
    else if (bus) { L = 10.4; W2 = 2.5; bq(2.5, 2.5, 10.4, 0, 1.85, 0, OL, .45, .25); bq(2.46, .2, 10.3, 0, 3.15, 0, 0xc3c7ca, .45, .25); for (const s of [-1, 1]) { glass(.05, .85, 8.6, s * 1.255, 2.35, .5); for (let i = 0; i < 9; i++) bq(.06, .9, .08, s * 1.26, 2.35, -3.8 + i * 1.08, 0x55595e); bq(.05, .08, 10.3, s * 1.26, 1.4, 0, 0x55595e); } glass(2.3, 1.3, .05, 0, 2.25, -5.22); glass(2.2, .7, .05, 0, 2.5, 5.22);
      bq(.9, 2, .05, 1.255 - .45 + .5, 1.5, -4.3, GL2); bq(2.5, .35, .15, 0, .75, -5.25, 0x55595e); bq(2.5, .35, .15, 0, .75, 5.25, 0x55595e); mirrors(-4.9, 2.6, 2.5); for (const z of [-3.6, 3.4]) for (const s of [-1, 1]) wheel(s * 1.12, z, .55); lights(10.4, 1.05, 2.5); by = .85;
      const pm = plateM('육군 81-4' + (700 + tno++)); for (const [s, zz] of [[-1, -5.34], [1, 5.34]]) { const p = new T.Mesh(new T.PlaneGeometry(.52, .115), pm); p.position.set(0, by, zz); p.rotation.y = s > 0 ? 0 : PI; q.add(p); } }
    else if (type == 'amb') { L = 5.6; bq(2.1, 1.1, 1.7, 0, 1.25, -1.9, OL); bq(2, .7, 1.1, 0, 2.15, -1.55, OD); glass(1.85, .6, .05, 0, 2.15, -2.12); for (const s of [-1, 1]) glass(.05, .5, .8, s * 1.01, 2.15, -1.55); grille(1.3, .45, 1.1, -2.76); bq(2.3, 2.3, 3.6, 0, 1.95, .9, OD);
      for (const s of [-1, 1]) { bq(.04, .9, .9, s * 1.16, 2.2, .9, 0xffffff); bq(.05, .6, .18, s * 1.17, 2.2, .9, 0xd8402f); bq(.05, .18, .6, s * 1.17, 2.2, .9, 0xd8402f); } bq(.9, .9, .04, 0, 2.2, 2.71, 0xffffff); bq(.05, .6, .18, 0, 2.2, 2.74, 0xd8402f); bq(.6, .18, .05, 0, 2.2, 2.74, 0xd8402f); bq(1.2, .15, .3, 0, 3.17, -1.2, 0xd8402f);
      bq(2.2, .22, .18, 0, .62, -2.8, DK); mirrors(-1.7, 2.1, 2); for (const z of [-1.8, 1.7]) for (const s of [-1, 1]) wheel(s * 1, z, .45); lights(5.6, 1.15, 2); by = .62; }
    else if (type == 'fuel') { L = 7.4; bq(2.4, 1.3, 2, 0, 1.55, -2.6, OL); bq(2.3, .8, 1.6, 0, 2.6, -2.4, OD); glass(2.1, .65, .05, 0, 2.6, -3.22); for (const s of [-1, 1]) glass(.05, .6, 1.1, s * 1.16, 2.6, -2.4); grille(1.6, .7, 1.35, -3.62);
      const c = new T.Mesh(new T.CylinderGeometry(1.1, 1.1, 4.4, 24), m(OD, .5, .2)); c.rotation.x = PI / 2; c.position.set(0, 2.1, 1); q.add(c); for (const z of [-1.1, 1, 3.1]) { const r = new T.Mesh(new T.TorusGeometry(1.12, .04, 6, 24), m(DK)); r.position.set(0, 2.1, z); q.add(r); } bq(.4, .2, 1.8, 0, 3.25, 1, DK); bq(2.3, .3, 5, 0, .85, .6, DK);
      bq(1.4, .45, .04, 0, 2.1, 3.21, 0xb3261e); bq(1, .2, .05, 0, 2.1, 3.22, 0xffffff); mirrors(-2.5, 2.6, 2.4); for (const z of [-2.6, .4, 2.4]) for (const s of [-1, 1]) wheel(s * 1.1, z, .55); lights(7.4, 1.2, 2.4); }
    else { L = 8.4; bq(2.4, 1.3, 2.2, 0, 1.5, -3, OL); bq(2.3, .85, 1.6, 0, 2.55, -2.8, OD); glass(2.1, .65, .05, 0, 2.55, -3.62); for (const s of [-1, 1]) glass(.05, .6, 1.1, s * 1.16, 2.55, -2.8); grille(1.6, .7, 1.3, -4.12);
      bq(2.4, .3, 5.6, 0, .85, 1, DK); for (const s of [-1, 1]) bq(.08, .7, 5.2, s * 1.2, 1.4, 1.2, OD); bq(2.4, .7, .08, 0, 1.4, 3.78, OD); const cv = new T.Mesh(new T.CylinderGeometry(1.22, 1.22, 5.2, 16, 1, true, -PI / 2, PI), m(0x56613b, .9)); cv.scale.set(1, 1, .75); cv.rotation.x = PI / 2; cv.position.set(0, 1.75, 1.2); q.add(cv); for (const s of [-1, 1]) bq(.04, 1, 5.2, s * 1.21, 2.25, 1.2, 0x56613b);
      mirrors(-2.9, 2.6, 2.4); for (const z of [-3, .2, 2.4]) for (const s of [-1, 1]) wheel(s * 1.1, z, .55); lights(8.4, 1.2, 2.4); }
    if (!bus) { bq(W2 * .92, .3, .12, 0, by, -L / 2 - .03, 0x1c2229); bq(W2 * .92, .3, .12, 0, by, L / 2 + .03, 0x1c2229);
      const N = btx(String(tno++)), U = unitM(unit ?? '13수송'); for (const [s, zz] of [[-1, -L / 2 - .1], [1, L / 2 + .1]]) for (const [mm, side] of [[U, 1], [N, -1]]) { const p = new T.Mesh(new T.PlaneGeometry(.55, .14), mm); p.position.set(side * -s * W2 * .3, by, zz); p.rotation.y = s > 0 ? 0 : PI; q.add(p); } }
    q.userData.L = L; q.userData.W = W2; return q; };
  for (let i = 0; i < 7; i++) truck(-315 + i * 12, 236, PI); for (let i = 0; i < 5; i++) truck(-305 + i * 14, 262, PI); for (let i = 0; i < 4; i++) truck(-235 + i * 12, 290, PI / 2);

  // 축구장
  { const X = -270, Z = 65; B(X, -1.58, Z, 104, .05, 66, 0x6aa84f); for (let i = 0; i < 10; i++) B(X - 46 + i * 10.2, -1.56, Z, 5, .02, 62, 0x5f9a46);
    for (const [x, z, w, d] of [[X, Z - 31, 100, .3], [X, Z + 31, 100, .3], [X - 50, Z, .3, 62], [X + 50, Z, .3, 62], [X, Z, .3, 62]]) B(x, -1.54, z, w, .02, d, 0xffffff);
    for (const s of [-1, 1]) { B(X + s * 50, .9, Z, .15, .15, 7.3, 0xffffff); for (const t of [-1, 1]) B(X + s * 50, -.35, Z + t * 3.6, .15, 2.5, .15, 0xffffff); B(X + s * 41, -1.54, Z, .3, .02, 30, 0xffffff); }
    for (let x = X - 52; x <= X + 52; x += 4) for (const z of [Z - 34, Z + 34]) B(x, 0, z, .08, 3.2, .08, 0x55595e); }

  // ---------- 5. 사단 취사장 · 6. 의무대대 (파란 지붕 조립식 판넬) ----------
  pnl(130, -150, 64, 22, '사단 취사장', { h: 5, doors: 3 }); pnl(285, -150, 56, 20, '의무대대', { doors: 2, lc: '#2e7d4f' });
  for (const [w, h] of [[1, 3], [3, 1]]) B(285 + 18, G + 2.6, -150 + 10.14, w * .4, h * .4, .06, 0x2e9e4f); B(303, G + 2.6, -150 + 10.1, 1.5, 1.5, .04, 0xffffff);
  // ---------- 통신중대 + 송신탑 ----------
  { pnl(290, -40, 44, 16, '통신대대', { doors: 2 });

    const tx = 340, tz = -40, H = 52; for (let i = 0; i < 13; i++) { const y = i * H / 13, s = 3.4 * (1 - i / 15); for (const a of [-1, 1]) for (const b of [-1, 1]) B(tx + a * s, G + y + H / 26, tz + b * s, .3, H / 13 + .1, .3, 0xb9c0c6); for (const a of [-1, 1]) { B(tx, G + y, tz + a * s, 2 * s, .14, .14, 0x9aa1a6); B(tx + a * s, G + y, tz, .14, .14, 2 * s, 0x9aa1a6); } }
    B(tx, G + H + 3, tz, .25, 6, .25, 0xd8402f); for (const [y, r] of [[38, 0], [32, PI / 2], [42, PI], [36, -PI / 2]]) { const d = new T.Mesh(new T.CylinderGeometry(1.3, 1.3, .3, 20), S({ color: 0xf0f0f0 })); d.rotation.set(PI / 2, 0, r); d.position.set(tx + Math.sin(r) * 2, G + y, tz + Math.cos(r) * 2); g.add(d); } solid.push([tx - 4, tx + 4, tz - 4, tz + 4]); }
  // ---------- 7. 유류고 (흰 원통 탱크·계단, 주유 캐노피, 관리 건물) ----------
  { const tm = S({ color: 0xf2f2ee, roughness: .4, metalness: .3 }); for (const [x, z] of [[290, 70], [306, 70], [322, 70], [298, 88], [314, 88]]) { const c = new T.Mesh(new T.CylinderGeometry(6, 6, 10, 32), tm); c.position.set(x, G + 5, z); c.castShadow = c.receiveShadow = true; g.add(c); const t = new T.Mesh(new T.CylinderGeometry(4, 6, 1.4, 32), tm); t.position.set(x, G + 10.7, z); g.add(t); for (let k = 0; k < 9; k++) B(x + 6.05, G + .6 + k * 1.1, z - 1 + k * .25, .5, .08, 1, 0x8d949b); solid.push([x - 6, x + 6, z - 6, z + 6]); }
    B(270, G + 6, 120, 22, .8, 12, 0xb5402f); B(270, G + 6.6, 120, 22.4, .4, 12.4, 0xf2f2ee); for (const a of [-1, 1]) B(270 + a * 8, G + 3, 120, .5, 6, .5, 0xc7cdd2); for (const a of [-1, 1]) blk(270 + a * 4 - .5, 270 + a * 4 + .5, 119.4, 120.6, 1.8, 0xd8402f); B(270, -1.58, 120, 30, .06, 20, 0xbdbdb8);
    lbl('유류고', 270, G + 6, 126.3, 0, 4, '#b3261e');
    for (const [x0, x1, z0, z1] of [[278, 336, 56, 56.2], [278, 336, 101.8, 102], [278, 278.2, 56, 102], [335.8, 336, 56, 102]]) blk(x0, x1, z0, z1, 2.4, 0x7a8086); }
  // ---------- 8. 탄약고 (반원통 저장고, 탄약 상자, 이중 철조망) ----------
  { const qm = S({ color: 0xa79d7c, roughness: .9 }); for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) { const x = 245 + i * 30, z = 200 + j * 60 + (i % 2) * 10, q = new T.Mesh(new T.CylinderGeometry(7, 7, 20, 28, 1, false, 0, PI), qm); q.rotation.order = 'ZXY'; q.rotation.set(PI / 2, 0, PI / 2); q.position.set(x, G, z); q.castShadow = q.receiveShadow = true; g.add(q);
      for (let k = 0; k < 12; k++) B(x, G + .1, z - 10 + k * 1.8, 14.2, .12, .15, 0x8f8668); B(x, G + 2.6, z + 10.02, 8, 5.2, .1, 0x6f6a55); B(x, G + 2.2, z + 10.08, 3.2, 4.4, .06, 0x4b4733); solid.push([x - 7, x + 7, z - 10, z + 10]);
      for (let k = 0; k < 6; k++) B(x - 4 + (k % 3) * 1.6, G + .5 + Math.floor(k / 3) * 1, z + 12.5, 1.4, .9, 1.2, 0x5a6236); }
    for (const [x0, x1, z0, z1] of [[222, 352, 168, 168.2], [222, 352, 331, 331.2], [222, 222.2, 168, 331], [351.8, 352, 168, 331]]) { const X = x1 - x0 > 1; blk(x0, x1, z0, z1, 3, 0x7a8086); for (let t = 0; t < (X ? x1 - x0 : z1 - z0); t += 3.5) B(X ? x0 + t : x0, G + 1.6, X ? z0 : z0 + t, .12, 3.2, .12, 0x55595e); }
    for (const [x, z] of [[226, 172], [348, 172], [226, 327], [348, 327]]) tower(x, z); lbl('탄약고 · 관계자 외 출입금지', 287, 1.4, 168.3 - .2, PI, 10, '#b3261e'); B(287, -1.58, 250, 126, .06, 160, 0xb9b6ad); }

  for (const [x0, x1, z0, z1, c] of [[-370, 370, -322, -112, 0xbdbab0], [-372, -170, 150, 300, 0xc0bdb3], [215, 370, -100, 160, 0xbdbab0], [70, 200, -112, -20, 0xbdbab0]]) B((x0 + x1) / 2, -1.597, (z0 + z1) / 2, x1 - x0, .014, z1 - z0, c);
  // ---------- 사격장 (뒤쪽 확장 구역): 사로 20개, 표적 3열(100·200·250m를 줄여 둠), 피탄지 둑, 통제탑 ----------
  { const z0 = -330, z1 = -452, X0 = -130, X1 = 130; B(0, -1.596, (z0 + z1) / 2, 300, .012, z0 - z1 + 12, 0xb9a77c); for (let x = X0; x <= X1; x += 13) B(x, -1.585, (z0 - 8 + z1) / 2, .18, .01, z0 - 8 - z1, 0xf4f3ef);
    // 사대: 긴 차양 + 사로마다 모래주머니와 번호판
    for (const x of [X0 - 2, X1 + 2]) for (let k = 0; k < 2; k++) {} B(0, G + 4.2, z0 + 1, X1 - X0 + 8, .25, 9, 0x2f68b0); for (let x = X0 - 2; x <= X1 + 2; x += 13) for (const zz of [z0 - 3.2, z0 + 5]) B(x, G + 2.1, zz, .25, 4.2, .25, 0x8d949b);
    for (let i = 0; i < 20; i++) { const x = X0 + 6.5 + i * 13; B(x, G + .4, z0 - 3, 2.4, .8, 1, 0xb5a27a); for (const s of [-1, 1]) B(x + s * 1.4, G + .3, z0 - 2.4, .5, .6, 2, 0xa99773); lbl(i + 1 + '사로', x, G + 3.6, z0 - 3.35, PI, 1.4, '#b3261e'); solid.push([x - 1.2, x + 1.2, z0 - 3.5, z0 - 2.5]);
      for (const [zz, k] of [[-370, .9], [-405, 1], [-436, 1.1]]) { B(x, G + .25, zz, 2.2, .5, 1.2, 0x9a8664); B(x, G + .5 + .55 * k, zz, .55 * k, 1.1 * k, .05, 0x2f3524); B(x, G + 1.25 * k + .5, zz, .34 * k, .34 * k, .05, 0x2f3524); } }
    // 피탄지 둑(뒤)과 옆 둑
    B(0, G + 4, z1 - 4, X1 - X0 + 30, 8, 8, 0x9a8664); B(0, G + 8.1, z1 - 4, X1 - X0 + 30, .2, 6, 0x7f9b5a); solid.push([X0 - 15, X1 + 15, z1 - 8, z1]);
    for (const x of [X0 - 11, X1 + 11]) { B(x, G + 2, (z0 - 6 + z1) / 2, 6, 4, z0 - 6 - z1, 0x9a8664); B(x, G + 4.05, (z0 - 6 + z1) / 2, 4.6, .1, z0 - 6 - z1, 0x7f9b5a); solid.push([x - 3, x + 3, z1, z0 - 6]); }
    // 사격 통제탑, 대기 장소, 붉은 깃발
    { const x = X0 - 6; blk(x - 4, x + 4, z0 - 2, z0 + 6, 7, 0xeef0ee); B(x, G + 7.2, z0 + 2, 9, .4, 9, 0x2f68b0); for (const s of [-1, 1]) B(x + s * 4.05, G + 5.3, z0 + 2, .06, 1.6, 6, 0x35506b); B(x, G + 5.3, z0 - 2.05, 6, 1.6, .06, 0x35506b); lbl('사격 통제탑', x, G + 3, z0 + 6.08, 0, 3, '#b3261e');
      B(x + 6, G + 7, z0 + 4, .15, 14, .15, 0xf2f2f2); B(x + 6.9, G + 13, z0 + 4, 1.6, 1, .04, 0xd8402f); }
    { const x = X1 + 4; for (let i = 0; i < 4; i++) B(x, G + .25 + i * .45, z0 + 4 + i * 1, 14, .12, .6, 0x4f7fb0); B(x, G + 3.6, z0 + 6, 15, .2, 6, 0x2f68b0); }
    lbl('사격장 · 사격 중 출입 금지', 0, G + 3.2, z0 + 5.6, 0, 12, '#b3261e');
    spot('사격장', X0, X1, z1, z0, 0, z0 + 8); }
  for (const f of LATE) f();
  DIM.im = new T.InstancedMesh(BOX, S({ color: 0x9a7650, roughness: .6 }), RD2.length); DIM.im.castShadow = true; RD2.forEach((d, i) => setDoor(i, d)); g.add(DIM.im);
  { let n = 0; for (const d of AD) for (const l of d.lv) l.i = n++; ADI.im = new T.InstancedMesh(BOX, S({ roughness: .4, metalness: .3 }), n); ADI.im.castShadow = true; for (const d of AD) { for (const l of d.lv) ADI.im.setColorAt(l.i, ADI.c.setHex(d.col)); setAD(d); } g.add(ADI.im); }
  // 문 앞에서 가장 가까운 도로까지 콘크리트 보도 (먼저 문 밖으로, 다음 옆으로)
  for (const [px, pz, [ox, oz]] of DP) { let best = null, bd = 1e9; for (const [a, b, c, d] of RD) { const qx = Math.max(a, Math.min(b, px)), qz = Math.max(c, Math.min(d, pz)); if ((qx - px) * ox + (qz - pz) * oz < -1) continue; const dd = Math.hypot(qx - px, qz - pz); if (dd < bd) { bd = dd; best = [qx, qz]; } }
    if (!best || bd > 120) continue; const [qx, qz] = best, Wd = 2, Y = -1.584, C = 0xbab6ad;
    if (!ox) { B(px, Y, (pz + qz) / 2, Wd, .02, Math.abs(qz - pz) + Wd, C); if (Math.abs(qx - px) > .5) B((px + qx) / 2, Y, qz, Math.abs(qx - px) + Wd, .02, Wd, C); }
    else { B((px + qx) / 2, Y, pz, Math.abs(qx - px) + Wd, .02, Wd, C); if (Math.abs(qz - pz) > .5) B(qx, Y, (pz + qz) / 2, Wd, .02, Math.abs(qz - pz) + Wd, C); } }
  // ---------- 나무: 담장 안쪽 띠숲, 도로 가로수, 건물 사이 ----------
  for (let x = -366; x <= 366; x += 7) for (const z of [352, 354.5, -471, -474]) if (Math.abs(x + 117) > 18) trees.push([x, z]);
  for (let z = -466; z <= 346; z += 7) for (const x of [-372, -369, 369, 372]) trees.push([x, z]);
  for (let z = 150; z < 280; z += 10) for (const x of [-127, 127]) if (Math.abs(z - 210) > 8 && Math.abs(z - 230) > 8) trees.push([x, z]); for (let x = -105; x < 110; x += 10) for (const z of [128, 292]) if (Math.abs(x) > 34) trees.push([x, z]);
  for (let z = -300; z < 330; z += 11) for (const x of [-165, -145, 195, 215]) if (!(z > 120 && z < 150) && !(z > -205 && z < -185) && !(z > -105 && z < -85) && !(x > 190 && z > -10 && z < 20) && !(x > 190 && z > 160)) trees.push([x, z]);
  for (let x = -350; x < 200; x += 10) for (const z of [-108, -183, -207]) if (x < -160 || x > -150) trees.push([x, z]);
  for (const [x, z] of [[-95, 305], [-80, 320], [-140, 250], [-140, 300], [-140, 320], [10, 310], [40, 325], [80, 312], [150, 318], [-30, 318], [-20, 100], [25, 100], [-110, 80], [-120, 20], [-110, -40], [110, 60], [120, 100], [140, 20], [240, -80], [250, 140], [330, 140], [-340, 140], [-240, 140], [-320, -60], [-230, -60], [-60, -60], [60, -60], [230, -200]]) trees.push([x, z]);
  inst(g, BOX, S({ roughness: .78 }), bx);
  { const im = new T.InstancedMesh(BOX, S({ roughness: .8 }), SLP.length), m = new T.Matrix4(), q = new T.Quaternion().setFromAxisAngle(new T.Vector3(1, 0, 0), -Math.atan(SLOPE.k)), c = new T.Color(); SLP.forEach((o, i) => { m.compose(new T.Vector3(o[0], o[1], o[2]), q, new T.Vector3(o[3], o[4], o[5])); im.setMatrixAt(i, m); im.setColorAt(i, c.setHex(o[6])); }); im.receiveShadow = true; g.add(im); }
  inst(g, BOX, S({ roughness: .06, metalness: .85, envMapIntensity: 1.2 }), bg);
  inst(g, BOX, S({ roughness: .05, metalness: .55, transparent: true, opacity: .62, depthWrite: false }), gw, false);
  const inS = ([x, z]) => MINI.some(([a, b, c, d]) => x > a && x < b && z > c && z < d) || solid.some(([a, b, c, d]) => x > a - 2.5 && x < b + 2.5 && z > c - 2.5 && z < d + 2.5); for (let i = trees.length; i--;) if (inS(trees[i])) trees.splice(i, 1);
  spot('수송대대 정비고', -312, -228, 182, 218, -270, 228); spot('위병소 (부대 정문)', -140, -94, 350, 372, -117, 378); spot('연병장 · 사열대', -107, 107, 148, 272, 0, 190); spot('유류고', 255, 336, 56, 126, 270, 132); spot('탄약고', 222, 352, 168, 331, 287, 160); spot('축구장', -322, -218, 31, 99, -270, 104); spot('통신대대 송신탑', 330, 350, -50, -30, 340, -26);
  return { solid, trees, roads: RD, gy, spots: SPOTS, salute: k => TROOPS.forEach(f => f(k)), trucks: TRK, AD, veh, bFl, bFree, tick: (t, dt, px, pz, pe = -1.58) => { { let ch = 0; for (const d of AD) { if (Math.abs(px - d.cx) > 30 || Math.abs(pz - d.cz) > 30) { if (!d.o) continue; } const want = Math.hypot(px - d.cx, pz - d.cz) < 2.8 && Math.abs(pe - d.y) < 1.5 ? 1 : 0; if (d.o == want) continue; d.o += Math.sign(want - d.o) * Math.min(Math.abs(want - d.o), dt * 2.2); const op = d.o > .45, b = d.box; if (b.length == 4) { b[0] = op ? 1e4 : d.b0[0]; b[1] = op ? 1e4 : d.b0[1]; } else { b[4] = op ? -99 : d.b0[4]; b[5] = op ? -98 : d.b0[5]; } setAD(d); ch = 1; } if (ch) ADI.im.instanceMatrix.needsUpdate = true; } { let ch = 0; RD2.forEach((d, i) => { if (Math.abs(px - d.hx) > 40 || Math.abs(pz - d.z) > 20 && !d.o) return; const want = Math.hypot(px - d.hx - .6, pz - d.z) < 2.2 && Math.abs(pe - d.y) < 1.5 ? 1 : 0; if (d.o == want) return; d.o += Math.sign(want - d.o) * Math.min(Math.abs(want - d.o), dt * 2.5); d.box[4] = d.o > .4 ? -99 : d.y0b; d.box[5] = d.o > .4 ? -98 : d.y0b + 2.3; setDoor(i, d); ch = 1; }); if (ch) DIM.im.instanceMatrix.needsUpdate = true; } for (const f of WAVE) f.userData.wave(t); { const d = new Date(), sc = d.getSeconds() + d.getMilliseconds() / 1000, mn = d.getMinutes() + sc / 60, hr = d.getHours() % 12 + mn / 60; for (const [h, m, s] of CLK) { h.rotation.z = -hr * PI / 6; m.rotation.z = -mn * PI / 30; s.rotation.z = -sc * PI / 30; } } for (const q of SHUT) { const want = Math.hypot(px - q.x, pz - q.z) < 16 ? 1 : 0; if (q.o == want) continue; q.o += Math.sign(want - q.o) * Math.min(Math.abs(want - q.o), dt * .45); const hh = 8 * (1 - q.o) + .25; q.m.scale.y = hh; q.m.position.y = G + 8 - hh / 2; const op = q.o > .5; q.box[0] = op ? 1e4 : q.b0[0]; q.box[1] = op ? 1e4 : q.b0[1]; } } };
}
