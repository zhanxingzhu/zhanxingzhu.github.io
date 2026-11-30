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

// kit-page.js
/* Pieces shared by the figures of this page: program nodes, selection rings, formulas with superscripts,
   tally marks for failed rewrites, an "improved" triangle, a die and a stop cross. */
Object.assign(KIT, (() => {
  const {set, mk, txt, rgb} = AF, P = PAL;

  // A program in the search tree: a grey box with an optional bold name and its score.
  function node(parent, x, y, score, o) {
    o = o || {};
    const w = o.w || 72, h = o.h || 24, g = mk(parent, "g");
    const box = mk(g, "rect", {x: x - w / 2, y: y - h / 2, width: w, height: h, rx: 6, fill: rgb(P.KNOWN)});
    const label = mk(g, "text", {x, y: y + 4.4, "text-anchor": "middle", "font-size": 12.5, fill: P.INK});
    if (o.name) { mk(label, "tspan", {"font-weight": 700}).textContent = o.name; mk(label, "tspan", {dx: 6}).textContent = score; }
    else label.textContent = score;
    return {g, box, label, x, y, w, h};
  }

  // A rounded outline around a node; place it with put(x, y).
  function ring(parent, n, color, pad) {
    pad = pad === undefined ? 4 : pad;
    const r = mk(parent, "rect", {width: n.w + 2 * pad, height: n.h + 2 * pad, rx: 9, fill: "none", stroke: rgb(color), "stroke-width": 2});
    const put = (x, y) => set(r, {x: x - n.w / 2 - pad, y: y - n.h / 2 - pad});
    put(n.x, n.y);
    return {r, put};
  }

  // Text with superscripts and subscripts: parts = [[text, attrs, "sup" | "sub" | undefined], ...]
  function formula(parent, parts, a) {
    const e = mk(parent, "text", a);
    let shift = 0;
    parts.forEach(([s, at, pos]) => {
      const want = pos === "sup" ? -5.5 : pos === "sub" ? 3.5 : 0;
      const t = mk(e, "tspan", Object.assign({dy: want - shift}, pos ? {"font-size": 9.5} : {}, at || {}));
      t.textContent = s;
      shift = want;
    });
    return e;
  }

  // n short strokes in a row, one for each failed rewrite. Returns the strokes so they can come in one by one.
  function ticks(parent, x, y, n, color, gap) {
    gap = gap || 5;
    const out = [];
    for (let i = 0; i < n; i++) out.push(mk(parent, "line", {x1: x + i * gap, x2: x + i * gap, y1: y, y2: y + 7, stroke: rgb(color), "stroke-width": 1.6, "stroke-linecap": "round"}));
    return out;
  }

  // A small upward triangle: "beat its parent"
  function up(parent, x, y, color) {
    return mk(parent, "path", {d: "M" + x + " " + (y - 4) + "L" + (x + 4.2) + " " + (y + 3) + "L" + (x - 4.2) + " " + (y + 3) + "Z", fill: color});
  }

  // A die showing five: "a random draw"
  function die(parent, x, y, color) {
    const g = mk(parent, "g");
    mk(g, "rect", {x: x - 8, y: y - 8, width: 16, height: 16, rx: 3.5, fill: "none", stroke: rgb(color), "stroke-width": 1.4});
    [[-4, -4], [4, -4], [0, 0], [-4, 4], [4, 4]].forEach(([dx, dy]) => mk(g, "circle", {cx: x + dx, cy: y + dy, r: 1.5, fill: rgb(color)}));
    return g;
  }

  // A cross: "expansion stopped here"
  function cross(parent, x, y, color) {
    return mk(parent, "path", {d: "M" + (x - 4.5) + " " + (y - 4.5) + "L" + (x + 4.5) + " " + (y + 4.5) + "M" + (x + 4.5) + " " + (y - 4.5) + "L" + (x - 4.5) + " " + (y + 4.5),
      stroke: rgb(color), "stroke-width": 2.2, "stroke-linecap": "round", fill: "none"});
  }

  // "Zeta−+PUCT" with a raised minus, as the paper writes it
  function zetaPuct(parent, a, extra) {
    return formula(parent, [["Zeta"], ["−", {}, "sup"], ["+PUCT"]].concat(extra || []), a);
  }

  return {node, ring, formula, ticks, up, die, cross, zetaPuct};
})());

// fig1.js
/* Fig. 1: one step of self-evolving search on circle packing. Tree, select, rewrite, evaluate, keep. */
(() => {
  const {set, mk, txt, rich, ease, mix, rgb, arc, arrow, caps, stagger} = AF, P = PAL;
  const LINE = "#c4c4c4";
  let el;

  // positions shared with Fig. 2
  const POS = {R: [200, 58], X: [110, 114], Y: [330, 114], A: [60, 170], B: [170, 170], C: [170, 226], D: [330, 226]};
  const edge = (p, a, b) => mk(p, "line", {x1: a[0], y1: a[1] + 12, x2: b[0], y2: b[1] - 12, stroke: LINE, "stroke-width": 1.3, pathLength: 1});
  const CARD = [421, 487, 553, 619], CY = 123, SCORES = ["2.597", "2.618", "2.551", "2.609"];

  function build(root) {
    el = {};
    el.cap = caps(root, "SEARCH TREE", 190, 28, P.MID);
    // edges first, so that nodes sit on top of them
    el.eRX = edge(root, POS.R, POS.X); el.eRY = edge(root, POS.R, POS.Y);
    el.eXA = edge(root, POS.X, POS.A); el.eXB = edge(root, POS.X, POS.B);
    el.eYD = mk(root, "line", {x1: 330, y1: 126, x2: 330, y2: 214, stroke: LINE, "stroke-width": 1.3, "stroke-dasharray": "2 4"});
    el.eBC = edge(root, POS.B, POS.C);
    el.R = KIT.node(root, ...POS.R, "2.410");
    el.seed = txt(root, "seed program", {x: 244, y: 62, "font-size": 10.5, fill: P.MID});
    el.X = KIT.node(root, ...POS.X, "2.585");
    el.Y = KIT.node(root, ...POS.Y, "2.570");
    el.A = KIT.node(root, ...POS.A, "2.630", {name: "A"});
    el.B = KIT.node(root, ...POS.B, "2.612", {name: "B"});
    el.D = KIT.node(root, ...POS.D, "2.628", {name: "D"});
    el.dots = txt(root, "…", {x: 340, y: 150, "font-size": 12.5, fill: P.MID});

    // selection
    el.ring = KIT.ring(root, el.B, [33, 33, 33]);
    el.sel = txt(root, "selected", {x: 214, y: 174, "font-size": 10.5, fill: P.INK});
    el.q1 = txt(root, "Which node next? Its score is known,", {x: 44, y: 268, "font-size": 12, "font-weight": 700, fill: P.INK});
    el.q2 = mk(root, "g");
    KIT.lock(el.q2, 31, 280, P.INK);
    txt(el.q2, "but how far its branch can still improve is hidden.", {x: 44, y: 284, "font-size": 12, fill: P.INK});

    // the machinery on the right
    el.llm = mk(root, "g");
    el.llmBox = mk(el.llm, "rect", {x: 392, y: 40, width: 256, height: 46, rx: 7, fill: "#fff", stroke: "#c9c9c9"});
    txt(el.llm, "Language model", {x: 520, y: 60, "text-anchor": "middle", "font-size": 12.5, "font-weight": 700, fill: P.INK});
    txt(el.llm, "frozen, 8B parameters", {x: 520, y: 76, "text-anchor": "middle", "font-size": 10.5, fill: P.MID});
    el.ev = mk(root, "g");
    el.evBox = mk(el.ev, "rect", {x: 392, y: 160, width: 256, height: 46, rx: 7, fill: "#fff", stroke: "#c9c9c9"});
    txt(el.ev, "Evaluator", {x: 520, y: 180, "text-anchor": "middle", "font-size": 12.5, "font-weight": 700, fill: P.INK});
    txt(el.ev, "sum of the 26 radii", {x: 520, y: 196, "text-anchor": "middle", "font-size": 10.5, fill: P.MID});
    el.a1 = arrow(root, P.SOFT, [[520, 88], [520, 107]]);
    el.a2 = arrow(root, P.SOFT, [[520, 139], [520, 158]]);
    el.tok = mk(root, "circle", {r: 4.5, fill: P.INK, stroke: "#fff", "stroke-width": 1.5});

    // four children: a group each, drawn about its centre so that one of them can travel into the tree
    el.cards = CARD.map((x, i) => {
      const g = mk(root, "g");
      const box = mk(g, "rect", {x: -29, y: -13, width: 58, height: 26, rx: 6, fill: rgb(P.KNOWN)});
      const nw = txt(g, "new", {x: 0, y: 4, "text-anchor": "middle", "font-size": 10.5, fill: P.MID});
      const sc = txt(g, SCORES[i], {x: 0, y: 4.4, "text-anchor": "middle", "font-size": 12.5, fill: P.INK});
      return {g, box, nw, sc, x};
    });
    const best = el.cards[1];
    best.up = KIT.up(best.g, -20, -18, P.INK);
    best.named = rich(best.g, [["C", {"font-weight": 700}], ["2.618", {dx: 6}]], {x: 0, y: 4.4, "text-anchor": "middle", "font-size": 12.5, fill: P.INK});
    el.beats = txt(root, "the best child beats its parent B", {x: 520, y: 228, "text-anchor": "middle", "font-size": 10.5, fill: P.INK});
    el.drop = txt(root, "3 dropped", {x: 392, y: 101, "font-size": 10.5, fill: P.MID});
    el.rep1 = txt(root, "then repeat: 60 steps,", {x: 520, y: 252, "text-anchor": "middle", "font-size": 12, fill: P.INK});
    el.rep2 = txt(root, "32 parents × 16 children each", {x: 520, y: 268, "text-anchor": "middle", "font-size": 12, fill: P.INK});

    AF.note(el.R.g, "Seed program", "The tree starts with a single program at its root. Every other node is a rewrite of its parent.", "invented scores");
    AF.note(el.A.g, "Score", "The sum of the radii of 26 circles packed in a unit square without overlap; higher is better. The best run in the paper reaches 2.6359834.", "Table 3 of the paper; the scores drawn here are invented");
    AF.note(el.dots, "Lineage", "The dotted edge skips several generations between Y and D. Fig. 2 shows that part of the lineage.");
    AF.note(el.llm, "Frozen language model", "In the main runs, DeepSeek-R1-0528-Qwen3-8B, called Distill-Qwen3-8B in the paper. Its weights do not change during the search.", "Appendix A.2");
    AF.note(el.ev, "Evaluator", "Runs a new program and scores the packing it returns. As in ThetaEvolve, overlaps are checked with a tolerance of 0.000001.", "Appendix D.1");
    AF.note(el.cards[0].g, "New programs", "Each selected parent gets 16 new programs per step in the paper; with 32 parents that makes 512 programs per step.", "Appendix A.2");
    AF.note(el.drop, "Dropped", "At each step, we keep the two best children of each parent in the paper and one in this example. We discard the rest.", "Appendix A.1");
    AF.note(el.q2, "Hidden potential", "The search cannot observe how far the program is from the best possible one. Sections 3 to 5 show how we use the node's history to estimate how much it can still improve.");
    AF.note(el.rep2, "Budget", "60 steps of 32 × 16 = 512 programs: 30,720 programs generated and evaluated in one run, on two H100 GPUs.", "Table 9 of the paper");
  }

  function draw(t) {
    const E = (a, b) => ease((t - a) / (b - a));
    // step 1: the tree, from the root down
    set(el.cap, {opacity: E(0.1, 0.4)});
    set(el.R.g, {opacity: E(0.2, 0.5)});
    set(el.seed, {opacity: E(0.4, 0.7)});
    set(el.eRX, {"stroke-dasharray": E(0.6, 1.0) + " 1"}); set(el.eRY, {"stroke-dasharray": E(0.7, 1.1) + " 1"});
    set(el.X.g, {opacity: stagger(t, 0, 0.95, 0.12)}); set(el.Y.g, {opacity: stagger(t, 1, 0.95, 0.12)});
    set(el.eXA, {"stroke-dasharray": E(1.4, 1.8) + " 1"}); set(el.eXB, {"stroke-dasharray": E(1.5, 1.9) + " 1"});
    set(el.A.g, {opacity: stagger(t, 0, 1.8, 0.12)}); set(el.B.g, {opacity: stagger(t, 1, 1.8, 0.12)});
    set(el.eYD, {opacity: E(2.2, 2.5)});
    set(el.D.g, {opacity: E(2.45, 2.8)}); set(el.dots, {opacity: E(2.6, 2.9)});
    set(el.llm, {opacity: stagger(t, 0, 2.7, 0.2)}); set(el.ev, {opacity: stagger(t, 1, 2.7, 0.2)});

    // step 2: one parent is selected; what it is worth is hidden
    const ringOn = E(3.6, 4.0) * (1 - E(16.5, 16.9));
    set(el.ring.r, {opacity: ringOn}); set(el.sel, {opacity: E(3.9, 4.2) * (1 - E(16.5, 16.9))});
    set(el.q1, {opacity: E(4.4, 4.8)}); set(el.q2, {opacity: E(4.7, 5.1)});

    // step 3: the parent's program goes to the model, which writes four children
    const u = E(6.8, 8.1), q = arc([206, 170], [392, 63], 40, u);
    set(el.tok, {cx: q[0], cy: q[1], opacity: E(6.7, 6.85) * (1 - E(8.05, 8.2))});
    const pulse = k => Math.max(0, 1 - Math.abs(t - k) / 0.35);
    set(el.llmBox, {fill: rgb(mix([255, 255, 255], P.KNOWN, pulse(8.2)))});
    el.a1(E(8.25, 8.6));
    // step 4: the evaluator scores them
    el.a2(E(10.6, 11.0));
    set(el.evBox, {fill: rgb(mix([255, 255, 255], P.KNOWN, pulse(11.15)))});
    el.cards.forEach((c, i) => {
      const s = stagger(t, i, 8.55, 0.25, 0.6), sc = stagger(t, i, 11.3, 0.3, 0.35);
      if (i === 1) return;
      set(c.g, {transform: "translate(" + c.x + "," + (CY - 18 * (1 - s)) + ")", opacity: s * (1 - 0.75 * E(14.2, 14.6))});
      set(c.nw, {opacity: 1 - sc}); set(c.sc, {opacity: sc});
    });
    // step 5: the best child travels into the tree and becomes node C; the others are dropped
    const b = el.cards[1], s1 = stagger(t, 1, 8.55, 0.25, 0.6), sc1 = stagger(t, 1, 11.3, 0.3, 0.35);
    const m = 0.5 - 0.5 * Math.cos(Math.PI * AF.clamp((t - 14.9) / 1.3));     // a gentler ease for the long trip into the tree
    const at = arc([b.x, CY], POS.C, 15, m), w = E(16.1, 16.5);
    set(b.g, {transform: "translate(" + at[0] + "," + (m > 0 ? at[1] : CY - 18 * (1 - s1)) + ")", opacity: s1});
    set(b.box, {x: -29 - 7 * w, width: 58 + 14 * w, y: -13 + w, height: 26 - 2 * w});
    set(b.nw, {opacity: 1 - sc1}); set(b.sc, {opacity: sc1 * (1 - w)}); set(b.named, {opacity: w});
    set(b.up, {opacity: E(12.7, 13.0)});
    set(el.beats, {opacity: E(12.9, 13.3) * (1 - E(14.6, 14.9))});
    set(el.drop, {opacity: E(14.4, 14.8)});
    set(el.eBC, {"stroke-dasharray": E(16.3, 16.7) + " 1"});
    set(el.rep1, {opacity: E(16.9, 17.3)}); set(el.rep2, {opacity: E(17.1, 17.5)});
  }

  AF.run({id: "fig-loop", T: 18.6, starts: [0, 3.4, 6.6, 10.4, 14.0], rest: 17.8, build, draw});
})();

// fig2.js
/* Fig. 2: MAP-Elites sampling, PUCT and ZetaEvolve pick two of four candidates with different histories. */
(() => {
  const {set, mk, txt, ease, mix, rgb, arc, caps, stagger} = AF, P = PAL;
  const LINE = "#c4c4c4";
  const POS = {R: [200, 58], X: [110, 114], Y: [330, 114], A: [60, 170], B: [170, 170], C: [170, 226], D: [330, 226]};
  let el;

  function build(root) {
    el = {};
    el.tree = mk(root, "g");
    const edge = (a, b) => mk(el.tree, "line", {x1: a[0], y1: a[1] + 12, x2: b[0], y2: b[1] - 12, stroke: LINE, "stroke-width": 1.3});
    edge(POS.R, POS.X); edge(POS.R, POS.Y); edge(POS.X, POS.A); edge(POS.X, POS.B); edge(POS.B, POS.C);
    el.lin = mk(root, "line", {x1: 330, y1: 126, x2: 330, y2: 214, stroke: LINE, "stroke-width": 1.6, "stroke-dasharray": "2 4"});
    KIT.node(el.tree, ...POS.R, "2.410"); KIT.node(el.tree, ...POS.X, "2.585"); KIT.node(el.tree, ...POS.Y, "2.570");
    el.A = KIT.node(el.tree, ...POS.A, "2.630", {name: "A"});
    el.B = KIT.node(el.tree, ...POS.B, "2.612", {name: "B"});
    el.C = KIT.node(el.tree, ...POS.C, "2.618", {name: "C"});
    el.D = KIT.node(el.tree, ...POS.D, "2.628", {name: "D"});

    // histories
    el.ticks = KIT.ticks(root, 45, 188, 7, P.RED);
    el.aLab = txt(root, "7 rewrites, no gain", {x: 24, y: 210, "font-size": 10.5, fill: rgb(P.RED)});
    el.bLab = mk(root, "g");
    KIT.up(el.bLab, 218, 170, P.INK);
    txt(el.bLab, "improved +0.006", {x: 226, y: 174, "font-size": 10.5, fill: P.INK});
    el.dLab = mk(root, "g");
    txt(el.dLab, "6 generations,", {x: 340, y: 162, "font-size": 10.5, fill: rgb(P.RED)});
    txt(el.dLab, "no new best", {x: 340, y: 176, "font-size": 10.5, fill: rgb(P.RED)});
    el.cLab = txt(root, "new, not yet rewritten", {x: 170, y: 256, "text-anchor": "middle", "font-size": 10.5, fill: P.MID});

    // the three rules
    const block = (y, name, color, lines, pick) => {
      const g = mk(root, "g"), head = mk(g, "g");
      caps(head, name, 420, y, rgb(color), "start");
      const ls = lines.map((s, i) => txt(g, s, {x: 420, y: y + 18 + 15 * i, "font-size": 10.5, fill: P.INK}));
      const pk = txt(g, pick, {x: 420, y: y + 18 + 15 * lines.length, "font-size": 12, "font-weight": 700, fill: rgb(color)});
      return {g, head, ls, pk};
    };
    el.b1 = block(52, "MAP-ELITES", P.AMB, ["random draw from an elite pool (0.6)", "and a diversity pool (0.4)"], "picks A and C, this time");
    el.die = KIT.die(el.b1.head, 520, 48, P.AMB);
    el.b2 = block(140, "PUCT", P.BLUE, ["children’s scores + exploration bonus"], "picks A and D");
    el.b3 = block(212, "ZETAEVOLVE", P.GRN, ["discount stalls, reward recent gains"], "picks B and C");

    el.r1 = KIT.ring(root, el.A, P.AMB);
    el.r2 = KIT.ring(root, el.C, P.AMB);
    el.xA = KIT.cross(root, 104, 156, P.RED);
    el.xD = KIT.cross(root, 374, 212, P.RED);

    AF.note(el.aLab, "Counted by n", "Each rewrite of A that brought no child better than A adds one to its count n. After the first, each one lowers A's potential value (Fig. 5).", "invented history");
    AF.note(el.bLab, "Recent gain", "C beat its parent B by 0.006. This is B's largest child improvement, Δmax, and it earns B a bonus in Fig. 5.", "invented history");
    AF.note(el.dLab, "Counted by c", "D's lineage has gone six generations without a new best score. We leave the first stagnant generation unpenalised, so c = 5.", "invented history");
    AF.note(el.cLab, "New node", "C has not been rewritten yet, so it carries no penalty: its potential value is its score.");
    AF.note(el.b1.head, "MAP-Elites sampling", "Keeps archives of elite and of diverse programs and samples parents from them in fixed shares, as ThetaEvolve and OpenEvolve do. The draw shown is one of many possible.");
    AF.note(el.b2.head, "PUCT", "Predictor Upper Confidence bound applied to Trees, from AlphaGo [2]. Adapted to program search [3], its prior is the node's own score and its value comes from the scores of its children.");
    AF.note(el.b3.head, "ZetaEvolve", "Ranks candidates by the potential value of Eq. 6 of the paper, computed for these four nodes in Fig. 5.");
  }

  function draw(t) {
    const E = (a, b) => ease((t - a) / (b - a));
    set(el.tree, {opacity: E(0.1, 0.6)});
    // step 1: histories, in reading order
    el.ticks.forEach((k, i) => set(k, {opacity: stagger(t, i, 1.0, 0.08, 0.25)}));
    set(el.aLab, {opacity: E(1.7, 2.0)});
    set(el.bLab, {opacity: E(2.2, 2.5)});
    set(el.lin, {stroke: rgb(mix([196, 196, 196], P.RED, E(2.7, 3.0))), opacity: E(0.1, 0.6)});
    set(el.dLab, {opacity: E(2.9, 3.2)});
    set(el.cLab, {opacity: E(3.4, 3.7)});

    // the rule panel: each block comes in on its step, then steps back when the next rule speaks
    const blk = (b, a, off) => {
      set(b.head, {opacity: E(a, a + 0.3)});
      b.ls.forEach((l, i) => set(l, {opacity: stagger(t, i, a + 0.2, 0.2)}));
      set(b.pk, {opacity: E(a + 1.6, a + 2.0)});
      set(b.g, {opacity: off ? 1 - 0.42 * E(off, off + 0.3) : 1});
    };
    blk(el.b1, 4.4, 7.7); blk(el.b2, 7.8, 11.1); blk(el.b3, 11.2, null);

    // the two picks: the same two rings move from rule to rule
    const c1 = t < 8.6 ? P.AMB : t < 12.4 ? mix(P.AMB, P.BLUE, E(8.6, 9.0)) : mix(P.BLUE, P.GRN, E(12.4, 13.4));
    const c2 = t < 8.9 ? P.AMB : t < 13.2 ? mix(P.AMB, P.BLUE, E(8.9, 10.0)) : mix(P.BLUE, P.GRN, E(13.2, 14.2));
    const p1 = arc(POS.A, POS.B, -16, E(12.4, 13.4));
    const p2 = t < 13.2 ? arc(POS.C, POS.D, 20, E(8.9, 10.0)) : arc(POS.D, POS.C, 20, E(13.2, 14.2));
    el.r1.put(...p1); el.r2.put(...p2);
    set(el.r1.r, {stroke: rgb(c1), opacity: E(5.4, 5.8)});
    set(el.r2.r, {stroke: rgb(c2), opacity: E(5.6, 6.0)});
    set(el.xA, {opacity: E(11.9, 12.2)}); set(el.xD, {opacity: E(12.0, 12.3)});
  }

  AF.run({id: "fig-rules", T: 15.8, starts: [0, 4.2, 7.6, 11.0], rest: 15.0, build, draw});
})();

// fig3.js
/* Fig. 3: node B in the POMDP view: hidden state, observable history, action (z, o), update, value. */
(() => {
  const {set, mk, txt, rich, ease, rgb, arc, stagger} = AF, P = PAL;
  const LINE = "#c4c4c4", CAPS = {"font-size": 11, "font-weight": 700, "letter-spacing": 0.9};
  const SYM = {"font-style": "italic", "font-weight": 400, "letter-spacing": 0};
  let el;

  function build(root) {
    el = {};
    // the path from the root to B, and B's new child C
    el.path = mk(root, "g");
    const edge = (g, y1, y2) => mk(g, "line", {x1: 80, y1, x2: 80, y2, stroke: LINE, "stroke-width": 1.3});
    edge(el.path, 72, 108); edge(el.path, 132, 168);
    el.R = KIT.node(el.path, 80, 60, "2.410");
    el.X = KIT.node(el.path, 80, 120, "2.585");
    el.B = KIT.node(root, 80, 180, "2.612", {name: "B"});
    el.cEdge = mk(root, "line", {x1: 80, y1: 192, x2: 80, y2: 228, stroke: LINE, "stroke-width": 1.3, pathLength: 1});
    el.C = KIT.node(root, 80, 240, "2.618", {name: "C"});
    el.cUp = KIT.up(root, 60, 222, P.INK);
    el.tok = mk(root, "circle", {r: 4.5, fill: P.INK, stroke: "#fff", "stroke-width": 1.5});

    // hidden state
    el.hid = mk(root, "g");
    mk(el.hid, "rect", {x: 180, y: 24, width: 470, height: 46, rx: 7, fill: "#fff", stroke: "#c9c9c9"});
    KIT.lock(el.hid, 199, 43, P.INK);
    el.hidHead = rich(el.hid, [["HIDDEN STATE ", CAPS], ["s", SYM]], {x: 212, y: 44, "font-size": 12.5, fill: P.INK});
    txt(el.hid, "how far B’s program is from the best possible packing", {x: 212, y: 61, "font-size": 12, fill: P.MID});

    // observable history
    el.box = mk(root, "rect", {x: 180, y: 86, width: 470, height: 150, rx: 7, fill: "none", stroke: "#b5b5b5", "stroke-dasharray": "4 3"});
    el.link = mk(root, "line", {x1: 118, y1: 180, x2: 178, y2: 180, stroke: LINE, "stroke-width": 1.3, "stroke-dasharray": "4 3"});
    el.hisHead = mk(root, "g");
    KIT.eye(el.hisHead, 199, 105, P.INK);
    rich(el.hisHead, [["OBSERVABLE HISTORY ", CAPS], ["h", SYM]], {x: 212, y: 109, "font-size": 12.5, fill: P.INK});
    const row = (y, label, value) => {
      const g = mk(root, "g");
      txt(g, label, {x: 212, y, "font-size": 10.5, fill: P.MID});
      const v = typeof value === "string" ? txt(g, value, {x: 300, y, "font-size": 12, fill: P.INK}) : rich(g, value, {x: 300, y, "font-size": 12, fill: P.INK});
      return {g, v};
    };
    el.rows = [
      row(132, "path", "2.410 → 2.585 → 2.612"),
      row(154, "program", "def pack_circles(): …   score 2.612"),
      row(176, "children", "none yet"),
      row(198, "statistics", [["n", {"font-style": "italic"}], [" = 0,  "], ["c", {"font-style": "italic"}], [" = 0,  Δ"], ["max", {"font-size": 9.5, dy: 3}], [" = 0", {dy: -3}]])
    ];
    el.kids2 = rich(root, [["C  2.618, beats B by 0.006"]], {x: 312, y: 176, "font-size": 12, fill: P.INK});
    el.kidsUp = KIT.up(root, 304, 172, P.INK);
    el.stats2 = rich(root, [["n", {"font-style": "italic"}], [" = 0,  "], ["c", {"font-style": "italic"}], [" = 0,  Δ"], ["max", {"font-size": 9.5, dy: 3}], [" = 0.006", {dy: -3}]], {x: 300, y: 198, "font-size": 12, fill: P.INK});
    el.val = row(220, "value", [["V", {"font-style": "italic"}], ["("], ["h", {"font-style": "italic"}], [")"], [": what rewriting B can still gain, unknown"]]);

    // the action
    el.act = mk(root, "g");
    mk(el.act, "rect", {x: 180, y: 246, width: 470, height: 62, rx: 7, fill: "#fff", stroke: "#c9c9c9"});
    el.actHead = rich(el.act, [["ACTION ", CAPS], ["a", SYM], [" = (", {}], ["z", SYM], [", ", {}], ["o", SYM], [")", {}]], {x: 212, y: 265, "font-size": 12.5, fill: P.INK});
    el.z = rich(root, [["z", {"font-style": "italic"}], ["  guidance: “reposition the dense cluster inward”"]], {x: 212, y: 282, "font-size": 12, fill: P.INK});
    el.o = rich(root, [["o", {"font-style": "italic"}], ["  a new program, scored 2.618 by the evaluator"]], {x: 212, y: 298, "font-size": 12, fill: P.INK});

    // what is left to choose
    el.frozen = mk(root, "g");
    ["Model frozen: the", "search can only choose", "which histories to rewrite"].forEach((s, i) =>
      txt(el.frozen, s, {x: 22, y: 278 + 14 * i, "font-size": 10.5, fill: P.INK}));

    AF.note(el.hidHead, "Hidden state s", "In the paper, the structural gap and logical deficiency of the current program relative to the global optimum. The search never observes it.", "Sec. 3.1 of the paper");
    AF.note(el.hisHead, "History h", "Everything the search can see about a node: its program and score, context programs and their scores, its ancestor path, and the outcomes of its expanded children.", "Sec. 3.1 and Fig. 2 of the paper");
    AF.note(el.rows[3].g, "Statistics", "n counts rewrites without a better child, c counts generations of the lineage without a new best, and Δmax is the largest improvement of a child. Fig. 5 turns them into a priority.", "Appendix A.1");
    AF.note(el.actHead, "Action a = (z, o)", "The model first samples guidance z, then a program o given the history and z: π(a | h) = π_text(z | h) π_code(o | h, z).", "Sec. 3.1 of the paper");
    AF.note(el.z, "Guidance z", "A short plan written before the code. This example echoes Fig. 2 of the paper.");
    AF.note(el.val.g, "Value V(h)", "The expected future return of a history: for self-evolution, the improvement that rewriting the node can still bring beyond what its history already shows.", "Sec. 3.2 of the paper");
    AF.note(el.frozen, "Eq. 4", "With the policy fixed, J* = max over d_V of the expected V(h) under d_V: the only lever left is which histories the search expands.", "Sec. 3.2 of the paper");
  }

  function draw(t) {
    const E = (a, b) => ease((t - a) / (b - a));
    // step 1: B and its hidden state
    set(el.path, {opacity: E(0.1, 0.5)});
    set(el.B.g, {opacity: E(0.4, 0.8)});
    set(el.hid, {opacity: E(1.3, 1.7)});
    // step 2: what can be seen instead
    set(el.box, {opacity: E(3.6, 4.0)});
    set(el.link, {opacity: E(3.8, 4.2)});
    set(el.hisHead, {opacity: E(4.0, 4.3)});
    el.rows.forEach((r, i) => set(r.g, {opacity: stagger(t, i, 4.4, 0.5)}));
    // step 3: the action, guidance first, then the program and its score
    set(el.act, {opacity: E(7.6, 8.0)});
    set(el.z, {opacity: E(8.4, 8.8)});
    set(el.o, {opacity: E(9.3, 9.7)});
    // step 4: the outcome returns to the tree and joins the history
    const u = E(11.2, 12.2), q = arc([216, 294], [80, 240], 50, u);
    set(el.tok, {cx: q[0], cy: q[1], opacity: E(11.1, 11.25) * (1 - E(12.15, 12.3))});
    set(el.cEdge, {"stroke-dasharray": E(12.1, 12.4) + " 1"});
    set(el.C.g, {opacity: E(12.2, 12.6)}); set(el.cUp, {opacity: E(12.4, 12.7)});
    const k0 = E(12.8, 13.05), k = E(13.05, 13.35), s0 = E(13.5, 13.75), s = E(13.75, 14.05);
    set(el.rows[2].v, {opacity: 1 - k0}); set(el.kids2, {opacity: k}); set(el.kidsUp, {opacity: k});
    set(el.rows[3].v, {opacity: 1 - s0}); set(el.stats2, {opacity: s});
    // step 5: what the history is worth, and what the search controls
    set(el.val.g, {opacity: E(15.3, 15.7)});
    set(el.frozen, {opacity: E(16.1, 16.5)});
  }

  AF.run({id: "fig-pomdp", T: 18.6, starts: [0, 3.4, 7.4, 11.0, 15.0], rest: 17.8, build, draw});
})();

// fig4.js
/* Fig. 4: with every failed rewrite the odds that a node is still productive fall by a constant factor (Eq. 5);
   PUCT's value term does not fall; ZetaEvolve's discount falls by a constant factor, rho^(1/D) per failure. */
(() => {
  const {set, mk, txt, rich, ease, rgb, caps, stagger} = AF, P = PAL;
  const X0 = 320, XU = 32, Y0 = 56, YS = 180 / Math.log10(1 / 0.3);        // f = 0..10 across 320..640; 1 .. 0.3 down 56..236
  const px = f => X0 + XU * f, py = v => Y0 + YS * -Math.log10(v);
  const THETA = 0.1, DECAY = Math.pow(0.96, 1 / Math.log(Math.E + 0.1 * 30));   // 0.9769 at step N = 30
  let el;

  function build(root) {
    el = {};
    const IT = {"font-style": "italic"};
    // the two kinds of node
    el.prod = mk(root, "g");
    mk(el.prod, "rect", {x: 24, y: 40, width: 226, height: 62, rx: 7, fill: "#fff", stroke: "#c9c9c9"});
    rich(el.prod, [["PRODUCTIVE  ", {"font-size": 11, "font-weight": 700, "letter-spacing": 0.9}], ["Z", IT], [" = 1"]], {x: 38, y: 60, "font-size": 12.5, fill: P.INK});
    txt(el.prod, "beats its best child", {x: 38, y: 77, "font-size": 10.5, fill: P.INK});
    el.theta = rich(el.prod, [["with chance "], ["θ", IT], [" = 0.1 per rewrite"]], {x: 38, y: 91, "font-size": 10.5, fill: P.INK});
    el.exh = mk(root, "g");
    mk(el.exh, "rect", {x: 24, y: 114, width: 226, height: 48, rx: 7, fill: "#fff", stroke: "#c9c9c9"});
    rich(el.exh, [["EXHAUSTED  ", {"font-size": 11, "font-weight": 700, "letter-spacing": 0.9}], ["Z", IT], [" = 0"]], {x: 38, y: 134, "font-size": 12.5, fill: P.INK});
    txt(el.exh, "never beats it", {x: 38, y: 151, "font-size": 10.5, fill: P.INK});
    el.prior = txt(root, "before any rewrite: odds 9 to 1", {x: 24, y: 186, "font-size": 12, "font-weight": 700, fill: P.INK});
    el.xs = [];
    for (let i = 0; i < 10; i++) el.xs.push(KIT.cross(root, 32 + 21 * i, 210, P.RED));
    el.each = rich(root, [["each failure: odds × 0.9"]], {x: 24, y: 236, "font-size": 10.5, fill: P.INK});
    el.after = txt(root, "after 10 failures: 3.1 to 1", {x: 24, y: 252, "font-size": 10.5, fill: P.INK});

    // the plot
    el.ax = mk(root, "g");
    [1, 0.8, 0.6, 0.5, 0.4, 0.3].forEach(v => {
      mk(el.ax, "line", {x1: X0, x2: 640, y1: py(v), y2: py(v), stroke: "#ececec", "stroke-width": 1});
      txt(el.ax, String(v), {x: X0 - 8, y: py(v) + 3.6, "text-anchor": "end", "font-size": 10.5, fill: P.MID});
    });
    [0, 2, 4, 6, 8, 10].forEach(f => txt(el.ax, String(f), {x: px(f), y: 252, "text-anchor": "middle", "font-size": 10.5, fill: P.MID}));
    mk(el.ax, "line", {x1: X0, x2: 640, y1: 238, y2: 238, stroke: "#bdbdbd", "stroke-width": 1});
    el.xt = rich(el.ax, [["failed rewrites "], ["f", IT]], {x: 480, y: 270, "text-anchor": "middle", "font-size": 10.5, fill: P.MID});
    el.yt = rich(el.ax, [["relative to "], ["f", IT], [" = 0, log scale"]], {x: X0 - 26, y: 36, "font-size": 10.5, fill: P.MID});

    // the evidence, point by point
    el.oddsLine = mk(root, "path", {d: "M" + px(0) + " " + py(1) + "L" + px(10) + " " + py(Math.pow(1 - THETA, 10)), fill: "none", stroke: P.INK,
      "stroke-width": 1, "stroke-dasharray": "3 3", opacity: 0});
    el.dots = [];
    for (let f = 0; f <= 10; f++) el.dots.push(mk(root, "circle", {cx: px(f), cy: py(Math.pow(1 - THETA, f)), r: 3.3, fill: P.INK}));
    el.oddsLab = mk(root, "g");
    txt(el.oddsLab, "odds still productive", {x: 340, y: 160, "font-size": 10.5, fill: P.INK});
    txt(el.oddsLab, "× 0.9 per failure", {x: 340, y: 174, "font-size": 10.5, fill: P.INK});

    // PUCT and ZetaEvolve
    el.puct = mk(root, "path", {d: "M" + px(0) + " " + py(1) + "L" + px(10) + " " + py(1), fill: "none", stroke: rgb(P.BLUE), "stroke-width": 2.2, pathLength: 1});
    el.puctLab = txt(root, "PUCT: value term Q does not fall", {x: 640, y: 46, "text-anchor": "end", "font-size": 10.5, fill: rgb(P.BLUE)});
    el.zeta = mk(root, "path", {d: "M" + px(0) + " " + py(1) + "L" + px(10) + " " + py(Math.pow(DECAY, 10)), fill: "none", stroke: rgb(P.GRN), "stroke-width": 2.2, pathLength: 1});
    el.zetaLab = txt(root, "ZetaEvolve: × 0.977 per failure", {x: 640, y: 112, "text-anchor": "end", "font-size": 10.5, fill: rgb(P.GRN)});

    AF.note(el.theta, "θ", "The chance that one rewrite of a productive node beats its best child so far. It appears only in the paper's argument; the value 0.1 is invented.", "Sec. 4.1 of the paper");
    AF.note(el.prior, "Prior odds", "q0 = 0.9: before any rewrite the node is productive with probability 0.9, so the odds are 0.9 to 0.1, or 9 to 1. Invented for illustration.");
    AF.note(el.oddsLab, "Posterior odds", "By Bayes' rule (Eq. 5), the odds after f failures are q0 / (1 − q0) × (1 − θ)^f. The probability itself is not exponential in f; the odds are, so they fall on a straight line here.", "Eq. 5 of the paper");
    AF.note(el.puctLab, "Q", "The exploration bonus decays sublinearly with visit count. The blue line shows the value term Q, which stays flat in this example because the children keep scoring at the same level.", "Sec. 4.1 of the paper");
    AF.note(el.zetaLab, "ρ^(f/D)", "ZetaEvolve's discount, with f = n + c, ρ = 0.96 and D = log(e + kN) = 1.744 at step N = 30. Each failure multiplies the priority by 0.977: small, but candidates' scores differ by fractions of a percent (Fig. 5).", "Eq. 6 of the paper");
    AF.note(el.yt, "Logarithmic scale", "Each line is divided by its value before the first failure. On a logarithmic scale a constant factor per failure gives a straight line.");
  }

  function draw(t) {
    const E = (a, b) => ease((t - a) / (b - a));
    // step 1: the two kinds of node, and the plot that will follow them
    set(el.prod, {opacity: E(0.2, 0.6)}); set(el.exh, {opacity: E(0.7, 1.1)});
    set(el.prior, {opacity: E(1.5, 1.9)});
    set(el.ax, {opacity: E(2.4, 2.8)});
    // step 2: failures one by one, each with its point on the plot
    set(el.dots[0], {opacity: E(3.7, 4.0)});
    set(el.each, {opacity: E(3.9, 4.3)});
    for (let i = 0; i < 10; i++) {
      const s = stagger(t, i, 4.3, 0.3, 0.3);
      set(el.xs[i], {opacity: s}); set(el.dots[i + 1], {opacity: s});
    }
    set(el.oddsLine, {opacity: 0.8 * E(7.4, 7.8)});
    set(el.oddsLab, {opacity: E(7.6, 8.0)});
    set(el.after, {opacity: E(7.9, 8.3)});
    // step 3: PUCT; step 4: ZetaEvolve
    set(el.puct, {"stroke-dasharray": E(8.8, 9.8) + " 1"}); set(el.puctLab, {opacity: E(9.6, 10.0)});
    set(el.zeta, {"stroke-dasharray": E(11.6, 12.8) + " 1"}); set(el.zetaLab, {opacity: E(12.6, 13.0)});
  }

  AF.run({id: "fig-decay", T: 14.8, starts: [0, 3.6, 8.6, 11.4], rest: 14.0, build, draw});
})();

// fig5.js
/* Fig. 5: Eq. 6 on the four candidates of Fig. 2 at step N = 30, with the paper's rho = 0.96, beta = 1.5, k = 0.1. */
(() => {
  const {set, mk, txt, rich, ease, mix, rgb, stagger} = AF, P = PAL;
  const RHO = 0.96, BETA = 1.5, K = 0.1, N = 30, D = Math.log(Math.E + K * N);
  const SLOT = [118, 160, 202, 244], X0 = 256, U = 118;       // bar from x 256, 118 px per unit of score
  // r, n, c, dmax; slot by score (A, D, C, B) and by potential value (B, C, D, A)
  const NODES = [
    {k: "A", r: 2.630, n: 6, c: 0, dm: 0, s0: 0, s1: 3},
    {k: "D", r: 2.628, n: 0, c: 5, dm: 0, s0: 1, s1: 2},
    {k: "C", r: 2.618, n: 0, c: 0, dm: 0, s0: 2, s1: 1},
    {k: "B", r: 2.612, n: 0, c: 0, dm: 0.006, s0: 3, s1: 0}
  ];
  NODES.forEach(o => { o.f = Math.pow(RHO, (o.n + o.c) / D); o.v = o.r * o.f + BETA * o.dm * Math.pow(RHO, 2 * o.n / D); });
  let el;

  function build(root) {
    el = {};
    const IT = {"font-style": "italic"}, red = {fill: rgb(P.RED)}, grn = {fill: rgb(P.GRN)};
    el.eq = KIT.formula(root, [["V̂", IT], ["("], ["h", IT], [") = "], ["r", IT], ["("], ["u", IT], [")  ·  "],
      ["ρ", Object.assign({}, IT, red)], ["(n + c) / D", Object.assign({}, IT, red), "sup"],
      ["  +  ", {}], ["β · Δ", Object.assign({}, IT, grn)], ["max", grn, "sub"], ["(u) · ", Object.assign({}, IT, grn)],
      ["ρ", Object.assign({}, IT, grn)], ["2n / D", Object.assign({}, IT, grn), "sup"]],
      {x: 340, y: 38, "text-anchor": "middle", "font-size": 15, fill: P.INK});
    el.set = rich(root, [["ρ", IT], [" = 0.96  ·  "], ["β", IT], [" = 1.5  ·  "], ["k", IT], [" = 0.1  ·  step "], ["N", IT], [" = 30  ·  "],
      ["D", IT], [" = log(e + "], ["kN", IT], [") = 1.744"]], {x: 340, y: 62, "text-anchor": "middle", "font-size": 10.5, fill: P.MID, style: "white-space: pre"});

    el.head = mk(root, "g");
    AF.caps(el.head, "NODE", 26, 92, P.MID, "start");
    el.hn = txt(el.head, "n", {x: 132, y: 92, "text-anchor": "middle", "font-size": 12.5, "font-style": "italic", fill: P.MID});
    el.hc = txt(el.head, "c", {x: 166, y: 92, "text-anchor": "middle", "font-size": 12.5, "font-style": "italic", fill: P.MID});
    el.hd = rich(el.head, [["Δ", IT], ["max", {"font-size": 9.5, dy: 3}]], {x: 210, y: 92, "text-anchor": "middle", "font-size": 12.5, fill: P.MID});
    AF.caps(el.head, "POTENTIAL VALUE, BAR FROM ZERO", X0, 92, P.MID, "start");

    el.rows = NODES.map(o => {
      const g = mk(root, "g");
      const nd = KIT.node(g, 62, 0, o.r.toFixed(3), {name: o.k});
      const cell = (x, s) => txt(g, s, {x, y: 4.4, "text-anchor": "middle", "font-size": 12.5, "font-weight": 700, fill: P.INK});
      const n = cell(132, String(o.n)), c = cell(166, String(o.c)), d = cell(210, o.dm ? o.dm.toFixed(3) : "0");
      const bar = mk(g, "rect", {x: X0, y: -7, height: 14, rx: 3, fill: rgb(P.KNOWN)});
      const cut = mk(g, "rect", {x: X0 + Math.min(o.v, o.r) * U, y: -7, width: Math.max(0.1, (o.r - o.v) * U), height: 14, rx: 2, fill: rgb(P.RED_T), stroke: rgb(P.RED), "stroke-width": 1});
      const val = txt(g, "", {x: 572, y: 4.4, "font-size": 12.5, "font-weight": 700, fill: P.INK});
      const fac = txt(g, o.dm ? "+" + (BETA * o.dm).toFixed(3) : "× " + o.f.toFixed(3), {x: 612, y: 4.4, "font-size": 10.5, fill: rgb(o.dm ? P.GRN : P.RED)});
      return {o, g, nd, n, c, d, bar, cut, val, fac};
    });
    el.ringB = KIT.ring(root, el.rows[3].nd, P.GRN);
    el.ringC = KIT.ring(root, el.rows[2].nd, P.GRN);
    el.sum0 = txt(root, "by score alone: A and D are rewritten next", {x: 26, y: 290, "font-size": 12, fill: P.INK});
    el.sum1 = txt(root, "by potential value: B and C are rewritten next", {x: 26, y: 290, "font-size": 12, "font-weight": 700, fill: rgb(P.GRN)});

    AF.note(el.eq, "Potential value, Eq. 6", "r(u): score of the node's program. n and c: counts of stalled rewrites and stalled generations. Δmax: the largest improvement of a child over the node. ρ, β, k: settings. N: the step.", "Eq. 6 of the paper");
    AF.note(el.hn, "n", "We leave the first failed rewrite unpenalised. Each consecutive rewrite after that adds one to n if it produces no strictly better child. A better child resets the count to 0.", "Appendix A.1");
    AF.note(el.hc, "c", "Generations along the node's lineage without a new best score on that path, minus one.", "Appendix A.1");
    AF.note(el.hd, "Δmax", "The largest improvement of a direct child over the node, and 0 if no child has beaten it.", "Appendix A.1");
    AF.note(el.set, "D", "D = log(e + kN) grows slowly with the step N, so that the same count weighs a little less later in the search.", "Sec. 4.2 of the paper");
    AF.note(el.rows[0].fac, "× 0.869", "0.96^(6 / 1.744) = 0.869: six stalled rewrites of A.");
    AF.note(el.rows[1].fac, "× 0.890", "0.96^(5 / 1.744) = 0.890: five stalled generations above D.");
    AF.note(el.rows[3].fac, "+0.009", "β × Δmax × ρ^(2n/D) = 1.5 × 0.006 × 1 = 0.009, since B has no stalled rewrites (n = 0).");
  }

  function draw(t) {
    const E = (a, b) => ease((t - a) / (b - a));
    set(el.eq, {opacity: E(0.1, 0.5)}); set(el.set, {opacity: E(0.4, 0.8)});
    set(el.head, {opacity: E(0.8, 1.1)});
    // the order of the rows: by score, then A and B swap, then C and D
    const sw1 = E(14.6, 15.6), sw2 = E(15.6, 16.6);
    el.rows.forEach((w, i) => {
      const o = w.o, mv = (o.k === "A" || o.k === "B") ? sw1 : sw2;
      const y = SLOT[o.s0] + (SLOT[o.s1] - SLOT[o.s0]) * mv;
      const ghost = 1 - 0.88 * Math.pow(Math.sin(Math.PI * mv), 0.6);          // a row is faint while it passes the others
      set(w.g, {transform: "translate(0," + y + ")", opacity: stagger(t, i, 0.95, 0.2) * ghost});
      // how far this node's own change has gone
      const cut = o.k === "A" ? E(4.4, 5.6) : o.k === "D" ? E(7.8, 9.0) : 0, gain = o.k === "B" ? E(11.3, 12.1) : 0;
      const grow = stagger(t, i, 1.15, 0.42, 0.95);
      const now = o.r + (o.v - o.r) * (o.dm ? gain : cut);
      set(w.bar, {width: Math.max(0.1, now * U * grow), fill: rgb(mix(P.KNOWN, P.GRN_S, E(14.0, 14.5)))});
      set(w.cut, {opacity: o.dm || !(o.n + o.c) ? 0 : E(o.k === "A" ? 4.4 : 7.8, o.k === "A" ? 4.8 : 8.2)});
      w.val.textContent = (grow < 1 ? o.r * grow : now).toFixed(3);
      set(w.val, {opacity: grow});
      set(w.fac, {opacity: o.k === "A" ? E(5.5, 5.9) : o.k === "D" ? E(8.9, 9.3) : o.k === "B" ? E(11.9, 12.3) : 0});
      // the statistic that drives the change lights up
      const hot = o.k === "A" ? [w.n, E(4.0, 4.3), P.RED] : o.k === "D" ? [w.c, E(7.4, 7.7), P.RED] : o.k === "B" ? [w.d, E(10.8, 11.1), P.GRN] : null;
      if (hot) set(hot[0], {fill: rgb(mix([33, 33, 33], hot[2], hot[1]))});
    });
    el.ringB.put(62, SLOT[0]); el.ringC.put(62, SLOT[1]);
    set(el.ringB.r, {opacity: E(16.8, 17.2)}); set(el.ringC.r, {opacity: E(16.9, 17.3)});
    const s = E(17.0, 17.4);
    set(el.sum0, {opacity: E(3.0, 3.4) * (1 - s)}); set(el.sum1, {opacity: s});
  }

  AF.run({id: "fig-value", T: 18.6, starts: [0, 3.8, 7.2, 10.6, 13.8], rest: 17.8, build, draw});
})();

// fig6.js
/* Fig. 6: Tables 1 and 2 of the paper. ZetaEvolve (frozen Distill-Qwen3-8B) against the best of eight frontier-model
   runs on each task, then the budgets of the two sides. Every number is the paper's. */
(() => {
  const {set, mk, txt, ease, rgb, caps, stagger} = AF, P = PAL;
  // [average, reported ±]; labels exactly as printed in the tables
  const TASKS = [
    {name: "Heilbronn, triangles", vs: "AdaEvolve · Gemini-3-Pro", b: [0.036, 0.001], z: [0.035, 0.002], bl: ".036 ± .001", zl: ".035 ± .002",
      note: "Place 11 points in a triangle of unit area so that the smallest triangle they form is as large as possible. Best runs: .036 for both."},
    {name: "Heilbronn, convex", vs: "AdaEvolve · Gemini-3-Pro", b: [0.029, 0], z: [0.029, 0.001], bl: ".029 ± .000", zl: ".029 ± .001",
      note: "The same goal for 13 points in a convex region of unit area. Best runs: .029 for both."},
    {name: "MinMax distance", vs: "three systems · Gemini-3-Pro", b: [0.240, 0], z: [0.240, 0.001], bl: ".240 ± .000", zl: ".240 ± .001",
      note: "14 points in three dimensions; maximise the squared ratio of the smallest to the largest distance. OpenEvolve, ShinkaEvolve and AdaEvolve with Gemini-3-Pro all average .240."},
    {name: "Signal processing", vs: "AdaEvolve · GPT-5", b: [0.698, 0.017], z: [0.781, 0.004], bl: ".698 ± .017", zl: ".781 ± .004",
      note: "A continuous signal-processing objective under noisy evaluation. Best runs: .783 for ZetaEvolve, .718 for AdaEvolve."},
    {name: "EPLB", vs: "AdaEvolve · Gemini-3-Pro", b: [0.145, 0], z: [0.146, 0.001], bl: ".145 ± .000", zl: ".146 ± .001",
      note: "Expert-parallel load balancing: reassign experts across GPUs to reduce stragglers. Best runs: .146 against .145."},
    {name: "Prism", vs: "AdaEvolve · GPT-5", b: [26.300, 0.070], z: [38.850, 0.320], bl: "26.300 ± .070", zl: "38.850 ± .320",
      note: "Placing model components on GPUs. Score: 1/mean(KVPR of successful instances) + success rate. ZetaEvolve's score comes from a low-coverage, high-quality regime that this metric rewards (Appendix F.8)."},
    {name: "LLM-SQL", vs: "AdaEvolve · GPT-5", b: [0.746, 0.030], z: [0.824, 0.137], bl: ".746 ± .030", zl: ".824 ± .137",
      note: "Reorder table rows and columns to raise prefix-cache hit rates. ZetaEvolve's runs vary widely (± .137); best runs .983 against .775."},
    {name: "TXN", vs: "AdaEvolve · GPT-5", b: [4317, 29], z: [4427, 137], bl: "4317 ± 29", zl: "4427 ± 137",
      note: "Schedule dependent transactions to shorten the makespan. Best runs: 4525 against 4348."}
  ];
  const L = 190;
  let el;

  function build(root) {
    el = {};
    el.leg = mk(root, "g");
    mk(el.leg, "rect", {x: 20, y: 18, width: 12, height: 10, rx: 2, fill: rgb(P.AMB)});
    txt(el.leg, "best of eight runs with GPT-5 or Gemini-3-Pro", {x: 38, y: 27, "font-size": 12, fill: P.INK});
    mk(el.leg, "rect", {x: 360, y: 18, width: 12, height: 10, rx: 2, fill: rgb(P.GRN)});
    txt(el.leg, "ZetaEvolve with a frozen 8B model", {x: 378, y: 27, "font-size": 12, fill: P.INK});
    el.h0 = caps(root, "MATHEMATICAL OPTIMIZATION", 20, 56, P.MID, "start");
    el.h1 = caps(root, "SYSTEMS (ADRS)", 360, 56, P.MID, "start");

    el.blocks = TASKS.map((d, i) => {
      const x0 = i < 4 ? 20 : 360, y0 = 70 + 58 * (i % 4), s = L / Math.max(d.b[0] + d.b[1], d.z[0] + d.z[1]);
      const g = mk(root, "g");
      const name = txt(g, d.name, {x: x0, y: y0 + 11, "font-size": 12.5, "font-weight": 700, fill: P.INK});
      txt(g, d.vs, {x: x0 + 300, y: y0 + 11, "text-anchor": "end", "font-size": 10.5, fill: rgb(P.AMB)});
      const bar = (v, sd, y, color, label) => {
        const r = mk(root, "rect", {x: x0, y, height: 11, rx: 2, fill: rgb(color)});
        const w = mk(root, "g");
        const a = x0 + (v - sd) * s, b = x0 + (v + sd) * s, m = y + 5.5;
        if (sd > 0) {
          mk(w, "line", {x1: a, x2: b, y1: m, y2: m, stroke: P.INK, "stroke-width": 1});
          [a, b].forEach(x => mk(w, "line", {x1: x, x2: x, y1: m - 3.5, y2: m + 3.5, stroke: P.INK, "stroke-width": 1}));
        }
        const t = txt(root, label, {x: Math.max(b, x0 + v * s) + 7, y: y + 9.5, "font-size": 10.5, "font-weight": 700, fill: rgb(color)});
        return {r, w, t, len: v * s};
      };
      return {g, name, b: bar(d.b[0], d.b[1], y0 + 19, P.AMB, d.bl), z: bar(d.z[0], d.z[1], y0 + 34, P.GRN, d.zl)};
    });
    el.blocks.forEach((b, i) => AF.note(b.name, TASKS[i].name, TASKS[i].note, "Tables 1 and 2 and Appendix D.2 of the paper"));

    el.bud = mk(root, "g");
    caps(el.bud, "GENERATIONS PER RUN, LINEAR SCALE", 20, 318, P.MID, "start");
    el.budA = mk(root, "rect", {x: 20, y: 326, width: 300 * 100 / 30720, height: 9, fill: rgb(P.AMB)});
    el.budAl = txt(root, "100 · GPT-5 or Gemini-3-Pro", {x: 28, y: 334, "font-size": 10.5, "font-weight": 700, fill: rgb(P.AMB)});
    el.budZ = mk(root, "rect", {x: 20, y: 342, height: 9, fill: rgb(P.GRN)});
    el.budZl = txt(root, "30,720 · frozen 8B model, two H100s", {x: 328, y: 350, "font-size": 10.5, "font-weight": 700, fill: rgb(P.GRN)});
    AF.note(el.budZl, "Budget", "ZetaEvolve: 60 steps × 512 programs. Each baseline: 100 iterations with one accepted generation each; AdaEvolve may make further auxiliary calls. Compute for the API systems is not reported.", "Table 9 of the paper");
  }

  function draw(t) {
    const E = (a, b) => ease((t - a) / (b - a));
    set(el.leg, {opacity: E(0.1, 0.5)});
    set(el.h0, {opacity: E(0.4, 0.7)}); set(el.h1, {opacity: E(4.5, 4.8)});
    el.blocks.forEach((b, i) => {
      const a = (i < 4 ? 0.8 : 4.9) + 0.8 * (i % 4);
      set(b.g, {opacity: E(a, a + 0.3)});
      const ga = E(a + 0.2, a + 0.7), gz = E(a + 0.45, a + 0.95);
      set(b.b.r, {width: Math.max(0.1, b.b.len * ga), opacity: E(a + 0.2, a + 0.4)}); set(b.b.w, {opacity: E(a + 0.6, a + 0.8)}); set(b.b.t, {opacity: E(a + 0.6, a + 0.8)});
      set(b.z.r, {width: Math.max(0.1, b.z.len * gz), opacity: E(a + 0.45, a + 0.65)}); set(b.z.w, {opacity: E(a + 0.85, a + 1.05)}); set(b.z.t, {opacity: E(a + 0.85, a + 1.05)});
    });
    set(el.bud, {opacity: E(9.0, 9.3)});
    set(el.budA, {opacity: E(9.3, 9.6)}); set(el.budAl, {opacity: E(9.4, 9.8)});
    const g = E(9.9, 11.1);
    set(el.budZ, {width: Math.max(0.1, 300 * g), opacity: E(9.9, 10.1)}); set(el.budZl, {opacity: E(11.0, 11.4)});
  }

  AF.run({id: "fig-frontier", T: 12.8, starts: [0, 4.4, 8.8], rest: 12.0, build, draw});
})();

// fig7.js
/* Fig. 7: Fig. 3 of the paper, unchanged, with a light that moves from panel to panel and the final averages of
   Table 3 above each panel. Picture: 1215 x 298 px, drawn at x 20, y 84, 640 wide (scale 0.52675). */
(() => {
  const {set, mk, txt, ease, rgb, stagger} = AF, P = PAL;
  const S = 640 / 1215, X = px => 20 + px * S, Y = py => 84 + py * S;
  // panel regions, band included: x from the blank gutters between the panels (px 396-419 and 801-824)
  const REG = [[18, 14, X(398) - 18, 230], [X(418), 14, X(803) - X(418), 230], [X(823), 14, 662 - X(823), 230]];
  const MID = REG.map(r => r[0] + r[2] / 2);
  const BAND = [
    {head: "final average, Table 3", v: ["2.6359832", "2.6317538", "2.6354195*"]},
    {head: "final average, Table 3", v: ["0.5673", "0.5655", "0.5500*"]},
    {head: "objective, lower is better", v: ["1.5134", "1.5296", "1.5498*"]}
  ];
  let el;

  function build(root, svg) {
    el = {};
    el.spot = KIT.spot(root, 680, 290);
    // labels sit above the light, so that every band stays readable
    el.bands = BAND.map((b, i) => {
      const g = mk(root, "g"), x = MID[i];
      const head = txt(g, b.head, {x, y: 26, "text-anchor": "middle", "font-size": 10.5, fill: P.MID});
      const bold = c => ({"font-weight": 700, fill: rgb(c)});
      const l1 = KIT.formula(g, [["ZetaEvolve", bold(P.GRN)], ["  " + b.v[0], {fill: P.INK}]], {x, y: 42, "text-anchor": "middle", "font-size": 10.5});
      const l2 = AF.rich(g, [["Zeta", bold(P.BLUE)], ["−", Object.assign(bold(P.BLUE), {"font-size": 9.5, dy: -3.5})], ["+PUCT", Object.assign(bold(P.BLUE), {dy: 3.5})], ["  " + b.v[1], {fill: P.INK}]], {x, y: 58, "text-anchor": "middle", "font-size": 10.5});
      const l3 = KIT.formula(g, [["ThetaEvolve", bold(P.AMB)], ["  " + b.v[2], {fill: P.INK}]], {x, y: 74, "text-anchor": "middle", "font-size": 10.5});
      return {g, parts: [head, l1, l2, l3]};
    });
    el.all = KIT.formula(root, [["Same frozen 8B model and budget; "], ["Zeta"], ["−", {}, "sup"], ["+PUCT changes only the selection rule"]], {x: 340, y: 266, "text-anchor": "middle", "font-size": 12, fill: P.INK});

    // notes on the picture itself
    KIT.hot(root, X(170), Y(6), X(278) - X(170), Y(23) - Y(6), "Circle packing", "26 circles in a unit square; maximise the sum of their radii. Overlaps are checked with a tolerance of 0.000001, as in ThetaEvolve.", "Appendix D.1 of the paper");
    KIT.hot(root, X(589), Y(6), X(670) - X(589), Y(21) - Y(6), "Hadamard", "Find a 29 × 29 matrix of ±1 entries with the largest determinant, scored as a normalised determinant. Best runs: ZetaEvolve 0.5806, Zeta−+PUCT 0.5714, ThetaEvolve 0.5733.", "Table 3 and Appendix D.1 of the paper");
    KIT.hot(root, X(937), Y(6), X(1132) - X(937), Y(23) - Y(6), "Third autocorrelation inequality", "Find a step function that proves a better upper bound on the constant C3; the bound is the objective, so lower is better. The plot shows its reciprocal. Best runs: 1.4731, 1.5154, 1.5084.", "Table 3 and Appendix D.1 of the paper");
    KIT.hot(root, X(611), Y(273), X(648) - X(611), Y(290) - Y(273), "Step", "One step selects 32 parents and writes 16 children for each: 512 programs per step, 60 steps in all.", "Appendix A.2 of the paper");
    AF.note(el.bands[0].parts[2], "Zeta−+PUCT", "ZetaEvolve with Eq. 6 replaced by vanilla PUCT; prompts, retention, sibling blocking and budget are unchanged. In the paper's plot it is the blue line; ThetaEvolve is orange and ZetaEvolve green.", "Table 3 and Appendix F.5 of the paper");
    AF.note(el.bands[0].parts[3], "ThetaEvolve, reported", "ThetaEvolve's table values come from its own paper, with 65 × 512 rollouts and no reported spread. We obtained the curves by rerunning ThetaEvolve under the same configuration as ZetaEvolve.", "Table 3 of the paper");
    AF.note(el.bands[2].parts[0], "Combined score", "The plot shows the combined score, the reciprocal of this objective, so that higher is better in every panel. The table values below are the objective itself.", "caption of Fig. 3 in the paper");
    AF.note(el.bands[0].parts[1], "Spread", "ZetaEvolve on circle packing: 2.6359832 ± .000, best run 2.6359834. Zeta−+PUCT: 2.6317538 ± .004, best 2.6359831.", "Table 3 of the paper");
  }

  function draw(t) {
    const E = (a, b) => ease((t - a) / (b - a));
    // the light: on panel 1, then to 2, then to 3, then off
    const m1 = E(4.2, 5.0), m2 = E(7.8, 8.6);
    const r = REG[0].map((v, i) => v + (REG[1][i] - v) * m1 + (REG[2][i] - REG[1][i]) * m2);
    el.spot(r, E(0.4, 0.9) * (1 - E(11.4, 12.0)));
    el.bands.forEach((b, i) => {
      const a = [1.0, 5.0, 8.7][i];
      b.parts.forEach((p, j) => set(p, {opacity: stagger(t, j, a, 0.3)}));
    });
    set(el.all, {opacity: E(12.0, 12.4)});
  }

  AF.run({id: "fig-converge", T: 14.8, starts: [0, 4.0, 7.6, 11.2], rest: 14.0, build, draw});
})();

// fig8.js
/* Fig. 8: Fig. 6 of the paper, unchanged (programs per depth of the final tree), with a light that moves from panel to
   panel and labels in the two blank corners of the picture. Picture: 1221 x 467 px at x 20, y 20, 640 wide. */
(() => {
  const {set, mk, txt, ease, rgb, stagger} = AF, P = PAL;
  const S = 640 / 1221, X = px => 20 + px * S, Y = py => 20 + py * S;
  // panel regions with their titles and axis labels; measured from the picture's pixels
  const THETA = [X(600) - 2, 18, X(1221) - X(600) + 2, Y(240) - 16];
  const PUCT = [X(300), Y(234), X(900) - X(300), Y(467) - Y(234) + 2];
  const ZETA = [18, 18, X(592) - 18, Y(240) - 16];
  let el;

  function build(root) {
    el = {};
    el.spot = KIT.spot(root, 680, 285);
    const label = (x, y, head, lines, color, puct) => {
      const g = mk(root, "g"), parts = [];
      parts.push(puct ? KIT.zetaPuct(g, {x, y, "font-size": 12.5, "font-weight": 700, fill: rgb(color)})
        : txt(g, head, {x, y, "font-size": 12.5, "font-weight": 700, fill: rgb(color)}));
      lines.forEach((s, i) => parts.push(txt(g, s, {x, y: y + 16 + 13.5 * i, "font-size": 10.5, fill: P.INK})));
      return {g, parts};
    };
    // blank corners: right of the bottom panel (px x > 900) and left of it (px x < 320), below the top panels
    el.theta = label(500, 170, "ThetaEvolve", ["wide: most programs at", "middle depths"], P.AMB);
    el.puct = label(500, 226, "", ["deep and thin: long", "chains of rewrites"], P.BLUE, true);
    el.zeta = label(28, 170, "ZetaEvolve", ["in between: deep where", "it kept improving"], P.GRN);
    el.stall = mk(root, "g");
    const st = [txt(el.stall, "stalled subtrees (Fig. 5)", {x: 28, y: 226, "font-size": 10.5, "font-weight": 700, fill: P.INK}),
      KIT.zetaPuct(el.stall, {x: 28, y: 243, "font-size": 10.5, "font-weight": 700, fill: rgb(P.BLUE)}, [[": 342", {}]]),
      txt(el.stall, "ZetaEvolve: 57", {x: 28, y: 258, "font-size": 10.5, "font-weight": 700, fill: rgb(P.GRN)})];
    el.st = st;

    KIT.hot(root, X(10), Y(7), X(597) - X(10), Y(29) - Y(7), "Global count", "Programs at each depth of the final tree, counted over the whole run with ProRL-1.5B-v2 for 100 steps. The three panels have different vertical scales.", "Fig. 6 of the paper");
    KIT.hot(root, X(240), Y(218), X(402) - X(240), Y(239) - Y(218), "Depth", "Distance from the seed program: the root has depth 1, its rewrites depth 2, and so on.", "Fig. 6 of the paper");
    AF.note(el.theta.parts[0], "ThetaEvolve", "MAP-Elites sampling. By default it keeps every program it generates, which widens the tree.", "Sec. 6 of the paper");
    AF.note(el.puct.parts[0], "Zeta−+PUCT", "ZetaEvolve with Eq. 6 replaced by vanilla PUCT; everything else is unchanged.", "Sec. 5.1 of the paper");
    AF.note(el.zeta.parts[2], "Balanced", "In the paper's words, a more balanced depth–width distribution, avoiding both excessive breadth and over-commitment to saturated branches.", "Sec. 6 of the paper");
    AF.note(st[0], "Stalled subtree", "A subtree whose descendants improve little or not at all over its root. Under Zeta−+PUCT there are more of them, with larger sampling counts; ZetaEvolve keeps most of them shallow and small.", "Fig. 5 and Sec. 6 of the paper");
  }

  function draw(t) {
    const E = (a, b) => ease((t - a) / (b - a));
    const m1 = E(4.0, 4.8), m2 = E(7.8, 8.6);
    const r = THETA.map((v, i) => v + (PUCT[i] - v) * m1 + (ZETA[i] - PUCT[i]) * m2);
    el.spot(r, E(0.4, 0.9) * (1 - E(11.6, 12.2)));
    el.theta.parts.forEach((p, j) => set(p, {opacity: stagger(t, j, 1.0, 0.3)}));
    el.puct.parts.forEach((p, j) => set(p, {opacity: stagger(t, j, 4.9, 0.3)}));
    el.zeta.parts.forEach((p, j) => set(p, {opacity: stagger(t, j, 8.7, 0.3)}));
    el.st.forEach((p, j) => set(p, {opacity: stagger(t, j, 12.2, 0.35)}));
  }

  AF.run({id: "fig-tree", T: 15.2, starts: [0, 3.8, 7.6, 11.4], rest: 14.4, build, draw});
})();

// fig9.js
/* Fig. 9: Table 13 of the paper. Left, Spearman correlation of four sets of statistics with the future gain G;
   right, AUROC for "the subtree beats the incumbent" in each third of a run, without and with n and c. */
(() => {
  const {set, mk, txt, rich, ease, rgb, caps, stagger} = AF, P = PAL;
  const GREY = [158, 158, 158];
  const SETS = [["N"], ["N", "r"], ["N", "r", "n"], ["N", "r", "n", "c"]], RHO = [0.134, 0.231, 0.274, 0.367];
  const STAGES = [["early", "66% positive", 0.690, 0.748], ["middle", "24% positive", 0.509, 0.636], ["late", "7% positive", 0.586, 0.684]];
  const BX = 130, BU = 400, AY = 222, AU = 150;        // left: bar from x 130, 400 px per unit; right: 0 at y 222, 150 px per unit
  let el;

  function build(root) {
    el = {};
    const IT = {"font-style": "italic"};
    const setLabel = (g, s, x, y, a) => rich(g, s.flatMap((v, i) => i ? [[" + "], [v, IT]] : [[v, IT]]), Object.assign({x, y, "font-size": 12.5, fill: P.INK}, a || {}));
    // left: correlation
    el.l = mk(root, "g");
    el.lHead = caps(el.l, "SPEARMAN CORRELATION WITH FUTURE GAIN", 20, 30, P.MID, "start");
    [0, 0.1, 0.2, 0.3, 0.4].forEach(v => {
      mk(el.l, "line", {x1: BX + BU * v, x2: BX + BU * v, y1: 50, y2: 192, stroke: "#ececec", "stroke-width": 1});
      txt(el.l, String(v), {x: BX + BU * v, y: 208, "text-anchor": "middle", "font-size": 10.5, fill: P.MID});
    });
    el.rows = SETS.map((s, i) => {
      const y = 72 + 36 * i, full = i === 3;
      const lab = setLabel(root, s, 20, y + 4.5, full ? {"font-weight": 700} : {});
      const bar = mk(root, "rect", {x: BX, y: y - 8, height: 16, rx: 2, fill: rgb(full ? P.GRN : GREY)});
      const val = txt(root, RHO[i].toFixed(3), {x: BX + BU * RHO[i] + 7, y: y + 4.5, "font-size": 10.5, "font-weight": 700, fill: full ? rgb(P.GRN) : P.INK});
      return {lab, bar, val, w: BU * RHO[i]};
    });

    // right: by stage
    el.r = mk(root, "g");
    el.rHead = caps(el.r, "AUROC: WILL THE SUBTREE BEAT THE BEST?", 372, 30, P.MID, "start");
    mk(el.r, "rect", {x: 372, y: 42, width: 11, height: 10, rx: 2, fill: rgb(GREY)});
    setLabel(el.r, ["N", "r"], 389, 51, {"font-size": 10.5});
    mk(el.r, "rect", {x: 450, y: 42, width: 11, height: 10, rx: 2, fill: rgb(P.GRN)});
    setLabel(el.r, ["N", "r", "n", "c"], 467, 51, {"font-size": 10.5});
    mk(el.r, "line", {x1: 372, x2: 650, y1: AY, y2: AY, stroke: "#bdbdbd", "stroke-width": 1});
    el.chance = mk(root, "g");
    mk(el.chance, "line", {x1: 372, x2: 650, y1: AY - AU * 0.5, y2: AY - AU * 0.5, stroke: P.SOFT, "stroke-width": 1, "stroke-dasharray": "4 3"});
    el.chanceLab = txt(el.chance, "chance", {x: 364, y: AY - AU * 0.5 + 3.6, "text-anchor": "end", "font-size": 10.5, fill: P.MID});
    el.groups = STAGES.map((s, i) => {
      const cx = 425 + 90 * i, g = mk(root, "g");
      const mkBar = (x, v, color) => {
        const r = mk(root, "rect", {x: x - 15, width: 30, rx: 2, fill: rgb(color)});
        const n = txt(root, v.toFixed(3), {x, y: AY - AU * v - 6, "text-anchor": "middle", "font-size": 10.5, "font-weight": 700, fill: color === GREY ? P.INK : rgb(color)});
        return {r, n, h: AU * v};
      };
      txt(g, s[0], {x: cx, y: AY + 17, "text-anchor": "middle", "font-size": 12.5, fill: P.INK});
      const pos = txt(g, s[1], {x: cx, y: AY + 31, "text-anchor": "middle", "font-size": 10.5, fill: P.MID});
      return {g, pos, a: mkBar(cx - 18, s[2], GREY), b: mkBar(cx + 18, s[3], P.GRN)};
    });

    AF.note(el.lHead, "Spearman correlation", "Rank correlation between what a set of statistics predicts and the future gain G of Eq. 8: how far the expanded node's subtree eventually climbs above the best score found before the expansion. 24 replayed runs.", "Appendix F.7 of the paper");
    AF.note(el.rows[3].lab, "The statistics", "N: the step, a measure of global progress. r: the node's score. n and c: its rewrites without a better child and the generations of its lineage without a new best.", "Appendix F.7 of the paper");
    AF.note(el.rHead, "AUROC", "How well the statistics separate expansions whose subtree later beats the incumbent from those whose subtree never does. 0.5 is chance, 1 is perfect. Each run is split into thirds by step.", "Appendix F.7 of the paper");
    AF.note(el.groups[2].pos, "Late in the run", "Only 7% of expansions in the last third lead to a new best, so this is where telling them apart matters most.", "Table 13 of the paper");
  }

  function draw(t) {
    const E = (a, b) => ease((t - a) / (b - a));
    set(el.l, {opacity: E(0.1, 0.5)});
    el.rows.forEach((r, i) => {
      const g = stagger(t, i, 0.7, 0.55, 0.6);
      set(r.lab, {opacity: stagger(t, i, 0.6, 0.55)});
      set(r.bar, {width: Math.max(0.1, r.w * g), opacity: E(0.7 + 0.55 * i, 0.9 + 0.55 * i)}); set(r.val, {opacity: E(1.2 + 0.55 * i, 1.5 + 0.55 * i)});
    });
    set(el.r, {opacity: E(4.6, 5.0)}); set(el.chance, {opacity: E(5.0, 5.4)});
    el.groups.forEach((g, i) => {
      const a = 5.5 + 1.0 * i, ga = E(a + 0.2, a + 0.7), gb = E(a + 0.45, a + 0.95);
      set(g.g, {opacity: E(a, a + 0.3)});
      set(g.a.r, {y: AY - g.a.h * ga, height: Math.max(0.1, g.a.h * ga), opacity: E(a + 0.2, a + 0.4)}); set(g.a.n, {opacity: E(a + 0.6, a + 0.8)});
      set(g.b.r, {y: AY - g.b.h * gb, height: Math.max(0.1, g.b.h * gb), opacity: E(a + 0.45, a + 0.65)}); set(g.b.n, {opacity: E(a + 0.85, a + 1.05)});
    });
  }

  AF.run({id: "fig-predict", T: 9.6, starts: [0, 4.4], rest: 8.8, build, draw});
})();
