/* Univers « Nuit » : plan technique vu du dessus, traits lumineux sur fond graphite.
   L'artisan, vu de dessus, entre par la porte et rejoint le problème (animation SVG de trajectoire). */
const PLAN = (() => {
  const W = "#dfe5ee", F = "#8d98a8";
  const ln = (d, col = W, w = 7, ex = "") => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="square" ${ex}/>`;
  const thin = (d, col = F, w = 1.6, ex = "") => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${ex}/>`;
  const box = (x, y, w, h, col = F, ex = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="rgba(255,255,255,.03)" stroke="${col}" stroke-width="1.6" ${ex}/>`;
  const lab = (x, y, t) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Sora,Inter,Arial,sans-serif" font-size="11" letter-spacing=".04em" fill="#7f8a9b">${t}</text>`;
  const ROOMS = [[70, 40, 160, 130], [230, 40, 300, 160], [70, 170, 160, 210], [230, 200, 300, 180]];
  const walls = (skip = {}) =>
    ln("M70 40 H330 M430 40 H530") + (skip.right ? ln("M530 40 V90 M530 260 V380") : ln("M530 40 V90 M530 150 V380")) +
    ln("M530 380 H430 M380 380 H70") + ln("M70 380 V320 M70 250 V40") +
    ln("M230 40 V95 M230 135 V250 M230 290 V380") + ln("M70 170 H120 M160 170 H230") +
    (skip.mid ? ln("M230 200 H330") : ln("M230 200 H330 M380 200 H530")) +
    thin("M330 37 H430 M330 43 H430 M527 90 V150 M533 90 V150 M67 250 V320 M73 250 V320", "#9ec9ff", 1.4);
  const doors = (on = true) => on ? thin("M230 95 a40 40 0 0 1 40 40 M120 170 a40 40 0 0 0 40 -40 M330 200 a50 50 0 0 0 50 50 M230 250 a40 40 0 0 1 -40 40 M380 380 a50 50 0 0 1 50 -50", F, 1.2, 'stroke-dasharray="3 4"') : "";
  const furniture =
    box(82, 52, 72, 34, F, 'rx="12"') + `<circle cx="204" cy="72" r="11" fill="none" stroke="${F}" stroke-width="1.6"/>` + box(184, 132, 34, 22) +
    box(420, 60, 90, 96) + box(428, 66, 34, 18) + box(468, 66, 34, 18) + box(250, 52, 90, 20) +
    box(80, 186, 22, 182) + box(80, 344, 120, 24) + `<circle cx="160" cy="262" r="24" fill="rgba(255,255,255,.03)" stroke="${F}" stroke-width="1.6"/>` +
    box(282, 330, 126, 34) + box(312, 290, 64, 24) + box(506, 240, 10, 80);
  const labels = lab(150, 118, "Salle de bain") + lab(330, 120, "Chambre") + lab(150, 230, "Cuisine") + lab(330, 270, "Séjour");
  const tint = (col, cls) => `<g class="${cls} nd">${ROOMS.map(([x, y, w, h]) => `<rect x="${x + 4}" y="${y + 4}" width="${w - 8}" height="${h - 8}" fill="${col}"/>`).join("")}</g>`;
  /* Artisan vu de dessus qui suit un trajet. Synchronisé sur l'histoire de 12 s. */
  const walker = (route, shirt, helmet, tool = "") =>
    `<g class="nd"><g><ellipse cx="0" cy="0" rx="13" ry="8" fill="${shirt}" stroke="#0b0c0f" stroke-width="1.5"/>` +
    `<circle cx="0" cy="-1" r="7" fill="${helmet}" stroke="#0b0c0f" stroke-width="1.5"/><g class="busy">${tool}</g>` +
    `<animateMotion dur="12s" repeatCount="indefinite" path="${route}" keyPoints="0;0;1;1;0;0" keyTimes="0;.04;.2;.85;.95;1" calcMode="linear"/>` +
    `<animate attributeName="opacity" dur="12s" repeatCount="indefinite" values="0;1;1;0;0" keyTimes="0;.06;.92;.96;1"/></g></g>`;
  const ring = (x, y, col) => `<g class="nd"><circle class="pulse" cx="${x}" cy="${y}" r="16" fill="none" stroke="${col}" stroke-width="2"/></g>`;
  return { W, F, ln, thin, box, lab, ROOMS, walls, doors, furniture, labels, tint, walker, ring };
})();

const SCENES3 = {
  plombier(c) {
    const { ln, thin, box, walls, doors, furniture, labels, tint, walker, ring } = PLAN, P = [];
    P.push({ o: 0, dp: 0, s: walls() });
    P.push({ o: 1, dp: 1, s: doors() + furniture + labels });
    const net = "M202 338 V230 H290 V320 M202 230 V150 H120 V96 M290 230 V120 H470 V170";
    P.push({ o: 2, dp: 1, s: box(190, 330, 24, 24, c.a) + thin(net, "#5b6678", 4) + `<g class="fix"><path class="flow" d="${net}" stroke="${c.a}" stroke-width="2.4" fill="none"/></g>` +
      [[278, 320], [110, 90], [458, 166]].map(([x, y]) => box(x, y, 26, 10, "#c9d2de")).join("") });
    P.push({ o: 3, dp: 0, s: tint("rgba(80,150,255,.13)", "prob") + tint("rgba(255,140,60,.09)", "fix") +
      `<g class="fix nd">${[[291, 314], [123, 84], [471, 160]].map(([x, y], i) => `<circle class="pulse" style="animation-delay:${i * .3}s" cx="${x}" cy="${y}" r="18" fill="${c.a}" opacity=".3"/>`).join("")}</g>` +
      `<g class="prob nd"><ellipse class="blink" cx="290" cy="252" rx="22" ry="12" fill="#4fb3ff" opacity=".45"/><ellipse cx="290" cy="252" rx="9" ry="5" fill="#4fb3ff"/></g>` });
    P.push({ o: 4, dp: 2, s: ring(290, 252, c.a) + walker("M405 410 V330 H300 V262", c.p, "#e8b996", `<rect x="8" y="-2" width="12" height="4" rx="2" fill="#c9d2de"/>`) });
    return { parts: P, loop: "", steps: ["Diagnostic", "Réseau d'eau", "Raccordements", "Eau chaude"] };
  },
  electricien(c) {
    const { ln, thin, box, walls, doors, furniture, labels, walker, ring, ROOMS } = PLAN, P = [];
    P.push({ o: 0, dp: 0, s: walls() });
    P.push({ o: 1, dp: 1, s: doors() + furniture + labels });
    const lamps = [[150, 100], [380, 110], [150, 300], [380, 280]];
    const net = "M84 205 H150 V300 M150 205 V100 M150 205 H230 V160 H380 V110 M230 205 V280 H380";
    P.push({ o: 2, dp: 1, s: `<defs><radialGradient id="glE"><stop offset="0" stop-color="${c.a}" stop-opacity=".55"/><stop offset="1" stop-color="${c.a}" stop-opacity="0"/></radialGradient></defs>` +
      box(72, 186, 14, 40, "#c9d2de") + thin(net, "#5b6678", 3) + `<g class="fix"><path class="flow" d="${net}" stroke="${c.a}" stroke-width="2" fill="none"/></g>` +
      lamps.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="#0b0c0f" stroke="#c9d2de" stroke-width="1.6"/>` + thin(`M${x - 6} ${y - 6} L${x + 6} ${y + 6} M${x + 6} ${y - 6} L${x - 6} ${y + 6}`, "#c9d2de", 1.4)).join("") +
      `<g class="prob nd"><circle class="blink" cx="79" cy="198" r="4" fill="#e5484d"/></g><g class="fix nd"><circle cx="79" cy="198" r="4" fill="#47c07a"/></g>` });
    P.push({ o: 3, dp: 0, s: `<g class="fix nd">${lamps.map(([x, y], i) => `<circle class="beam" style="animation-delay:${i * .3}s" cx="${x}" cy="${y}" r="72" fill="url(#glE)"/>`).join("")}</g>` +
      `<g class="prob nd"><g class="flick">${ROOMS.map(([x, y, w, h]) => `<rect x="${x + 4}" y="${y + 4}" width="${w - 8}" height="${h - 8}" fill="rgba(0,0,0,.42)"/>`).join("")}</g></g>` });
    P.push({ o: 4, dp: 2, s: ring(98, 206, c.a) + walker("M405 410 V330 H260 V270 H200 V206 H100", "#2d3a6b", c.a, `<rect x="8" y="-2" width="10" height="3" rx="1.5" fill="${c.a}"/>`) });
    return { parts: P, loop: "", steps: ["Diagnostic", "Tableau", "Câblage", "Mise en lumière"] };
  },
  macon(c) {
    const { ln, thin, box, walls, doors, furniture, labels, walker, ring, lab } = PLAN, P = [];
    P.push({ o: 0, dp: 0, s: walls({ right: true, mid: true }) });
    P.push({ o: 1, dp: 1, s: doors() + furniture + labels });
    /* Murs à remonter, puis extension qui se construit */
    const segs = ["M530 90 V150", "M530 150 V260", "M380 200 H455", "M455 200 H530", "M530 220 H590", "M590 220 V300", "M590 300 V380", "M590 380 H530"];
    P.push({ o: 2, dp: 1, s: segs.map((d, i) => `<g class="fixb" style="--k:${i * 2}">${ln(d, i > 3 ? c.a : PLAN.W, 7)}</g>`).join("") + `<g class="fix nd">${lab(560, 306, "Extension")}</g>` });
    P.push({ o: 3, dp: 1, s: `<g class="prob nd">${thin("M520 92 L512 112 L524 130 L510 150", "#e5484d", 2)}${thin("M400 190 L412 182 L420 194 L434 186", "#e5484d", 2)}${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${540 + (i * 13) % 40}" y="${160 + (i * 29) % 70}" width="9" height="6" rx="1" fill="${c.p}" transform="rotate(${i * 27} ${544 + (i * 13) % 40} ${163 + (i * 29) % 70})"/>`).join("")}</g>` });
    P.push({ o: 4, dp: 2, s: ring(516, 200, c.a) + walker("M405 410 V330 H470 V240 H514", c.a, "#f4f1ea", `<rect x="8" y="-3" width="9" height="6" rx="1" fill="${c.p}"/>`) });
    return { parts: P, loop: "", steps: ["Fondations", "Premiers rangs", "Élévation", "Linteau"] };
  },
  peintre(c) {
    const { ln, thin, box, walls, doors, furniture, labels, walker, ring, ROOMS } = PLAN, P = [];
    P.push({ o: 0, dp: 0, s: walls() });
    const cols = [c.a, "#e6b04a", "#7fa6c9", "#5aa78f"];
    P.push({ o: 1, dp: 0, s: `<defs><pattern id="hatchP" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0 V10" stroke="#5b6678" stroke-width="2"/></pattern></defs>` +
      `<g class="prob nd">${ROOMS.map(([x, y, w, h]) => `<rect x="${x + 4}" y="${y + 4}" width="${w - 8}" height="${h - 8}" fill="url(#hatchP)" opacity=".5"/>`).join("")}</g>` +
      ROOMS.map(([x, y, w, h], i) => `<g class="fixb wipe nd" style="--k:${i * 3}"><rect x="${x + 4}" y="${y + 4}" width="${w - 8}" height="${h - 8}" fill="${cols[i]}" opacity=".3"/></g>`).join("") });
    P.push({ o: 2, dp: 1, s: doors() + furniture + labels });
    P.push({ o: 3, dp: 2, s: ring(380, 150, c.a) + walker("M405 410 V330 H355 V230 H380 V160", "#f2efe9", "#7a3b1f", `<rect x="9" y="-6" width="5" height="12" rx="2" fill="${c.a}"/><rect x="2" y="-1" width="9" height="2" fill="#c9d2de"/>`) });
    return { parts: P, loop: "", steps: ["Protection", "Préparation", "Première couche", "Finitions"] };
  },
  menuisier(c) {
    const { ln, thin, box, walls, doors, furniture, labels, walker, ring, lab } = PLAN, P = [];
    P.push({ o: 0, dp: 0, s: walls() });
    P.push({ o: 1, dp: 1, s: furniture + labels });
    /* Portes posées une à une, placards et escalier */
    const leaves = [["M230 135 L270 135", "M230 95 a40 40 0 0 1 40 40"], ["M160 170 L160 130", "M120 170 a40 40 0 0 0 40 -40"], ["M380 200 L380 250", "M330 200 a50 50 0 0 0 50 50"], ["M190 290 L230 290", "M230 250 a40 40 0 0 1 -40 40"], ["M430 380 L430 330", "M380 380 a50 50 0 0 1 50 -50"]];
    P.push({ o: 2, dp: 1, s: leaves.map(([l, a], i) => `<g class="fixb" style="--k:${i * 2}">${ln(l, c.a, 4)}${thin(a, c.a, 1.2, 'stroke-dasharray="3 4"')}</g>`).join("") });
    let st = ""; for (let i = 0; i < 7; i++) st += `<g class="fixb" style="--k:${10 + i}">${thin(`M${440 + i * 12} 224 V290`, c.a, 2)}</g>`;
    P.push({ o: 3, dp: 1, s: box(436, 222, 90, 70, "#5b6678") + st + `<g class="fix nd">${lab(482, 308, "Escalier")}</g>` +
      [0, 1, 2, 3].map(i => `<g class="fixb" style="--k:${18 + i}">${box(104, 196 + i * 36, 18, 30, c.a)}</g>`).join("") +
      `<g class="prob nd">${thin("M338 40 L350 28 M352 46 L366 34 L360 48", "#e5484d", 2)}</g>` });
    P.push({ o: 4, dp: 2, s: ring(250, 150, c.a) + walker("M405 410 V330 H355 V230 H260 V160", "#c8553d", "#3a2a20", `<rect x="8" y="-3" width="14" height="6" rx="1.5" fill="${c.a}"/>`) });
    return { parts: P, loop: "", steps: ["Prise de cotes", "Découpe", "Assemblage", "Pose et finition"] };
  }
};
