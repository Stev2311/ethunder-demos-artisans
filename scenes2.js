/* Univers « Prestige » : coupe de maison en 2D, dessin d'architecte au trait.
   Même histoire de 12 s (classes prob / fix / fixb / arr), mais un tout autre langage visuel. */
const SEC = (() => {
  const K = "#1d2630";
  const r = (x, y, w, h, fill = "#fff", ex = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${K}" stroke-width="2.4" stroke-linejoin="round" ${ex}/>`;
  const rf = (x, y, w, h, fill, ex = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" ${ex}/>`;
  const p = (d, fill = "none", w = 2.4, ex = "") => `<path d="${d}" fill="${fill}" stroke="${K}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${ex}/>`;
  const c = (x, y, rr, fill = "#fff", ex = "") => `<circle cx="${x}" cy="${y}" r="${rr}" fill="${fill}" stroke="${K}" stroke-width="2.4" ${ex}/>`;
  /* Coque de la maison : rez-de-chaussée 250-380, étage 130-250, toit jusqu'à 42 */
  const shell = (roof, wallTint = "#ffffff") =>
    rf(16, 380, 568, 14, "#e6e1d8") + rf(104, 380, 392, 8, K) +
    p("M86 134 L300 40 L514 134 Z", roof, 2.6) + r(378, 56, 22, 44, "#e9e5de") +
    r(110, 130, 380, 250, wallTint, 'stroke-width="3"') + rf(110, 247, 380, 7, K) +
    p("M300 254 V380") + p("M330 130 V247");
  /* Mobilier au trait */
  const bath = r(126, 338, 104, 30, "#fff", 'rx="12"') + p("M140 338 V322 q0-8 8-8 h10") + c(158, 314, 3, "#fff");
  const sink = r(246, 318, 36, 8, "#fff", 'rx="3"') + p("M264 318 V306 h8") + r(250, 326, 28, 54, "#fff");
  const kitchen = r(380, 330, 104, 50, "#fff") + p("M380 344 H484") + p("M432 344 V380") + r(400, 268, 70, 26, "#fff") + c(415, 356, 3, K) + c(450, 356, 3, K);
  const bed = r(126, 214, 150, 26, "#fff", 'rx="6"') + r(126, 196, 34, 44, "#fff", 'rx="6"') + p("M170 214 q20-14 46 0");
  const desk = r(352, 214, 90, 8, "#fff") + p("M360 222 V247 M434 222 V247") + r(388, 186, 30, 22, "#fff", 'rx="3"') + p("M403 208 V214");
  const win = (x, y) => r(x, y, 46, 40, "#dff0fb") + p(`M${x + 23} ${y} V${y + 40} M${x} ${y + 20} H${x + 46}`, "none", 1.6);
  /* Artisan de profil, même trait que le dessin. dir = 1 regarde à droite */
  const man = o => {
    const { x, y } = o, d = o.dir || 1, sh = o.shirt, sk = o.skin || "#e8b996";
    const hand = o.hand, sx = x + 2 * d, sy = y - 60;
    const mx = (sx + hand[0]) / 2 + 6 * d, my = (sy + hand[1]) / 2 + 10;
    return `<g class="arr" style="--ax:${o.from}px;--ay:0px"><g class="who ${o.anim}">` +
      `<ellipse cx="${x}" cy="${y + 2}" rx="20" ry="4" fill="${K}" opacity=".14"/>` +
      p(`M${x - 5} ${y - 34} L${x - 8} ${y}`, "none", 5) + p(`M${x + 5} ${y - 34} L${x + 8 * d} ${y}`, "none", 5) +
      `<g class="tor" style="transform-origin:${x}px ${y - 34}px">` +
      r(x - 11, y - 70, 22, 38, sh, 'rx="8"') + (o.bib ? rf(x - 7, y - 58, 14, 22, o.bib) : "") +
      `<g class="hd" style="transform-origin:${x}px ${y - 72}px">` + c(x + 2 * d, y - 81, 10, sk) +
      (o.helmet ? p(`M${x - 9 + 2 * d} ${y - 83} a11 10 0 0 1 22 0 Z`, o.helmet, 2) : p(`M${x - 8 + 2 * d} ${y - 85} q10 -10 20 -2 q-6 -2 -10 2 z`, o.hair || K, 2)) + `</g>` +
      `<g class="act" style="transform-origin:${sx}px ${sy}px">${o.tool || ""}<path d="M${sx} ${sy} Q${mx} ${my} ${hand[0]} ${hand[1]}" stroke="${K}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M${sx} ${sy} Q${mx} ${my} ${hand[0]} ${hand[1]}" stroke="${sh}" stroke-width="3.6" fill="none" stroke-linecap="round"/>${c(hand[0], hand[1], 4, sk)}</g>` +
      `</g></g></g>`;
  };
  const roomTint = (fill, cls) => `<g class="${cls} nd">${rf(112, 132, 216, 115, fill)}${rf(332, 132, 156, 115, fill)}${rf(112, 254, 186, 124, fill)}${rf(302, 254, 186, 124, fill)}</g>`;
  return { K, r, rf, p, c, shell, bath, sink, kitchen, bed, desk, win, man, roomTint };
})();

const SCENES2 = {
  plombier(c) {
    const { r, rf, p, c: ci, shell, bath, sink, kitchen, bed, desk, win, man, roomTint, K } = SEC, P = [];
    P.push({ o: 0, dp: 0, s: shell(c.p) });
    P.push({ o: 1, dp: 1, s: win(190, 150) + win(400, 150) + bed + desk + bath + sink + kitchen });
    /* Chaudière + réseau dans les murs */
    const net = "M470 300 V262 H316 V200 H340 M316 262 H292 V318 M316 200 V170 H180 V196";
    P.push({ o: 2, dp: 1, s: r(452, 268, 30, 46, "#fff", 'rx="4"') + ci(467, 284, 5, c.a) + p(net, "none", 5) + `<g class="fix">${`<path class="flow" d="${net}" stroke="${c.a}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`}</g>` +
      [[150, 196], [360, 196], [140, 326]].map(([x, y]) => r(x, y, 26, 20, "#fff", 'rx="3"') + p(`M${x + 7} ${y} V${y + 20} M${x + 13} ${y} V${y + 20} M${x + 19} ${y} V${y + 20}`, "none", 1.4)).join("") });
    P.push({ o: 3, dp: 1, s: `<g class="fix nd">${[[163, 188], [373, 188], [153, 318]].map(([x, y], i) => `<path class="wave" style="animation-delay:${i * .3}s" d="M${x} ${y} q5 -6 0 -12 q-5 -6 0 -12" stroke="#ff8a4c" stroke-width="2.4" fill="none" stroke-linecap="round"/>`).join("")}</g>` });
    P.push({ o: 4, dp: 0, s: roomTint("rgba(96,160,255,.18)", "prob") + roomTint("rgba(255,150,70,.08)", "fix") +
      `<g class="prob nd">${Array.from({ length: 16 }, (_, i) => `<circle class="snow" style="animation-delay:${(i * .37 % 2.4).toFixed(2)}s" cx="${125 + (i * 97 % 355)}" cy="${145 + (i * 53 % 200)}" r="${1.6 + i % 3 * .7}" fill="#9cc8ff"/>`).join("")}` +
      `<g class="drop"><ellipse cx="264" cy="300" rx="3" ry="5" fill="#4fb3ff"/></g>${r(252, 366, 22, 14, "#e9eef3", 'rx="2"')}</g>` +
      r(224, 274, 40, 24, "#fff", 'rx="4"') + `<text class="prob nd" x="244" y="291" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-weight="700" font-size="12" fill="#3b82f6">12°</text><text class="fix nd" x="244" y="291" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-weight="700" font-size="12" fill="#e8662e">21°</text>` });
    const H = [262, 334];
    P.push({ o: 5, dp: 2, s: man({ x: 232, y: 378, dir: 1, from: 330, shirt: c.p, bib: "#1b3b56", hand: H, anim: "w-plomb", tool: `<g transform="rotate(-30 ${H[0]} ${H[1]})">${rf(H[0] - 2, H[1] - 3, 22, 6, "#9aa7b4")}${p(`M${H[0] + 20} ${H[1] - 7} h6 v14 h-6`, "none", 2.6)}</g>` }) });
    return { parts: P, loop: "", steps: ["Diagnostic", "Réseau d'eau", "Raccordements", "Eau chaude"] };
  },
  electricien(c) {
    const { r, rf, p, c: ci, shell, bath, sink, kitchen, bed, desk, win, man, K } = SEC, P = [];
    P.push({ o: 0, dp: 0, s: shell(c.p) });
    P.push({ o: 1, dp: 1, s: win(190, 150) + win(400, 150) + bed + desk + bath + sink + kitchen });
    const lamps = [[220, 132], [410, 132], [205, 254], [395, 254]];
    const cab = "M462 286 V262 H300 M462 262 V200 H330 M330 200 V140 H220 M410 140 H330 M300 262 V254 M205 262 H300 M395 254 V262";
    P.push({ o: 2, dp: 1, s: p(cab, "none", 3.2) + `<g class="fix"><path class="flow" d="${cab}" stroke="${c.a}" stroke-width="2" fill="none"/></g>` + r(448, 286, 30, 44, "#f4f5f8", 'rx="3"') + [0, 1, 2].map(i => rf(453, 293 + i * 11, 20, 6, K)).join("") +
      `<g class="prob nd">${ci(463, 324, 3.5, "#e5484d")}</g><g class="fix nd">${ci(463, 324, 3.5, "#47c07a")}</g>` });
    P.push({ o: 3, dp: 1, s: lamps.map(([x, y]) => p(`M${x} ${y} V${y + 14}`) + p(`M${x - 12} ${y + 26} L${x - 6} ${y + 14} H${x + 6} L${x + 12} ${y + 26} Z`, "#2a3242", 2)).join("") +
      `<g class="fix nd">${lamps.map(([x, y], i) => `<path class="beam" style="animation-delay:${i * .25}s" d="M${x - 12} ${y + 27} L${x - 52} ${y + 110} H${x + 52} L${x + 12} ${y + 27} Z" fill="${c.a}" opacity=".22"/><ellipse cx="${x}" cy="${y + 28}" rx="9" ry="3.5" fill="${c.a}"/>`).join("")}</g>` });
    P.push({ o: 4, dp: 0, s: `<g class="prob nd"><g class="flick">${rf(112, 132, 216, 115, "rgba(10,14,30,.55)")}${rf(332, 132, 156, 115, "rgba(10,14,30,.55)")}${rf(112, 254, 186, 124, "rgba(10,14,30,.55)")}${rf(302, 254, 186, 124, "rgba(10,14,30,.55)")}</g><path class="spark" d="M444 300 l5 9 9 4-9 4-5 9-4-9-9-4 9-4z" fill="#ffd24a"/></g>` });
    const H = [450, 306];
    P.push({ o: 5, dp: 2, s: man({ x: 418, y: 378, dir: 1, from: 260, shirt: "#2d3a6b", helmet: c.a, hand: H, anim: "w-elec", tool: `<g transform="rotate(-60 ${H[0]} ${H[1]})">${rf(H[0] - 3, H[1] - 16, 6, 13, c.a)}${rf(H[0] - 1, H[1] - 26, 2, 11, "#9aa5b8")}</g>` }) });
    return { parts: P, loop: "", steps: ["Diagnostic", "Tableau", "Câblage", "Mise en lumière"] };
  },
  macon(c) {
    const { r, rf, p, c: ci, shell, bath, sink, kitchen, bed, desk, win, man, K } = SEC, P = [];
    P.push({ o: 0, dp: 0, s: shell("#8f8a82", "#fbfaf8") });
    P.push({ o: 1, dp: 1, s: win(190, 150) + win(400, 150) + bed + desk + bath + sink + kitchen });
    /* Mur extérieur droit en briques, avec une partie à remonter */
    let br = "", k = 0;
    for (let row = 0; row < 25; row++) {
      const y = 370 - row * 10, off = row % 2 ? 0 : 8;
      for (let j = 0; j < 2; j++) {
        const b = r(490 + off + j * 16 - (row % 2 ? 0 : 8), y, 15, 9, j % 2 ? c.p : "#c4673f", 'stroke-width="1.2"');
        br += row >= 13 && row <= 19 ? `<g class="fixb" style="--k:${k++}">${b}</g>` : b;
      }
    }
    P.push({ o: 2, dp: 1, s: br });
    P.push({ o: 3, dp: 1, s: `<g class="prob nd">${p("M498 372 L506 352 L494 334 L508 312 L498 292", "none", 2.6)}${p("M300 300 L310 288 L304 276 L314 262", "none", 2)}${r(520, 364, 15, 9, c.p, 'stroke-width="1.2" transform="rotate(18 527 368)"')}${r(546, 370, 15, 9, "#c4673f", 'stroke-width="1.2" transform="rotate(-12 553 374)"')}${[0, 1, 2, 3, 4].map(i => ci(532 + i * 9, 377 - (i % 2) * 3, 2, "#a99b8a", 'stroke-width="0"')).join("")}</g>` });
    /* Échafaudage */
    P.push({ o: 4, dp: 2, s: p("M532 380 V150 M578 380 V150", "none", 3) + r(526, 250, 58, 7, "#c79a5b") + p("M532 300 L578 250 M532 250 L578 200", "none", 1.6) + r(526, 150, 58, 6, "#c79a5b") });
    const H = [516, 196], H2 = [520, 206];
    P.push({ o: 5, dp: 2, s: `<g class="nd">${[0, 1, 2].map(i => ci(512, 200, 2.5, "#d9cbb5", `class="dust" style="--dx:${(i - 1) * 10}px;stroke-width:0"`)).join("")}</g>` + man({ x: 552, y: 248, dir: -1, from: 120, shirt: c.a, helmet: "#f4f1ea", hand: H, anim: "w-macon", tool: r(H2[0] - 22, H2[1] - 12, 15, 9, "#d9764a", 'stroke-width="1.2"') + p(`M${H[0] + 4} ${H[1] + 4} l10 6 -14 4z`, "#c9d3dc", 1.4) }) });
    return { parts: P, loop: "", steps: ["Fondations", "Premiers rangs", "Élévation", "Linteau"] };
  },
  peintre(c) {
    const { r, rf, p, c: ci, shell, bath, sink, kitchen, bed, desk, win, man, K } = SEC, P = [];
    P.push({ o: 0, dp: 0, s: shell(c.p, "#efebe4") });
    /* Murs défraîchis puis repeints pièce par pièce */
    const rooms = [[112, 132, 216, 115, c.a], [332, 132, 156, 115, "#e6b04a"], [112, 254, 186, 124, "#7fa6c9"], [302, 254, 186, 124, c.p]];
    P.push({ o: 1, dp: 1, s: `<g class="nd">${rf(150, 150, 30, 40, "rgba(120,100,70,.18)", 'rx="12"')}${rf(360, 280, 50, 30, "rgba(120,100,70,.16)", 'rx="12"')}${rf(420, 160, 40, 26, "rgba(255,255,255,.7)", 'rx="6"')}</g>` +
      rooms.map(([x, y, w, h, col], i) => `<g class="fixb wipe nd" style="--k:${i * 3}"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${col}" opacity=".42"/></g>`).join("") });
    P.push({ o: 2, dp: 1, s: win(190, 150) + win(400, 150) + bed + desk + bath + sink + kitchen });
    /* Bâche, pots, escabeau */
    P.push({ o: 3, dp: 2, s: rf(130, 243, 190, 4, "#f7f5f1") + r(286, 228, 16, 18, "#fff", 'rx="2"') + rf(287, 229, 14, 5, c.a) + p("M380 378 L396 300 L412 378 M386 350 H406 M390 330 H402", "none", 2.4) });
    const H = [240, 196], top = [256, 160], bot = [214, 244];
    P.push({ o: 4, dp: 2, s: man({ x: 196, y: 246, dir: 1, from: -170, shirt: "#f2efe9", bib: "#dcd6cb", hair: "#7a3b1f", hand: H, anim: "w-peint", tool: p(`M${bot[0]} ${bot[1]} L${top[0]} ${top[1]}`, "none", 3) + r(top[0] - 14, top[1] - 8, 28, 12, "#f7f4ee", `rx="5" stroke="${c.a}"`) }) });
    return { parts: P, loop: "", steps: ["Protection", "Préparation", "Première couche", "Finitions"] };
  },
  menuisier(c) {
    const { r, rf, p, c: ci, shell, bath, sink, kitchen, bed, desk, win, man, K } = SEC, P = [];
    P.push({ o: 0, dp: 0, s: shell(c.p, "#fbf8f3") });
    P.push({ o: 1, dp: 1, s: bed + bath + sink + r(410, 300, 70, 80, "#fff") + p("M410 330 H480 M445 300 V380") });
    /* Fenêtre fêlée puis remplacée */
    P.push({ o: 2, dp: 1, s: r(190, 150, 46, 40, "#dff0fb") + `<g class="prob nd">${p("M196 156 L210 168 L204 176 L220 186", "none", 1.6)}</g><g class="fix nd">${r(188, 148, 50, 44, "none", `stroke="${c.a}" stroke-width="4"`)}${p("M213 148 V192 M188 170 H238", "none", 1.6)}</g>` });
    /* Escalier qui se construit marche par marche entre les deux niveaux */
    let st = "";
    for (let i = 0; i < 8; i++) { const x = 318 + i * 14, y = 366 - i * 15; st += `<g class="fixb" style="--k:${i}">${r(x, y, 28, 9, c.a, 'stroke-width="1.6"')}</g>`; }
    P.push({ o: 3, dp: 1, s: p("M314 378 L436 254", "none", 2.4, 'stroke-dasharray="4 6" class="prob nd"') + st + `<g class="fix nd">${p("M318 352 L440 232", "none", 2.6)}</g>` });
    P.push({ o: 4, dp: 2, s: `<g class="prob nd">${r(250, 368, 46, 8, c.a, 'transform="rotate(-6 273 372)"')}${r(262, 360, 40, 8, "#8a5a34", 'transform="rotate(8 282 364)"')}</g>` });
    const H = [348, 330];
    P.push({ o: 5, dp: 2, s: man({ x: 380, y: 378, dir: -1, from: 230, shirt: "#c8553d", bib: "#8a5a34", hand: H, anim: "w-menu2", tool: r(H[0] - 26, H[1] - 6, 26, 8, c.a, 'stroke-width="1.6"') }) });
    return { parts: P, loop: "", steps: ["Prise de cotes", "Découpe", "Assemblage", "Pose et finition"] };
  }
};
