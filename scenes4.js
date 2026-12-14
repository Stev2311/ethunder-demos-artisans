/* Univers « Atelier » : gros plan illustré sur l'objet du métier + artisan en buste, style illustration éditoriale à aplats doux.
   Même minuterie de 12 s pour l'avant / après (prob, fix, fixb). viewBox 0 0 520 440. */
const CLOSE = (() => {
  const f = v => (+v).toFixed(1);
  const R = (x, y, w, h, fill, rx = 0, ex = "") => `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${rx}" fill="${fill}" ${ex}/>`;
  const C = (x, y, r, fill, ex = "") => `<circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="${fill}" ${ex}/>`;
  const P = (d, fill = "none", ex = "") => `<path d="${d}" fill="${fill}" ${ex}/>`;
  const S = (d, col, w, ex = "") => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${ex}/>`;
  /* Artisan en buste, grand format. hand = cible de la main avant ; both = la main arrière suit l'outil */
  const bust = o => {
    const x = o.x, sk = o.skin, sh = o.shirt, hr = o.hair || "#2a1d16", d = o.dir || 1;
    const sx = x + 46 * d, sy = 330, [hx, hy] = o.hand, mx = (sx + hx) / 2 - 6 * d, my = Math.max(sy, hy) + 34;
    let s = `<g class="bz ${o.anim}">`;
    s += `<g class="bt" style="transform-origin:${x}px 440px">`;
    s += P(`M${x - 92} 440 C${x - 88} 350 ${x - 60} 318 ${x} 316 C${x + 60} 318 ${x + 88} 350 ${x + 92} 440Z`, sh);
    if (o.bib) s += P(`M${x - 34} 440 V372 q34 -14 68 0 V440Z`, o.bib);
    s += R(x - 15, 280, 30, 40, sk, 10) + P(`M${x - 15} 306 q15 12 30 0 V320 h-30z`, "rgba(0,0,0,.12)");
    s += `<g class="bh" style="transform-origin:${x}px 300px">` + C(x, 252, 38, sk) + C(x + 34 * d, 258, 8, sk);
    if (o.bun) s += C(x - 30 * d, 214, 15, hr);
    s += o.helmet
      ? P(`M${x - 42} 248 C${x - 42} 196 ${x + 42} 196 ${x + 42} 248Z`, o.helmet) + R(x - 50, 242, 100, 10, o.helmet, 5, 'style="filter:brightness(.85)"')
      : P(`M${x - 39} 250 C${x - 44} 200 ${x + 30} 196 ${x + 40} 236 C${x + 20} 222 ${x - 10} 226 ${x - 24} 236 C${x - 30} 242 ${x - 34} 250 ${x - 39} 250Z`, hr);
    s += C(x + 14 * d, 258, 3.4, "#1d2630") + S(`M${x + 6 * d} 276 q8 5 16 0`, "#1d2630", 3) + `</g>`;
    s += `<g class="ba" style="transform-origin:${sx}px ${sy}px">${o.tool || ""}` +
      S(`M${sx} ${sy} Q${mx} ${my} ${hx} ${hy}`, sh, 30) + S(`M${sx} ${sy} Q${mx} ${my} ${hx} ${hy}`, "rgba(0,0,0,.08)", 30, 'stroke-dasharray="0 1"') +
      C(hx, hy, 16, sk) + (o.glove ? C(hx, hy, 16, o.glove) : "") + `</g>`;
    return s + `</g></g>`;
  };
  const frame = (bg) => R(0, 0, 520, 440, bg, 0);
  const snow = (n, x0, x1, y0, y1, col = "#ffffff") => Array.from({ length: n }, (_, i) => C(x0 + (i * 71) % (x1 - x0), y0 + (i * 47) % (y1 - y0), 2 + i % 3, col, `class="snow" style="animation-delay:${(i * .31 % 2.4).toFixed(2)}s"`)).join("");
  return { f, R, C, P, S, bust, frame, snow };
})();

const SCENES4 = {
  plombier(c) {
    const { R, C, P, S, bust, snow } = CLOSE, Pt = [];
    Pt.push({ o: 0, dp: 0, s: R(0, 0, 520, 440, "#e9eef3") + R(0, 372, 520, 68, "#dfe5eb") + `<g class="prob nd">${R(0, 0, 520, 440, "rgba(110,170,255,.22)")}</g><g class="fix nd">${R(0, 0, 520, 440, "rgba(255,150,80,.14)")}</g>` });
    /* Thermostat mural */
    Pt.push({ o: 1, dp: 1, s: C(410, 96, 46, "#ffffff", 'style="filter:drop-shadow(0 8px 14px rgba(20,40,60,.15))"') + C(410, 96, 34, "#f3f6f9") +
      Array.from({ length: 9 }, (_, i) => { const a = (-150 + i * 37.5) * Math.PI / 180; return S(`M${410 + Math.cos(a) * 28} ${96 + Math.sin(a) * 28} L${410 + Math.cos(a) * 33} ${96 + Math.sin(a) * 33}`, "#9fb0c0", 2.4); }).join("") +
      `<g class="needle" style="transform-origin:410px 96px">${S("M410 96 L410 70", "#e8662e", 4)}</g>` + C(410, 96, 5, "#1d2630") +
      `<text class="prob nd" x="410" y="166" text-anchor="middle" font-family="Manrope,Inter,Arial,sans-serif" font-weight="800" font-size="20" fill="#3b82f6">12 °C</text><text class="fix nd" x="410" y="166" text-anchor="middle" font-family="Manrope,Inter,Arial,sans-serif" font-weight="800" font-size="20" fill="#e8662e">21 °C</text>` });
    /* Radiateur en fonte */
    let rad = R(236, 188, 244, 14, "#f8fafc", 7) + R(236, 336, 244, 14, "#f8fafc", 7);
    for (let i = 0; i < 8; i++) rad += R(242 + i * 29.5, 196, 24, 148, "#ffffff", 12, 'stroke="#d3dce5" stroke-width="2"');
    rad += R(250, 350, 12, 22, "#c9d3dc", 3) + R(454, 350, 12, 22, "#c9d3dc", 3);
    Pt.push({ o: 2, dp: 2, s: rad + `<g class="fix nd">${Array.from({ length: 8 }, (_, i) => R(244 + i * 29.5, 200, 20, 140, "#ff9b5e", 10, 'opacity=".45"')).join("")}${[0, 1, 2, 3].map(i => `<path class="wave" style="animation-delay:${i * .35}s" d="M${270 + i * 56} 176 q8 -10 0 -20 q-8 -10 0 -20" stroke="#ff8a4c" stroke-width="4" fill="none" stroke-linecap="round"/>`).join("")}</g>` +
      `<g class="prob nd">${Array.from({ length: 8 }, (_, i) => R(244 + i * 29.5, 200, 20, 140, "#cfe6ff", 10, 'opacity=".6"') + P(`M${246 + i * 29.5} 344 l5 14 5 -14z`, "#e6f3ff")).join("")}${snow(16, 30, 500, 20, 360)}</g>` });
    /* Tuyau cuivre + vanne qui fuit */
    Pt.push({ o: 3, dp: 2, s: S("M236 320 H200 V440", c.a, 16) + R(186, 304, 30, 30, "#b86a2e", 8) + R(194, 290, 14, 16, "#9aa7b4", 3) +
      `<g class="prob nd"><g class="drop">${P("M201 340 q-7 12 0 18 q7 -6 0 -18z", "#4fb3ff")}</g>${P("M150 430 q30 -14 70 0z", "#9fd0ff", 'opacity=".6"')}</g>` });
    const H = [200, 300];
    Pt.push({ o: 4, dp: 3, s: bust({ x: 92, skin: "#e3b38f", shirt: c.p, bib: "#173a55", hair: "#2a1d16", hand: H, anim: "b-twist", tool: `<g transform="rotate(-25 ${H[0]} ${H[1]})">${R(H[0] - 6, H[1] - 62, 12, 64, "#aab6c2", 6)}${P(`M${H[0] - 14} ${H[1] - 74} h28 v12 h-8 v-6 h-12 v6 h-8z`, "#aab6c2")}</g>` }) });
    return { parts: Pt, loop: "", steps: ["Diagnostic", "Réseau d'eau", "Raccordements", "Eau chaude"] };
  },
  electricien(c) {
    const { R, C, P, S, bust } = CLOSE, Pt = [];
    Pt.push({ o: 0, dp: 0, s: R(0, 0, 520, 440, "#eceef3") + R(0, 380, 520, 60, "#e1e4eb") });
    /* Ampoule suspendue */
    Pt.push({ o: 1, dp: 1, s: S("M150 0 V70", "#3a4150", 3) + R(140, 66, 20, 16, "#3a4150", 3) +
      `<g class="fix nd"><circle class="halo" cx="150" cy="104" r="70" fill="${c.a}" opacity=".3"/>${[0, 1, 2, 3, 4, 5].map(i => { const a = i * 60 * Math.PI / 180; return S(`M${150 + Math.cos(a) * 44} ${104 + Math.sin(a) * 44} L${150 + Math.cos(a) * 60} ${104 + Math.sin(a) * 60}`, c.a, 4); }).join("")}</g>` +
      C(150, 104, 24, "#d6dae2") + `<g class="fix nd">${C(150, 104, 24, "#ffe27a")}</g>` });
    /* Tableau électrique ouvert */
    let tb = R(214, 50, 268, 320, "#f7f8fa", 18, 'style="filter:drop-shadow(0 14px 22px rgba(20,30,60,.16))"') + R(232, 70, 232, 280, "#e4e8ef", 10);
    for (let r = 0; r < 3; r++) for (let k = 0; k < 5; k++) {
      const x = 246 + k * 42, y = 86 + r * 86;
      tb += R(x, y, 34, 66, "#ffffff", 6, 'stroke="#cfd6e0" stroke-width="2"');
      const bad = r === 1 && k === 2;
      tb += bad ? `<g class="prob nd">${R(x + 9, y + 36, 16, 20, "#e5484d", 4)}</g><g class="fix nd">${R(x + 9, y + 10, 16, 20, "#47c07a", 4)}</g>` : R(x + 9, y + 10, 16, 20, "#2a3242", 4);
    }
    tb += S("M270 370 V440 M300 370 V440 M330 370 V440", "#2a3242", 6) + `<g class="fix">${S("M270 370 V440 M300 370 V440 M330 370 V440", c.a, 2.4, 'class="flow"')}</g>`;
    Pt.push({ o: 2, dp: 2, s: tb + `<g class="prob nd"><path class="spark" d="M352 210 l7 14 14 7-14 7-7 14-7-14-14-7 14-7z" fill="#ffd24a"/></g>` });
    Pt.push({ o: 3, dp: 0, s: `<g class="prob nd"><g class="flick">${R(0, 0, 520, 440, "rgba(8,12,28,.5)")}</g></g>` });
    const H = [330, 252];
    Pt.push({ o: 4, dp: 3, s: bust({ x: 96, skin: "#a8724d", shirt: "#2d3a6b", hair: "#1c1410", bun: true, helmet: c.a, hand: H, anim: "b-screw", tool: `<g transform="rotate(-40 ${H[0]} ${H[1]})">${R(H[0] - 7, H[1] - 50, 14, 30, c.a, 5)}${R(H[0] - 2, H[1] - 74, 4, 26, "#9aa5b8", 2)}</g>` }) });
    return { parts: Pt, loop: "", steps: ["Diagnostic", "Tableau", "Câblage", "Mise en lumière"] };
  },
  macon(c) {
    const { R, C, P, S, bust } = CLOSE, Pt = [];
    Pt.push({ o: 0, dp: 0, s: R(0, 0, 520, 440, "#efe9e1") + R(0, 396, 520, 44, "#e2d9cc") });
    /* Mur de briques en gros plan, avec une brèche à combler */
    let wall = "", k = 0;
    for (let r = 0; r < 12; r++) for (let j = -1; j < 7; j++) {
      const x = 170 + j * 58 + (r % 2 ? 29 : 0), y = 372 - r * 28;
      if (x + 54 < 170 || x > 520) continue;
      const col = (r * 7 + j * 3) % 4 === 0 ? "#c4673f" : (r + j) % 3 === 0 ? "#a9502f" : c.p;
      const b = R(x, y, 54, 24, col, 3);
      wall += r >= 4 && r <= 7 && j >= 1 && j <= 3 ? `<g class="fixb" style="--k:${k++}">${b}</g>` : b;
    }
    Pt.push({ o: 1, dp: 1, s: R(170, 64, 350, 334, "#d8cbb9") + wall });
    Pt.push({ o: 2, dp: 2, s: `<g class="prob nd">${S("M232 70 L250 112 L236 150 L262 196 L246 240", "#3a1f14", 4)}${S("M440 300 L456 330 L446 360", "#3a1f14", 3)}${R(300, 400, 54, 24, c.p, 3, 'transform="rotate(10 327 412)"')}${R(372, 404, 54, 24, "#c4673f", 3, 'transform="rotate(-8 399 416)"')}${[0, 1, 2, 3, 4, 5].map(i => C(250 + i * 30, 424 - (i % 2) * 6, 4, "#b9ab98")).join("")}</g>` +
      `<g class="fix nd">${R(250, 46, 200, 22, "#e6b04a", 6)}${R(336, 50, 28, 14, "#dff6e5", 7)}${C(350, 57, 5, "#47c07a")}</g>` });
    const H = [330, 200];
    Pt.push({ o: 3, dp: 3, s: bust({ x: 90, skin: "#7a4a2e", shirt: c.a, hair: "#120c08", helmet: "#f4f1ea", hand: H, anim: "b-lay", tool: R(H[0] - 6, H[1] - 30, 54, 24, "#d9764a", 3) + P(`M${H[0] - 20} ${H[1] + 10} l-34 14 30 10z`, "#c9d3dc") }) });
    return { parts: Pt, loop: "", steps: ["Fondations", "Premiers rangs", "Élévation", "Linteau"] };
  },
  peintre(c) {
    const { R, C, P, S, bust } = CLOSE, Pt = [];
    Pt.push({ o: 0, dp: 0, s: R(0, 0, 520, 440, "#efebe4") + R(0, 392, 520, 48, "#c9a983") + R(0, 380, 520, 14, "#ffffff") });
    /* Mur défraîchi */
    Pt.push({ o: 1, dp: 1, s: R(150, 30, 370, 350, "#d6cdbd") + [[190, 80, 70, 90], [380, 230, 90, 60], [300, 60, 50, 40]].map(([x, y, w, h], i) => R(x, y, w, h, i % 2 ? "rgba(110,90,60,.2)" : "rgba(255,255,255,.55)", 20)).join("") + S("M210 260 q20 30 4 60", "rgba(90,70,50,.35)", 4) });
    /* Bandes de peinture fraîche, posées une à une */
    let st = ""; for (let i = 0; i < 8; i++) st += `<g class="strip" style="--i:${i}">${R(150 + i * 46.25, 30, 47, 350, c.a)}</g>`;
    Pt.push({ o: 2, dp: 1, s: st });
    /* Nuancier et pot */
    Pt.push({ o: 3, dp: 2, s: R(410, 336, 70, 56, "#e9edf1", 10) + R(410, 336, 70, 14, c.a, 7) + [c.a, "#e6b04a", c.p, "#7fa6c9", "#c86a8a"].map((k, i) => `<rect class="fan" style="--r:${-40 + i * 16}deg" x="300" y="330" width="16" height="66" rx="4" fill="${k}" transform-origin="308 396"/>`).join("") + C(308, 396, 5, "#2a3242") });
    const H = [236, 312], top = [300, 120];
    Pt.push({ o: 4, dp: 3, s: bust({ x: 92, skin: "#f0c4a0", shirt: "#f2efe9", bib: "#dcd6cb", hair: "#7a3b1f", bun: true, hand: H, anim: "b-roll", tool: S(`M${H[0]} ${H[1]} L${top[0]} ${top[1]}`, "#5d6b7a", 7) + R(top[0] - 40, top[1] - 20, 80, 30, "#f7f4ee", 14, `stroke="${c.a}" stroke-width="6"`) }) });
    return { parts: Pt, loop: "", steps: ["Protection", "Préparation", "Première couche", "Finitions"] };
  },
  menuisier(c) {
    const { R, C, P, S, bust } = CLOSE, Pt = [];
    Pt.push({ o: 0, dp: 0, s: R(0, 0, 520, 440, "#ece6dc") + R(0, 392, 520, 48, "#bdb7ad") });
    /* Fenêtre en bois : de travers et fêlée, puis redressée et neuve */
    const win = R(210, 50, 270, 310, c.a, 14) + R(230, 70, 230, 270, "#cfe6f3", 6) + R(338, 70, 14, 270, c.a) + R(230, 198, 230, 14, c.a) +
      R(202, 352, 286, 18, "#8a5a34", 5) + `<g class="shine nd"><path d="M250 70 l40 0 -60 270 -40 0z" fill="#ffffff" opacity=".45"/></g>`;
    Pt.push({ o: 1, dp: 1, s: `<g class="tilt" style="transform-origin:345px 360px">${win}<g class="prob nd">${S("M262 92 L292 140 L276 170 L312 190", "#7f97a8", 3)}${S("M380 236 L410 270 L398 300", "#7f97a8", 3)}</g></g>` });
    /* Planche et rabot sur l'appui */
    Pt.push({ o: 2, dp: 2, s: `<g class="prob nd">${R(240, 396, 120, 14, "#8a5a34", 4, 'transform="rotate(-8 300 403)"')}</g>` + `<g class="fix nd">${C(222, 120, 5, "#4a5563")}${C(222, 290, 5, "#4a5563")}</g>` });
    const H = [224, 288];
    Pt.push({ o: 3, dp: 3, s: bust({ x: 92, skin: "#d9a07a", shirt: "#c8553d", bib: "#8a5a34", hair: "#3a2a20", hand: H, anim: "b-screw", tool: `<g transform="rotate(-70 ${H[0]} ${H[1]})">${R(H[0] - 8, H[1] - 48, 16, 32, "#2f3a44", 5)}${R(H[0] - 2, H[1] - 66, 4, 20, "#9aa5b8", 2)}</g>` }) });
    return { parts: Pt, loop: "", steps: ["Prise de cotes", "Découpe", "Assemblage", "Pose et finition"] };
  }
};
