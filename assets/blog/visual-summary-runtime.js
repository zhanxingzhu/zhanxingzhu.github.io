const summary = document.querySelector(".visual-summary");

// runtime.js
/* Shared runtime. Every figure supplies build(root) and draw(t); the time t (seconds) fully determines the frame,
   so pausing, jumping to a step and replaying are all just changes to t. */
/* A section whose h2 has class "slides-only" appears only on the deck, one with "report-only" only in the report.
   Both stay in the file, so that the page can always be unpacked into its complete sources (build.js --unpack). */
(() => {
  const deck = summary.classList.contains("deck");
  summary.querySelectorAll(deck ? "h2.report-only" : "h2.slides-only").forEach(h => {
    for (let e = h, n; e && (e === h || e.tagName !== "H2"); e = n) { n = e.nextElementSibling; e.remove(); }
  });
})();

const AF = (() => {
  const NS = "http://www.w3.org/2000/svg";
  const ICON = {
    Pause: '<svg width="10" height="12" viewBox="0 0 10 12" aria-hidden="true"><path d="M0 0h3.4v12H0zM6.6 0H10v12H6.6z" fill="currentColor"/></svg>',
    Play: '<svg width="10" height="12" viewBox="0 0 10 12" aria-hidden="true"><path d="M1 1l8.4 5L1 11z" fill="currentColor"/></svg>'
  };
  const set = (e, a) => { for (const k in a) e.setAttribute(k, a[k]); return e; };
  const mk = (p, tag, a) => set(p.appendChild(document.createElementNS(NS, tag)), a || {});
  const txt = (p, s, a) => { const e = mk(p, "text", a); e.textContent = s; return e; };
  // text made of styled runs: rich(p, [["plain "], ["t", {"font-style": "italic"}]], attrs)
  const rich = (p, parts, a) => { const e = mk(p, "text", a); parts.forEach(q => { mk(e, "tspan", q[1] || {}).textContent = q[0]; }); return e; };
  const clamp = u => Math.min(1, Math.max(0, u));
  const ease = u => { u = clamp(u); return u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2; };
  const mix = (a, b, u) => a.map((v, i) => v + (b[i] - v) * u);
  // progress (0..1, eased) of the i-th item of a row whose items come in one after another: the first begins at `start`,
  // each next one `gap` seconds later, and each takes `dur` seconds. Use it wherever several things appear in one step.
  const stagger = (t, i, start, gap, dur) => ease((t - start - i * (gap === undefined ? 0.08 : gap)) / (dur || 0.35));
  const rgb = c => "rgb(" + c.map(Math.round).join(",") + ")";
  // point at fraction u on a quadratic curve from a to b whose middle is pushed sideways by h
  const arc = (a, b, h, u) => {
    const dx = b[0] - a[0], dy = b[1] - a[1], n = Math.hypot(dx, dy) || 1, v = 1 - u;
    const mx = (a[0] + b[0]) / 2 + h * dy / n, my = (a[1] + b[1]) / 2 - h * dx / n;
    return [v * v * a[0] + 2 * v * u * mx + u * u * b[0], v * v * a[1] + 2 * v * u * my + u * u * b[1]];
  };
  // arrow along a polyline that can be drawn partially: returns f(fraction, opacity)
  const arrow = (p, color, pts, both) => {
    const g = mk(p, "g"), n = pts.length, a = pts[n - 2], b = pts[n - 1];
    const ang = Math.atan2(b[1] - a[1], b[0] - a[0]), deg = ang * 180 / Math.PI;
    const a0 = Math.atan2(pts[1][1] - pts[0][1], pts[1][0] - pts[0][0]);
    const q = pts.map(v => v.slice());
    q[n - 1] = [b[0] - 5 * Math.cos(ang), b[1] - 5 * Math.sin(ang)];
    if (both) q[0] = [pts[0][0] + 5 * Math.cos(a0), pts[0][1] + 5 * Math.sin(a0)];
    const path = mk(g, "path", {d: q.map((v, i) => (i ? "L" : "M") + v[0] + " " + v[1]).join(""), fill: "none", stroke: color,
      "stroke-width": 1.4, "stroke-linejoin": "round", pathLength: 1});
    const head = mk(g, "path", {d: "M0 0L-7 -3.6L-7 3.6Z", fill: color, transform: "translate(" + b[0] + "," + b[1] + ") rotate(" + deg + ")"});
    if (both) mk(g, "path", {d: "M0 0L7 -3.6L7 3.6Z", fill: color,
      transform: "translate(" + pts[0][0] + "," + pts[0][1] + ") rotate(" + a0 * 180 / Math.PI + ")"});
    return (u, op) => {
      set(path, {"stroke-dasharray": u + " 1"});
      set(head, {opacity: clamp((u - 0.8) / 0.2)});
      set(g, {opacity: u > 0.001 ? (op === undefined ? 1 : op) : 0});
    };
  };
  const caps = (p, s, x, y, fill, anchor) => txt(p, s, {x, y, "text-anchor": anchor || "middle", "font-size": 11, "font-weight": 700,
    "letter-spacing": 0.9, fill});

  /* Pacing. The authored timeline of a figure says what happens in which order; how long each step lasts on screen is
     worked out here from how much the step asks of the viewer:
       - motion is slowed by M = BASE + PER_STEP per step beyond three + up to DENSE when many shapes appear or change;
       - the step then lasts at least as long as it takes to read its caption plus the labels it reveals (WPS words a second),
         with the picture held still at the end of the step for whatever reading time the motion did not cover. */
  const PACE = {WPS: 5.5, BASE: 1.15, PER_STEP: 0.1, DENSE: 0.3, DENSE_AT: 60, MIN_HOLD: 1.2, MAX_HOLD: 7, END_HOLD: 1.2};
  let speed = 1, held = null;
  const setSpeed = v => { speed = v; };
  const hold = id => { held = id; };
  // hover note on an element: title (the symbol or term as drawn), body (plain sentences), src (where it comes from).
  // A small dot after the element's text shows that it opens; a group also gets an invisible pad so it is easy to hit.
  const note = (e, title, body, src) => {
    set(e, {"data-note-title": title, "data-note": body, tabindex: 0});
    if (src) e.setAttribute("data-note-src", src);
    e.classList.add("has-note");
    const label = e.tagName === "text" ? e : e.tagName === "g" ? [...e.querySelectorAll("text")].pop() : null;
    if (label) mk(label, "tspan", {class: "note-mark", dx: 2.5, dy: -3.5, "font-size": 8}).textContent = "•";
    if (e.tagName === "g") {
      const b = e.getBBox();
      if (b.width && b.height) e.insertBefore(set(document.createElementNS(NS, "rect"), {class: "note-pad", x: b.x - 3, y: b.y - 3,
        width: b.width + 6, height: b.height + 6, fill: "#fff", "fill-opacity": 0}), e.firstChild);
    }
    return e;
  };
  const words = s => (s.match(/[A-Za-z][A-Za-z’'*-]+/g) || []).length;

  function run(o) {
    const fig = document.getElementById(o.id);
    if (!fig) return;                         // its section belongs to the other output form
    const svg = fig.querySelector(".anim-stage svg");
    if (svg.querySelector("image")) fig.classList.add("pic");   // holds a picture from the source: night mode leaves it as it is
    const btn = fig.querySelector(".anim-play"), steps = [...fig.querySelectorAll(".anim-step")];
    const notes = [...fig.querySelectorAll(".anim-cap p")];
    const still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const n = o.starts.length, ends = o.starts.map((s, k) => k + 1 < n ? o.starts[k + 1] : o.rest);
    const root = mk(svg, "g");
    o.build(root, svg);

    // what is on screen at timeline time t: element -> a signature of how it looks, or null if not visible
    const snap = t => {
      o.draw(t);
      const v = new Map();
      root.querySelectorAll("text,rect,circle,path,line").forEach(e => {
        let op = 1;
        for (let m = e; m !== root; m = m.parentNode) op *= +(m.getAttribute("opacity") ?? 1);
        v.set(e, op > 0.5 ? ["fill", "cx", "x", "width"].map(a => e.getAttribute(a)).join("|") + e.parentNode.getAttribute("transform") : null);
      });
      return v;
    };
    let wall = 0;
    const seg = o.starts.map((s, k) => {
      const a = k ? snap(s + 0.001) : new Map(), z = snap(ends[k] - 0.001), seen = new Set();
      let read = words(notes[k] ? notes[k].textContent : ""), shapes = 0;
      z.forEach((now, e) => {
        const was = a.get(e) ?? null;
        if (e.tagName === "text") { if (was === null && now !== null && !seen.has(e.textContent)) { seen.add(e.textContent); read += words(e.textContent); } }
        else if (was !== now) shapes++;
      });
      const M = PACE.BASE + PACE.PER_STEP * Math.max(0, n - 3) + PACE.DENSE * Math.min(1, shapes / PACE.DENSE_AT);
      const move = (ends[k] - s) * M;
      const total = Math.min(Math.max(move + PACE.MIN_HOLD, read / PACE.WPS), move + PACE.MAX_HOLD) + (k === n - 1 ? PACE.END_HOLD : 0);
      const g = {k, t0: s, t1: ends[k], w0: wall, M, move, total, read, shapes};
      wall += total;
      return g;
    });
    const W = wall + (o.T - o.rest);
    // wall-clock position tau -> timeline time, current step, progress through the step
    const at = tau => {
      if (tau >= wall) return {t: Math.min(o.T, o.rest + tau - wall), k: n - 1, p: 1};
      const g = seg.find(g => tau < g.w0 + g.total);
      return {t: tau < g.w0 + g.move ? g.t0 + (tau - g.w0) / g.M : g.t1 - 0.001, k: g.k, p: (tau - g.w0) / g.total};
    };

    let t = o.rest, tau = 0, playing = !still, visible = false, begun = false, raf = 0, prev = null, prog = 0;
    let limit = null, cur = 0;      // slides: the deck shows one step at a time, and the clock stops at `limit`
    let life = 0;                   // seconds this figure has been running. It keeps counting while a step is held, and is
                                    // passed to draw(t, life) for idle motion such as the sway of a scene with depth
    function render() {
      set(root, {opacity: Math.min(1, t / 0.4, (o.T - t) / 0.6)});
      o.draw(t, life);
      let k = 0;
      while (k + 1 < n && t >= o.starts[k + 1]) k++;
      steps.forEach((b, j) => {
        b.classList.toggle("on", j === k);
        b.setAttribute("aria-pressed", j === k);
        b.style.setProperty("--p", (j === k && playing ? prog * 100 : 0) + "%");
      });
      notes.forEach((c, j) => { c.hidden = j !== k; });
    }
    function tick(now) {
      if (prev !== null && held !== o.id) {                           // waits while one of its notes is open
        const dt = Math.min(0.1, (now - prev) / 1000);
        tau += dt * speed; life += dt;
      }
      prev = now;
      if (limit !== null && tau >= limit) { tau = limit; playing = !!o.idle; }   // a figure with idle motion keeps drawing
      else if (tau >= W) tau -= W;
      const s = at(tau);
      t = s.t; prog = limit === null ? s.p : 0;
      render();
      if (playing) raf = requestAnimationFrame(tick); else { raf = 0; sync(); }
    }
    function sync() {
      const label = playing ? "Pause" : "Play";
      btn.innerHTML = ICON[label];
      btn.setAttribute("aria-label", label);
      const on = playing && (visible || limit !== null);
      if (on && !raf) { prev = null; raf = requestAnimationFrame(tick); }
      if (!on && raf) { cancelAnimationFrame(raf); raf = 0; }
    }
    btn.addEventListener("click", () => { playing = !playing; sync(); render(); });
    // Slides: show(k, true) plays step k once and stops on its last frame; show(k) goes straight to that frame.
    function show(k, animate) {
      cur = k;
      limit = seg[k].w0 + seg[k].move;
      tau = animate && !still ? seg[k].w0 : limit;
      playing = tau < limit || (!!o.idle && !still);
      t = at(tau).t; prog = 0;
      render();
      sync();
    }
    steps.forEach((b, k) => b.addEventListener("click", () => {
      if (limit !== null) show(k, true);
      else if (playing) tau = seg[k].w0;                              // playing: replay from that step
      else { tau = seg[k].w0 + seg[k].move; t = at(tau).t; render(); }  // paused: show where that step ends
    }));
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(es => {
        visible = es[es.length - 1].isIntersecting;
        if (limit === null && visible && playing && !begun) { begun = true; tau = 0; }
        sync();
      }, {threshold: 0.3}).observe(fig);
    } else { visible = true; }
    svg.__redraw = () => { if (!raf) render(); };     // a scene turned by the reader is drawn again even while the figure is paused
    (window.__frames = window.__frames || {})[o.id] = s => { playing = false; sync(); t = s; render(); };
    (window.__meta = window.__meta || {})[o.id] = {starts: o.starts, rest: o.rest, T: o.T, W, seg};
    (window.__figs = window.__figs || {})[o.id] = {n, show, get k() { return cur; }, stop() { playing = false; sync(); }};
    render();
    sync();
  }
  return {set, mk, txt, rich, clamp, ease, mix, stagger, rgb, arc, arrow, caps, note, run, setSpeed, hold};
})();

/* Default palette. Give each hue ONE meaning for the whole page and say so in the colour key (see SKILL.md).
   _S = soft, _T = tint, for fills behind text or for "the other value". */
const PAL = {
  RED: [182, 54, 41], RED_S: [233, 170, 161], RED_T: [246, 216, 211],
  BLUE: [36, 104, 176], BLUE_S: [168, 196, 230], BLUE_T: [220, 232, 245], BLUE_W: [246, 249, 253],
  AMB: [168, 110, 8], AMB_S: [228, 192, 122], AMB_T: [248, 235, 208],
  GRN: [52, 118, 86], GRN_S: [164, 205, 182], GRN_T: [222, 238, 228],
  KNOWN: [229, 231, 236], GREY: [238, 238, 238], WHITE: [255, 255, 255],
  INK: "#212121", MID: "#666666", SOFT: "#888888"
};

/* Small drawing pieces that recur. Put pieces specific to one page in a kit-page.js next to the figure files. */
const KIT = (() => {
  const {set, mk, txt, rgb} = AF;
  function lock(parent, x, y, color) {          // "hidden / private"
    const g = mk(parent, "g");
    mk(g, "path", {d: "M" + (x - 2.6) + " " + (y - 0.5) + "v-2.4a2.6 2.6 0 0 1 5.2 0v2.4", fill: "none", stroke: color, "stroke-width": 1.3});
    mk(g, "rect", {x: x - 4.3, y: y - 0.8, width: 8.6, height: 6.6, rx: 1.4, fill: color});
    return g;
  }
  function eye(parent, x, y, color) {           // "known / visible"
    const g = mk(parent, "g");
    mk(g, "path", {d: "M" + (x - 7) + " " + y + "Q" + x + " " + (y - 6.5) + " " + (x + 7) + " " + y + "Q" + x + " " + (y + 6.5) + " " + (x - 7) + " " + y + "Z",
      fill: "none", stroke: color, "stroke-width": 1.3, "stroke-linejoin": "round"});
    mk(g, "circle", {cx: x, cy: y, r: 2.1, fill: color});
    return g;
  }
  function bar(parent, x, y, w, color) {        // horizontal bar with its number: returns f(value 0..1, opacity)
    const g = mk(parent, "g");
    mk(g, "rect", {x, y, width: w, height: 10, rx: 5, fill: "#ededed"});
    const f = mk(g, "rect", {x, y, height: 10, rx: 5, fill: rgb(color)});
    const n = txt(g, "", {x: x + w + 10, y: y + 9.3, "font-size": 12.5, "font-weight": 700, fill: rgb(color)});
    return (v, op) => { set(f, {width: Math.max(10, w * v), opacity: v > 0.005 ? 1 : 0}); n.textContent = v.toFixed(2); set(g, {opacity: op}); };
  }
  // Pseudo-3D. Points [x, y, z] (y up, z toward the reader, in stage units about cx, cy) are turned by yaw and pitch and
  // projected onto the stage. It only computes where to draw. Use it wherever the geometry is the point (SKILL.md, "Depth").
  function space(cx, cy, persp) {
    let cw = 1, sw = 0, cp = 1, sp = 0, base = [0, 0], turn = [0, 0];     // turn: how far the reader has turned the scene (drag)
    const s = {
      view(yaw, pitch) {
        base = [yaw, pitch];
        cw = Math.cos(yaw + turn[0]); sw = Math.sin(yaw + turn[0]); cp = Math.cos(pitch + turn[1]); sp = Math.sin(pitch + turn[1]);
        return s;
      },
      // [yaw, pitch] of the view that looks straight at a plane with normal n
      facing(n) { return [Math.atan2(-n[0], n[2]), Math.asin(n[1] / Math.hypot(n[0], n[1], n[2]))]; },
      // -> [stage x, stage y, depth (larger is nearer), size factor (1 unless perspective is on)]
      pt(p) {
        const x = p[0] * cw + p[2] * sw, z = -p[0] * sw + p[2] * cw, y = p[1] * cp - z * sp, d = p[1] * sp + z * cp;
        const k = persp ? persp / (persp - d) : 1;
        return [cx + x * k, cy - y * k, d, k];
      },
      // path data through 3-D points
      path(pts, close) { return pts.map((p, i) => { const q = s.pt(p); return (i ? "L" : "M") + q[0].toFixed(1) + " " + q[1].toFixed(1); }).join("") + (close ? "Z" : ""); },
      // path data of a circle of radius r about c, lying in the plane of the perpendicular unit vectors u and v
      ring(c, r, u, v) {
        const pts = [];
        for (let i = 0; i < 48; i++) { const a = r * Math.cos(i * Math.PI / 24), b = r * Math.sin(i * Math.PI / 24); pts.push([0, 1, 2].map(j => c[j] + a * u[j] + b * v[j])); }
        return s.path(pts, true);
      },
      // nearer things on top: items = [[element, depth], ...]; the DOM is touched only when the order changes
      stack(parent, items) {
        const order = items.map((it, i) => [it[1], i]).sort((a, b) => a[0] - b[0]).map(o => o[1]), key = order.join();
        if (parent.__order !== key) { parent.__order = key; order.forEach(i => parent.appendChild(items[i][0])); }
      },
      // a shaded sphere of radius r about the origin (the only gradient the page allows)
      ball(parent, r) {
        if (!document.getElementById("ball-shade")) {
          const g = mk(mk(parent.ownerSVGElement, "defs"), "radialGradient", {id: "ball-shade", cx: "36%", cy: "30%", r: "72%"});
          mk(g, "stop", {offset: "0%", "stop-color": "#ffffff"});
          mk(g, "stop", {offset: "100%", "stop-color": "#e8e8e8"});
        }
        return mk(parent, "circle", {cx, cy, r, fill: "url(#ball-shade)", stroke: "#dcdcdc"});
      },
      // Lets the reader turn the scene with the mouse. Call it once in build(root, svg). While the button is held the
      // scene follows the pointer, within maxYaw and maxPitch (radians) of the view that draw() sets; when the button is
      // let go it eases back to that view, so every step still starts from the view it was drawn for. Touch is left
      // alone: a finger on the figure scrolls the page or swipes the slide.
      drag(svg, maxYaw, maxPitch) {
        const lim = [maxYaw || 0.44, maxPitch || 0.26], surface = summary, fig = svg.closest("figure");
        const put = (a, b) => {
          turn = [Math.max(-lim[0], Math.min(lim[0], a)), Math.max(-lim[1], Math.min(lim[1], b))];
          s.view(base[0], base[1]);
          if (svg.__redraw) svg.__redraw();
        };
        let from = null, on = false, raf = 0;
        const end = () => {
          const was = on;
          from = null; on = false;
          if (!was) return;
          surface.classList.remove("turning");
          AF.hold(null);
          const t0 = performance.now(), a = turn.slice();
          const step = now => { const u = Math.min(1, (now - t0) / 600), k = 1 - AF.ease(u); put(a[0] * k, a[1] * k); if (u < 1) raf = requestAnimationFrame(step); };
          raf = requestAnimationFrame(step);
        };
        svg.classList.add("turns");
        (svg.__turns = svg.__turns || []).push(put);      // check.js turns the scene through these
        svg.__turnMax = lim;
        svg.addEventListener("pointerdown", e => {
          if (e.pointerType !== "mouse" || e.button) return;
          cancelAnimationFrame(raf);
          from = [e.clientX, e.clientY, turn[0], turn[1]];
        });
        svg.addEventListener("pointermove", e => {
          if (!from) return;
          if (!(e.buttons & 1)) { end(); return; }         // the button was let go outside the figure
          const dx = e.clientX - from[0], dy = e.clientY - from[1];
          if (!on) {
            if (Math.hypot(dx, dy) < 4) return;            // a click is not a drag
            on = true;
            svg.setPointerCapture(e.pointerId);
            window.dispatchEvent(new Event("scroll"));     // closes an open hover note
            surface.classList.add("turning");
            AF.hold(fig.id);                               // the figure's clock waits while the scene is being turned
          }
          put(from[2] + dx * 0.006, from[3] + dy * 0.006);
        });
        svg.addEventListener("pointerup", end);
        svg.addEventListener("pointercancel", end);
        return s;
      }
    };
    return s.view(-0.5, 0.35);
  }
  /* Annotating a picture taken from the source. The picture is an <image> in the figure's own svg (see body.html) and is
     never changed; these pieces sit on top of it. Coordinates are stage units: picture pixels x 680 / picture width. */
  // spot: dims the stage except one rectangle. Returns f([x, y, w, h], strength 0..1). Move the rectangle to move the light.
  function spot(parent, W, H) {
    const p = mk(parent, "path", {fill: "#fff", "fill-rule": "evenodd"});
    return (r, k) => set(p, {d: "M0 0H" + W + "V" + H + "H0ZM" + r[0] + " " + r[1] + "v" + r[3] + "h" + r[2] + "v" + (-r[3]) + "Z", "fill-opacity": 0.74 * k});
  }
  // lens: an enlarged copy of the region `from` = [x, y, w, h], shown in the box `to` (same proportions). Returns
  // f(u, opacity): at u = 0 the copy lies on the region itself, at u = 1 in the box, so the detail is seen to come out
  // of the picture. Put the box on a blank or uniform part of the picture.
  function lens(parent, svg, from, to) {
    const img = svg.querySelector("image"), g = mk(parent, "g");
    if (!img.id) img.id = "pic-" + svg.closest("figure").id;
    mk(g, "rect", {x: from[0], y: from[1], width: from[2], height: from[3], fill: "none", stroke: PAL.INK, "stroke-width": 1.1});
    const ties = mk(g, "path", {fill: "none", stroke: PAL.INK, "stroke-width": 0.8, "stroke-dasharray": "3 3"});
    const v = mk(g, "svg", {viewBox: from.join(" "), preserveAspectRatio: "none"});
    mk(v, "use", {href: "#" + img.id});
    const edge = mk(g, "rect", {fill: "none", stroke: PAL.INK, "stroke-width": 1.2});
    return (u, op) => {
      const b = from.map((a, i) => a + (to[i] - a) * u), box = {x: b[0], y: b[1], width: b[2], height: b[3]};
      set(v, box); set(edge, box);
      set(ties, {d: "M" + (from[0] + from[2]) + " " + from[1] + "L" + (b[0] + b[2]) + " " + b[1] + "M" + from[0] + " " + (from[1] + from[3]) + "L" + b[0] + " " + (b[1] + b[3]), opacity: u});
      set(g, {opacity: op === undefined ? 1 : op});
    };
  }
  // hot: an unseen area over part of the picture (an axis, a legend entry, the name of a metric) that carries a hover
  // note; a small dot at its corner shows that it opens
  function hot(parent, x, y, w, h, title, body, src) {
    const g = mk(parent, "g");
    mk(g, "rect", {x, y, width: w, height: h, fill: "#fff", "fill-opacity": 0});
    mk(g, "circle", {class: "note-mark", cx: x + w + 3, cy: y + 2, r: 2.2});
    return AF.note(g, title, body, src);
  }
  return {lock, eye, bar, space, spot, lens, hot};
})();

/* Night mode. By default it follows the clock: night from 19:00 to 07:00 local time, looked at again every minute. The
   button goes Auto -> Night -> Day -> Auto. The figures are drawn for the light page; the style sheet inverts them with
   their hues kept, and leaves pictures taken from the source as they are. Nothing is stored: a reload is back on Auto. */
(() => {
  const root = summary, H = [19, 7], order = ["auto", "night", "day"];
  const face = {auto: ["◐", "Auto"], night: ["☾", "Night"], day: ["☀", "Day"]};
  let mode = "auto";
  const dark = () => mode === "night" || (mode === "auto" && (h => h >= H[0] || h < H[1])(new Date().getHours()));
  const apply = () => {
    root.classList.toggle("night", dark());
    summary.querySelectorAll(".theme, .deck-theme").forEach(b => {
      b.textContent = b.classList.contains("theme") ? face[mode].join(" ") : face[mode][0];
      b.setAttribute("aria-label", "Colour theme: " + face[mode][1] + ". Press to change");
    });
  };
  window.__theme = m => { mode = order.includes(m) ? m : order[(order.indexOf(mode) + 1) % 3]; apply(); return mode; };
  summary.addEventListener("click", e => { if (e.target.closest && e.target.closest(".theme, .deck-theme")) window.__theme(); });
  setInterval(apply, 60000);
  apply();
})();

/* Speed control: folded to the current speed, opens on hover, focus or tap. */
(() => {
  const sp = summary.querySelector(".speed");
  if (!sp) return;
  const now = sp.querySelector(".speed-now"), opts = [...sp.querySelectorAll("[data-v]")];
  now.addEventListener("click", () => sp.classList.toggle("open"));
  opts.forEach(b => b.addEventListener("click", () => {
    AF.setSpeed(+b.dataset.v);
    opts.forEach(c => c.setAttribute("aria-pressed", c === b));
    now.textContent = "Speed " + b.textContent;
    sp.classList.remove("open");
  }));
})();

/* Hover notes. Any element carrying data-note (set by AF.note in a figure, or written by hand in the prose) opens a small
   card on hover, keyboard focus or tap. Elements that are not visible at that moment do not respond, and a figure's clock
   is held while one of its notes is open. */
(() => {
  const card = summary.appendChild(document.createElement("div"));
  card.className = "note-card";
  card.setAttribute("role", "tooltip");
  let open = null, timer = 0;
  const visible = e => { for (let n = e; n && n.getAttribute; n = n.parentNode) if (+(n.getAttribute("opacity") ?? 1) < 0.5) return false; return true; };
  const find = e => { const n = e.target.closest ? e.target.closest("[data-note]") : null; return n && summary.contains(n) && visible(n) ? n : null; };
  const hide = () => {
    clearTimeout(timer);
    if (open) { open = null; AF.hold(null); card.classList.remove("on"); }
  };
  const show = n => {
    const f = n.closest("figure.anim");
    open = n;
    AF.hold(f ? f.id : null);
    card.textContent = "";
    [["b", "data-note-title"], ["p", "data-note"], ["small", "data-note-src"]].forEach(([tag, a]) => {
      if (n.getAttribute(a)) card.appendChild(document.createElement(tag)).textContent = n.getAttribute(a);
    });
    const r = n.getBoundingClientRect(), w = card.offsetWidth, h = card.offsetHeight, vw = document.documentElement.clientWidth;
    card.style.left = Math.min(Math.max(8, r.left + r.width / 2 - w / 2), vw - w - 8) + "px";
    card.style.top = (r.top - h - 10 >= 8 ? r.top - h - 10 : r.bottom + 10) + "px";
    card.classList.add("on");
  };
  document.addEventListener("pointerover", e => {
    if (e.pointerType === "touch" || summary.classList.contains("turning")) return;
    const n = find(e);
    if (n === open) return;
    hide();
    if (n) timer = setTimeout(() => show(n), 140);
  });
  document.addEventListener("click", e => { const n = find(e); if (!n) hide(); else if (n !== open) { hide(); show(n); } });
  document.addEventListener("focusin", e => { const n = find(e); if (n && n !== open) { hide(); show(n); } });
  document.addEventListener("focusout", hide);
  document.addEventListener("keydown", e => { if (e.key === "Escape") hide(); });
  window.addEventListener("scroll", hide, {passive: true});
})();
