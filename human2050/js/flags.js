// 깃발 그림: 태극기, 사단장 별기(빨간 바탕 흰 별 둘), 부대기(국방색 바탕 금색 13)
import * as T from 'three';
const C = {};
export function flagTex(kind) {
  if (C[kind]) return C[kind];
  const c = document.createElement('canvas'); c.width = 384; c.height = 256; const k = c.getContext('2d');
  if (kind == 'tg') {
    k.fillStyle = '#fff'; k.fillRect(0, 0, 384, 256); k.save(); k.translate(192, 128); k.rotate(Math.atan2(2, 3));
    k.fillStyle = '#cd2e3a'; k.beginPath(); k.arc(0, 0, 64, Math.PI, 0); k.fill(); k.fillStyle = '#0047a0'; k.beginPath(); k.arc(0, 0, 64, 0, Math.PI); k.fill();
    k.fillStyle = '#cd2e3a'; k.beginPath(); k.arc(-32, 0, 32, 0, 7); k.fill(); k.fillStyle = '#0047a0'; k.beginPath(); k.arc(32, 0, 32, 0, 7); k.fill(); k.restore();
    k.fillStyle = '#000'; for (const [x, y, r] of [[58, 51, -.59], [326, 205, -.59], [326, 51, .59], [58, 205, .59]]) { k.save(); k.translate(x, y); k.rotate(r); for (let i = 0; i < 3; i++) k.fillRect(-32, -23 + i * 17, 64, 10); k.restore(); }
  } else if (kind == 'star') {
    k.fillStyle = '#c8102e'; k.fillRect(0, 0, 384, 256); k.fillStyle = '#fff';
    for (const cx of [128, 256]) { k.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 22 : 54, a = -Math.PI / 2 + i * Math.PI / 5; k.lineTo(cx + r * Math.cos(a), 128 + r * Math.sin(a)); } k.fill(); }
  } else {
    k.fillStyle = '#4b5320'; k.fillRect(0, 0, 384, 256); k.strokeStyle = '#e6c065'; k.lineWidth = 10; k.strokeRect(14, 14, 356, 228);
    k.fillStyle = '#e6c065'; k.font = '900 120px Pretendard, sans-serif'; k.textAlign = 'center'; k.textBaseline = 'middle'; k.fillText('13', 192, 120); k.font = '700 34px Pretendard, sans-serif'; k.fillText('육군 제13사단', 192, 205);
  }
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return C[kind] = t;
}
// 펄럭이는 깃발: 깃대 쪽(왼쪽 끝)은 고정, 끝으로 갈수록 크게 흔들린다
export function wavingFlag(kind, w, h) {
  const geo = new T.PlaneGeometry(w, h, 24, 6); geo.translate(w / 2, 0, 0); const base = geo.attributes.position.array.slice();
  const m = new T.Mesh(geo, new T.MeshStandardMaterial({ map: flagTex(kind), side: T.DoubleSide, roughness: .8 }));
  m.userData.wave = (t, s = 1) => { const p = geo.attributes.position.array; for (let i = 0; i < p.length; i += 3) { const x = base[i], y = base[i + 1], u = x / w; p[i + 2] = s * u * (Math.sin(x * 1.3 - t * 5.2 + y * .25) * .32 + Math.sin(x * 2.9 - t * 8.1) * .1) * Math.min(1, w / 4); p[i + 1] = y - s * u * u * .12 * h; } geo.attributes.position.needsUpdate = true; geo.computeVertexNormals(); };
  return m;
}
