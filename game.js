/* Tap-In USA — daily U.S. geography golf.
   Three.js globe + GSAP animations. */

(function () {
  'use strict';

  // ───────────────────────── Config ─────────────────────────
  const R = 1;                                   // globe radius
  const HOLES = 5;
  const MULTIPLIERS = [1, 1, 1.5, 2.5, 4];       // stakes: holes 3-5 multiply strokes vs par (both directions)

  // Back 13 (holes 6-18): tier/stakes routing that ebbs and flows, closing on a 4x island green.
  const BACK13 = [
    { tier: 0, m: 1 }, { tier: 1, m: 1 },   { tier: 2, m: 1.5 },
    { tier: 1, m: 1 }, { tier: 2, m: 1.5 }, { tier: 3, m: 2.5 },
    { tier: 0, m: 1 }, { tier: 2, m: 1.5 }, { tier: 3, m: 2.5 },
    { tier: 1, m: 1 }, { tier: 2, m: 1.5 }, { tier: 3, m: 2.5 },
    { tier: 4, m: 4 }
  ];
  const STAKES_5 = MULTIPLIERS.reduce((a, b) => a + b, 0);                     // 10
  const STAKES_18 = STAKES_5 + BACK13.reduce((a, b) => a + b.m, 0);            // 32.5
  function multFor(i) { return i < 5 ? MULTIPLIERS[i] : BACK13[i - 5].m; }
  const EPOCH = new Date(2026, 0, 1);            // puzzle #1
  const US_CENTER = { lat: 39.5, lon: -98.35 };
  const CAM_MIN = 1.076, CAM_MAX = 3.4, CAM_START = 2.6;  // 1.076 ≈ ~300 mi up — max zoom

  const TEXTURES = [
    'https://unpkg.com/three-globe/example/img/earth-blue-marble.jpg',
    'https://threejs.org/examples/textures/planets/earth_atmos_2048.jpg',
    'https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/textures/planets/earth_atmos_2048.jpg'
  ];

  // tp = strokes vs par for the swing; the hole's card score = Math.round(tp * multiplier).
  // Golf rules: LOWER is better. Course record is -29, a total disaster is +40.
  // Bands tuned for US-only play (players know their states — no gimme pars).
  const BANDS = [
    { maxMi: 10,       tp: -3, term: 'HOLE-IN-ONE!', emoji: '🎯', bad: false },
    { maxMi: 30,       tp: -2, term: 'EAGLE!',        emoji: '🦅', bad: false },
    { maxMi: 65,       tp: -1, term: 'BIRDIE!',       emoji: '🐦', bad: false },
    { maxMi: 150,      tp:  0, term: 'PAR',           emoji: '✅', bad: false },
    { maxMi: 300,      tp:  1, term: 'BOGEY',         emoji: '😅', bad: true  },
    { maxMi: 550,      tp:  2, term: 'DOUBLE BOGEY',  emoji: '😬', bad: true  },
    { maxMi: 1000,     tp:  3, term: 'TRIPLE BOGEY',  emoji: '🫠', bad: true  },
    { maxMi: Infinity, tp:  4, term: 'LOST BALL — OB', emoji: '🌊', bad: true }
  ];

  const JOKES = {
    'HOLE-IN-ONE!': [
      "Straight into the cup! By ancient golf law, drinks at the clubhouse are on you.",
      "An ACE! Somewhere a country club just mailed you a green jacket.",
      "Hole-in-one! Even your golf buddies will believe this one. Probably.",
      "You dunked it! The pin didn't even have time to duck."
    ],
    'EAGLE!': [
      "An eagle! Majestic. Patriotic. Frankly, a little show-offy.",
      "Drained it from the fairway — the gallery is losing its mind!",
      "Eagle! Your caddie is speechless, and he bills by the word.",
      "That shot had wings. Bald-eagle-grade accuracy."
    ],
    'BIRDIE!': [
      "Birdie! Tweet tweet — that's the sound of you beating par, hotshot.",
      "A birdie! Go ahead, tip your visor to the crowd.",
      "Nice birdie. The beer cart is swinging by as your reward.",
      "One under! Somewhere, your old geography teacher just felt a chill of pride."
    ],
    'PAR': [
      "Par. Solid. Dependable. The khakis of golf scores.",
      "Right at par — steady as a Sunday foursome.",
      "Par for the course. Literally. That's the joke. Thank you.",
      "Textbook par. Boring? Maybe. On the scorecard? Absolutely."
    ],
    'BOGEY': [
      "Bogey. Nothing a mulligan couldn't fix… if we allowed those. We don't.",
      "A bogey — you three-putted the map a little.",
      "Bogey. Your swing is fine; your GPS wants a word.",
      "One over. Blame the grain of the green. Always blame the grain."
    ],
    'DOUBLE BOGEY': [
      "Double bogey. The beer cart girl saw the whole thing. She's telling everyone.",
      "Double bogey — that one clipped a tree, a cart path, and a very surprised goose.",
      "A double. We've all been there. Some of us have a timeshare there.",
      "Two over. Your ball asked for a rental car to get back."
    ],
    'TRIPLE BOGEY': [
      "Triple bogey. Time to blame the wind. It's always the wind.",
      "A triple — your ball needed a connecting flight and a hotel voucher.",
      "Triple bogey. At this point, the dramatic club throw is legally justified.",
      "Three over. The GPS lady said 'recalculating' and then just sighed."
    ],
    'LOST BALL — OB': [
      "FORE!!! That one left the state. Possibly the time zone.",
      "Splash. Straight into the water hazard. The fish are keeping it.",
      "OB. The search party found your ball in an entirely different biome.",
      "That's a lost ball. On the bright side, some kid will find it in 40 years and be thrilled."
    ]
  };

  // Rated by total strokes vs par — lower card, better title.
  const RATINGS = [
    { max: -18,      title: '🏆 TOUR CHAMPION',      quip: "A near-perfect card. The green jacket fits — geography Masters, won and done." },
    { max: -10,      title: '🥇 SCRATCH GOLFER',      quip: "Tour card incoming. Rand McNally called; they want lessons." },
    { max: -4,       title: '⛳ CLUB CHAMPION',       quip: "Your name goes on the clubhouse wall. Right next to the chili dog menu, but still." },
    { max: 2,        title: '🏌️ SINGLE-DIGIT HANDICAP', quip: "A very respectable round. Steady off the tee, occasionally spicy with the putter." },
    { max: 10,       title: '🌭 WEEKEND WARRIOR',     quip: "Some beauties, some adventures. That's golf, baby." },
    { max: 20,       title: '🛺 CART PATH HERO',      quip: "You spent a lot of today's round in the rough, but the snacks were good." },
    { max: Infinity, title: '🔦 BALL-SEEKER',         quip: "We're going to need a bigger flashlight. See you on the range tomorrow." }
  ];

  const LOADING_PUNS = [
    'Mowing the fairways…', 'Raking the bunkers…', 'Waking up the beer cart…',
    'Replacing your divots…', 'Washing the golf balls…', 'Shushing the gallery…'
  ];

  // What golfers yell while the ball's in the air — confirm-button text, one per hole
  const SWING_CALLS = [
    'Tap It In', 'Be the Right Club', 'Sweet Baby Fade', 'Get In the Hole!',
    'Sit. SIT!', 'Bite! Bite!', 'One Time!', 'Get Legs!',
    'Right at the Stick', 'Dead at It', 'Butter Cut', 'That’ll Play',
    'Hit It, Alice', 'Never Up, Never In', 'Trust the Read', 'Center Cut',
    'Stay Up! Stay Up!', 'Kick Left!', 'Check Up!', 'Full Send'
  ];

  // ───────────────────────── Utilities ─────────────────────────
  const $ = (id) => document.getElementById(id);
  const DEG = Math.PI / 180;

  // Matches three.js SphereGeometry equirect UV mapping:
  // x = r cosφ cosλ, y = r sinφ, z = -r cosφ sinλ
  function latLonToVec(lat, lon, r) {
    const phi = lat * DEG, lam = lon * DEG;
    return new THREE.Vector3(
       r * Math.cos(phi) * Math.cos(lam),
       r * Math.sin(phi),
      -r * Math.cos(phi) * Math.sin(lam)
    );
  }
  function vecToLatLon(v) {
    const r = v.length();
    return { lat: Math.asin(v.y / r) / DEG, lon: Math.atan2(-v.z, v.x) / DEG };
  }
  function haversineMiles(a, b) {
    const Rm = 3958.8;
    const dLat = (b.lat - a.lat) * DEG, dLon = (b.lon - a.lon) * DEG;
    const s = Math.sin(dLat / 2) ** 2 +
      Math.cos(a.lat * DEG) * Math.cos(b.lat * DEG) * Math.sin(dLon / 2) ** 2;
    return 2 * Rm * Math.asin(Math.sqrt(s));
  }
  function mulberry32(seed) {
    return function () {
      seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function hashStr(s) {
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function bandFor(mi) { return BANDS.find(b => mi <= b.maxMi); }
  // Golf-style display: 0 -> "E", 2 -> "+2", -5 -> "-5"
  function fmtPar(n) {
    return n === 0 ? 'E' : (n > 0 ? `+${n}` : `${n}`);
  }
  function fmtMiles(mi) {
    return mi < 10 ? mi.toFixed(1) : Math.round(mi).toLocaleString();
  }
  function todayKey() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }
  // Pure function of the local calendar date (no DST/timezone-offset drift), so
  // every player sees the identical course on a given date.
  function puzzleNumber() {
    const d = new Date();
    const days = (Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - Date.UTC(2026, 0, 1)) / 86400000;
    return Math.max(1, days + 1);
  }
  function toast(msg) {
    const t = $('toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toast._h);
    toast._h = setTimeout(() => t.classList.remove('show'), 2200);
  }

  // ───────────────────────── Game state ─────────────────────────
  const state = {
    phase: 'loading',       // aim | placed | reveal | done
    hole: 0,
    total: 0,
    holes: [],              // {name, mi, base, pts, band}
    course: [],             // today's 5 locations
    practice: false,
    guess: null,            // {lat, lon}
    rng: null
  };

  // Practice mode: one fixed 18-hole course, identical every time and for everyone.
  // Dealt from constant seeds, so it never mirrors an upcoming daily line-up.
  function buildPractice18() {
    const order = LOCATION_TIERS.map((tier, t) =>
      seededOrder(tier.length, `practice18-${t}`).map(i => tier[i]));
    const ptr = [0, 0, 0, 0, 0];
    const front = [0, 1, 2, 3, 4].map(t => order[t][ptr[t]++]);
    const back = BACK13.map(spec => order[spec.tier][ptr[spec.tier]++]);
    return front.concat(back);
  }

  // ── Daily content scheduler ──
  // Deterministic from the date alone, so a cached app needs no server and every
  // player computes the identical course. Each tier's pins are dealt through
  // seeded shuffle-cycles: every pin appears exactly ONCE per cycle (16 days with
  // the current pool), each cycle reshuffles, and a seam-guard prevents the same
  // pin landing on consecutive days across a cycle boundary.
  function seededOrder(n, seedStr) {
    const idx = Array.from({ length: n }, (_, i) => i);
    const rand = mulberry32(hashStr(seedStr));
    for (let i = n - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [idx[i], idx[j]] = [idx[j], idx[i]];
    }
    return idx;
  }

  // Each tier is split once (seeded) into fixed rotation blocks of ~6 pins. Every
  // 30-day cycle deals each block within its own fixed window of days, reshuffled
  // per cycle. Every pin appears exactly once per cycle, and the gap between a
  // pin's appearances is guaranteed to be (poolSize - blockSize + 1) days or more
  // — 25+ days with a 30-pin tier — even across cycle seams.
  function frontPinIndex(tier, dayNum) {
    const len = LOCATION_TIERS[tier].length;
    const b = len % 6 === 0 ? 6 : (len % 2 === 0 ? len >> 1 : len);   // block size
    const base = seededOrder(len, `rot-${tier}-base`);
    const cycle = Math.floor(dayNum / len), pos = dayNum % len;
    const block = Math.floor(pos / b);
    return base[block * b + seededOrder(b, `rot-${tier}-${cycle}-${block}`)[pos % b]];
  }

  function buildDailyFront(dayNum) {
    return LOCATION_TIERS.map((tier, t) => tier[frontPinIndex(t, dayNum)]);
  }

  // Holes 6-18: fresh daily shuffle per tier, never repeating a pin already on the card.
  function buildBack13(dayNum, front) {
    const used = new Set(front.map(l => l.name));
    const pools = LOCATION_TIERS.map((tier, t) =>
      seededOrder(tier.length, `back-${t}-${dayNum}`).map(i => tier[i]).filter(l => !used.has(l.name))
    );
    const ptr = [0, 0, 0, 0, 0];
    return BACK13.map(spec => pools[spec.tier][ptr[spec.tier]++]);
  }

  // ───────────────────────── Three.js scene ─────────────────────────
  const wrap = $('globe-wrap');
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(50, 1, 0.01, 100);
  camera.position.set(0, 0, CAM_START);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  wrap.appendChild(renderer.domElement);

  const globeGroup = new THREE.Group();
  globeGroup.rotation.order = 'XYZ';
  scene.add(globeGroup);

  const globeMesh = new THREE.Mesh(
    new THREE.SphereGeometry(R, 96, 96),
    new THREE.MeshPhongMaterial({ color: 0x123a6b, shininess: 8 })
  );
  globeGroup.add(globeMesh);

  // Atmosphere glow (fresnel on a slightly larger back-side sphere)
  const atmo = new THREE.Mesh(
    new THREE.SphereGeometry(R * 1.045, 64, 64),
    new THREE.ShaderMaterial({
      transparent: true, side: THREE.BackSide, depthWrite: false,
      vertexShader: `
        varying vec3 vN;
        void main() { vN = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: `
        varying vec3 vN;
        void main() {
          float i = pow(0.72 - dot(vN, vec3(0.0, 0.0, -1.0)), 3.5);
          gl_FragColor = vec4(0.35, 0.65, 1.0, 1.0) * i; }`
    })
  );
  scene.add(atmo);

  // Stars
  (function stars() {
    const n = 900, pos = new Float32Array(n * 3);
    const rnd = mulberry32(42);
    for (let i = 0; i < n; i++) {
      const v = new THREE.Vector3(rnd() - .5, rnd() - .5, rnd() - .5).normalize().multiplyScalar(40 + rnd() * 20);
      pos.set([v.x, v.y, v.z], i * 3);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    scene.add(new THREE.Points(g, new THREE.PointsMaterial({ color: 0xbfd0e8, size: 0.12, sizeAttenuation: true, transparent: true, opacity: 0.8 })));
  })();

  scene.add(new THREE.AmbientLight(0xffffff, 0.95));
  const sun = new THREE.DirectionalLight(0xfff4e0, 0.55);
  sun.position.set(-2, 1.5, 3);
  scene.add(sun);

  // ───────────────────────── Satellite tile streaming ─────────────────────────
  // When the camera closes in, drape web-mercator imagery tiles (Esri World Imagery —
  // pure satellite, no borders or labels) over the sphere as curved patches.
  // The 4K base texture stays underneath as the wide view and offline fallback.
  const TILE_URL = (z, x, y) =>
    `https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/${z}/${y}/${x}`;
  const TILE_START_DIST = 2.1;   // camera distance below which tiles stream in
  const TILE_Z_MIN = 5, TILE_Z_MAX = 10, TILE_CACHE_MAX = 160, TILE_BATCH_MAX = 30;
  const tileGroup = new THREE.Group();
  globeGroup.add(tileGroup);
  const tileCache = new Map();   // "z/x/y" -> {mesh} | {loading:true}; Map order doubles as LRU
  const tileLoader = new THREE.TextureLoader();
  tileLoader.crossOrigin = 'anonymous';
  let lastTileCheck = 0;

  function tile2latRad(y, z) {
    return Math.atan(Math.sinh(Math.PI - 2 * Math.PI * y / Math.pow(2, z)));
  }
  function lon2tileX(lon, z) {
    return ((lon + 180) / 360) * Math.pow(2, z);
  }
  function lat2tileY(lat, z) {
    const rad = THREE.MathUtils.clamp(lat, -85, 85) * DEG;
    return (1 - Math.log(Math.tan(Math.PI / 4 + rad / 2)) / Math.PI) / 2 * Math.pow(2, z);
  }
  // Higher zooms sit slightly further above the sphere so levels never z-fight.
  function tileRadius(z) { return 1.0006 + (z - 4) * 0.00025; }

  function makeTileMesh(z, x, y, tex) {
    const SEG = 8, n = Math.pow(2, z), r = tileRadius(z);
    const pos = [], uv = [], idx = [];
    for (let j = 0; j <= SEG; j++) {
      const latDeg = tile2latRad(y + j / SEG, z) / DEG;   // linear in mercator = linear in texture v
      for (let i = 0; i <= SEG; i++) {
        const lonDeg = ((x + i / SEG) / n) * 360 - 180;
        const p = latLonToVec(latDeg, lonDeg, r);
        pos.push(p.x, p.y, p.z);
        uv.push(i / SEG, 1 - j / SEG);
      }
    }
    for (let j = 0; j < SEG; j++) for (let i = 0; i < SEG; i++) {
      const a = j * (SEG + 1) + i, b = a + 1, c = a + SEG + 1, d = c + 1;
      idx.push(a, c, b, b, c, d);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    geo.setIndex(idx);
    geo.computeVertexNormals();
    const mat = new THREE.MeshPhongMaterial({ map: tex, shininess: 6, transparent: true, opacity: 0 });
    const mesh = new THREE.Mesh(geo, mat);
    gsap.to(mat, { opacity: 1, duration: 0.35, onComplete: () => { mat.transparent = false; } });
    return mesh;
  }

  function disposeTileEntry(entry) {
    if (!entry.mesh) return;
    tileGroup.remove(entry.mesh);
    entry.mesh.geometry.dispose();
    entry.mesh.material.map?.dispose();
    entry.mesh.material.dispose();
  }

  function visibleCenter() {
    const lat = THREE.MathUtils.clamp(globeGroup.rotation.x / DEG, -85, 85);
    let lon = (-(Math.PI / 2) - globeGroup.rotation.y) / DEG;
    lon = ((lon + 180) % 360 + 360) % 360 - 180;
    return { lat, lon };
  }

  function updateTiles(force) {
    const now = performance.now();
    if (!force && now - lastTileCheck < 300) return;
    lastTileCheck = now;

    const d = camera.position.z;
    const attrib = $('tile-attrib');
    if (attrib) attrib.style.opacity = d < TILE_START_DIST ? 1 : 0;
    if (d >= TILE_START_DIST) return;

    // pick a zoom level that keeps ~4 tiles across the viewport height
    const visDeg = Math.max(0.5, 2 * Math.tan(camera.fov * DEG / 2) * (d - 1) / DEG);
    const z = THREE.MathUtils.clamp(Math.ceil(Math.log2(720 / visDeg)) + 1, TILE_Z_MIN, TILE_Z_MAX);
    const n = Math.pow(2, z);
    const { lat, lon } = visibleCenter();
    const tileDeg = 360 / n;
    const halfLat = visDeg * 0.65 + tileDeg / 2;
    const halfLon = visDeg * Math.max(camera.aspect, 0.6) * 0.65 + tileDeg / 2;

    let x0 = Math.floor(lon2tileX(lon - halfLon, z)), x1 = Math.floor(lon2tileX(lon + halfLon, z));
    let y0 = Math.floor(lat2tileY(lat + halfLat, z)), y1 = Math.floor(lat2tileY(lat - halfLat, z));
    y0 = Math.max(0, y0); y1 = Math.min(n - 1, y1);
    // never request an absurd batch (fast zoom-out mid-flight etc.)
    while ((x1 - x0 + 1) * (y1 - y0 + 1) > TILE_BATCH_MAX) {
      if (x1 - x0 > y1 - y0) { x0++; x1--; } else { y0++; y1--; }
    }

    for (let ty = y0; ty <= y1; ty++) {
      for (let txRaw = x0; txRaw <= x1; txRaw++) {
        const tx = ((txRaw % n) + n) % n;
        const key = `${z}/${tx}/${ty}`;
        if (tileCache.has(key)) {                      // LRU touch
          const e = tileCache.get(key);
          tileCache.delete(key); tileCache.set(key, e);
          continue;
        }
        const entry = { loading: true };
        tileCache.set(key, entry);
        tileLoader.load(TILE_URL(z, tx, ty), (tex) => {
          if (tileCache.get(key) !== entry) { tex.dispose(); return; }   // evicted mid-flight
          tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
          entry.mesh = makeTileMesh(z, tx, ty, tex);
          entry.loading = false;
          tileGroup.add(entry.mesh);
        }, undefined, () => { if (tileCache.get(key) === entry) tileCache.delete(key); });
      }
    }
    while (tileCache.size > TILE_CACHE_MAX) {
      const [oldKey, oldEntry] = tileCache.entries().next().value;
      tileCache.delete(oldKey);
      disposeTileEntry(oldEntry);
    }
  }

  // Markers
  const markers = new THREE.Group();
  globeGroup.add(markers);
  let ballMarker = null, flagMarker = null, arcLine = null;
  let finalPins = null;   // every pin of the finished round, shown behind the scorecard

  function disposeObj(obj) {            // free GPU buffers so repeated rounds never accumulate
    if (!obj) return;
    markers.remove(obj);
    obj.traverse ? obj.traverse(free) : free(obj);
    function free(o) {
      if (o.geometry) o.geometry.dispose();
      if (o.material) o.material.dispose();
    }
  }
  function clearFinalPins() {
    if (!finalPins) return;
    disposeObj(finalPins);
    finalPins = null;
  }
  // Final map: red flag on every pin, white ball where the player tapped, arc between.
  function showAllPins() {
    clearFinalPins();
    finalPins = new THREE.Group();
    state.holes.forEach((h, i) => {
      const loc = state.course[i];
      if (!loc) return;
      const f = makeFlagMarker();
      orientOnSphere(f, loc.lat, loc.lon);
      finalPins.add(f);
      if (h.g) {                         // rounds saved before guesses were recorded lack this
        const b = makeBallMarker();
        orientOnSphere(b, h.g.lat, h.g.lon);
        finalPins.add(b);
        const arc = makeArc(h.g, loc);
        arc.geometry.setDrawRange(0, arc.userData.N + 1);
        finalPins.add(arc);
      }
    });
    markers.add(finalPins);
  }

  function markerScale() {
    return THREE.MathUtils.clamp((camera.position.z - 1) * 1.15, 0.12, 2.6);   // shrink further when zoomed close for precise aiming
  }

  function orientOnSphere(obj, lat, lon) {
    const p = latLonToVec(lat, lon, R);
    obj.position.copy(p);
    obj.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), p.clone().normalize());
  }

  function makeBallMarker() {
    const g = new THREE.Group();
    const tee = new THREE.Mesh(
      new THREE.CylinderGeometry(0.0022, 0.005, 0.016, 10),
      new THREE.MeshPhongMaterial({ color: 0xd4af37 })
    );
    tee.position.y = 0.008;
    const ball = new THREE.Mesh(
      new THREE.SphereGeometry(0.009, 18, 18),
      new THREE.MeshPhongMaterial({ color: 0xffffff, shininess: 90 })
    );
    ball.position.y = 0.021;
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(0.012, 0.017, 32),
      new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.65, side: THREE.DoubleSide })
    );
    ring.rotation.x = -Math.PI / 2; ring.position.y = 0.001;
    g.add(tee, ball, ring);
    return g;
  }

  function makeFlagMarker() {
    const g = new THREE.Group();
    const pole = new THREE.Mesh(
      new THREE.CylinderGeometry(0.0018, 0.0018, 0.05, 8),
      new THREE.MeshPhongMaterial({ color: 0xf5efdc })
    );
    pole.position.y = 0.025;
    const flagGeo = new THREE.BufferGeometry();
    flagGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array([
      0, 0.05, 0,   0.024, 0.0435, 0,   0, 0.037, 0
    ]), 3));
    flagGeo.computeVertexNormals();
    const flag = new THREE.Mesh(flagGeo, new THREE.MeshBasicMaterial({ color: 0xd64541, side: THREE.DoubleSide }));
    const cup = new THREE.Mesh(
      new THREE.CircleGeometry(0.006, 20),
      new THREE.MeshBasicMaterial({ color: 0x111111 })
    );
    cup.rotation.x = -Math.PI / 2; cup.position.y = 0.0012;
    const halo = new THREE.Mesh(
      new THREE.RingGeometry(0.014, 0.02, 32),
      new THREE.MeshBasicMaterial({ color: 0xd64541, transparent: true, opacity: 0.7, side: THREE.DoubleSide })
    );
    halo.rotation.x = -Math.PI / 2; halo.position.y = 0.001;
    g.add(pole, flag, cup, halo);
    return g;
  }

  function makeArc(fromLL, toLL) {
    const a = latLonToVec(fromLL.lat, fromLL.lon, 1).normalize();
    const b = latLonToVec(toLL.lat, toLL.lon, 1).normalize();
    const ang = a.angleTo(b);
    const lift = 0.04 + Math.min(0.22, ang * 0.25);
    const N = 96, pts = [];
    for (let i = 0; i <= N; i++) {
      const t = i / N;
      const v = a.clone().lerp(b, t).normalize();   // fine for < 180°
      // proper slerp for accuracy:
      const sinAng = Math.sin(ang);
      if (sinAng > 1e-6) {
        v.copy(a.clone().multiplyScalar(Math.sin((1 - t) * ang) / sinAng)
          .add(b.clone().multiplyScalar(Math.sin(t * ang) / sinAng))).normalize();
      }
      v.multiplyScalar(R + Math.sin(t * Math.PI) * lift + 0.002);
      pts.push(v);
    }
    const geo = new THREE.BufferGeometry().setFromPoints(pts);
    const line = new THREE.Line(geo, new THREE.LineDashedMaterial({
      color: 0xffe08a, dashSize: 0.02, gapSize: 0.012, linewidth: 2
    }));
    line.computeLineDistances();
    geo.setDrawRange(0, 0);
    line.userData.N = N;
    return line;
  }

  // ───────────────────────── Camera / rotation helpers ─────────────────────────
  // globeGroup.rotation.set(latRad, -PI/2 - lonRad, 0) centers (lat,lon) facing camera.
  function rotationFor(lat, lon) {
    return { x: lat * DEG, y: -Math.PI / 2 - lon * DEG };
  }
  function nearestAngle(target, current) {
    while (target - current > Math.PI) target -= 2 * Math.PI;
    while (target - current < -Math.PI) target += 2 * Math.PI;
    return target;
  }
  function flyTo(lat, lon, camZ, dur, onDone) {
    const rot = rotationFor(lat, lon);
    gsap.to(globeGroup.rotation, {
      x: rot.x, y: nearestAngle(rot.y, globeGroup.rotation.y),
      duration: dur, ease: 'power2.inOut'
    });
    gsap.to(camera.position, {
      z: camZ, duration: dur, ease: 'power2.inOut',
      onComplete: onDone
    });
  }

  // ───────────────────────── Input (drag / pinch / tap) ─────────────────────────
  const pointers = new Map();
  let dragVel = { x: 0, y: 0 };
  let tapStart = null;
  let pinchDist = 0;
  let camTarget = CAM_START;

  const el = renderer.domElement;
  el.style.touchAction = 'none';

  el.addEventListener('pointerdown', (e) => {
    // touching the map while a sheet is up tucks it away so the map is explorable
    if (state.phase === 'reveal') minimizeResult();
    else if (state.phase === 'done') minimizeFinal();
    try { el.setPointerCapture(e.pointerId); } catch {}
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.size === 1) {
      tapStart = { x: e.clientX, y: e.clientY, t: performance.now() };
      dragVel = { x: 0, y: 0 };
    } else {
      tapStart = null;
      if (pointers.size === 2) {
        const [p1, p2] = [...pointers.values()];
        pinchDist = Math.hypot(p1.x - p2.x, p1.y - p2.y);
      }
    }
  });

  el.addEventListener('pointermove', (e) => {
    if (!pointers.has(e.pointerId)) return;
    const prev = pointers.get(e.pointerId);
    const dx = e.clientX - prev.x, dy = e.clientY - prev.y;
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (pointers.size === 1) {
      if (tapStart && Math.hypot(e.clientX - tapStart.x, e.clientY - tapStart.y) > 9) tapStart = null;
      const k = 0.0021 * (camera.position.z - 0.95);   // drag sensitivity (was 0.0028 — felt twitchy)
      globeGroup.rotation.y += dx * k;
      globeGroup.rotation.x += dy * k;
      globeGroup.rotation.x = THREE.MathUtils.clamp(globeGroup.rotation.x, -1.45, 1.45);
      dragVel = { x: dy * k, y: dx * k };
    } else if (pointers.size === 2) {
      const [p1, p2] = [...pointers.values()];
      const d = Math.hypot(p1.x - p2.x, p1.y - p2.y);
      if (pinchDist > 0) {
        // soften pinch: apply only ~45% of the finger-spread ratio per move
        camTarget = THREE.MathUtils.clamp(camTarget * Math.pow(pinchDist / d, 0.45), CAM_MIN, CAM_MAX);
      }
      pinchDist = d;
    }
  });

  function endPointer(e) {
    if (!pointers.has(e.pointerId)) return;
    pointers.delete(e.pointerId);
    pinchDist = 0;
    if (tapStart && pointers.size === 0) {
      const dt = performance.now() - tapStart.t;
      if (dt < 400) handleTap(e.clientX, e.clientY);
      tapStart = null;
    }
  }
  el.addEventListener('pointerup', endPointer);
  el.addEventListener('pointercancel', endPointer);

  el.addEventListener('wheel', (e) => {
    e.preventDefault();
    camTarget = THREE.MathUtils.clamp(camTarget + e.deltaY * 0.0018, CAM_MIN, CAM_MAX);
  }, { passive: false });

  const raycaster = new THREE.Raycaster();
  function handleTap(cx, cy) {
    if (state.phase !== 'aim' && state.phase !== 'placed') return;
    const rect = el.getBoundingClientRect();
    const ndc = new THREE.Vector2(
      ((cx - rect.left) / rect.width) * 2 - 1,
      -((cy - rect.top) / rect.height) * 2 + 1
    );
    raycaster.setFromCamera(ndc, camera);
    const hit = raycaster.intersectObject(globeMesh)[0];
    if (!hit) return;
    const local = globeGroup.worldToLocal(hit.point.clone());
    const ll = vecToLatLon(local);
    placeBall(ll);
  }

  function placeBall(ll) {
    state.guess = ll;
    if (!ballMarker) {
      ballMarker = makeBallMarker();
      markers.add(ballMarker);
    }
    orientOnSphere(ballMarker, ll.lat, ll.lon);
    const ms = markerScale();
    gsap.fromTo(ballMarker.scale,
      { x: ms * 0.2, y: ms * 2.2, z: ms * 0.2 },
      { x: ms, y: ms, z: ms, duration: 0.45, ease: 'bounce.out' });
    if (state.phase === 'aim') {
      state.phase = 'placed';
      $('confirm-bar').classList.add('show');
      gsap.fromTo('#confirm-bar', { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.3, ease: 'power2.out' });
      $('crosshair-hint').textContent = '👆 Tap again to adjust your lie';
    }
  }

  // ───────────────────────── Texture loading ─────────────────────────
  function loadTexture(i) {
    if (i >= TEXTURES.length) { startGame(); return; }   // play with blue sphere rather than nothing
    new THREE.TextureLoader().load(TEXTURES[i], (tex) => {
      tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
      globeMesh.material = new THREE.MeshPhongMaterial({ map: tex, shininess: 6 });
      globeMesh.material.needsUpdate = true;
      startGame();
    }, undefined, () => loadTexture(i + 1));
  }

  // ───────────────────────── Rendering loop ─────────────────────────
  function resize() {
    const w = wrap.clientWidth, h = wrap.clientHeight;
    renderer.setSize(w, h);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  window.addEventListener('resize', () => setTimeout(resize, 60));

  function animate() {
    requestAnimationFrame(animate);
    if (pointers.size === 0) {
      globeGroup.rotation.y += dragVel.y;
      globeGroup.rotation.x = THREE.MathUtils.clamp(globeGroup.rotation.x + dragVel.x, -1.45, 1.45);
      dragVel.x *= 0.93; dragVel.y *= 0.93;
    }
    if (!gsap.isTweening(camera.position)) {
      camera.position.z += (camTarget - camera.position.z) * 0.12;
    }
    // keep markers readable at any zoom
    const ms = markerScale();
    if (ballMarker && !gsap.isTweening(ballMarker.scale)) ballMarker.scale.setScalar(ms);
    if (flagMarker && !gsap.isTweening(flagMarker.scale)) flagMarker.scale.setScalar(ms);
    if (finalPins) finalPins.children.forEach(c => { if (c.isGroup) c.scale.setScalar(ms); });   // never scale arc lines — their vertices are absolute
    updateTiles();
    renderer.render(scene, camera);
  }

  // ───────────────────────── Storage ─────────────────────────
  // v2: golf scoring (strokes vs par, lower = better) — new keys so old points-era data is ignored
  const KEY_STATS = 'tapin-usa-stats-v2';
  const KEY_TODAY = 'tapin-usa-today-v2';
  function loadStats() {
    try { return JSON.parse(localStorage.getItem(KEY_STATS)) || {}; } catch { return {}; }
  }
  function saveDailyResult(mode) {
    if (state.practice) return;
    const stats = loadStats();
    const today = todayKey();
    if (stats.lastDate !== today) {
      const yest = new Date(); yest.setDate(yest.getDate() - 1);
      const yKey = `${yest.getFullYear()}-${String(yest.getMonth() + 1).padStart(2, '0')}-${String(yest.getDate()).padStart(2, '0')}`;
      stats.streak = (stats.lastDate === yKey) ? (stats.streak || 0) + 1 : 1;
      stats.lastDate = today;
      stats.played = (stats.played || 0) + 1;
    }
    if (mode === 'five') stats.bestStrokes = Math.min(stats.bestStrokes ?? state.total, state.total);

    // post the round to the handicap record (an 18 upgrades/replaces today's 5)
    const eq = mode === 'eighteen'
      ? +(state.total * STAKES_5 / STAKES_18).toFixed(1)   // scale to a 5-hole-equivalent differential
      : state.total;
    stats.rounds = stats.rounds || [];
    const entry = { d: today, h: state.course.length, t: state.total, e: eq };
    const idx = stats.rounds.findIndex(r => r.d === today);
    if (idx >= 0) stats.rounds[idx] = entry; else stats.rounds.push(entry);
    if (stats.rounds.length > 30) stats.rounds = stats.rounds.slice(-30);

    localStorage.setItem(KEY_STATS, JSON.stringify(stats));
    localStorage.setItem(KEY_TODAY, JSON.stringify({ date: today, holes: state.holes, total: state.total, mode }));
    // league ledger always tracks the daily-5 portion, so 18-players and 5-players compete evenly
    postMyScore(state.holes.slice(0, 5).reduce((a, h) => a + h.sc, 0));
  }

  // Handicap: unlocks at 10 rounds-worth of play (full 18 = 2 rounds-worth, daily 5 = 1).
  // Golf-style: average the best half of your last 10 differentials, take 90%, never negative.
  function computeHandicap(stats) {
    const rounds = stats.rounds || [];
    const credits = rounds.reduce((s, r) => s + (r.h === 18 ? 2 : 1), 0);
    if (credits < 10) return { hdcp: null, credits };
    const diffs = rounds.slice(-10).map(r => r.e).sort((a, b) => a - b);
    const best = diffs.slice(0, Math.ceil(diffs.length / 2));
    const hdcp = Math.max(0, Math.min(36, Math.round(0.9 * best.reduce((a, b) => a + b, 0) / best.length)));
    return { hdcp, credits };
  }
  // A 5-hole handicap stretched to 18-hole stakes.
  function hdcpForCourse(hdcp, courseLen) {
    return courseLen === 18 ? Math.round(hdcp * STAKES_18 / STAKES_5) : hdcp;
  }

  // ───────────────────────── Leagues ─────────────────────────
  // Serverless league play: membership + the score ledger live in localStorage.
  // Scores travel between members inside share links (#L=<token>) — every invite,
  // leaderboard share, and daily share carries the sender's recent scores, and
  // opening the game from one of those links merges them into your leaderboard.
  const KEY_LEAGUE = 'tapin-usa-league-v1';
  const DNP_PENALTY = 6;   // strokes charged for a missed day
  const SITE_URL = 'joe-ray-sites.github.io/tap-in-map-game';
  const TOURNEYS = ['Member-Guest', 'Clubhouse Classic', 'Sunday Scramble', 'Club Championship',
                    'Charity Cup', 'Presidents Putt', 'Ryder Rumble', 'Gopher Open'];

  function loadLeague() { try { return JSON.parse(localStorage.getItem(KEY_LEAGUE)); } catch { return null; } }
  function saveLeague(lg) { localStorage.setItem(KEY_LEAGUE, JSON.stringify(lg)); }
  function esc(s) { return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
  function cleanName(s, fallback) {
    s = String(s || '').replace(/[|<>&"']/g, '').trim().slice(0, 24);
    return s || fallback;
  }
  function dateKeyOf(d) {
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }
  function weekDates() {   // Monday..Sunday of the current week
    const d = new Date();
    const mon = new Date(d);
    mon.setDate(d.getDate() - ((d.getDay() + 6) % 7));
    return Array.from({ length: 7 }, (_, i) => { const x = new Date(mon); x.setDate(mon.getDate() + i); return dateKeyOf(x); });
  }
  function weekTitle() {
    const wk = weekDates();
    const label = new Date(wk[0] + 'T12:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    const n = Math.floor(puzzleNumber() / 7);
    return `Week of ${label} — The ${TOURNEYS[n % TOURNEYS.length]}`;
  }

  // token codec: base64url JSON {p: pin, n: league name, m: member, s: {date: score}}
  function encodeToken(obj) {
    return btoa(unescape(encodeURIComponent(JSON.stringify(obj))))
      .replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  function decodeToken(t) {
    try {
      const b64 = t.replace(/-/g, '+').replace(/_/g, '/');
      return JSON.parse(decodeURIComponent(escape(atob(b64))));
    } catch { return null; }
  }
  function buildToken() {
    const lg = loadLeague();
    if (!lg) return '';
    const mine = (lg.members[lg.me] && lg.members[lg.me].s) || {};
    const recent = Object.fromEntries(Object.entries(mine).sort().slice(-7));
    return encodeToken({ p: lg.pin, n: lg.name, m: lg.me, s: recent });
  }
  function leagueLink() { return `${SITE_URL}/#L=${buildToken()}`; }

  function postMyScore(score) {
    const lg = loadLeague();
    if (!lg) return;
    lg.members[lg.me] = lg.members[lg.me] || { s: {} };
    lg.members[lg.me].s[todayKey()] = score;
    saveLeague(lg);
  }
  // if today's daily is already on the card when they create/join, post it retroactively
  function postCurrentIfPlayed() {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY_TODAY));
      if (saved && saved.date === todayKey() && saved.holes) {
        postMyScore(saved.holes.slice(0, 5).reduce((a, h) => a + h.sc, 0));
      }
    } catch {}
  }
  function mergeMember(obj) {   // fold a token's member + scores into our ledger
    const lg = loadLeague();
    if (!lg || String(obj.p) !== String(lg.pin) || !obj.m || obj.m === lg.me) return false;
    lg.members[obj.m] = lg.members[obj.m] || { s: {} };
    Object.assign(lg.members[obj.m].s, obj.s || {});
    if (obj.n) lg.name = obj.n;
    saveLeague(lg);
    return true;
  }

  function boardData() {
    const lg = loadLeague();
    const wk = weekDates(), today = todayKey();
    const elapsed = wk.filter(d => d <= today);
    const rows = Object.entries(lg.members).map(([name, rec]) => {
      const scores = wk.map(d => (rec.s && rec.s[d] !== undefined) ? rec.s[d] : null);
      let total = 0;
      elapsed.forEach(d => { const v = rec.s && rec.s[d]; total += (v !== undefined ? v : DNP_PENALTY); });
      const posted = scores.filter(v => v !== null);
      return { name, scores, total, played: posted.length, best: posted.length ? Math.min(...posted) : null };
    }).sort((a, b) => a.total - b.total || b.played - a.played || a.name.localeCompare(b.name));
    return { lg, wk, rows, today };
  }

  function renderBoard() {
    const { lg, wk, rows, today } = boardData();
    $('lg-board-name').textContent = lg.name;
    $('lg-board-pin').textContent = lg.pin;
    $('lg-week-title').textContent = weekTitle();
    const hot = rows.filter(r => r.best !== null).sort((a, b) => a.best - b.best)[0];
    let html = '';
    rows.forEach((r, i) => {
      let badges = '';
      if (i === 0) badges += ' 👑';
      if (hot && r.name === hot.name && rows.length > 1) badges += ' 🔥';
      if (rows.length >= 3 && i === rows.length - 1) badges += ' 🛺';
      const cells = wk.map((d, j) => {
        const v = r.scores[j];
        if (v !== null) return `<span class="lb-day played">${fmtPar(v)}</span>`;
        return `<span class="lb-day">${d <= today ? '–' : ''}</span>`;
      }).join('');
      html += `<div class="lb-row${r.name === lg.me ? ' me' : ''}">
        <span class="lb-rank">${i + 1}</span>
        <span class="lb-name">${esc(r.name)}${badges}</span>
        <span class="lb-week">${cells}</span>
        <span class="lb-total">${fmtPar(r.total)}</span></div>`;
    });
    $('lg-rows').innerHTML = html;
    let flavor;
    if (rows.length === 1) {
      flavor = 'A league of one — share the invite before your buddies claim you won by forfeit.';
    } else if (rows[0].total === rows[1].total) {
      flavor = `${esc(rows[0].name)} and ${esc(rows[1].name)} are tied at the top — playoff pressure. 👑`;
    } else {
      flavor = `${esc(rows[0].name)} leads by ${rows[1].total - rows[0].total} stroke${rows[1].total - rows[0].total === 1 ? '' : 's'}. 🔥 = hot round of the week · 🛺 = beer cart duty.`;
    }
    $('lg-flavor').innerHTML = `${flavor}<br>Missed days post +${DNP_PENALTY}. The beer cart waits for no one.`;
  }

  // league share texts
  function shareText(text, okMsg) {
    if (navigator.share) navigator.share({ text }).catch(() => {});
    else navigator.clipboard?.writeText(text).then(() => toast(okMsg), () => toast('Could not copy'));
  }
  function shareInvite() {
    const lg = loadLeague();
    shareText(
      `⛳ You're invited to "${lg.name}" on Tap-In USA\nClubhouse code: ${lg.pin}\n${leagueLink()}`,
      'Invite copied — send it to the group chat 📨'
    );
  }
  function shareBoard() {
    const { lg, rows } = boardData();
    const lines = [`⛳ ${lg.name} — ${weekTitle()}`];
    rows.forEach((r, i) => {
      let b = i === 0 ? ' 👑' : (rows.length >= 3 && i === rows.length - 1 ? ' 🛺' : '');
      lines.push(`${i + 1}. ${r.name} ${fmtPar(r.total)}${b}`);
    });
    lines.push(`Code ${lg.pin} · ${leagueLink()}`);
    shareText(lines.join('\n'), 'Leaderboard copied 🏆');
  }

  // league overlay navigation
  function openLeague(view, prefill) {
    $('league-overlay').classList.add('show');
    ['lg-home', 'lg-create', 'lg-created', 'lg-join', 'lg-board'].forEach(id => {
      $(id).style.display = id === 'lg-' + view ? '' : 'none';
    });
    if (view === 'join') {
      const note = $('lg-join-note');
      if (prefill && prefill.p) {
        $('lg-pin').value = prefill.p;
        note.style.display = '';
        note.textContent = prefill.n ? `You're joining "${prefill.n}"` : '';
      } else note.style.display = 'none';
    }
    if (view === 'board') renderBoard();
  }

  let pendingLeague = null;   // token payload from an invite link, awaiting join
  function ingestHashToken() {
    const m = location.hash.match(/^#L=([A-Za-z0-9\-_]+)/);
    if (!m) return;
    history.replaceState(null, '', location.pathname + location.search);
    const obj = decodeToken(m[1]);
    if (!obj || !obj.p) return;
    const lg = loadLeague();
    if (!lg) {
      pendingLeague = obj;
      openLeague('join', obj);
    } else if (String(obj.p) === String(lg.pin)) {
      if (mergeMember(obj)) toast(`⛳ Leaderboard updated — ${obj.m}'s scores are in`);
    } else {
      toast('That invite is for a different league');
    }
  }

  // ───────────────────────── UI flow ─────────────────────────
  function pickJoke(term) {
    const list = JOKES[term];
    return list[Math.floor((state.rng ? state.rng() : Math.random()) * list.length)];
  }

  // ── Collapsible bottom sheets: pull the grip down or tap the map to minimize,
  //    tap the peek bar to bring the sheet back. ──
  let resultMin = false, finalMin = false;

  function minimizeResult() {
    if (state.phase !== 'reveal' || resultMin) return;
    resultMin = true;
    gsap.killTweensOf('#result-sheet');
    gsap.to('#result-sheet', { y: '110%', duration: 0.35, ease: 'power2.in' });
    gsap.fromTo('#result-peek', { y: '110%' }, { y: '0%', duration: 0.3, delay: 0.15, ease: 'power2.out' });
  }
  function restoreResult() {
    if (!resultMin) return;
    resultMin = false;
    gsap.to('#result-peek', { y: '110%', duration: 0.25, ease: 'power2.in' });
    gsap.to('#result-sheet', { y: '0%', duration: 0.4, ease: 'power3.out' });
  }
  function minimizeFinal() {
    if (state.phase !== 'done' || finalMin) return;
    finalMin = true;
    gsap.killTweensOf('#final-sheet');
    gsap.to('#final-sheet', { y: '110%', duration: 0.35, ease: 'power2.in' });
    gsap.fromTo('#final-peek', { y: '110%' }, { y: '0%', duration: 0.3, delay: 0.15, ease: 'power2.out' });
  }
  function restoreFinal() {
    if (!finalMin) return;
    finalMin = false;
    gsap.to('#final-peek', { y: '110%', duration: 0.25, ease: 'power2.in' });
    gsap.to('#final-sheet', { y: '0%', duration: 0.4, ease: 'power3.out' });
  }
  function hidePeeks() {
    resultMin = false; finalMin = false;
    gsap.set('#result-peek', { y: '110%' });
    gsap.set('#final-peek', { y: '110%' });
  }

  // drag-to-dismiss from a sheet's grip zone
  function enableSheetDrag(sheetId, onDismiss) {
    const sheet = $(sheetId);
    const zone = sheet.querySelector('.grip-zone');
    let startY = null, dy = 0, dragging = false;
    zone.addEventListener('pointerdown', (e) => {
      dragging = true; startY = e.clientY; dy = 0;
      try { zone.setPointerCapture(e.pointerId); } catch {}
    });
    zone.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      dy = Math.max(0, e.clientY - startY);
      gsap.set(sheet, { y: dy });
    });
    const end = () => {
      if (!dragging) return;
      dragging = false;
      if (dy > 60) onDismiss();
      else gsap.to(sheet, { y: 0, duration: 0.25, ease: 'power2.out' });
      dy = 0;
    };
    zone.addEventListener('pointerup', end);
    zone.addEventListener('pointercancel', end);
  }

  function showHoleBanner() {
    const loc = state.course[state.hole];
    $('hole-label').textContent = `HOLE ${state.hole + 1} OF ${state.course.length}`;
    const m = multFor(state.hole);
    $('hole-mult').textContent = m === 1 ? '1x STAKES' : `🔥 ${m}x STAKES`;
    $('hole-prompt').innerHTML = `Tap your best shot at <b>${loc.label}</b>`;
    gsap.fromTo('#hole-banner', { y: -16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, ease: 'power2.out' });
    $('crosshair-hint').textContent = '🏌️ Spin the globe, then tap to drop your ball';
    $('crosshair-hint').style.opacity = 1;
  }

  function startHole() {
    state.phase = 'aim';
    state.guess = null;
    disposeObj(ballMarker); ballMarker = null;
    disposeObj(flagMarker); flagMarker = null;
    disposeObj(arcLine); arcLine = null;
    clearFinalPins();
    hidePeeks();
    $('confirm-bar').classList.remove('show');
    const call = SWING_CALLS[Math.floor((state.rng ? state.rng() : Math.random()) * SWING_CALLS.length)];
    $('btn-confirm').textContent = `⛳ ${call}`;
    showHoleBanner();
    flyTo(US_CENTER.lat, US_CENTER.lon, CAM_START, 1.1);
    camTarget = CAM_START;
  }

  function confirmShot() {
    if (state.phase !== 'placed' || !state.guess) return;
    state.phase = 'reveal';
    $('confirm-bar').classList.remove('show');
    $('crosshair-hint').style.opacity = 0;

    const loc = state.course[state.hole];
    const mi = haversineMiles(state.guess, loc);
    const mult = multFor(state.hole);
    const band = bandFor(mi);
    const sc = Math.round(band.tp * mult);   // strokes vs par, compounded on holes 3-5
    state.holes.push({
      name: loc.name, mi, tp: band.tp, sc, band: band.term, emoji: band.emoji,
      g: { lat: +state.guess.lat.toFixed(3), lon: +state.guess.lon.toFixed(3) }   // for the final all-pins map
    });
    const prevTotal = state.total;
    state.total += sc;

    // pin + arc
    flagMarker = makeFlagMarker();
    orientOnSphere(flagMarker, loc.lat, loc.lon);
    flagMarker.scale.setScalar(0.001);
    markers.add(flagMarker);
    arcLine = makeArc(state.guess, loc);
    markers.add(arcLine);

    // fly to show both points
    const a = latLonToVec(state.guess.lat, state.guess.lon, 1);
    const b = latLonToVec(loc.lat, loc.lon, 1);
    const mid = a.clone().add(b);
    const midLL = mid.lengthSq() < 1e-9 ? loc : vecToLatLon(mid);
    const ang = a.angleTo(b);
    const camZ = THREE.MathUtils.clamp(1.6 + ang * 1.5, 1.6, 3.4);
    camTarget = camZ;

    // aim a bit south of the midpoint so the markers stay visible above the result card
    const latOffset = THREE.MathUtils.clamp((camZ - 1) * 16, 6, 30);
    flyTo(Math.max(midLL.lat - latOffset, -80), midLL.lon, camZ, 1.2);
    const fs = THREE.MathUtils.clamp((camZ - 1) * 1.15, 0.45, 2.6);
    gsap.to(flagMarker.scale, { x: fs, y: fs, z: fs, duration: 0.5, delay: 0.9, ease: 'back.out(2.5)' });

    // arc draw
    const drawState = { n: 0 };
    gsap.to(drawState, {
      n: arcLine.userData.N + 1, duration: 0.9, delay: 1.0, ease: 'power1.inOut',
      onUpdate: () => arcLine.geometry.setDrawRange(0, Math.floor(drawState.n))
    });

    // result sheet
    $('res-term').textContent = `${band.emoji} ${band.term}`;
    $('res-term').classList.toggle('bad', band.bad);
    $('res-joke').textContent = pickJoke(band.term);
    $('res-dist').innerHTML = `${fmtMiles(mi)} <small>mi</small>`;
    $('res-base').innerHTML = mult === 1 ? fmtPar(band.tp) : `${fmtPar(band.tp)} <small>× ${mult}</small>`;
    $('res-pts').innerHTML = fmtPar(sc);
    $('res-story-title').textContent = `📖 19TH-HOLE HISTORY: ${loc.name.toUpperCase()}`;
    $('res-story').textContent = loc.story;
    const nextLabel = state.hole === state.course.length - 1 ? 'See the Scorecard 🏆' : 'Next Hole →';
    $('btn-next').textContent = nextLabel;
    $('btn-next-mini').textContent = nextLabel;
    $('result-peek-info').textContent = `${band.emoji} ${fmtPar(sc)} · ${fmtMiles(mi)} mi out`;
    resultMin = false;
    gsap.set('#result-peek', { y: '110%' });

    gsap.to('#result-sheet', { y: '0%', duration: 0.55, delay: 2.0, ease: 'power3.out' });
    animateScore(prevTotal, state.total);
  }

  function animateScore(from, to) {
    const obj = { v: from };
    gsap.to(obj, {
      v: to, duration: 0.8, delay: 2.2, ease: 'power1.out',
      onUpdate: () => { $('total-score').textContent = fmtPar(Math.round(obj.v)); }
    });
  }

  function nextHole() {
    gsap.to('#result-sheet', { y: '110%', duration: 0.4, ease: 'power2.in' });
    gsap.to('#result-peek', { y: '110%', duration: 0.25, ease: 'power2.in' });
    resultMin = false;
    state.hole++;
    if (state.hole >= state.course.length) { finishRound(); return; }
    setTimeout(startHole, 350);
  }

  function finishRound() {
    state.phase = 'done';
    const mode = state.practice ? 'practice' : (state.course.length === 18 ? 'eighteen' : 'five');
    saveDailyResult(mode);
    renderFinal(mode);
    // clear the last hole's markers, then draw the whole round: flags, balls, arcs
    disposeObj(ballMarker); ballMarker = null;
    disposeObj(flagMarker); flagMarker = null;
    disposeObj(arcLine); arcLine = null;
    showAllPins();
    finalMin = false;
    gsap.set('#final-peek', { y: '110%' });
    flyTo(US_CENTER.lat, US_CENTER.lon, 3.1, 1.4);
    camTarget = 3.1;
    gsap.to('#final-sheet', { y: '0%', duration: 0.6, delay: 0.5, ease: 'power3.out' });
  }

  // The second button on the final card: handicap for real rounds, replay for practice.
  function configureFinalButton(mode) {
    const btn = $('btn-practice');
    if (mode === 'practice') {
      btn.textContent = 'Practice Round';
      btn.dataset.action = 'practice';
    } else {
      btn.textContent = '🏌️ View Handicap';
      btn.dataset.action = 'hdcp';
    }
  }

  // ── Handicap view: rounds over time + where the number comes from ──
  function fmtDiff(v) { return v === 0 ? 'E' : (v > 0 ? `+${v}` : `${v}`); }
  function renderHandicap() {
    const stats = loadStats();
    const rounds = stats.rounds || [];
    const { hdcp, credits } = computeHandicap(stats);
    $('hd-value').textContent = hdcp !== null ? hdcp : '—';
    $('hd-status').innerHTML = hdcp !== null
      ? `Your net score is <b>gross − ${hdcp}</b>. Lower cards will lower it — keep posting.`
      : `<b>${Math.min(credits, 10)}/10</b> rounds posted — your handicap unlocks at 10.`;
    let rows = `<tr><th>DATE</th><th>HOLES</th><th style="text-align:right">SCORE</th><th style="text-align:right">DIFF</th></tr>`;
    if (!rounds.length) {
      rows += `<tr><td colspan="4">No rounds posted yet — today's 5 is waiting. ⛳</td></tr>`;
    } else {
      rounds.slice(-10).reverse().forEach(r => {
        const d = new Date(r.d + 'T12:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
        rows += `<tr><td>${d}</td><td>${r.h}</td><td class="pts">${fmtPar(r.t)}</td><td class="pts">${fmtDiff(r.e)}</td></tr>`;
      });
    }
    $('hd-table').innerHTML = rows;
    if (rounds.length) {
      const diffs = rounds.map(r => r.e);
      const best = Math.min(...diffs);
      const avg = diffs.reduce((a, b) => a + b, 0) / diffs.length;
      $('hd-summary').textContent =
        `${rounds.length} round${rounds.length === 1 ? '' : 's'} posted · best ${fmtDiff(best)} · average ${fmtDiff(Math.round(avg * 10) / 10)}`;
    } else {
      $('hd-summary').textContent = '';
    }
  }
  function openHandicap() {
    renderHandicap();
    $('hdcp-overlay').classList.add('show');
  }

  function renderFinal(mode) {
    const stats = loadStats();
    const { hdcp, credits } = computeHandicap(stats);
    configureFinalButton(mode);

    // net score once a handicap is established (practice rounds stay gross-only)
    let net = null, adj = 0;
    if (hdcp !== null && !state.practice) {
      adj = hdcpForCourse(hdcp, state.course.length);
      net = state.total - adj;
    }
    const scored = net !== null ? net : state.total;
    const rating = RATINGS.find(r => scored <= r.max);
    $('final-title').textContent = `${rating.title} — ${fmtPar(scored)}${net !== null ? ' NET' : ''}`;
    $('final-quip').textContent = rating.quip;
    $('final-peek-info').textContent = `${rating.title} · ${fmtPar(scored)}${net !== null ? ' NET' : ''}`;

    let rows = `<tr><th>HOLE</th><th>PIN</th><th>RESULT</th><th style="text-align:right">CARD</th></tr>`;
    state.holes.forEach((h, i) => {
      rows += `<tr><td>${i + 1}</td><td>${h.name}</td><td>${h.emoji} ${fmtMiles(h.mi)} mi</td><td class="pts">${fmtPar(h.sc)}</td></tr>`;
    });
    rows += `<tr class="total"><td colspan="3">GROSS${state.practice ? ' (practice)' : ''}</td><td class="pts">${fmtPar(state.total)}</td></tr>`;
    if (net !== null) {
      rows += `<tr class="total"><td colspan="3">NET (HDCP ${adj})</td><td class="pts">${fmtPar(net)}</td></tr>`;
    }
    $('final-table').innerHTML = rows;

    const streakBit = `🔥 Streak: ${stats.streak || 1} day${(stats.streak || 1) === 1 ? '' : 's'} · 🏆 Best daily: ${fmtPar(stats.bestStrokes ?? state.total)}`;
    if (state.practice) {
      $('streak-line').textContent = 'Practice rounds don’t count toward your handicap. Or do they? (They don’t.)';
    } else if (hdcp !== null) {
      $('streak-line').innerHTML = `${streakBit}<br>🏌️ Handicap: ${hdcp} — earned the hard way, like all good handicaps.`;
    } else {
      $('streak-line').innerHTML = `${streakBit}<br>🏌️ ${credits}/10 rounds posted toward your handicap — a full 18 counts double.`;
    }
  }

  function shareCard() {
    // scheme-less on purpose: messaging apps keep it inline-clickable text
    // instead of expanding it into a rich link-preview card
    const SHARE_URL = 'joe-ray-sites.github.io/tap-in-map-game';
    const dateStr = new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric' });
    const pairs = state.holes.map(h => `${fmtPar(h.sc)} ${h.emoji}`);
    const holeLines = pairs.length > 9
      ? [pairs.slice(0, 9).join('  '), pairs.slice(9).join('  ')]
      : [pairs.join('  ')];
    const { hdcp } = computeHandicap(loadStats());
    let finalLine = `Final score: ${fmtPar(state.total)}`;
    if (hdcp !== null && !state.practice) {
      const adj = hdcpForCourse(hdcp, state.course.length);
      finalLine = `Final score: ${fmtPar(state.total - adj)} net (${fmtPar(state.total)} gross)`;
    }
    const lines = [
      `${SHARE_URL} ${dateStr}${state.practice ? ' (practice)' : ''}`,
      ...holeLines,
      finalLine
    ];
    const text = lines.join('\n');
    if (navigator.share) {
      navigator.share({ text }).catch(() => {});
    } else {
      navigator.clipboard?.writeText(text).then(
        () => toast('Scorecard copied — go brag in the group chat 🏌️'),
        () => toast('Could not copy — screenshot it like it’s 2009')
      );
    }
  }

  function startPractice() {
    gsap.to('#final-sheet', { y: '110%', duration: 0.4, ease: 'power2.in' });
    state.practice = true;
    state.course = buildPractice18();
    state.rng = mulberry32((Math.random() * 1e9) | 0);
    state.hole = 0; state.total = 0; state.holes = [];
    $('total-score').textContent = 'E';
    setTimeout(startHole, 400);
  }

  // ───────────────────────── Boot ─────────────────────────
  function startGame() {
    $('loading').style.display = 'none';
    clearInterval(startGame._punTimer);

    const today = todayKey();
    let saved = null;
    try { saved = JSON.parse(localStorage.getItem(KEY_TODAY)); } catch {}

    state.course = buildDailyFront(puzzleNumber());
    state.rng = mulberry32(hashStr('jokes-' + today));

    if (saved && saved.date === today) {
      // already played today — show the card (and rebuild the full course if they finished an 18)
      const mode = saved.mode === 'eighteen' ? 'eighteen' : 'five';
      if (mode === 'eighteen') {
        state.course = state.course.concat(buildBack13(puzzleNumber(), state.course));
      }
      state.holes = saved.holes; state.total = saved.total; state.phase = 'done';
      $('total-score').textContent = fmtPar(state.total);
      $('hole-label').textContent = 'ROUND COMPLETE';
      $('hole-mult').textContent = '⛳ 19TH HOLE';
      $('hole-prompt').innerHTML =
        'Daily 5 in the books — new tee time at <b>midnight</b>. The range (☰ <b>Practice Round</b>) is always open.';
      $('crosshair-hint').style.opacity = 0;
      renderFinal(mode);
      showAllPins();
      gsap.to('#final-sheet', { y: '0%', duration: 0.6, delay: 0.4, ease: 'power3.out' });
      flyTo(US_CENTER.lat, US_CENTER.lon, 3.0, 1.2);
      camTarget = 3.0;
      return;
    }

    if (!localStorage.getItem('tapin-usa-seen-help')) {
      $('help-overlay').classList.add('show');
      localStorage.setItem('tapin-usa-seen-help', '1');
    }
    startHole();
  }

  // header date + puzzle number
  $('hdr-date').textContent =
    `No. ${puzzleNumber()} · ` +
    new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });

  // loading puns
  (function cyclePuns() {
    let i = 0;
    startGame._punTimer = setInterval(() => {
      i = (i + 1) % LOADING_PUNS.length;
      $('loading-pun').textContent = LOADING_PUNS[i];
    }, 1400);
  })();

  // buttons
  $('btn-confirm').addEventListener('click', confirmShot);
  $('btn-next').addEventListener('click', nextHole);
  $('btn-share').addEventListener('click', shareCard);
  $('btn-practice').addEventListener('click', () => {
    const action = $('btn-practice').dataset.action;
    if (action === 'hdcp') openHandicap();
    else startPractice();
  });
  $('btn-help').addEventListener('click', () => $('help-overlay').classList.add('show'));
  $('btn-help-close').addEventListener('click', () => $('help-overlay').classList.remove('show'));

  // sheet minimize / restore wiring
  enableSheetDrag('result-sheet', minimizeResult);
  enableSheetDrag('final-sheet', minimizeFinal);
  $('btn-next-mini').addEventListener('click', (e) => { e.stopPropagation(); nextHole(); });
  $('result-peek').addEventListener('click', restoreResult);
  $('final-peek').addEventListener('click', restoreFinal);

  // ☰ Clubhouse menu
  const closeMenu = () => $('menu-overlay').classList.remove('show');
  $('btn-menu').addEventListener('click', () => $('menu-overlay').classList.add('show'));
  $('btn-menu-close').addEventListener('click', closeMenu);
  $('mi-practice').addEventListener('click', () => {
    if (state.phase === 'done') { closeMenu(); startPractice(); }
    else toast('Finish the current round first');
  });
  $('mi-hdcp').addEventListener('click', () => { closeMenu(); openHandicap(); });
  $('mi-help').addEventListener('click', () => { closeMenu(); $('help-overlay').classList.add('show'); });
  $('hdcp-close').addEventListener('click', () => $('hdcp-overlay').classList.remove('show'));

  // League overlay
  $('lg-close').addEventListener('click', () => $('league-overlay').classList.remove('show'));
  $('lg-btn-create').addEventListener('click', () => openLeague('create'));
  $('lg-btn-join').addEventListener('click', () => openLeague('join'));
  $('lg-create-go').addEventListener('click', () => {
    const name = cleanName($('lg-name').value, 'The Sunday Regulars');
    const me = cleanName($('lg-me-create').value, 'Golfer');
    const pin = String(10000 + Math.floor(Math.random() * 90000));
    saveLeague({ pin, name, me, members: { [me]: { s: {} } } });
    postCurrentIfPlayed();
    $('pin-display').textContent = pin;
    $('lg-created-name').textContent = `"${name}"`;
    openLeague('created');
  });
  $('lg-join-go').addEventListener('click', () => {
    const pin = $('lg-pin').value.trim();
    if (!/^\d{5}$/.test(pin)) { toast('Codes are 5 digits — check with your commissioner'); return; }
    const me = cleanName($('lg-me-join').value, 'Golfer');
    const fromInvite = pendingLeague && String(pendingLeague.p) === pin ? pendingLeague : null;
    const lg = { pin, name: fromInvite?.n || `League #${pin}`, me, members: { [me]: { s: {} } } };
    saveLeague(lg);
    if (fromInvite) mergeMember(fromInvite);
    postCurrentIfPlayed();
    pendingLeague = null;
    openLeague('board');
    toast(`Welcome to ${loadLeague().name} ⛳`);
  });
  $('lg-invite').addEventListener('click', shareInvite);
  $('lg-invite2').addEventListener('click', shareInvite);
  $('lg-to-board').addEventListener('click', () => openLeague('board'));
  $('lg-share-board').addEventListener('click', shareBoard);
  let leaveArmed = false;
  $('lg-leave').addEventListener('click', () => {
    if (!leaveArmed) {
      leaveArmed = true;
      $('lg-leave').textContent = 'Tap again to confirm — your league scores stay with the league';
      setTimeout(() => { leaveArmed = false; $('lg-leave').textContent = 'Leave league'; }, 3500);
      return;
    }
    localStorage.removeItem(KEY_LEAGUE);
    leaveArmed = false;
    $('lg-leave').textContent = 'Leave league';
    openLeague('home');
    toast('You cleaned out your locker 🏌️');
  });

  // (league link ingestion is paused while leagues are hidden)
  // ingestHashToken();

  // initial orientation: center the USA
  const r0 = rotationFor(US_CENTER.lat, US_CENTER.lon);
  globeGroup.rotation.set(r0.x, r0.y, 0);

  resize();
  animate();
  loadTexture(0);

  // debug hooks (harmless in production): force a tile refresh / preview the content calendar
  window.__tapinTiles = () => { updateTiles(true); return tileCache.size; };
  window.__tapinLeague = { decodeToken, encodeToken, mergeMember, buildToken };
  window.__tapinSchedule = (days = 30, withBack = false) =>
    Array.from({ length: days }, (_, i) => {
      const dn = puzzleNumber() + i;
      const front = buildDailyFront(dn);
      const course = withBack ? front.concat(buildBack13(dn, front)) : front;
      return { day: dn, pins: course.map(l => l.name) };
    });
})();
