// Built by src/extract.py. The Engine class is the validated calculator from the prototype, line for line, apart from the turn marker and the changes described in src/extract.py.
(function (root) {
class Engine {
constructor() { this.state = { own: [] }; }
base() { return { L: [{ d: 33, t: 50, n: '', on: true }], off: [], rr: 'Thirds', nl: 30, st: 3, mt: 60, fs: false, tv: false, ts: 'Sidemount', dr: 20, ar: 9, sr: 3, fr: false, alt: 0, gl: 40, gh: 80, last: 5, bar: 200, b: 'n32', dg: ['n50', 'ox'], v1: 22.2, v2: 11.1, v3: 11.1, turn: 67, warn: 50, rb: 12, rd: 11, ab: { on: false, c: 80, r: 0, i: 20, b: 5, s: 0.7 }, icd: 80 }; }
baseR() { return { ...this.base(), cc: true, dl: 't2135', b: 't2135', dg: ['n50'], db: [], v1: 11.1, v2: 11.1, vd: 3, vo: 3, spa: 0.7, spb: 1.3, spc: 1.3, sps: [], brw: 50, brd: 25, stl: 10, lpv: 5, mc: 2, df: 1, wl: 10, su: 5, wf: 'Diluent', sf: 'Own bottle', rx: 1.5, scr: 180, ut: 'Electronic', sq: 12, sr2: 5, b2: false, mbo: 'Moderate', mde: 'Rest' }; }
metR() { return { Rest: 0.5, Moderate: 1, Effort: 1.7, Extreme: 2.5 }; }
lib() { return this.state.own.concat([['air', 21, 0, 'b'], ['n28', 28, 0, 'b'], ['n32', 32, 0, 'b'], ['n36', 36, 0, 'b'], ['n40', 40, 0, 'b'], ['t2135', 21, 35, 'b'], ['t1845', 18, 45, 'b'], ['t1555', 15, 55, 'b'], ['t1070', 10, 70, 'b'], ['n50', 50, 0, 'd'], ['n80', 80, 0, 'd'], ['ox', 100, 0, 'd']].map(([id, o, h, u]) => ({ id, o, h, u, n: this.auto(o, h), p: u === 'b' ? 14 : 16, c: this.col(o, h), sw: 0, std: true }))); }
auto(o, h) { return h ? 'Trimix ' + o + '/' + h : o === 21 ? 'Air' : o === 100 ? 'Oxygen' : 'Nitrox ' + o; }
col(o, h) { return h ? '#A78BDB' : o <= 21 ? '#4FA6D8' : o <= 40 ? '#D4B32E' : o < 80 ? '#E58F4C' : '#58C77F'; }
cnsM(p) { const Q = [[0.6, 720], [0.7, 570], [0.8, 450], [0.9, 360], [1, 300], [1.1, 240], [1.2, 210], [1.3, 180], [1.4, 150], [1.5, 120], [1.6, 45]]; if (p <= 0.5) return Infinity; if (p <= 0.6) return 720; let i = 1; while (i < Q.length - 1 && p > Q[i][0]) i++; return Q[i - 1][1] * Math.pow(Q[i][1] / Q[i - 1][1], (p - Q[i - 1][0]) / 0.1); }
zF(p, o, h) { const v = (a, b, c) => a * p + b * p * p + c * p * p * p; return 1 + (o * v(-7.18092073703e-4, 2.81852572808e-6, -1.50290620492e-9) + h * v(4.87320026468e-4, -8.83632921053e-8, 5.33304543646e-11) + (100 - o - h) * v(-2.19260353292e-4, 2.92844845532e-6, -2.07613482075e-9)) / 100; }
gL(p, v, g) { const a = p + 1; return v * (a * this.zF(1, g.o, g.h) / this.zF(a, g.o, g.h) - 1); }
gP(l, v, g) { if (l <= 0) return l / v; let lo = 0, hi = 600; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (this.gL(m, v, g) < l) lo = m; else hi = m; } return lo; }
tox(b, c) { if (!b.tox) { let x = c.cns0 || 0, o = c.otu0 || 0; b.tox = b.S.map((z) => { x += z.m / this.cnsM(z.o) * 100; o += z.o > 0.5 ? z.m * Math.pow((z.o - 0.5) / 0.5, 0.8333) : 0; return [z.t, x, o]; }); } return b.tox[b.tox.length - 1]; }
full(c) { const L = this.lib(), g = (id) => L.find((x) => x.id === id), b = g(c.b) || g('n32'), d = c.dg.filter((x) => !(c.off || []).includes(x)).map(g).filter(Boolean).sort((x, y) => x.o - y.o), a = d[0], z = d[1]; const on = c.L.filter((x) => x.on), Ls = on.length ? on : c.L.slice(0, 1); const dp = Math.max(...Ls.map((x) => x.d)), up1 = a ? Math.min(dp, a.sw || Math.floor((160 / a.o - 10) / 3) * 3) : 0, Pb = (m) => 1.013 + m * 0.1005, need = 40 * (Pb(dp) + Pb((dp + up1) / 2) * (dp - up1) / c.ar + (a ? 0 : 3 * Pb(5))), turn = { Thirds: Math.ceil(c.bar / 3), Halves: Math.ceil(c.bar / 2), Minimum: Math.min(c.bar, Math.ceil(this.gP(need, c.v1, b))), None: 0 }[c.rr]; const dl = c.cc ? g(c.dl) || g('air') : null, xr = dl ? { semi: ['Passive', 'Active', 'Oxygen'].includes(c.ut), vo2: this.metR()[c.mbo],  DL: dl, do1: dl.o, dh1: dl.h, dbl: [b, a, z].filter((y) => y && (c.db || []).includes(y.id)).map((y) => ({ o: y.o / 100, h: y.h / 100, d: Math.floor((110 / y.o - 1.013) / 0.1005) })) } : {}; return { ...c, ...xr, turn: turn === undefined ? c.turn : turn, Ls, d: Math.max(...Ls.map((x) => x.d)), t: Ls.reduce((m, x) => m + x.t, 0), o1: b.o, he: b.h, o2: a ? a.o : 50, h2: a ? a.h : 0, s2: a ? a.sw : 0, o3: z ? z.o : 100, h3: z ? z.h : 0, s3: z ? z.sw : 0, G: [b, a, z] }; }
eng(cfg) {
  const N = [[5,1.1696,0.5578],[8,1,0.6514],[12.5,0.8618,0.7222],[18.5,0.7562,0.7825],[27,0.62,0.8126],[38.3,0.5043,0.8434],[54.3,0.441,0.8693],[77,0.4,0.891],[109,0.375,0.9092],[146,0.35,0.9222],[187,0.3295,0.9319],[239,0.3065,0.9403],[305,0.2835,0.9477],[390,0.261,0.9544],[498,0.248,0.9602],[635,0.2327,0.9653]];
  const H = [[1.88,1.6189,0.477],[3.02,1.383,0.5747],[4.72,1.1919,0.6527],[6.99,1.0458,0.7223],[10.21,0.922,0.7582],[14.48,0.8205,0.7957],[20.53,0.7305,0.8279],[29.11,0.6502,0.8553],[41.2,0.595,0.8757],[55.19,0.5545,0.8903],[70.69,0.5333,0.8997],[90.34,0.5189,0.9073],[115.29,0.5181,0.9122],[147.42,0.5176,0.9171],[188.24,0.5172,0.9217],[240.03,0.5119,0.9267]];
  const SP = 1.013 * Math.pow(1 - 2.25577e-5 * cfg.alt, 5.25588), K = cfg.fr ? 0.0981 : 0.1005, W = 0.0627, P = (d) => SP + d * K, GL = cfg.gl / 100, GH = cfg.gh / 100, LAST = cfg.last, ST = cfg.st, MT = cfg.mt / 60;
  const mod = (o) => { const m = ((LAST === 6 || o > 0.99 ? 1.62 : 1.6) / o - SP) / K, g = Math.floor(m / 3) * 3; return g > LAST ? g : m >= LAST ? LAST : 0; };
  const BOTTOM = { n: '32%', o: cfg.o1 / 100, h: cfg.he / 100 }, mk = (n, o, h, sw) => { const m = mod(o); return { n, o, h, d: sw ? Math.min(m, sw <= LAST ? LAST : Math.max(LAST, Math.floor(sw / 3) * 3)) : m }; }, D50 = mk('50%', cfg.o2 / 100, cfg.h2 / 100, cfg.s2), D100 = mk('100%', cfg.o3 / 100, cfg.h3 / 100, cfg.s3);
  const one = (p, h, a, b, m, f) => { const k = Math.LN2 / h, r = (b - a) * K / m * f, q = (P(a) - W) * f; return q + r * (m - 1 / k) - (q - p - r / k) * Math.exp(-k * m); };
  const LP = (p, h, q0, q1, m, f) => { const k = Math.LN2 / h, r = (q1 - q0) * f / m, q = q0 * f; return q + r * (m - 1 / k) - (q - p - r / k) * Math.exp(-k * m); }, o2of = (d, g) => g.n === 'LOOP' && cfg.semi ? scf(d, g.o) : g.n === 'LOOP' ? Math.min(P(d), Math.max(g.s, P(d) * g.o)) : P(d) * g.o, scf = (d, o) => { if (cfg.ut === 'Oxygen') return P(d) * o; const V = cfg.vo2, Q = cfg.ut === 'Active' ? cfg.sq : V * 25 * P(d) / cfg.sr2; return P(d) * Math.max(0.02, (Q * o - V) / Math.max(0.5, Q - V)); }, inr = (d, g) => cfg.semi ? (P(d) - W) * Math.max(0, 1 - scf(d, g.o) / P(d)) : Math.max(0, P(d) - W - g.s);
  const lseg = (x, a, b, m, g) => { const n = a === b ? 1 : Math.max(1, Math.ceil(m * 4)), z = g.h / Math.max(0.001, 1 - g.o); for (let i = 0; i < n; i++) { const q0 = inr(a + (b - a) * i / n, g), q1 = inr(a + (b - a) * (i + 1) / n, g); x = x.map((c, j) => [LP(c[0], N[j % 16][0], q0, q1, m / n, 1 - z), LP(c[1], H[j % 16][0], q0, q1, m / n, z)]); } return x; };
  const seg = (x, a, b, m, g) => m <= 0 ? x : g.n === 'LOOP' ? lseg(x, a, b, m, g) : x.map((c, i) => [one(c[0], N[i % 16][0], a, b, m, 1 - g.o - g.h), one(c[1], H[i % 16][0], a, b, m, g.h)]);
  const ceil = (x, g) => Math.max(...x.map((c, i) => { const p = c[0] + c[1], a = (c[0] * N[i % 16][1] + c[1] * H[i % 16][1]) / p, b = (c[0] * N[i % 16][2] + c[1] * H[i % 16][2]) / p; return (p - a * g) / (g / b - g + 1); }));
  const gfl = (y, FA) => Math.max(0, ...y.map((c, i) => { const p = c[0] + c[1], a = (c[0] * N[i % 16][1] + c[1] * H[i % 16][1]) / p, b = (c[0] * N[i % 16][2] + c[1] * H[i % 16][2]) / p, m0 = SP + (SP / b + a - SP) * GH, m1 = FA + (FA / b + a - FA) * GL; return m0 < m1 ? SP + (p - m0) * (FA - SP) / (m1 - m0) : 0; }));
    const plan = (Ls, deco, log, rb = 12, rd = 11, bail = null) => {
    let x = cfg.x0 ? cfg.x0.map((v) => v.slice()) : N.map(() => [0.7902 * (SP - W), 0]), cur = 0, run = 0, g = cfg.cc ? { n: 'LOOP', o: cfg.do1 / 100, h: cfg.dh1 / 100, s: cfg.spa } : BOTTOM, F = 0, FA = SP + 1, FB = SP + 1, over = 0, brk = 0, onWay = true, mx = 0, atStop = false, cns = cfg.cns0 || 0, outT = -1, setT = -1, assumed = 0, lp = 0;
    const Dp = Math.max(...Ls.map((q) => q.d)), CS = (cfg.sps || []).slice().sort((a, b) => a.d - b.d), AB = cfg.ab;
    const setS = () => { if (g.n !== 'LOOP') return; const f = CS.filter((q) => q.d <= mx + 1e-6).pop(); g.s = atStop ? cfg.spc : f ? f.v : mx >= Dp - 1e-6 ? cfg.spb : cfg.spa; };
    const rateB = (m) => { if (setT < 0) return cfg.brw; const h = Math.min(m, Math.max(0, setT + cfg.stl - run)); return (cfg.brw * h + cfg.brd * (m - h)) / m; };
    const used = { '32%': 0, '50%': 0, '100%': 0, D2: 0, D3: 0 }, stops = [], rows = [];
    const two = x.length > 16, A = (y) => two ? y.slice(0, 16) : y, line = (y) => two ? Math.max(gfl(A(y), Math.max(FA, ceil(A(y), GL))), gfl(y.slice(16), Math.max(FB, ceil(y.slice(16), GL)))) : gfl(y, Math.max(FA, ceil(y, GL))), mark = () => { FA = Math.max(FA, ceil(A(x), GL)); if (two) FB = Math.max(FB, ceil(x.slice(16), GL)); if (onWay) brk = Math.max(brk, (line(x) - P(cur)) / K); };
    const go = (to, m, ph) => {
      if (ph !== 'Air break') setS();
      if (m <= 0) return;
      if (outT >= 0 && setT < 0 && ph === 'Stop') setT = run; const rate = g.n === 'LOOP' ? 0 : outT >= 0 ? rateB(m) : ph === 'Descent' || ph === 'Level' || ph === 'Safety check' ? rb : rd, before = used[g.n], P0 = cur; cns += m / this.cnsM(o2of((cur + to) / 2, g)) * 100;
      if (log) { const n = Math.max(1, Math.ceil(m * 2)); for (let i = 0; i < n; i++) { const a = cur + (to - cur) * i / n, b = cur + (to - cur) * (i + 1) / n; x = seg(x, a, b, m / n, g); log({ v: A(x).map((c, i) => { const q = c[0] + c[1], A = (c[0] * N[i][1] + c[1] * H[i][1]) / q, B = (c[0] * N[i][2] + c[1] * H[i][2]) / q; return (q - P(b)) / (A + P(b) / B - P(b)) / GH; }), t: run + m * (i + 1) / n, d: b, c: Math.max(0, (line(x) - SP) / K), g: g.n, m: m / n, o: o2of((a + b) / 2, g), p: { ...used, [g.n]: before + rate * P((P0 + b) / 2) * m * (i + 1) / n } }); } }
      else x = seg(x, cur, to, m, g);
      used[g.n] += rate * P((cur + to) / 2) * m; run += m; cur = to; mark(); mx = Math.max(mx, to); if (g.n === 'LOOP') lp += m;
      rows.push({ ph, d: to, m, r: run, o: o2of(to, g), g: g.n === 'LOOP' ? { ...g } : g, u: used[g.n] - before, c: Math.max(0, (line(x) - SP) / K) });
    };
    let turnT = -1; let nd = -1, turnD = 0; const goB = (to = 0) => { const c1 = bail.filter((z) => z.d >= Math.max(cur, to)); if (c1.length) { g = c1[c1.length - 1]; outT = run; rows.push({ ph: 'Bailout', d: cur, m: 0, r: run, o: o2of(cur, g), g, u: 0, c: 0 }); } else assumed = 1; };
    if (cfg.trg) g = cfg.trg; if (cfg.ck > 0 && cfg.ckd > 0) { const s = Math.min(cfg.ckd, Ls[0].d); go(s, s / cfg.dr, 'Descent'); go(s, cfg.ck, 'Safety check'); }
    const r1 = run; if (cfg.trg) { const s = Math.max(cur, Math.min(cfg.trd, Ls[0].d)); go(s, (s - cur) / cfg.dr, 'Descent'); g = BOTTOM; rows.push({ ph: 'Switch', d: s, m: 0, r: run, o: o2of(s, g), g, u: 0, c: rows.length ? rows[rows.length - 1].c : 0 }); }
    const turnB = (i) => { nd = -1; turnT = run; turnD = cur; if (bail) goB(Math.max(...Ls.slice(i).map((z) => z.d))); };
    for (const [i, q] of Ls.entries()) { const r0 = q === Ls[0] ? r1 : run; if (q.tn >= 0) nd = r0 + q.tn; const leg = (to, m, ph) => { if (nd < 0 || nd > run + m - 1e-9) return go(to, m, ph); const f = Math.max(0, (nd - run) / m); go(cur + (to - cur) * f, m * f, ph); turnB(i); go(to, m * (1 - f), ph); }; if (q.d > cur) { for (const z of cfg.cc ? CS.filter((y) => y.d > cur && y.d < q.d) : []) leg(z.d, (z.d - cur) / cfg.dr, 'Descent'); leg(q.d, (q.d - cur) / cfg.dr, 'Descent'); } else if (q.d < cur) leg(q.d, (cur - q.d) / cfg.ar, 'Ascent'); if (q.turn) turnB(i); if (bail && outT >= 0) { const w = Math.max(...Ls.slice(i).map((z) => z.d)), b = bail.filter((z) => z.d >= w).pop(); if (b && b !== g) { g = b; rows.push({ ph: 'Gas switch', d: cur, m: 0, r: run, o: o2of(cur, g), g, u: 0, c: 0 }); } } leg(q.d, cfg.tv ? Math.max(0.5, q.t - (run - r0)) : q.t, 'Level'); if (nd >= 0) turnB(i); } const d = cur;
    const leave = run; onWay = false; setS(); if (bail && outT < 0 && !assumed) goB(); FA = FB = SP + 1; mark();
    const at = (s) => s <= LAST ? 0 : Math.max(LAST, (Math.ceil(s / ST - 1e-9) - 1) * ST);
    const sw = (s) => { const q = deco.filter((z) => s <= z.d).pop(); if (q && q !== g) { if (g.n === 'LOOP') { outT = run; if (assumed) assumed = s; } g = q; return true; } if (g.n === 'LOOP') { const y = (cfg.dbl || []).filter((z) => s <= z.d && z.h < g.h - 1e-9).pop(); if (y) { g.o = y.o; g.h = y.h; rows.push({ ph: 'Diluent switch', d: s, m: 0, r: run, o: o2of(s, g), g: { ...g }, u: 0, c: 0 }); } } return false; };
    const c0 = (line(x) - SP) / K, need0 = (ceil(seg(x, cur, 0, cur / cfg.ar, g), GH) - SP) / K > 0;
    F = c0 <= LAST ? LAST : Math.max(LAST, Math.ceil(c0 / ST - 1e-9) * ST);
    let bad = false; const land = (f) => { let y = x, c = cur, u = g; bad = false; for (const z of deco) if (z.d > f && z.d < cur && z.d > LAST) { y = seg(y, c, z.d, (c - z.d) / cfg.ar, u); if (line(y) > P(z.d) + 1e-9) bad = true; u = z; y = seg(y, z.d, z.d, 1, u); c = z.d; } return seg(y, c, f, (c - f) / cfg.ar, u); }; while (F < cur - 1e-6 && (line(land(F)) > P(F) + 1e-9 || bad)) F = Math.min(cur, (Math.floor(F / ST + 1e-9) + 1) * ST);
      const grid = []; for (let s = Math.ceil(F / ST - 1e-9) * ST; s > LAST; s -= ST) if (s < d) grid.push(s); for (const z of deco) if (z.d > LAST && z.d < d && !grid.includes(z.d)) grid.push(z.d); if (F >= d && d > LAST) { F = d; grid.push(d); } grid.push(Math.min(LAST, d)); grid.sort((a, b) => b - a);
    let first = 0, cyc = -1;
    for (const s of grid) {
      if (s > F && !deco.some((z) => z.d === s)) continue;
      go(s, (cur - s) / (cur > F ? cfg.ar : cfg.sr), 'Ascent');
      const switched = sw(s), nx = at(s);
      if (switched && s > LAST) go(s, 1, 'Gas switch'); else if (switched) rows.push({ ph: 'Gas switch', d: s, m: 0, r: run, o: o2of(s, g), g, u: 0, c: rows[rows.length - 1].c });
      const aim = nx; if (cfg.fs && !first && s === F && s > LAST && line(x) <= P(aim) + 1e-9) F = Math.max(LAST, (Math.ceil(s / ST - 1e-9) - 1) * ST); let k = 0;
      const ch = []; let ct = cns; if (s <= F && need0) { atStop = true; setS(); } const bk = !AB || !AB.on ? null : g.n === 'LOOP' ? { ...g, s: AB.s } : g !== BOTTOM && P(s) * BOTTOM.o >= 0.18 ? BOTTOM : null;
      if (s <= F) { let y = x; while (!over && ((s === F && k < 1 && need0 && !cfg.fs) || line(y) > P(aim) + 1e-9)) { let u = g, wn = 'Stop'; if (bk && (cyc >= 0 || (AB.c && ct >= AB.c) || (AB.r && run + k * MT >= AB.r))) { cyc = Math.max(0, cyc); if (cyc >= AB.i - 1e-9) { let ok = true; if (!k || cyc < AB.i + MT - 1e-9) for (let w = y, q = 0, left = AB.i + AB.b - cyc; q < left - 1e-9; q += MT) { w = seg(w, s, s, MT, bk); if (line(w) > P(s) + 1e-9) { ok = false; break; } } if (ok) { u = bk; wn = 'Air break'; } else cyc = AB.i - MT; } cyc = cyc + MT >= AB.i + AB.b - 1e-9 ? 0 : cyc + MT; } y = seg(y, s, s, MT, u); ct += MT / this.cnsM(o2of(s, u)) * 100; const l = ch[ch.length - 1]; if (l && l.w === wn) l.m += MT; else ch.push({ w: wn, u, m: MT }); k++; if (k * MT >= 2880) over = s; } }
      k *= MT; if (k) { const g0 = g; for (const c of ch) { g = c.u; go(s, c.m, c.w); } g = g0; first = first || s; stops.push({ d: s, m: k, r: Math.round(run), g: g.n }); }
    }
    go(0, cur / (cfg.fin || 1), 'Ascent');
    const has = (n) => (cfg.cc ? !bail : n === '32%') || deco.some((z) => z.n === n);
    const left = [['32%', cfg.v1, BOTTOM], ['50%', cfg.v2, D50], ['100%', cfg.v3, D100]].map(([n, v, y]) => [n, v, { o: y.o * 100, h: y.h * 100 }]).map(([n, v, y]) => ({ n, v, lost: !has(n), need: used[n], end: Math.floor(this.gP(this.gL(cfg.bar, v, y) - used[n], v, y) + 1e-6), short: Math.ceil(used[n] - this.gL(cfg.bar, v, y)) }));
    return { turnT, turnD, over, brk, assumed: assumed === 1 ? LAST : assumed, lp, cc: !!cfg.cc, x, stops, rows, run, leave, first, up: Math.round(run - leave), used, low: left.filter((l) => !l.lost && l.end < cfg.warn), left };
  };
  const ndl = (d) => { let x = N.map(() => [0.7902 * (SP - W), 0]); x = seg(x, 0, d, d / 20, BOTTOM); let t = 0; while (t < 240) { const y = seg(x, d, d, 1, BOTTOM); if (ceil(seg(y, d, 0, d / 9, BOTTOM), GH) > SP + 1e-9) break; x = y; t++; } return t; };
  return { gfl, scf, N0: () => N.map(() => [0.7902 * (SP - W), 0]), plan, ndl, seg, ceil, GL, GH,  P, K, SP, BOTTOM, D50, D100, mk };
}
}
// ---- Gas rules decided on 28 December 2026. No page code in here: runs in Node, in a page and in a worker. ----
const VERSION = '0.8.7', FLOOR = 10, MINDECO = true, KEYS = ['50%', '100%', 'D2', 'D3'], CAP = 480;
const E0 = new Engine();
// Reserve rules. Each says what stays in the tank when nothing goes wrong. Sixths keep two thirds: one sixth in, one sixth out.
const RULES = ['thirds', 'sixths', 'halves', 'min', 'bar', 'pct', 'none'], RULESD = ['thirds', 'halves', 'bar', 'pct', 'none'];
const keepBar = (q, bar) => Math.max(FLOOR, q.k === 'bar' ? q.bar : q.k === 'pct' ? Math.ceil(bar * q.pct / 100 - 1e-9) : q.k === 'halves' ? Math.ceil(bar / 2 - 1e-9) : q.k === 'sixths' ? Math.ceil(bar * 2 / 3 - 1e-9) : q.k === 'none' || q.k === 'min' ? FLOOR : Math.ceil(bar / 3 - 1e-9));
const gasName = (g) => g.h ? g.o + '/' + g.h : g.o === 21 ? 'Air' : g.o === 100 ? 'Oxygen' : 'EAN ' + g.o;
const den = (o, h) => (o * 1.429 + h * 0.1786 + (100 - o - h) * 1.251) / 100;

const DEF = {
  mode: 'oc', type: 'open', way: 'set', margin: 0, ret: 5, mark: null, tanks: 'Sidemount',
  levels: [{ d: 40, t: 30, on: true, n: '' }], bottom: { o: 21, h: 35, v: 22.2, bar: 200 }, deco: [{ o: 50, h: 0, v: 11.1, bar: 200, sw: 0 }],
  res: { k: 'thirds', bar: 70, pct: 40, mr: 20, mt: 1, mk: 10 }, resd: null, tra: { k: 'auto', d: 0 }, // tra: travel gas, 'auto', 'none' or a carried gas such as '50/0', and the depth to leave it (0: its deepest safe depth by oxygen; gas density never decides a switch). resd: rule for the deco gases; null means the same as res
  set: { gl: 40, gh: 80, last: 3, st: 3, mt: 60, fs: true, tv: false, dr: 10, ar: 10, sr: 10, fin: 10, ck: 4, ckd: 5, fr: false, alt: 0, adp: false, rb: 12, rd: 11, nl: 30, po: 1.4, warn: 50, cns: 100, otu: 300, icd: 80, ab: { on: false, c: 80, r: 0, i: 20, b: 5, s: 0.7 } },
  ccr: { dl: { o: 21, h: 35 }, ut: 'Electronic', vd: 3, vo: 3, bard: 200, baro: 200, spa: 0.7, spb: 1.3, spc: 1.3, sps: [], brw: 50, brd: 25, stl: 10, lpv: 5, mc: 2, df: 1, wl: 10, su: 5, wf: 'Diluent', sf: 'Own bottle', rx: 1.5, scr: 180, mbo: 'Moderate', mde: 'Rest' },
};

// Every number inside a range the calculator can handle. Text such as "25" becomes a number; an empty or broken value becomes the starting value.
// A plan without ck (minutes of the safety check at the start) has none: it was made before 0.5.0.
const clean = (p) => {
  const N = (v, lo, hi, def) => { const x = v === '' || v === null || v === undefined ? NaN : Number(v); return Number.isFinite(x) ? Math.min(hi, Math.max(lo, x)) : def; }, S = p.set || {}, D = DEF.set, A = S.ab || {}, q = p.ccr || {}, Q = DEF.ccr;
  const mix = (g, def) => { const o = N(g && g.o, 1, 100, def.o); return { o, h: N(g && g.h, 0, 100 - o, 0) }; }, tank = (g, def) => ({ ...g, ...mix(g, def), v: N(g && g.v, 0.5, 200, def.v), bar: N(g && g.bar, 1, 400, def.bar), ...(g && g.n ? { n: Math.round(N(g.n, 1, 12, 1)) } : {}) });
  const rule = (q, list) => ({ k: q && list.includes(q.k) ? q.k : 'thirds', bar: N(q && q.bar, 0, 400, 70), pct: N(q && q.pct, 0, 95, 40), mr: N(q && q.mr, 5, 100, 20), mt: N(q && q.mt, 0, 30, 1), mk: N(q && q.mk, 0, 200, 10) });
  const lv = (p.levels && p.levels.length ? p.levels : DEF.levels).map((l) => ({ ...l, d: N(l.d, 1, 200, 40), t: N(l.t, 1, 1440, 1) }));
  const out = { ...DEF, ...p, levels: lv, ret: N(p.ret, 0, 1440, DEF.ret), bottom: tank(p.bottom, DEF.bottom), deco: (p.deco || []).map((g) => ({ ...tank(g, DEF.deco[0]), sw: N(g.sw, 0, 200, 0) })), res: rule(p.res, p.mode === 'ccr' ? RULES.filter((x) => x !== 'min') : RULES) };
  out.resd = rule(p.resd || { ...out.res, k: ['min', 'sixths'].includes(out.res.k) ? 'thirds' : out.res.k }, RULESD);
  out.tra = { k: p.tra && typeof p.tra.k === 'string' ? p.tra.k : 'none', d: N(p.tra && p.tra.d, 0, 100, 0) }; // a plan without it was made before 0.6.0
  // The speeds start at 18 m/min down and 10 m/min up on every part, as Shearwater computers and their planner count them, last stop at 3 m like their factory setting (owner, 30 December 2026). A plan without `fin` was made before that and keeps its 1 m/min from the last stop.
  out.set = { ...D, ...S, gl: N(S.gl, 5, 100, D.gl), gh: N(S.gh, 5, 100, D.gh), last: N(S.last, 1, 30, D.last), st: N(S.st, 1, 10, D.st), mt: N(S.mt, 1, 600, D.mt), ck: N(S.ck, 0, 60, 0), ckd: N(S.ckd, 1, 20, D.ckd), dr: N(S.dr, 1, 60, D.dr), ar: N(S.ar, 1, 30, D.ar), sr: N(S.sr, 1, 30, D.sr), fin: S.fin === undefined && p.set ? 1 : N(S.fin, 0.5, 30, D.fin), adp: S.adp === true, alt: N(S.alt, 0, 5000, 0), rb: N(S.rb, 1, 200, D.rb), rd: N(S.rd, 1, 200, D.rd), po: N(S.po, 0.5, 2, D.po), nl: N(S.nl, 5, 100, D.nl), icd: N(S.icd, 0, 500, D.icd), cns: N(S.cns, 1, 1000, D.cns), otu: N(S.otu, 1, 5000, D.otu), ab: { ...D.ab, ...A, c: N(A.c, 0, 1000, D.ab.c), r: N(A.r, 0, 1440, 0), i: N(A.i, 1, 600, D.ab.i), b: N(A.b, 1, 60, D.ab.b), s: N(A.s, 0.2, 1.6, D.ab.s) } };
  out.set.gl = Math.min(out.set.gl, out.set.gh); // low above high is not a setting
  out.ccr = { ...Q, ...q, dl: mix(q.dl, Q.dl) }; for (const [k, lo, hi] of [['vd', 0.5, 50], ['vo', 0.5, 50], ['bard', 1, 400], ['baro', 1, 400], ['spa', 0.2, 1.6], ['spb', 0.2, 1.6], ['spc', 0.2, 1.6], ['brw', 1, 300], ['brd', 1, 300], ['stl', 0, 600], ['lpv', 0, 30], ['mc', 0, 100], ['df', 0, 100], ['wl', 0, 200], ['su', 0, 200], ['rx', 1, 20], ['scr', 0, 5000]]) out.ccr[k] = N(q[k], lo, hi, Q[k]);
  return out;
};

// One plan, ready to calculate. Deco gases are sorted by oxygen, as the engine expects.
class Dive {
  constructor(p0) {
    const p = clean(p0); this.p = p; this.extra = Math.max(0, p.deco.length - KEYS.length); this.cc = p.mode === 'ccr'; this.deco = p.deco.slice().sort((a, b) => a.o - b.o).slice(0, KEYS.length);
    const on = p.levels.filter((l) => l.on !== false); this.L = (on.length ? on : p.levels.slice(0, 1)).map((l) => ({ d: l.d, t: l.t }));
    const mk = p.mark; this.k = mk === null || mk === undefined ? this.L.length - 1 : Math.min(this.L.length - 1, Math.max(0, mk));
    const c = new Engine(); this.c = c; const gs = [{ id: 'B', o: p.bottom.o, h: p.bottom.h, u: 'b', p: 14, sw: 0 }].concat(this.deco.map((g, i) => ({ id: 'D' + i, o: g.o, h: g.h || 0, u: 'd', p: 16, sw: g.sw || 0 })), this.cc ? [{ id: 'L', o: p.ccr.dl.o, h: p.ccr.dl.h, u: 'b', p: 14, sw: 0 }] : []);
    c.state.own = gs.map((g) => ({ ...g, n: gasName(g) }));
    this.cfg = c.full({ ...(this.cc ? c.baseR() : c.base()), ...p.set, ...(this.cc ? p.ccr : {}), cc: this.cc, dl: 'L', db: [], b: 'B', dg: this.deco.map((_, i) => 'D' + i), off: [], L: this.L.map((l) => ({ ...l, on: true, n: '' })), rr: 'None', v1: p.bottom.v, v2: this.deco[0] ? this.deco[0].v : 1, v3: this.deco[1] ? this.deco[1].v : 1, bar: 200, ...(p.x0 ? { x0: p.x0, cns0: p.cns0 || 0, otu0: p.otu0 || 0 } : {}) });
    this.e = c.eng(this.cfg); this.memo = {}; this.gas = this.deco.map((g, i) => i < 2 ? [this.e.D50, this.e.D100][i] : this.e.mk(KEYS[i], g.o / 100, (g.h || 0) / 100, g.sw || 0));
    this.tra = this.travel(); if (this.tra && this.tra.i !== null) { this.cfg.trg = this.gas[this.tra.i]; this.cfg.trd = this.tra.d; }
    // An earlier dive never earns a shorter plan: a tissue holding less gas than a clean one at this dive's altitude counts as clean
    // Altitude: a diver who arrived today still has the nitrogen of sea level, unless they say they are adapted.
    const day = this.cfg.alt > 0 && !p.set.adp; if (day && !this.cfg.x0) this.cfg.x0 = this.sea(); else if (this.cfg.x0) { const clear = day ? this.sea() : this.e.N0(), all = this.cfg.x0, raw = all.slice(-16); this.cfg.x0 = all.slice(0, 16).map((z, i) => z[0] + z[1] < clear[i][0] + clear[i][1] ? clear[i].slice() : z); /* that can take helium away, so the real tissues go along as a second set (see src/extract.py) */ if (this.cfg.x0.some((z, i) => z !== raw[i])) this.cfg.x0 = this.cfg.x0.concat(raw); }
    const mixB = { o: p.bottom.o, h: p.bottom.h };
    this.tanks = [{ n: gasName(p.bottom), back: true, num: p.bottom.n || (this.cc || p.tanks === 'Single' ? 1 : 2), key: '32%', g: mixB, v: p.bottom.v, bar: p.bottom.bar }].concat(this.deco.map((g, i) => ({ n: gasName(g), i, num: g.n || 1, key: KEYS[i], g: { o: g.o, h: g.h || 0 }, v: g.v, bar: g.bar })));
    this.tanks.forEach((t) => { t.lit = c.gL(t.bar, t.v, t.g); t.res = keepBar(t.back ? p.res : p.resd, t.bar); }); this.min = !this.cc && p.res.k === 'min';
  }
  sea() { return this.e.N0().map(() => [0.7902 * (1.013 - 0.0627), 0]); }
  // Travel gas on open circuit, when the bottom gas has too little oxygen (0.18 bar) near the surface. i is the deco gas used, or null when none is chosen or none fits.
  travel() {
    const p = this.p, P = this.e.P, o = p.bottom.o, low = (x) => x < 21 && P(0) * x < 18 - 1e-9; if (this.cc || !low(o)) return null; // at this dive's altitude; 21% or more is as good as the air there
    const min = Math.max(1, Math.ceil((18 / o - this.e.SP) / this.e.K - 1e-6)), lo = Math.max(min, p.set.ck > 0 ? Math.min(p.set.ckd, this.L[0].d) : 0), top = (g) => Math.floor((p.set.po * 100 / g.o - this.e.SP) / this.e.K + 1e-6);
    const list = this.deco.map((g, i) => ({ i, o: g.o, h: g.h || 0, id: g.o + '/' + (g.h || 0), top: top(g) })).filter((g) => !low(g.o) && g.top >= lo).sort((a, b) => a.o - b.o || b.h - a.h); // proposed: least oxygen, then most helium (agreed by the owner, 29 December 2026)
    const g = p.tra.k === 'none' ? null : list.find((x) => x.id === p.tra.k) || list[0]; return { min, lo, list, i: g ? g.i : null, id: g ? g.id : '', d: g ? (p.tra.d ? Math.min(g.top, Math.max(lo, p.tra.d)) : g.top) : 0, top: g ? g.top : 0 };
  }
  bar(t, used) { return this.c.gP(t.lit - used, t.v, t.g); }          // pressure left after using this many litres
  need(t, keep, lit) { return this.c.gP(this.c.gL(keep, t.v, t.g) + lit, t.v, t.g); } // pressure needed for these litres with `keep` bar left
  // Minimum gas: two divers on one supply, from time t0 of this dive to the next gas, with some minutes to solve the problem first.
  // `extra` is what that costs above the diver's own plan, so it is the pressure left at the end when nothing goes wrong.
  // `mk` (0.8.7, asked by the owner): the pressure left when the two divers are done, 0 to 200 bar, starts at 10, the fixed value since 0.7.5. The diver's own plan, and every plan after a loss, still ends with 10 bar whatever it is. MINDECO: the minutes to solve the problem count for their decompression, so their way up is that of a dive `mt` minutes longer.
  minGas(r, t0, d0, r2 = r, t2 = t0) {
    const q = this.p.res, P = this.e.P, t = this.tanks[0], ten = this.c.gL(FLOOR, t.v, t.g), after = (x, from, f) => { let m = 0, d = 0; for (const z of x.rows) { if (z.g.n === '32%' && z.r > from + 1e-9) m += f(z, d); d = z.d; } return m; };
    const lit = 2 * q.mr * (q.mt * P(d0) + after(r2, t2, (z, d) => z.m * (P(d) + P(z.d)) / 2)), own = after(r, t0, (z) => z.u), extra = Math.max(ten, lit - own + this.c.gL(q.mk, t.v, t.g)); return { lit, extra, raw: lit - own, bar: this.c.gP(extra, t.v, t.g) };
  }
  // The same dive with the minutes to solve the problem added where the turn is, or on the last level when at is the last one.
  later(L, at) { return L.map((l, i) => i === at ? { d: l.d, t: l.t + this.p.res.mt } : l); }
  turnLevel(L, R) { let left = this.sum(L) - R; for (let i = 0; i < L.length; i++) { if (left <= L[i].t + 1e-9) return i && this.p.set.tv && left < Math.abs(L[i].d - L[i - 1].d) / (L[i].d > L[i - 1].d ? this.p.set.dr : this.p.set.ar) ? i - 1 : i; left -= L[i].t; } return L.length - 1; }
  // Pressure that stays in a tank with nothing lost, for the dive L with return R: counted from the turn and from the ascent
  keep(t, L, R) { if (!t.back || !this.min) return { ret: t.res, asc: t.res }; const id = ['keep', L.map((l) => l.d + ':' + l.t).join(), R].join('|'); if (this.memo[id]) return this.memo[id]; const r = this.run(L, R, -1), at = r.turned ? r.turnD : L[L.length - 1].d, slow = MINDECO && this.p.res.mt > 0, x = slow ? this.run(this.later(L, this.turnLevel(L, R)), R, -1) : r, y = slow ? this.run(this.later(L, L.length - 1), 0, -1) : r, a = this.minGas(r, r.turnT, at, x, x.turnT), b = this.minGas(r, r.leave, L[L.length - 1].d, y, y.leave); const c = this.split(L, R).some((l, i) => i && l.tn === 0) ? this.keep(t, L, R - 0.001) : { ret: 0, raw: 0 }; return this.memo[id] = { ret: Math.max(a.bar, b.bar, c.ret), asc: b.bar, raw: Math.max(a.raw, b.raw, c.raw) }; /* exactly between two levels: the higher of just before and just after the move */ }
  // Minutes to reach the first level, when level time includes them. A turn before that is refused.
  get tr() { return this.p.set.tv ? this.L[0].d / this.p.set.dr : 0; }
  soon(sum) { const R = this.R(sum); return R > 1e-9 && sum - R < this.tr - 1e-9; }
  from(pre) { const c = this.p.type === 'cave'; return Math.max(1, Math.ceil((c ? 2 * this.tr : this.p.ret > 0 ? this.p.ret + this.tr : 0) - pre - 1e-9)); }
  R(sum) { return this.p.type === 'cave' ? sum / 2 : Math.min(this.p.ret, sum); }
  // Levels with the last R minutes marked as the return. R is counted in level minutes.
  split(L, R) {
    if (!(R > 0)) return L; const o = L.map((l) => ({ ...l })); let r = R;
    // Level time that includes the travel: the level stays whole and tn is the minute of the turn in it, also when that falls during the travel
    if (this.p.set.tv) { for (let i = o.length - 1; i >= 0; i--) { if (r <= o[i].t + 1e-9 || i === 0) { o[i].tn = Math.max(0, o[i].t - r); return o; } r -= o[i].t; } }
    for (let i = o.length - 1; i >= 0; i--) { if (r >= o[i].t - 1e-9) { r -= o[i].t; if (r <= 1e-9 || i === 0) { if (i) o[i].tn = 0; else o[i].turn = true; return o; } continue; /* exactly between two levels: the turn is before the move, for the gas as for the TTS */ } const a = { ...o[i], t: o[i].t - r }, b = { ...o[i], t: r, turn: true }; o.splice(i, 1, a, b); return o; }
    return o;
  }
  // Levels until the turn: what the diver has done when the return starts.
  upto(L, R) { const o = []; let left = L.reduce((m, l) => m + l.t, 0) - R; for (const l of L) { if (left <= 1e-9 && o.length) break; const t = Math.min(l.t, Math.max(0, left)); o.push({ d: l.d, t }); left -= t; } return o; }
  // lost: index of the lost deco gas, -1 for none, -2 for all of them. bail: rebreather only, leave the loop at the turn.
  run(L, R, lost = -1, bail = false, log = false) {
    const id = [L.map((l) => l.d + ':' + l.t).join(), R, lost, bail, log].join('|'); if (this.memo[id]) return this.memo[id];
    const e = this.e, B = e.BOTTOM, D = Math.max(...L.map((l) => l.d)), md = Math.floor((1.6 / B.o - e.SP) / e.K); B.d = md < D ? Math.floor(md / 3) * 3 : md;
    const have = this.gas.filter((_, i) => lost !== -2 && i !== lost), dg = have.filter((z, i) => !have.slice(i + 1).some((y) => y.d >= z.d)), S = [], list = [B].concat(dg);
    const r = e.plan(this.split(L, R), this.cc ? (bail ? list : []) : dg, log ? (z) => S.push(z) : null, this.cfg.rb, this.cfg.rd, this.cc && bail ? list : null);
    const tt = r.turnT < 0 ? r.leave : r.turnT, at = (t) => r.rows.reduce((m, z) => m + (z.g.n === '32%' && z.r > t + 1e-9 ? z.u : 0), 0);
    r.turned = r.turnT >= 0; r.S = S; r.tts = r.run - r.leave; r.turnT = tt; r.gAsc = at(r.leave); r.gRet = at(tt); r.L = L; r.R = R;
    return this.memo[id] = r;
  }
  // The dive that ends after level k, with t minutes on that level.
  Lk(k, t) { return this.L.slice(0, k).map((l) => ({ ...l })).concat({ d: this.L[k].d, t }); }
  sum(L) { return L.reduce((m, l) => m + l.t, 0); }
  // The gas a way home still breathes where it gives less than 0.18 bar of oxygen, or null. 21% or more is as good as the air there.
  thin(r) { for (const z of r.rows) { if (z.g.n === 'LOOP' || z.r <= r.leave + 1e-9) continue; const t = this.tanks.find((x) => x.key === z.g.n); if (t && t.g.o < 21 && this.e.P(z.d) * t.g.o < 18 - 1e-9) return t.n; } return null; }
  // Every way this dive can fail on gas. Empty means it is valid.
  fails(L) {
    const R = this.R(this.sum(L)), out = []; if (this.extra) out.push({ lost: -1, why: 'extra' }); if (this.p.type !== 'cave' && this.p.ret > this.sum(L) + 1e-9) out.push({ lost: -1, why: 'return' }); else if (this.soon(this.sum(L))) out.push({ lost: -1, why: 'soon' }); if (this.cc) { const q = this.run(L, 0); if (q.over) out.push({ lost: -1, why: 'over', d: q.over }); if (q.brk > 0.05) out.push({ lost: -1, why: 'ceiling' }); }
    // A rebreather can fail at any time, so the bailout must also work from every earlier level, as a dive that ends there.
    for (let n = this.cc ? 1 : L.length; n <= L.length; n++) { const M = L.slice(0, n), Q = this.R(this.sum(M)), at = n < L.length ? { at: M[n - 1].d } : {}; for (let i = -1; i < this.deco.length; i++) {
      const r = this.run(M, Q, i, this.cc), low = this.thin(r);
      if (r.over) out.push({ lost: i, why: 'over', d: r.over, ...at }); if (r.brk > 0.05) out.push({ lost: i, why: 'ceiling', ...at }); if (r.assumed) out.push({ lost: i, why: 'nobail', d: r.assumed, ...at }); if (low) out.push({ lost: i, why: 'thin', gas: low, ...at });
      this.tanks.forEach((t, j) => { if (t.i === i && i >= 0) return; const left = this.bar(t, r.used[t.key]), min = i < 0 ? this.keep(t, M, Q).ret : FLOOR; if (left < min - 1e-9) out.push({ lost: i, tank: j, why: i < 0 ? 'reserve' : 'lost', left, min, ...at }); });
    } }
    const q = this.tankLoss(L); if (q && q.left < FLOOR - 1e-9) out.push({ lost: -3, tank: 0, why: 'tank', left: q.left, min: FLOOR, lev: q.level === null ? 0 : L[q.level].d });
    // Minimum gas must also be there at the end of every earlier level
    if (this.min && !out.some((f) => f.why === 'reserve' && f.tank === 0)) for (let n = 1; n < L.length; n++) { const M = L.slice(0, n), Q = this.R(this.sum(M)), t = this.tanks[0], left = this.bar(t, this.run(M, Q, -1).used['32%']), min = this.keep(t, M, Q).ret; if (left < min - 1e-9) { out.push({ lost: -1, tank: 0, why: 'reserve', left, min }); break; } }
    return out;
  }
  // Losing one of the bottom tanks (sidemount, or doubles with the isolator closed), open circuit only: asked by the owner on 30 December 2026, at the worst moment.
  // The tanks are breathed evenly. After the loss the diver turns at once, and the tanks left must end with 10 bar.
  // On one level the worst moment is the turn: before it less gas is gone and the way up is shorter, after it part of the way is done. (If G is the gas left and N the gas
  // needed, half of G must cover N; later both fall by the same x, and G/2 - x/2 stays above N - x.) With more levels every earlier level can be worse, at its last minute.
  get split1() { const n = this.tanks[0].num; return this.cc || !['Sidemount', 'Doubles'].includes(this.p.tanks) ? 0 : Math.max(2, n); }
  rest() { const t = this.tanks[0], N = this.split1, f = (N - 1) / N; return { ...t, num: N - 1, v: t.v * f, lit: t.lit * f }; }
  // iso: bar that both doubles lose before the isolator is closed. Optional and for information only (owner, 30 December 2026: it must not stop the plan), so fails() never uses it.
  tankLoss(L, iso = 0) {
    if (!this.split1) return null; const id = 'tank' + iso + '/' + L.map((l) => l.d + ':' + l.t).join(); if (this.memo[id]) return this.memo[id];
    const N = this.split1, h = this.rest(), R = this.R(this.sum(L)), T = this.sum(L) - R, cave = this.p.type === 'cave'; let w = null;
    const see = (r, n) => { const t0 = this.tanks[0], b0 = r.used['32%'] - r.gRet, p0 = this.bar(t0, b0), out = iso > 0 && p0 > 0 ? this.c.gL(p0, t0.v, t0.g) - this.c.gL(Math.max(0, p0 - iso), t0.v, t0.g) : 0, before = b0 + out, used = before * (N - 1) / N + r.gRet, left = this.bar(h, used); if (!w || left < w.left - 1e-9) w = { r, left, used, h, level: n, at: r.turnT, have: p0, need: (before + r.gRet * N / (N - 1)) }; };
    see(this.run(L, R, -1), null); let end = 0;
    for (let n = 1; n < L.length; n++) { end += L[n - 1].t; if (end >= T - 1e-9) break; const up = L.slice(0, n).map((l) => ({ ...l })), last = up[n - 1];
      // Overhead: the same way back. Open Water: the Return Time, on the level where it happens.
      const X = cave ? up.slice(0, -1).concat({ d: last.d, t: 2 * last.t }, up.slice(0, -1).reverse()) : up.slice(0, -1).concat({ d: last.d, t: last.t + R }); see(this.run(X, cave ? end : R, -1), n - 1); }
    return this.memo[id] = w;
  }
  loopTts(L) { return this.run(L, 0).tts; }
  // Longest valid dive ending after level k: minute by minute, stops at the first one that fails.
  longest(k) {
    const id = 'long' + k; if (this.memo[id]) return this.memo[id]; const pre = this.sum(this.L.slice(0, k)), t0 = this.from(pre); let t = t0, f = [];
    while (t <= CAP && !(f = this.fails(this.Lk(k, t))).length) t++;
    const T = t > t0 ? t - 1 : 0; return this.memo[id] = { t: T, from: t0, why: f, cap: t > CAP, tts: T ? this.loopTts(this.Lk(k, T)) : null };
  }
  // Longest time on level j with the other levels as they are, for the whole dive. Same as longest() for the last level.
  Lj(j, t) { return this.L.map((l, i) => ({ d: l.d, t: i === j ? t : l.t })); }
  room(j) {
    const id = 'room' + j, end = this.L.length - 1; if (this.memo[id]) return this.memo[id]; let g;
    if (j === end) { const q = this.longest(end); g = { t: q.t, from: q.from, cap: q.cap, why: q.cap ? 'no gas limit found' : whyText(this, q.why[0]) }; }
    else { const rest = this.sum(this.L) - this.L[j].t, t0 = this.from(rest); let t = t0, f = []; while (t <= CAP && !(f = this.fails(this.Lj(j, t))).length) t++; g = { t: t > t0 ? t - 1 : 0, from: t0, cap: t > CAP, why: t > CAP ? 'no gas limit found' : whyText(this, f[0]) }; }
    if (this.cc) while (g.t > 0) { const q = this.loop(this.Lj(j, g.t)), w = q.scr !== null && q.scr < 0 ? 'the scrubber time' : q.o2Short ? 'the onboard oxygen' : q.dilShort ? 'the onboard diluent' : ''; if (!w) break; g.why = w + ' runs out'; g.cap = false; g.t--; }
    return this.memo[id] = g;
  }
  // The DiveCast way: full reserve, nothing lost, gas breathed on the last bottom level not counted (open circuit).
  xr(k) {
    const ok = (t) => { const L = this.Lk(k, t), R = this.cc ? this.R(this.sum(L)) : 0, r = this.run(L, R, -1, this.cc); if (r.over || r.assumed) return false; let bot = 0; if (!this.cc) { let m = 0; for (let i = r.rows.length - 1; i >= 0; i--) { const z = r.rows[i]; if (z.r > r.leave + 1e-9 || !z.m) continue; if (z.ph !== 'Level' || z.d !== this.L[k].d || m >= t - 1e-9) break; bot += z.u; m += z.m; } } return this.tanks.every((q) => this.bar(q, r.used[q.key] - (q.back ? bot : 0)) >= this.keep(q, L, R).ret - 1e-9); };
    let t = 0; while (t < CAP && ok(t + 1)) t++; return t ? { t, cap: t >= CAP, tts: this.loopTts(this.Lk(k, t)) } : { t: 0, tts: null }; // minute by minute: passing is not steady in time
  }
  // On a rebreather the Ascent pressure also covers a bailout that starts only at the ascent, when breathing is still fast.
  // Lowest pressures for level k, over every minute up to the longest valid dive (or the planned one, when that is longer).
  press(k) {
    const g = this.longest(k), back = this.tanks[0], end = Math.max(g.t, this.L[k].t), a = { x: 0, lost: -1, t: 0 }, b = { x: 0, lost: -1, t: 0 }, s = { x: 0, t: 0 }, sa = { x: 0, t: 0 }, side = !!this.split1, half = side ? this.rest() : null, by = {}, note = (kind, lost, w, x, t) => { const id = kind + lost, c = by[id] || (by[id] = { kind, lost, plan: { asc: 0, ret: 0 }, max: { asc: 0, ret: 0 } }); c.max[w] = Math.max(c.max[w], x); if (t === this.L[k].t) c.plan[w] = x; };
    const ts = []; for (let t = Math.min(g.from, this.L[k].t); t <= end + 1e-9; t++) ts.push(t); if (!ts.includes(this.L[k].t)) ts.push(this.L[k].t);
    for (const t of ts) { const L = this.Lk(k, t), R = this.R(this.sum(L)); for (let i = -1; i < this.deco.length; i++) { const r = this.run(L, R, i, this.cc), kp = i < 0 ? this.keep(back, L, R) : { ret: FLOOR, asc: FLOOR }, x = this.need(back, kp.asc, this.cc ? Math.max(r.gAsc, this.run(L, 0, i, true).gAsc) : r.gAsc), y = this.need(back, kp.ret, r.gRet); note(i < 0 ? 'reserve' : 'lost', i, 'asc', x, t); note(i < 0 ? 'reserve' : 'lost', i, 'ret', y, t); if (x > a.x) Object.assign(a, { x, lost: i, t }); if (y > b.x) Object.assign(b, { x: y, lost: i, t }); if (side && i < 0) { const z = this.need(half, FLOOR, r.gRet); note('tank', -1, 'ret', z, t); if (z > s.x) Object.assign(s, { x: z, t }); const y1 = this.need(half, FLOOR, r.gAsc); note('tank', -1, 'asc', y1, t); if (y1 > sa.x) Object.assign(sa, { x: y1, t }); } } }
    if (sa.x > a.x) Object.assign(a, { x: sa.x, t: sa.t, lost: -3 });
    return { asc: a, ret: b, side: side ? s : null, by: Object.values(by) };
  }
  // Lowest pressure to start the ascent when level k ends after exactly t minutes: the reserve, every lost deco gas, one lost bottom tank. The largest over t is press(k).asc.
  ascNeed(k, t) {
    const L = this.Lk(k, t), R = this.R(this.sum(L)), back = this.tanks[0]; let x = 0;
    for (let i = -1; i < this.deco.length; i++) { const r = this.run(L, R, i, this.cc), g = this.cc ? Math.max(r.gAsc, this.run(L, 0, i, true).gAsc) : r.gAsc; x = Math.max(x, this.need(back, i < 0 ? this.keep(back, L, R).asc : FLOOR, g)); if (i < 0 && this.split1) x = Math.max(x, this.need(this.rest(), FLOOR, r.gAsc)); }
    return x;
  }
  // Every deco tank passes after this dive: its reserve with nothing lost, 10 bar with any one gas lost, and every way up is possible
  others(L) { const R = this.R(this.sum(L)); for (let i = -1; i < this.deco.length; i++) { const r = this.run(L, R, i, this.cc); if (r.over || r.assumed || r.brk > 0.05 || this.thin(r)) return false; if (this.tanks.some((t, j) => j && t.i !== i && this.bar(t, r.used[t.key]) < (i < 0 ? this.keep(t, L, R).ret : FLOOR) - 1e-9)) return false; } return true; }
  // Table for the Personal Slate (owner, 30 December 2026): the lowest Ascent pressure for several TTS values up to Max TTS, for staying longer when the computer shows less TTS than planned.
  // A row covers every dive whose TTS is under the next whole minute, and the first one after it. Staying longer often means shallower, and there the same TTS can need more gas
  // (up to 29 bar in 765 plans, mostly 1 to 3), so every metre up to 12 m shallower is tried too, up to 30 min longer. So the last row can be over press(k).asc.
  ladder(k, stay = 30) {
    const g = this.longest(k); if (!g.t || g.t < this.L[k].t) return []; const all = []; for (let t = g.from; t <= g.t; t++) all.push({ tts: this.loopTts(this.Lk(k, t)), x: this.ascNeed(k, t) });
    const M = Math.floor(g.tts + 1e-6), T = Math.floor(this.loopTts(this.Lk(k, this.L[k].t)) + 1e-6), at = (v) => { let x = 0, next = null; for (const z of all) if (z.tts < v + 1) x = Math.max(x, z.x); else if (!next || z.tts < next.tts) next = z; return Math.max(x, next ? next.x : 0); }, D = this.L[k].d, more = [];
    // A depth counts only while every deco tank and every lost gas case still passes there for the whole stay; the first metre that fails ends the search. l.up: how many metres shallower the table covers.
    let up = 0; for (let m = 1; m <= 12 && D - m >= 9; m++) { const e = new Dive({ ...this.p, levels: this.L.map((l, i) => i === k ? { d: D - m, t: l.t } : l) }), one = []; let ok = true;
      for (let t = g.from; ok && t <= this.L[k].t + stay; t++) { const L = e.Lk(k, t), q = e.loopTts(L); if (q >= M + 1) break; ok = e.others(L); if (ok) one.push({ tts: q, x: e.ascNeed(k, t) }); }
      if (!ok) break; up = m; more.push(...one); }
    const st = M - T > 25 ? 10 : 5, l = []; for (let v = Math.ceil(M / st) * st - st; v > 0 && l.length < 5 && v > T - st; v -= st) l.unshift(v); const o = l.concat(M).map((v) => ({ tts: v, x: Math.max(v === M ? Math.max(...all.map((z) => z.x)) : at(v), ...more.filter((z) => z.tts < v + 1).map((z) => z.x)) })); o.up = up; return o;
  }
  // Oxygen clock at the end of the dive as planned
  oxy(L) { const r = this.run(L, 0, -1, false, true), z = this.c.tox(r, this.cfg); return { cns: z[1], otu: z[2] }; }
  // Onboard oxygen, diluent and scrubber of a rebreather, on the loop
  loop(L) {
    if (!this.cc) return null; const q = this.p.ccr, r = this.run(L, 0), M = this.c.metR(), lp = r.rows.filter((z) => z.g.n === 'LOOP'), bot = lp.filter((z) => ['Descent', 'Level', 'Safety check'].includes(z.ph)).reduce((m, z) => m + z.m, 0), all = lp.reduce((m, z) => m + z.m, 0), PD = this.e.P(Math.max(...L.map((l) => l.d)));
    const o2 = bot * M[q.mbo] + (all - bot) * M[q.mde], dil = (q.lpv + q.mc + q.df * q.lpv + (q.wf === 'Diluent' ? q.wl : 0) + (q.sf === 'Diluent' ? q.su : 0)) * PD, O = { o: 100, h: 0 }, lo = this.c.gL(q.baro, q.vo, O), ld = this.c.gL(q.bard, q.vd, q.dl);
    return { o2, dil, o2End: this.c.gP(lo - o2, q.vo, O), dilEnd: this.c.gP(ld - dil, q.vd, q.dl), o2Short: o2 > lo, dilShort: dil > ld, dilRes: dil * q.rx > ld, scr: q.scr ? q.scr - r.lp : null, time: r.lp };
  }
}

const upBar = (x) => Math.ceil(x - 1e-6), dnBar = (x) => Math.floor(x + 1e-6), min = (x) => Math.round(x), dn = (x) => Math.floor(x + 1e-6);
const tankWord = (p) => p.mode === 'ccr' ? '' : p.tanks === 'Doubles' ? 'one of the doubles' : p.tanks === 'Sidemount' ? 'one sidemount tank' : '';
const whyText = (d, f) => { if (!f) return ''; if (f.at) return 'if you end the dive after ' + f.at + ' m and bail out: ' + whyText(d, { ...f, at: 0 }); const n = (i) => d.tanks[i + 1].n, T = (j) => j === 0 ? (d.cc ? 'bailout ' : 'bottom gas ') + d.tanks[0].n : d.tanks[j].n; return f.why === 'reserve' ? T(f.tank) + (d.min && f.tank === 0 ? ' falls below the minimum gas for two divers' : ' reaches its reserve') : f.why === 'lost' ? 'losing the ' + n(f.lost) + ': ' + T(f.tank) + ' falls below ' + FLOOR + ' bar' : f.why === 'tank' ? 'losing ' + tankWord(d.p) + (f.lev ? ' at the end of the ' + f.lev + ' m level' : ' at the turn') + ': ' + (d.split1 > 2 ? 'the other tanks fall' : 'the other tank falls') + ' below ' + FLOOR + ' bar' : f.why === 'over' ? 'a stop never clears' + (f.lost >= 0 ? ' without the ' + n(f.lost) : '') : f.why === 'extra' ? 'this version plans four deco gases at most' : f.why === 'return' ? 'the Return Time is longer than the bottom time' : f.why === 'thin' ? (f.lost >= 0 ? 'losing the ' + n(f.lost) + ': ' : '') + f.gas + ' has too little oxygen near the surface' : f.why === 'soon' ? 'the turn comes before you reach ' + d.L[0].d + ' m' : f.why === 'nobail' ? 'no bailout gas can be breathed at depth' : 'a level is above the ceiling'; };

// Everything the screens show for one plan. Names ending in X are not rounded.
function analyse(p0) {
  const d = new Dive(p0), p = d.p, k = d.k, L = d.L, S = d.sum(L), out = { version: VERSION, cc: d.cc, mark: k, noDeco: !d.deco.length };
  const R = d.R(d.sum(d.Lk(k, L[k].t))), whole = d.run(L, 0), RW = d.R(S);
  out.levels = L.map((l, i) => { const LL = d.Lk(i, l.t), r = d.run(LL, 0), rb = d.run(LL, d.R(d.sum(LL)), -1, d.cc), g = d.longest(i), pr = d.press(i), at = d.bar(d.tanks[0], rb.used['32%'] - rb.gAsc); return { d: l.d, t: l.t, runX: r.leave, run: min(r.leave), ttsX: r.tts, tts: min(r.tts), ascX: pr.asc.x, asc: upBar(pr.asc.x), ascLost: pr.asc.lost, ascAt: pr.asc.t, planAscX: at, planAsc: dnBar(at), longest: g.t, longestTtsX: g.tts, cap: g.cap, limit: g.why, limitText: g.cap ? 'no gas limit found' : whyText(d, g.why[0]), pr }; });
  const m = out.levels[k], pr = m.pr, side = pr.side && pr.side.x > pr.ret.x, LL = d.Lk(k, L[k].t), rt = d.run(LL, R, -1, d.cc), x = side ? pr.side.x : pr.ret.x, tp = d.bar(d.tanks[0], rt.used['32%'] - rt.gRet), up = d.upto(LL, R), rl = [d.run(up, 0)].concat(p.set.tv && up.length > 1 ? [d.run(up.slice(0, -1), 0)] : []).reduce((x, y) => up[up.length - 1].t < Math.abs(up[up.length - 1].d - up[up.length - 2].d) / Math.min(p.set.dr, p.set.ar) && y.tts > x.tts ? y : x), xr = d.xr(k);
  Object.assign(out, { cases: pr.by, retMin: R, turnRunX: rt.turnT, retTtsX: rl.tts, retTts: min(rl.tts), retX: x, ret: upBar(x), retWhy: side ? 'tank' : pr.ret.lost < 0 ? 'reserve' : 'lost', retLost: side ? -1 : pr.ret.lost, retAt: side ? pr.side.t : pr.ret.t, ret12X: pr.ret.x, retSideX: pr.side ? pr.side.x : null, planTurnX: tp, planTurn: dnBar(tp), early: tp < x - 1e-6, earlyAsc: m.planAscX < m.ascX - 1e-6, overFill: Math.max(x, m.ascX) > d.tanks[0].bar + 1e-6, retTooLong: (p.type !== 'cave' && p.ret > d.sum(LL)) || d.soon(d.sum(LL)), turnSoon: d.soon(d.sum(LL)) ? L[0].d : 0 });
  // The highest TTS of every valid minute from the planned time on. On a shallow last level the TTS can fall while the diver stays.
  const high = (t, end) => { let x = end; if (t && t >= m.t && !m.cap) for (let n = m.t; n < t; n += L.length > 1 ? 1 : t - m.t) x = Math.max(x, d.loopTts(d.Lk(k, n))); return x; }, mx = high(m.longest, m.longestTtsX); if (xr.tts !== null && !xr.cap) xr.tts = high(xr.t, xr.tts);
  out.falls = m.longest > m.t && !m.cap && m.longestTtsX < m.ttsX - 0.99 ? { d: m.d, t: m.longest } : null;
  Object.assign(out, { maxTtsX: mx, maxTts: m.longest ? dn(mx) : null, maxAt: m.longest, maxCap: m.cap, xrTtsX: xr.tts, xrTts: xr.tts === null ? null : dn(xr.tts), xrAt: xr.t, xrCap: !!xr.cap });
  out.fails = d.fails(L); out.valid = !out.fails.length; out.failText = [...new Set(out.fails.map((f) => whyText(d, f)))]; out.last = L.length - 1; const gl = d.longest(out.last); out.longest = gl.t; out.longestTts = gl.t ? min(gl.tts) : null; out.longestCap = gl.cap; out.limitText = out.levels[out.last].limitText;
  out.resK = d.cc && p.res.k === 'min' ? 'thirds' : p.res.k; out.tanks = d.tanks.map((t, j) => { const row = [], kp = d.keep(t, L, RW), res = kp.ret; for (let i = -1; i < d.deco.length; i++) { if (t.i === i && i >= 0) { row.push({ lost: i, gone: true }); continue; } const r = d.run(L, RW, i, d.cc), left = d.bar(t, r.used[t.key]); row.push({ lost: i, used: r.used[t.key], leftX: left, left: dnBar(left), ok: left >= (i < 0 ? res : FLOOR) - 1e-9, tts: min(r.tts) }); } const per = (keep) => d.c.gL(t.bar, 1, t.g) - d.c.gL(keep, 1, t.g), needV = d.min && !j ? Math.max(...row.map((e) => e.gone || !(e.used > 0) ? 0 : e.used / per(FLOOR)), ...L.map((_, n) => { const M = L.slice(0, n + 1), Q = d.R(d.sum(M)), r = d.run(M, Q, -1); return (r.used['32%'] + d.keep(t, M, Q).raw) / per(p.res.mk); })) : Math.max(...row.concat(d.cc ? L.slice(1).flatMap((_, n) => { const M = L.slice(0, n + 1), Q = d.R(d.sum(M)); return row.map((e) => e.gone ? e : { lost: e.lost, used: d.run(M, Q, e.lost, true).used[t.key] }); }) : []).map((e) => e.gone || !(e.used > 0) ? 0 : per(e.lost < 0 ? res : FLOOR) > 0 ? e.used / per(e.lost < 0 ? res : FLOOR) : Infinity)); const tl = j ? null : d.tankLoss(L); return { needV: tl ? Math.max(needV, tl.need / per(FLOOR)) : needV, n: t.n, key: t.key, num: t.num, g: t.g, v: t.v, bar: t.bar, lit: t.lit, resX: res, res: Math.ceil(res - 1e-6), end: row }; });
  const o = d.oxy(L); out.cnsX = o.cns; out.otuX = o.otu; out.cns = Math.round(o.cns); out.otu = Math.round(o.otu); out.oxyOver = o.cns > p.set.cns || o.otu > p.set.otu;
  out.runX = whole.run; out.run = min(whole.run); out.ttsX = whole.tts; out.tts = min(whole.tts); out.first = whole.first; out.stops = whole.stops; out.rows = whole.rows; out.leaveX = whole.leave; out.over = whole.over; out.brk = whole.brk; out.loop = d.loop(L); out.d = Math.max(...L.map((l) => l.d)); out.tra = d.tra;
  // On a valid dive a shown TTS never reads higher than the shown limit, which is rounded down
  if (m.longest >= m.t && out.maxTts !== null) { const cap = (x, v) => x <= out.maxTtsX + 1e-6 ? Math.min(v, out.maxTts) : v; m.tts = cap(m.ttsX, m.tts); out.retTts = cap(out.retTtsX, out.retTts); }
  out.tts = out.levels[out.last].tts; out.levels.forEach((l) => { delete l.pr; }); return out;
}

// Longest dive for the depth and tanks carried, less a margin taken off the time to surface.
function maximum(p, margins = [0, 5, 10, 15], j = null) {
  const d = new Dive({ ...p, mark: null }), k = j === null ? d.L.length - 1 : j, g = d.room(k), T = g.t, why = g.why;
  const row = (t) => { const r = d.run(d.Lj(k, t), 0); return { t, ttsX: r.tts, tts: dn(r.tts), runX: r.run, run: min(r.run) }; };
  if (!T) return { t: 0, why, rows: [] }; const top = row(T), low = Math.min(g.from, T);
  return { t: T, why, cap: g.cap, top, rows: margins.map((m) => { let t = T; while (t > low && row(t).ttsX > top.ttsX - m + 1e-9) t--; const r = row(t); return { m, ...r, met: r.ttsX <= top.ttsX - m + 1e-9, dt: r.t - T, dr: r.run - top.run }; }) };
}
// Longest time on one level. flex: a level the app sets to its maximum, counted here as 1 minute, because it gives way.
function room(p, j, flex = -1) { const d = new Dive({ ...p, mark: null, levels: p.levels.map((l, i) => i === flex && i !== j ? { ...l, t: 1 } : l) }), g = d.room(j); return { t: g.t, why: g.why, cap: g.cap }; }
// Longest last level that keeps the oxygen clock inside the limits; 0 when even one minute does not
function oxyFit(p0) { const d = new Dive(p0), p = d.p, k = d.L.length - 1, ok = (t) => { const o = d.oxy(d.Lk(k, t)); return o.cns <= p.set.cns && o.otu <= p.set.otu; }; let lo = 0, hi = d.L[k].t; if (ok(hi)) return hi; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (ok(m)) lo = m; else hi = m; } return lo; }

// Depth limits of a gas: oxygen, density 6.2 g/L and, with helium counted, the narcotic limit
function info(g, po, set = DEF.set) { const P = (d) => 1.013 + d * 0.1005, mod = g.o === 100 && po >= 1.6 && po < 1.62 ? 6 : Math.floor(((po + (po > 1.5 && g.o > 45 ? 0.004 : 0)) * 100 / g.o - 1.013) / 0.1005 + 1e-6), dd = Math.floor((6.2 / den(g.o, g.h) - 1.013) / 0.1005); return { mod, dd, max: Math.min(mod, dd), min: g.o < 21 ? Math.max(0, Math.ceil((18 / g.o - 1.013 * Math.pow(1 - 2.25577e-5 * (set.alt || 0), 5.25588)) / (set.fr ? 0.0981 : 0.1005) - 1e-6)) : 0, end: (d) => Math.max(0, (P(d) * (100 - g.h) / 100 - 1.013) / 0.1005), dens: (d) => den(g.o, g.h) * P(d), po2: (d) => P(d) * g.o / 100 }; }
// The bottom mixes the app may propose, shallow to deep: the first one that fits the oxygen, density and narcotic limits is taken. Change the list here.
// Air is only reached with an oxygen limit under 1.3 bar. EAN 32 was added on 30 December 2026: the owner rejected 21/35 for a 19 m dive. No deco gas is proposed to 30 m (owner, same day). dil: the diluent when it is not the same gas.
const MIX = [{ o: 32, h: 0, dil: { o: 21, h: 0 } }, { o: 21, h: 0 }, { o: 21, h: 35 }, { o: 18, h: 45 }, { o: 15, h: 55 }];
function propose(d, mode, set = DEF.set) {
  const fit = (g) => { const i = info(g, set.po); return d <= i.max && i.end(d) <= set.nl + 0.05; }, b = MIX.find(fit) || MIX[MIX.length - 1], g = { o: b.o, h: b.h };
  return { bottom: g, dil: { ...(b.dil || g) }, deco: d <= 30 ? [] : d < 40 ? [{ o: 50, h: 0 }] : [{ o: 50, h: 0 }, { o: 100, h: 0 }], fits: fit(b) };
}
// Every what-if: extra time and depth on the deepest level, with each deco gas lost and with none left
// One bottom tank lost at the worst moment: the way home from there, with what the other tanks hold
function gone(d, L, cell, iso = 0) { const q = d.tankLoss(L, iso); if (!q) return []; const r = q.r, c = cell(r, iso ? -4 : -3, false); c.tts = min(r.run - (q.level === null ? r.leave : r.turnT)); c.ends[0] = dnBar(q.left); c.used[0] = q.used; return [{ ...c, tank: { iso, num: q.h.num, v: q.h.v / q.h.num, lit: q.h.lit, at: min(q.at), have: dnBar(q.have), level: q.level, d: q.level === null ? null : L[q.level].d } }]; }
function whatifs(p, steps) {
  const d0 = new Dive(p), i = d0.L.findIndex((l) => l.d === Math.max(...d0.L.map((z) => z.d))), cc = d0.cc, nd = d0.deco.length, lost = [-1].concat(d0.deco.map((_, j) => j), nd > 1 ? [-2] : []);
  return steps.map(([dt, dd]) => { const d = new Dive({ ...p, levels: d0.L.map((l, j) => j === i ? { d: l.d + dd, t: l.t + dt } : l) }), L = d.L, R = d.R(d.sum(L)), cell = (r, lo, loop) => ({ lost: lo, loop, tts: min(r.tts), run: min(r.run), bad: !!(r.over || r.brk > 0.05), nobail: r.assumed || 0, thin: loop ? null : d.thin(r), stops: r.stops, rows: r.rows, ends: loop ? [] : d.tanks.map((t) => t.i !== undefined && (t.i === lo || lo === -2) ? null : dnBar(d.bar(t, r.used[t.key]))), used: loop ? d.tanks.map(() => 0) : d.tanks.map((t) => t.i !== undefined && (t.i === lo || lo === -2) ? null : r.used[t.key]), onb: loop ? d.loop(L) : null });
    return { dt, dd, cells: (cc ? [cell(d.run(L, 0), -1, true)] : []).concat(lost.map((lo) => cell(d.run(L, cc ? R : 0, lo, cc), lo, false))).concat(gone(d, L, cell), d.p.tanks === 'Doubles' && d.p.iso > 0 ? gone(d, L, cell, Math.min(400, +d.p.iso)) : []) }; });
}
// Tissues and oxygen clock left by an earlier dive after `gap` minutes on air at the surface
function carry(p, gap) { const d = new Dive(p), L = d.L, r = d.run(L, 0), o = d.oxy(L); return { x0: d.e.seg(r.x, 0, 0, Math.max(0, gap), { o: 0.21, h: 0 }), cns0: o.cns * Math.pow(0.5, Math.max(0, gap) / 90), otu0: gap < 1440 ? o.otu : 0 }; }

// Warnings in words. s: 1 critical, 0 advisory, 2 note
function warnings(p0, a) {
  const w = [], W = (s, x) => w.push({ s, x }), d = new Dive(p0), p = d.p, PP = d.e.P, D = a.d, B = p.bottom, ib = info(B, p.set.po, p.set), cc = d.cc, q = p.ccr;
  if (a.over) W(1, 'This plan has no way up. The stop at ' + a.over + ' m never clears on this gas.'); if (a.brk > 0.05) W(1, 'One level is above your ceiling. Make it deeper, or remove it.');
  if (!a.valid && !a.over) W(1, 'This plan fails the gas test: ' + a.failText.join('; ') + '.');
  if (a.overFill && !a.retTooLong) W(1, 'The lowest pressure needed is more than your ' + B.bar + ' bar fill. This dive cannot be done with this fill.');
  if (a.oxyOver) W(1, 'Oxygen exposure is over your limit: CNS ' + a.cns + '%, OTU ' + a.otu + '.' + (p.oxyKept ? ' You kept this plan.' : '')); else if (a.cns > 80 || a.otu > 200) W(0, 'Oxygen exposure is high: CNS ' + a.cns + '%, OTU ' + a.otu + '.');
  // Below a slate pressure: say which safety is missing, for the planned dive and for staying longer
  const miss = (w, have) => { const say = (c) => c.kind === 'reserve' ? d.min ? 'you do not have the minimum gas for two divers' : 'you cannot keep your reserve of ' + a.tanks[0].res + ' bar' : (c.kind === 'tank' ? 'losing ' + tankWord(p) : 'losing the ' + d.tanks[c.lost + 1].n) + ' leaves less than ' + FLOOR + ' bar', and = (l) => l.map(say).reduce((x, y, i, all) => x + (i === all.length - 1 ? ' and ' : ', ') + y), now = a.cases.filter((c) => c.plan[w] > have + 1e-6), late = a.cases.filter((c) => c.plan[w] <= have + 1e-6 && c.max[w] > have + 1e-6);
    return (now.length ? ' With that, ' + and(now) + '.' : ' The planned time itself is covered.') + (late.length ? ' If you stay longer, up to ' + a.levels[a.mark].longest + ' min' + (a.levels.length > 1 ? ' on this level' : '') + ', ' + and(late) + '.' : ''); };
  if (a.early && a.ret <= B.bar && !a.retTooLong) W(0, (cc ? 'If bailing out: at' : 'At') + ' the planned turn you have ' + a.planTurn + ' bar, less than the Return pressure of ' + a.ret + ' bar.' + miss('ret', a.planTurnX));
  if (a.earlyAsc && a.levels[a.mark].asc <= B.bar && !a.retTooLong) W(0, (cc ? 'If bailing out: at' : 'At') + ' the planned ascent you have ' + a.levels[a.mark].planAsc + ' bar, less than the Ascent pressure of ' + a.levels[a.mark].asc + ' bar.' + miss('asc', a.levels[a.mark].planAscX));
  const po = PP(D) * B.o / 100, lim = cc ? 1.6 : p.set.po; if (po > lim + 0.005) W(po > 1.6 ? 1 : 0, (cc ? 'Bailout ' : '') + gasName(B) + ' gives ' + po.toFixed(2) + ' bar of oxygen at ' + D + ' m, over ' + lim.toFixed(1) + ' bar.');
  const gd = cc ? null : B; if (gd) { const e = Math.round((PP(D) * (100 - gd.h) / 100 - d.e.SP) / d.e.K), n = den(gd.o, gd.h) * PP(D); if (e > p.set.nl) W(0, gasName(gd) + ' feels like ' + e + ' m of air at ' + D + ' m, over your ' + p.set.nl + ' m narcotic limit.'); if (n > 5.2) W(0, gasName(gd) + ' has a density of ' + n.toFixed(1) + ' g/L at ' + D + ' m, over the ' + (n > 6.2 ? '6.2 maximum.' : '5.2 ideal.')); }
  if (cc) { const pd = PP(D) * q.dl.o / 100, sp = Math.max(pd, q.spb), nn = 100 - q.dl.o, ih = (PP(D) - sp) * q.dl.h / nn, i2 = PP(D) - sp - ih, e = Math.round((PP(D) - ih - d.e.SP) / d.e.K), n = sp * 1.429 + ih * 0.1786 + i2 * 1.251, l = a.loop;
    if (pd > q.spb + 0.005) W(pd > 1.6 ? 1 : 0, 'The diluent alone gives ' + pd.toFixed(2) + ' bar of oxygen at ' + D + ' m, over your ' + q.spb + ' bar setpoint.'); if (e > p.set.nl) W(0, 'The loop feels like ' + e + ' m of air at ' + D + ' m, over your ' + p.set.nl + ' m narcotic limit.'); if (n > 5.2) W(0, 'The loop has a density of ' + n.toFixed(1) + ' g/L at ' + D + ' m, over the ' + (n > 6.2 ? '6.2 maximum.' : '5.2 ideal.'));
    if (l.o2Short) W(1, 'Onboard oxygen does not cover the dive.'); if (l.dilShort) W(1, 'Onboard diluent does not cover the dive.'); else if (l.dilRes) W(0, 'Onboard diluent covers the dive, but not your reserve of ' + q.rx + ' times.');
    if (l.scr !== null && l.scr < 0) W(1, 'The dive is ' + Math.ceil(-l.scr) + ' min longer than your ' + q.scr + ' min scrubber.'); else if (l.scr !== null && l.scr < 60) W(0, 'You surface with ' + Math.floor(l.scr) + ' min of scrubber time left.'); }
  else if (d.tra) { const T = d.tra; if (T.i === null) W(1, gasName(B) + ' has too little oxygen above ' + T.min + ' m. ' + (T.list.length ? 'Choose a travel gas for the start of the dive.' : 'You need a travel gas. Carry one you can breathe at the surface and at ' + T.lo + ' m, such as EAN 50.')); else W(2, 'You start on ' + d.tanks[T.i + 1].n + ' and switch to ' + gasName(B) + ' at ' + Math.min(T.d, d.L[0].d) + ' m.');
    if (T.i !== null) { const g = d.tanks[T.i + 1], x = Math.min(T.d, d.L[0].d), n = den(g.g.o, g.g.h) * PP(x), e = Math.round((PP(x) * (100 - g.g.h) / 100 - d.e.SP) / d.e.K); if (n > 6.2) W(0, 'The travel gas ' + g.n + ' has a density of ' + n.toFixed(1) + ' g/L at ' + x + ' m, over the 6.2 maximum, and feels like ' + e + ' m of air.'); } }
  // Every open circuit gas, at the depths where it is really breathed: with nothing lost, and with each deco gas lost
  d.tanks.forEach((t, j) => { let hi = 0, hd = 0, lo = 9, ld = 0, all = false; for (let i = -1; i < d.deco.length; i++) { let g0 = null, d0 = 0; for (const z of d.run(d.L, d.R(d.sum(d.L)), i, cc).rows) { if (z.g.n === t.key) { const from = g0 === t.key ? Math.max(d0, z.d) : z.d, o1 = PP(from) * t.g.o / 100, o2 = PP(z.d) * t.g.o / 100; if (o1 > hi) { hi = o1; hd = from; } if (o2 < lo - 1e-9 && !(i >= 0 && all && lo < 0.18 - 1e-9)) { lo = o2; ld = z.d; all = i < 0; } } g0 = z.g.n; d0 = z.d; } }
    if (j && hi > 1.625) W(1, t.n + ' gives ' + hi.toFixed(2) + ' bar of oxygen at ' + hd + ' m, where you switch to it. The maximum is 1.6 bar.');
    if ((cc || j || (d.tra && d.tra.i !== null)) && lo < 0.18 - 1e-9) W(all ? 1 : 0, (cc ? 'Bailout ' : '') + t.n + ' gives only ' + lo.toFixed(2) + ' bar of oxygen at ' + ld + ' m' + (all ? ', where this plan still breathes it.' : ', and you would breathe it there after losing a deco gas.')); });
  if (D > 55 && !B.h && !cc) W(1, gasName(B) + ' deeper than 55 m. Add helium for this depth.');
  d.deco.forEach((g, i) => { if (g.o < p.bottom.o) W(1, 'Deco gas ' + d.tanks[i + 1].n + ' has less oxygen than the ' + (cc ? 'bailout' : 'bottom') + ' gas. Check the mix.'); });
  // Bailout with much more helium than the diluent: helium goes in faster than nitrogen comes out, so the ceiling can rise at the first stops. The schedule stays: GasPlanner gives the same stops and Subsurface mostly too, but with over 40 points more helium it sometimes plans longer, once more than twice as long. So the diver is warned in red.
  if (cc) d.tanks.forEach((t) => { if (t.g.h - q.dl.h > 20) W(1, 'Bailout gas ' + t.n + ' has much more helium than the diluent ' + gasName(q.dl) + '. Helium goes in faster than nitrogen comes out, so during the first stops your ceiling can move deeper than you are. Slate\'s stops can be too short with this gas: Subsurface can plan more than twice the time. Choose a bailout gas closer to the diluent.'); });
  a.tanks.forEach((t, j) => { if (j && !cc && !(t.end[0].used > 0.5)) W(2, t.n + ' is never breathed on this dive.'); });
  a.rows.forEach((z, i) => { if (z.ph !== 'Gas switch' || D < p.set.icd || !i) return; const y = a.rows[i - 1].g, h = 100 * (y.h - z.g.h), n = 100 * ((1 - z.g.o - z.g.h) - (1 - y.o - y.h)); if (y.h > 0.005 && (n > 20 || h > 15)) W(0, 'Switch at ' + z.d + ' m: helium down ' + Math.round(h) + ' points, nitrogen up ' + Math.max(0, Math.round(n)) + ' points. Risk of inner ear bends.'); });
  return w.sort((x, y) => (x.s === 1 ? 0 : x.s === 0 ? 1 : 2) - (y.s === 1 ? 0 : y.s === 0 ? 1 : 2));
}
const api = { clean, whatifs, carry, warnings, VERSION, FLOOR, CAP, DEF, Engine, Dive, analyse, maximum, room, keepBar, RULES, RULESD, oxyFit, propose, info, gasName, den, whyText, tankWord };

if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Calc = api;
})(typeof self !== 'undefined' ? self : this);
