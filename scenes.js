/* Scènes isométriques par métier. Chaque scène = pièces ordonnées (o) avec profondeur (dp) + boucles propres au métier. */
const ISO = (() => {
  const S = 24, OX = 300, OY = 206, C = Math.cos(Math.PI / 6);
  const pt = (x, y, z) => [OX + (x - y) * C * S, OY + (x + y) * 0.5 * S - z * S];
  const f = v => v.toFixed(1);
  const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const shade = (h, k) => "#" + hex(h).map(v => Math.round(v * (1 - k)).toString(16).padStart(2, "0")).join("");
  const tint = (h, k) => "#" + hex(h).map(v => Math.round(v + (255 - v) * k).toString(16).padStart(2, "0")).join("");
  const d = pts => "M" + pts.map(p => f(p[0]) + " " + f(p[1])).join("L") + "Z";
  const poly = (p3, c, x = "") => `<path data-f d="${d(p3.map(p => pt(...p)))}" fill="${c}" ${x}/>`;
  const box = (x, y, z, w, dd, h, c, x2 = "") =>
    poly([[x, y, z + h], [x + w, y, z + h], [x + w, y + dd, z + h], [x, y + dd, z + h]], c, x2) +
    poly([[x, y + dd, z], [x + w, y + dd, z], [x + w, y + dd, z + h], [x, y + dd, z + h]], shade(c, .1), x2) +
    poly([[x + w, y, z], [x + w, y + dd, z], [x + w, y + dd, z + h], [x + w, y, z + h]], shade(c, .22), x2);
  const ln = (p3, c, w, cls = "", x = "") => `<path class="${cls}" d="M${p3.map(p => pt(...p)).map(q => f(q[0]) + " " + f(q[1])).join("L")}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
  const rY = (x0, x1, z0, z1, y, c, x = "") => poly([[x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]], c, x);
  const rX = (y0, y1, z0, z1, x, c, xx = "") => poly([[x, y0, z0], [x, y1, z0], [x, y1, z1], [x, y0, z1]], c, xx);
  const rZ = (x0, x1, y0, y1, z, c, x = "") => poly([[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]], c, x);
  const dot = (x, y, z, r, c, cls = "", xx = "") => { const p = pt(x, y, z); return `<circle data-f class="${cls}" cx="${f(p[0])}" cy="${f(p[1])}" r="${r}" fill="${c}" ${xx}/>`; };
  const ov = (c, cls = "") => `<path class="nd ${cls}" d="${d([pt(0, 10, 0), pt(0, 10, 7), pt(0, 0, 7), pt(10, 0, 7), pt(10, 0, 0), pt(10, 10, 0)])}" fill="${c}"/>`;
  const rnd = (i, k) => { const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x); };
  const room = (wl, wr, fl, h = 7) =>
    rX(0, 10, 0, h, 0, wl) + rY(0, 10, 0, h, 0, wr) +
    rZ(-.4, 0, -.4, 10, h, tint(wl, .45)) + rZ(0, 10, -.4, 0, h, tint(wr, .45)) +
    rY(-.4, 0, -.5, h, 10, shade(wl, .14)) + rX(-.4, 0, -.5, h, 10, shade(wr, .2)) +
    box(0, 0, -.5, 10, 10, .5, fl) +
    rX(0, 10, 0, .35, .01, shade(wl, .08)) + rY(0, 10, 0, .35, .01, shade(wr, .08));
  /* Artisan stylisé (sans visage, style illustration éditoriale). feet = point au sol (x,y,z), dir 1 = tourné vers la droite.
     hands = [[sx,sy]...] cibles écran des mains ; tool = svg tenu ; cls = animation du bras + outil */
  const person = o => {
    const [fx, fy] = pt(...o.feet), d = o.dir || 1, X = v => f(fx + v * d), Y = v => f(fy + v);
    const sk = o.skin || "#e3b38f", sh = o.shirt, pa = o.pants || "#2b3440", hr = o.hair || "#2a1d16";
    const shL = [fx - 13 * d, fy - 90], shR = [fx + 13 * d, fy - 90];
    const arm = (s, h, w = 10) => { const mx = (s[0] + h[0]) / 2 + (o.elbow || 10) * d, my = (s[1] + h[1]) / 2 + 8; return `<path d="M${f(s[0])} ${f(s[1])} Q${f(mx)} ${f(my)} ${f(h[0])} ${f(h[1])}" stroke="${sh}" stroke-width="${w}" fill="none" stroke-linecap="round"/><circle data-f cx="${f(h[0])}" cy="${f(h[1])}" r="5.5" fill="${sk}"/>`; };
    const h = o.hands, og = (x, y) => `style="transform-origin:${f(x)}px ${f(y)}px"`;
    let legs = `<path data-f d="M${X(-13)} ${Y(-52)} L${X(-11)} ${Y(-2)} L${X(-3)} ${Y(-2)} L${X(0)} ${Y(-38)} L${X(3)} ${Y(-2)} L${X(11)} ${Y(-2)} L${X(13)} ${Y(-52)}Z" fill="${pa}"/>`;
    legs += `<path data-f d="M${X(-13)} ${Y(-3)} h${f(-5 * d)} a4 4 0 0 0 0 7 h${f(12 * d)}v-7z" fill="#1b2027"/><path data-f d="M${X(5)} ${Y(-3)} h${f(-2 * d)} v7 h${f(13 * d)} a4 4 0 0 0 0-7z" fill="#1b2027"/>`;
    let torso = `<path data-f d="M${X(-15)} ${Y(-50)} Q${X(-18)} ${Y(-80)} ${X(-14)} ${Y(-92)} Q${X(0)} ${Y(-98)} ${X(14)} ${Y(-92)} Q${X(18)} ${Y(-80)} ${X(15)} ${Y(-50)}Z" fill="${sh}"/>`;
    if (o.bib) torso += `<path data-f d="M${X(-9)} ${Y(-50)} L${X(-9)} ${Y(-78)} L${X(9)} ${Y(-78)} L${X(9)} ${Y(-50)}Z" fill="${o.bib}"/>`;
    if (o.belt) torso += `<rect data-f x="${f(fx - 15)}" y="${f(fy - 54)}" width="30" height="5" rx="2" fill="${o.belt}"/>`;
    let head = `<rect data-f x="${f(fx - 4)}" y="${f(fy - 102)}" width="8" height="8" fill="${sk}"/><circle data-f cx="${X(1)}" cy="${Y(-110)}" r="12" fill="${sk}"/>`;
    if (o.long) head += `<path data-f d="M${X(-11)} ${Y(-114)} Q${X(-16)} ${Y(-96)} ${X(-8)} ${Y(-88)} L${X(-2)} ${Y(-104)}Z" fill="${hr}"/>`;
    if (o.bun) head += `<circle data-f cx="${X(-11)}" cy="${Y(-120)}" r="6" fill="${hr}"/>`;
    head += o.helmet
      ? `<path data-f d="M${X(-13)} ${Y(-110)} a14 13 0 0 ${d > 0 ? 1 : 0} ${28 * d} 0z" fill="${o.helmet}"/><rect data-f x="${f(fx - 15)}" y="${f(fy - 111)}" width="31" height="4" rx="2" fill="${o.helmet}" style="filter:brightness(.85)"/>`
      : `<path data-f d="M${X(-12)} ${Y(-109)} a13 13 0 0 ${d > 0 ? 1 : 0} ${26 * d} -2 q${-8 * d} -5 ${-14 * d} -1 q${-6 * d} -3 ${-12 * d} 3z" fill="${hr}"/>`;
    const backArm = o.both ? "" : arm(shL, h[1], 9);
    const act = `<g class="act" ${og(shR[0], shR[1])}>${o.both ? arm(shL, h[1], 9) : ""}${o.tool || ""}${arm(shR, h[0])}</g>`;
    const wrap = x => o.arrive ? `<g class="arr" style="--ax:${o.arrive[0]}px;--ay:${o.arrive[1]}px">${x}</g>` : x;
    return wrap(`<g class="who ${o.anim || ""}"><ellipse class="shd" data-f cx="${f(fx)}" cy="${f(fy)}" rx="27" ry="8" fill="#000" opacity=".16" ${og(fx, fy)}/>${legs}` +
      `<g class="tor" ${og(fx, fy - 46)}>${o.back ? "" : backArm}${torso}<g class="hd" ${og(fx, fy - 100)}>${head}</g>${o.back ? backArm : ""}${act}</g></g>`);
  };
  return { pt, shade, tint, poly, box, ln, rY, rX, rZ, dot, room, f, person, ov, rnd };
})();

const SCENES = {
  plombier(c) {
    const { box, ln, rY, rX, rZ, dot, room, shade, tint } = ISO, P = [];
    const tile = "#e9eef2", tile2 = "#dde5eb";
    P.push({ o: 0, dp: 0, s: room(tile2, tile, "#cfd8df") });
    let g = ""; for (let i = 1; i < 10; i++) g += ln([[i, 0, 0], [i, 10, 0]], "#bcc7d0", 1) + ln([[0, i, 0], [10, i, 0]], "#bcc7d0", 1);
    for (let z = 1; z < 7; z++) g += ln([[0, 0, z], [10, 0, z]], "#d3dce3", 1) + ln([[0, 0, z], [0, 10, z]], "#cad3db", 1);
    P.push({ o: 1, dp: 0, s: g });
    P.push({ o: 2, dp: 1, s: box(.9, .1, 3.1, 1.8, 1.6, 3.4, "#f4f6f8") + rY(1.1, 2.5, 4.2, 4.5, 1.72, c.a) + dot(2.2, 1.72, 5.8, 3, "#47c07a", "blink") });
    const hot = [[1.8, .2, 3.1], [1.8, .2, 1.5], [5.2, .2, 1.5], [5.2, .2, 2.4]];
    const cold = [[2.3, .2, 3.1], [2.3, .2, 1.0], [5.8, .2, 1.0], [5.8, .2, 2.4]];
    P.push({ o: 3, dp: 1, s: ln(hot, c.a, 7) + ln(cold, "#7d93a6", 7) + `<g class="fix">${ln(hot, tint(c.a, .55), 2.4, "flow") + ln(cold, "#bfe3ff", 2.4, "flow")}</g>` });
    { let fins = ""; for (let x = 7.65; x < 9.2; x += .3) fins += ln([[x, .41, .55], [x, .41, 1.75]], "#d3dbe2", 2.2);
      let wv = ""; for (let i = 0; i < 3; i++) { const q = ISO.pt(7.9 + i * .55, .3, 2.05); wv += `<path class="wave" style="animation-delay:${i * .45}s" d="M${q[0].toFixed(1)} ${q[1].toFixed(1)} q5 -7 0 -14 q-5 -7 0 -14" stroke="#ff8a4c" stroke-width="2.6" fill="none" stroke-linecap="round"/>`; }
      P.push({ o: 4.5, dp: 1, s: box(7.4, .05, .4, 1.9, .35, 1.5, "#f6f8fa") + fins + `<g class="fix nd">${wv}</g>` });
      const tq = ISO.pt(3.35, .02, 3.88);
      P.push({ o: 4.6, dp: 1, s: rY(2.85, 3.85, 3.45, 4.35, .02, "#ffffff") + `<text class="prob nd" x="${tq[0].toFixed(1)}" y="${(tq[1] + 5).toFixed(1)}" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-weight="700" font-size="13" fill="#3b82f6">12°</text><text class="fix nd" x="${tq[0].toFixed(1)}" y="${(tq[1] + 5).toFixed(1)}" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-weight="700" font-size="13" fill="#e8662e">21°</text>` }); }
    P.push({ o: 4, dp: 1, s: rY(4.2, 6.8, 3.6, 6, .02, "#bcd9ea") + rY(4.5, 5.1, 4.2, 5.6, .03, "#e3f1f9") + `<g class="prob nd">${rY(4.2, 6.8, 3.6, 6, .04, "rgba(255,255,255,.6)")}</g>` });
    P.push({ o: 5, dp: 2, s: box(4, .1, 0, 3, 2.1, 2.3, "#2f3b47") + rY(4.3, 6.7, .3, 2.0, 2.21, shade("#2f3b47", -.1)) + ln([[5.5, 2.21, 1.1], [5.5, 2.21, 1.3]], "#c9d3dc", 3) });
    P.push({ o: 6, dp: 2, s: box(4.2, .3, 2.3, 2.6, 1.7, .3, "#ffffff") + ln([[5.5, .5, 2.6], [5.5, .5, 3.4], [5.5, 1.1, 3.4]], "#c9d3dc", 4) });
    P.push({ o: 7, dp: 2, s: box(.1, 5.6, 0, 3.4, 4.2, .25, "#ffffff") + rX(5.6, 9.8, .25, 6.4, 3.5, "rgba(170,210,235,.35)", 'stroke="#cfe6f3" stroke-width="1"') + ln([[.1, 7.6, 6], [.9, 7.6, 6], [.9, 7.6, 5.6]], "#c9d3dc", 3) });
    { const H = ISO.pt(7.05, 1.9, 2.35), H2 = ISO.pt(9.0, 2.4, 1.9);
      const wr = `<g transform="rotate(-20 ${H[0].toFixed(1)} ${H[1].toFixed(1)})"><rect x="${(H[0] - 26).toFixed(1)}" y="${(H[1] - 3).toFixed(1)}" width="28" height="6" rx="3" fill="#c9d3dc"/><path d="M${(H[0] - 26).toFixed(1)} ${(H[1] - 8).toFixed(1)} h-6 v16 h6" stroke="#c9d3dc" stroke-width="4" fill="none"/></g>`;
      P.push({ o: 7.5, dp: 3, s: ISO.person({ feet: [9.4, 2.1, 0], dir: -1, shirt: "#1f5f8b", pants: "#22303d", skin: "#e3b38f", hair: "#2a1d16", bib: "#174a6d", hands: [H, H2], tool: wr, anim: "w-plomb", elbow: 4, arrive: [150, 86] }) }); }
    P.push({ o: 8, dp: 3, s: box(7.6, 6.2, 0, 1.8, 1.1, .9, c.a) + box(7.6, 6.2, .9, 1.8, 1.1, .12, shade(c.a, .25)) + ln([[8.1, 6.75, 1.02], [8.1, 6.75, 1.4], [8.9, 6.75, 1.4], [8.9, 6.75, 1.02]], "#2f3b47", 2.5) });
    { let sn = ""; for (let i = 0; i < 18; i++) { const q = ISO.pt(1 + ISO.rnd(i, 1) * 8.5, 1 + ISO.rnd(i, 2) * 8.5, 3 + ISO.rnd(i, 3) * 3.5); sn += `<circle class="snow" style="animation-delay:${(ISO.rnd(i, 4) * 2.4).toFixed(2)}s" cx="${q[0].toFixed(1)}" cy="${q[1].toFixed(1)}" r="${(1.6 + ISO.rnd(i, 5) * 1.6).toFixed(1)}" fill="#ffffff"/>`; }
      P.push({ o: 9, dp: 0, s: `<g class="prob nd">${ISO.ov("rgba(96,160,255,.2)")}${sn}</g><g class="fix nd">${ISO.ov("rgba(255,150,70,.09)")}</g>` }); }
    const loop = `<g class="prob nd"><g class="drop">${dot(5.5, 1.1, 3.1, 3.2, "#4fb3ff")}</g></g>`;
    return { parts: P, loop, steps: ["Diagnostic", "Réseau d'eau", "Raccordements", "Eau chaude"] };
  },
  electricien(c) {
    const { box, ln, rY, rX, dot, room, shade, pt, f } = ISO, P = [];
    P.push({ o: 0, dp: 0, s: room("#e3e6ee", "#eef0f5", "#d4d8e2") });
    P.push({ o: 1, dp: 1, s: box(2, .1, 2, 3, .55, 4, "#d9dde6") + rY(2.2, 4.8, 2.2, 5.8, .66, "#f4f5f8") });
    let br = ""; for (let r = 0; r < 3; r++) for (let k = 0; k < 6; k++) br += rY(2.4 + k * .4, 2.7 + k * .4, 4.9 - r * 1.1, 5.5 - r * 1.1, .67, "#2a3242");
    br += `<g class="prob nd">${rY(2.8, 3.1, 3.8, 4.4, .68, "#e5484d")}</g><g class="fix nd">${rY(2.8, 3.1, 3.8, 4.4, .68, "#47c07a")}</g>`;
    P.push({ o: 2, dp: 1, s: br + rY(2.4, 4.6, 2.4, 2.7, .67, c.a) });
    const w1 = [[3, .2, 6], [3, .2, 6.6], [7.6, .2, 6.6], [7.6, .2, 4.9]];
    const w2 = [[4, .2, 2], [4, .2, 1.3], [7.6, .2, 1.3]];
    const w3 = [[2, .2, 4], [.2, .2, 4], [.2, 3, 4], [.2, 3, 1.4]];
    P.push({ o: 3, dp: 1, s: ln(w1, "#2a3242", 5) + ln(w2, "#2a3242", 5) + ln(w3, "#2a3242", 5) + `<g class="fix">${ln(w1, c.a, 2, "flow") + ln(w2, c.a, 2, "flow") + ln(w3, c.a, 2, "flow")}</g>` });
    const sc = pt(7.6, .2, 4.6);
    P.push({ o: 4, dp: 2, s: `<g class="fix nd"><circle class="halo" cx="${f(sc[0])}" cy="${f(sc[1] + 6)}" r="46" fill="${c.a}" opacity=".28"/></g>` + rY(7.35, 7.85, 4.5, 5.3, .22, "#c9ced8") + `<path data-f d="M${f(sc[0] - 16)} ${f(sc[1] + 4)} L${f(sc[0] - 8)} ${f(sc[1] - 10)} L${f(sc[0] + 8)} ${f(sc[1] - 10)} L${f(sc[0] + 16)} ${f(sc[1] + 4)}Z" fill="#2a3242"/><ellipse data-f cx="${f(sc[0])}" cy="${f(sc[1] + 5)}" rx="11" ry="5" fill="${c.a}"/><g class="prob nd"><ellipse cx="${f(sc[0])}" cy="${f(sc[1] + 5)}" rx="11" ry="5" fill="#59606e"/></g>` });
    P.push({ o: 5, dp: 2, s: rY(7.2, 8, .9, 1.7, .22, "#ffffff") + dot(7.5, .23, 1.3, 2, "#2a3242") + dot(7.75, .23, 1.3, 2, "#2a3242") + rX(2.6, 3.4, 1, 1.8, .02, "#ffffff") + rX(2.85, 3.15, 1.25, 1.55, .03, "#c9ced8") });
    P.push({ o: 6, dp: 2, s: box(.05, 6, 1.4, .6, 1.4, 2.2, "#1e2433") + rX(6.2, 7.2, 2.3, 3.3, .66, "#2e3648") + dot(.66, 6.7, 3.15, 3, "#47e07a", "blink") + ln([[.66, 6.7, 1.6], [1.4, 6.7, .6], [2.6, 7.4, .05], [3.6, 6.4, .05]], "#1e2433", 4) });
    P.push({ o: 7, dp: 3, s: ln([[8.6, 1.2, 0], [9.1, .5, 6.2]], "#c9a227", 4) + ln([[9.6, 1.6, 0], [9.9, .6, 6]], "#c9a227", 4) + [1, 2, 3, 4, 5].map(i => ln([[8.6 + i * .09, 1.2 - i * .13, i * 1.03], [9.6 + i * .06, 1.6 - i * .2, i * 1.0]], "#c9a227", 3)).join("") });
    { const H = ISO.pt(3.15, .75, 4.35), H2 = ISO.pt(4.3, 2.4, 1.9);
      const sd = `<g transform="rotate(-50 ${H[0].toFixed(1)} ${H[1].toFixed(1)})"><rect x="${(H[0] - 4).toFixed(1)}" y="${(H[1] - 20).toFixed(1)}" width="8" height="16" rx="3" fill="${c.a}"/><rect x="${(H[0] - 1.2).toFixed(1)}" y="${(H[1] - 32).toFixed(1)}" width="2.4" height="13" fill="#9aa5b8"/></g>`;
      P.push({ o: 6.5, dp: 3, s: ISO.person({ feet: [3.9, 2.7, 0], dir: 1, back: true, shirt: "#2d3a6b", pants: "#1e2433", skin: "#a8724d", hair: "#1c1410", bun: true, helmet: c.a, belt: "#c9a227", hands: [H, H2], tool: sd, anim: "w-elec", elbow: -6, arrive: [-150, 86] }) }); }
    P.push({ o: 8, dp: 3, s: box(5.8, 6.4, 0, 1.9, 1.2, .9, shade(c.p, -.2)) + box(5.8, 6.4, .9, 1.9, 1.2, .14, c.a) });
    P.push({ o: 9, dp: 0, s: `<g class="prob nd"><g class="flick">${ISO.ov("rgba(6,10,28,.58)")}</g></g>` });
    return { parts: P, loop: "", steps: ["Diagnostic", "Tableau", "Câblage", "Mise en lumière"] };
  },
  macon(c) {
    const { box, ln, dot, pt, f, shade } = ISO, P = [];
    P.push({ o: 0, dp: 0, s: box(-.6, -.6, -.7, 11.2, 9.6, .7, "#cfcac2") + ISO.rZ(-.6, 10.6, -.6, 9, 0, "#d9d4cc") });
    const brick = (x, y, z, w, dd, i) => box(x, y, z, w, dd, .42, i % 3 ? c.p : shade(c.p, -.12));
    for (let r = 0; r < 9; r++) {
      let s = "";
      const off = r % 2 ? .5 : 0;
      let kk = 0;
      for (let k = 0; k < 10; k++) { const x = off + k; if (x + .95 > 10) continue; if (r >= 3 && r <= 6 && x > 3.6 && x < 6.4) continue; const b = brick(x, 0, r * .46, .95, .8, k + r); s += r >= 6 && x < 3.2 ? `<g class="fixb" style="--k:${(r - 6) * 4 + kk++}">${b}</g>` : b; }
      for (let k = 0; k < 8; k++) { const y = .9 + (r % 2 ? 0 : .5) + k; if (y + .95 > 8.4) continue; const b = brick(0, y, r * .46, .8, .95, k + r + 1); s += r >= 7 && y > 4.8 ? `<g class="fixb" style="--k:${(r - 7) * 3 + kk++}">${b}</g>` : b; }
      P.push({ o: 1 + r, dp: 1, s, k: "course" });
    }
    P.push({ o: 10, dp: 1, s: box(3.4, 0, 3.22, 3.2, .8, .35, "#8f8a82") + `<g class="prob nd">${ln([[1.3, .81, 2.9], [1.7, .81, 2.3], [1.4, .81, 1.8], [2.0, .81, 1.2], [1.7, .81, .5]], "#3a1f14", 3)}${ln([[1.7, .81, 2.3], [2.4, .81, 2.0]], "#3a1f14", 2)}${ln([[.81, 3.0, 3.1], [.81, 3.5, 2.5], [.81, 3.2, 1.9], [.81, 3.7, 1.2]], "#3a1f14", 3)}</g>` });
    P.push({ o: 10.2, dp: 2, s: `<g class="prob nd">${box(1.4, 3.0, 0, .95, .8, .42, c.p)}${box(2.7, 2.2, 0, .8, .95, .42, shade(c.p, -.12))}${box(1.9, 4.1, 0, .95, .8, .42, c.p)}${[0, 1, 2, 3, 4].map(i => dot(1.2 + ISO.rnd(i, 7) * 2.5, 2.4 + ISO.rnd(i, 8) * 2.2, .05, 2 + ISO.rnd(i, 9) * 2, "#9c8f80")).join("")}</g>` });
    { const H = ISO.pt(4.6, .5, 4.45), H2 = ISO.pt(5.2, .5, 4.4);
      const dp = ISO.pt(4.8, .4, 4.16);
      P.push({ o: 14, dp: 2, s: [0, 1, 2, 3].map(i => `<circle class="dust" style="--dx:${(i - 1.5) * 12}px;animation-delay:${i * .04}s" cx="${dp[0].toFixed(1)}" cy="${dp[1].toFixed(1)}" r="${3 + i % 2}" fill="#d9cbb5"/>`).join("") });
      const bk = box(4.3, .02, 4.16, .95, .8, .42, ISO.tint(c.p, .08)) + `<path d="M${(H2[0] + 4).toFixed(1)} ${(H2[1] - 2).toFixed(1)} l22 -6 l-8 14z" fill="#c9d3dc"/>`;
      P.push({ o: 10.5, dp: 2, s: ISO.person({ feet: [5.9, 2.5, 0], dir: -1, shirt: "#e9a23b", pants: "#3b4a5a", skin: "#7a4a2e", hair: "#120c08", helmet: "#f4f1ea", hands: [H, H2], tool: bk, anim: "w-macon", both: true, elbow: 4, arrive: [150, 86] }) }); }
    P.push({ o: 11, dp: 2, s: ln([[9.8, 1.4, 0], [9.8, 1.4, 6.5]], "#5d6b7a", 3) + ln([[9.8, 3.4, 0], [9.8, 3.4, 6.5]], "#5d6b7a", 3) + box(9.2, 1.2, 2.6, 1.2, 2.4, .14, "#c79a5b") + box(9.2, 1.2, 5, 1.2, 2.4, .14, "#c79a5b") + ln([[9.8, 1.4, 2.7], [9.8, 3.4, 5.1]], "#5d6b7a", 2) });
    let pal = box(5.6, 4.6, 0, 2.2, 1.8, .25, "#b88a4f"); for (let l = 0; l < 3; l++) for (let k = 0; k < 2; k++) pal += box(5.7 + k * 1.05, 4.7, .25 + l * .42, 1, 1.6, .42, (l + k) % 2 ? c.p : shade(c.p, -.12));
    P.push({ o: 12, dp: 3, s: pal });
    const m = pt(3, 6.4, 1.5);
    P.push({ o: 13, dp: 3, s: box(2.2, 5.8, 0, 1.8, 1.4, .5, "#3b4a5a") + `<g class="spin" style="transform-origin:${f(m[0])}px ${f(m[1])}px"><ellipse data-f cx="${f(m[0])}" cy="${f(m[1])}" rx="30" ry="24" fill="${c.a}"/><path d="M${f(m[0] - 22)} ${f(m[1] - 6)} q22 14 44 0" stroke="${shade(c.a, .3)}" stroke-width="3" fill="none"/><path d="M${f(m[0] - 18)} ${f(m[1] + 8)} q18 12 36 0" stroke="${shade(c.a, .3)}" stroke-width="3" fill="none"/></g>` + dot(3, 6.4, 1.5, 5, "#3b4a5a") });
    return { parts: P, loop: "", steps: ["Fondations", "Premiers rangs", "Élévation", "Linteau"] };
  },
  peintre(c) {
    const { box, ln, rY, rX, rZ, dot, room, shade, pt, f } = ISO, P = [];
    P.push({ o: 0, dp: 0, s: room("#f3efe8", "#ece6dc", "#c9a983") });
    let pl = ""; for (let i = 1; i < 10; i++) pl += ln([[i, 0, 0], [i, 10, 0]], shade("#c9a983", .12), 1);
    P.push({ o: 1, dp: 0, s: pl + rZ(.5, 9.6, .6, 4.4, .02, "#f7f5f1") });
    P.push({ o: 1.5, dp: 1, s: rY(.3, 9.3, .2, 6.8, .015, "#cbc2b1") + [[1, 2.6, 3.4, 5.4], [4.2, 5.6, 1, 2.6], [6.6, 8.4, 3.8, 6], [2.6, 3.4, 1.2, 2]].map(([a, b, z0, z1], i) => rY(a, b, z0, z1, .016, i % 2 ? "rgba(255,255,255,.55)" : "rgba(110,90,60,.22)")).join("") + ln([[1.4, .017, 5.3], [1.9, .017, 4.4], [1.6, .017, 3.6]], "rgba(90,70,50,.4)", 2) });
    let st = ""; const cols = [c.a, c.p, "#e6b04a"];
    for (let i = 0; i < 9; i++) st += `<g class="strip" style="--i:${i}">${rY(.3 + i, 1.3 + i, .2, 6.8, .02, c.a)}</g>`;
    P.push({ o: 2, dp: 1, s: `<g class="wallpaint">${st}</g>` });
    P.push({ o: 3, dp: 1, s: rX(2.2, 4.6, 2.4, 5.2, .02, "#d8cfc0") + rX(2.4, 4.4, 2.6, 5.0, .03, cols[1]) + rX(2.4, 4.4, 2.6, 3.4, .04, shade(cols[1], .2)) });
    P.push({ o: 4, dp: 2, s: ln([[6, 1.2, 0], [6.4, .5, 5.4]], "#8a96a3", 4) + ln([[7.4, 1.2, 0], [7.0, .5, 5.4]], "#8a96a3", 4) + ln([[6, 2.6, 0], [6.4, .5, 5.4]], "#8a96a3", 3) + [1, 2, 3, 4].map(i => ln([[6 + i * .08, 1.2 - i * .14, i * 1.1], [7.4 - i * .08, 1.2 - i * .14, i * 1.1]], "#8a96a3", 3)).join("") });
    P.push({ o: 5, dp: 3, s: box(2.2, 6, 0, 1.1, 1.1, 1.2, "#e9edf1") + ISO.rZ(2.25, 3.25, 6.05, 7.05, 1.21, c.a) + box(3.5, 6.6, 0, .9, .9, .9, "#e9edf1") + ISO.rZ(3.55, 4.35, 6.65, 7.45, .91, c.p) + box(1.4, 7.6, 0, .8, .8, .7, "#e9edf1") + ISO.rZ(1.45, 2.15, 7.65, 8.35, .71, "#e6b04a") });
    P.push({ o: 6, dp: 3, s: box(5, 6.4, 0, 2, 1.4, .25, "#5d6b7a") + ISO.rZ(5.15, 6.85, 6.55, 7.65, .26, c.a) });
    const fp = pt(8, 7.8, .05);
    let fan = ""; ["#ff7a59", "#e6b04a", "#1f6f5c", "#7fa6c9", "#c86a8a", "#2a3242"].forEach((k, i) => fan += `<rect class="fan" style="--r:${-50 + i * 18}deg" x="${f(fp[0] - 6)}" y="${f(fp[1] - 62)}" width="14" height="62" rx="3" fill="${k}" transform-origin="${f(fp[0])} ${f(fp[1])}"/>`);
    P.push({ o: 7, dp: 3, s: fan + `<circle cx="${f(fp[0])}" cy="${f(fp[1])}" r="4" fill="#2a3242"/>` });
    const top = pt(4.9, .06, 4.5), bot = pt(4.7, 2.3, 1.0), H = pt(4.75, 1.75, 1.95), H2 = pt(4.8, 1.15, 2.75);
    const pole = `<path d="M${f(bot[0])} ${f(bot[1])} L${f(top[0])} ${f(top[1] + 12)}" stroke="#5d6b7a" stroke-width="4" stroke-linecap="round"/><path d="M${f(top[0])} ${f(top[1] + 12)} l0 -8" stroke="#5d6b7a" stroke-width="4"/><rect x="${f(top[0] - 24)}" y="${f(top[1] - 14)}" width="48" height="22" rx="10" fill="#f7f4ee" stroke="${c.a}" stroke-width="4"/>`;
    P.push({ o: 3.5, dp: 2, s: ISO.person({ feet: [4.0, 2.6, 0], dir: 1, shirt: "#f2efe9", bib: "#e2ddd3", pants: "#e2ddd3", skin: "#f0c4a0", hair: "#7a3b1f", bun: true, hands: [H, H2], tool: pole, anim: "w-peint", both: true, elbow: -4, arrive: [-150, 86] }) });
    const rp = pt(5, .4, 3);
    const roller = `<g class="roller" style="display:none"><path d="M${f(rp[0])} ${f(rp[1])} l26 54 l0 60" stroke="#5d6b7a" stroke-width="5" fill="none" stroke-linecap="round"/><rect x="${f(rp[0] - 24)}" y="${f(rp[1] - 15)}" width="48" height="24" rx="11" fill="#f7f4ee" stroke="${c.a}" stroke-width="4"/></g>`;
    return { parts: P, loop: roller, steps: ["Protection", "Préparation", "Première couche", "Finitions"] };
  },
  menuisier(c) {
    const { box, ln, rY, rX, dot, room, shade, pt, f } = ISO, P = [];
    const oak = c.a, wal = "#8a5a34";
    P.push({ o: 0, dp: 0, s: room("#ece6dc", "#e4ddd1", "#bdb7ad") });
    let peg = ""; for (let i = 0; i < 7; i++) for (let j = 0; j < 4; j++) peg += ISO.dot(5.2 + i * .55, .02, 3.6 + j * .55, 1.6, "#b7ab98");
    P.push({ o: 1, dp: 1, s: rY(5, 9, 3.3, 5.6, .01, "#d6c8b2") + peg + ln([[5.6, .05, 5.2], [5.6, .05, 4.3], [6.2, .05, 4.3]], "#4a5563", 4) + rY(7, 8.6, 4, 4.8, .04, "#9aa5b1") + rY(8.2, 8.6, 3.7, 4.8, .05, wal) });
    P.push({ o: 2, dp: 1, s: rX(2.4, 5.4, 2.6, 5.8, .02, oak) + rX(2.65, 5.15, 2.85, 5.55, .03, "#cfe6f3") + ln([[.04, 3.9, 2.85], [.04, 3.9, 5.55]], oak, 4) + ln([[.04, 2.65, 4.2], [.04, 5.15, 4.2]], oak, 4) });
    const prof = [[5.2, 2.6, 0], [5.2, 2.6, 3.3]]; for (let i = 5; i >= 0; i--) { prof.push([.4 + i * .8, 2.6, (i + 1) * .55]); prof.push([.4 + i * .8, 2.6, i * .55]); }
    P.push({ o: 3, dp: 2, s: ISO.poly(prof, wal) + ISO.poly(prof.map(q => [q[0], .45, q[2]]), shade(wal, .2)) });
    for (let i = 0; i < 6; i++) { const st = box(.4 + i * .8, .45, i * .55, .06, 2.15, .55, "#efe7da") + box(.4 + i * .8, .4, (i + 1) * .55 - .12, .86, 2.3, .12, i % 2 ? oak : shade(oak, .05)); P.push({ o: 4 + i, dp: 2, s: i >= 2 ? `<g class="fixb" style="--k:${(i - 2) * 2}">${st}</g>` : st, k: "step" }); }
    P.push({ o: 2.5, dp: 1, s: `<g class="prob nd">${ln([[.035, 3.0, 5.4], [.035, 3.5, 4.7], [.035, 3.2, 4.1], [.035, 3.7, 3.2]], "#6f8696", 2)}${ln([[.035, 3.5, 4.7], [.035, 4.3, 4.9]], "#6f8696", 1.6)}</g>` });
    P.push({ o: 12.5, dp: 3, s: `<g class="prob nd">${box(2.2, 3.6, 0, 1.6, .35, .14, shade(oak, .05))}${box(3.0, 4.3, 0, .35, 1.4, .14, oak)}</g>` });
    { const H = ISO.pt(7.35, 6.2, 2.98), H2 = ISO.pt(7.75, 6.15, 2.95);
      P.push({ o: 9.5, dp: 3, s: ISO.person({ feet: [7.6, 4.5, 0], dir: 1, shirt: "#c8553d", bib: "#8a5a34", pants: "#2f3a44", skin: "#d9a07a", hair: "#3a2a20", hands: [H, H2], tool: `${box(7, 6.05, 2.56, .8, .4, .32, "#4a5563")}${box(7.55, 6.1, 2.88, .15, .3, .22, oak)}`, anim: "w-menu", both: true, elbow: 6, arrive: [150, 86] }) }); }
    P.push({ o: 10, dp: 3, s: box(5.8, 5.6, 0, .25, .25, 2.1, wal) + box(8.9, 5.6, 0, .25, .25, 2.1, wal) + box(5.8, 6.9, 0, .25, .25, 2.1, wal) + box(8.9, 6.9, 0, .25, .25, 2.1, wal) + box(5.5, 5.4, 2.1, 4, 1.9, .3, oak) });
    P.push({ o: 11, dp: 3, s: box(6, 5.9, 2.4, 3.2, .7, .16, shade(oak, -.15)) });
    P.push({ o: 12, dp: 3, s: box(1, 6.4, 0, 3.4, .5, .18, oak) + box(1, 6.4, .18, 3.4, .5, .18, shade(oak, .08)) + box(1, 6.4, .36, 3.4, .5, .18, oak) + box(1.4, 7.2, 0, 2.6, .5, .18, wal) });
    const sp = pt(8, 6.6, 2.75);
    const loop = [0, 1, 2].map(i => `<path class="shav" style="animation-delay:${.75 + i * .53}s" d="M${f(sp[0] - 24)} ${f(sp[1])} q8 -14 18 -6 q6 6 -2 10" stroke="#f0cf9c" stroke-width="2.4" fill="none" stroke-linecap="round"/>`).join("");
    return { parts: P, loop, steps: ["Prise de cotes", "Découpe", "Assemblage", "Pose et finition"] };
  }
};
