{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], root = document.documentElement;
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`), q = new URLSearchParams(location.search), clean = (s, n = 30) => (s || "").replace(/[\u0000-\u001f<>]/g, "").trim().slice(0, n);
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches, small = matchMedia("(max-width: 820px)"), narrow = matchMedia("(max-width: 1000px)");
root.classList.add("js"); root.classList.toggle("calm", calm);
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), span = (p, a, b) => clamp((p - a) / (b - a)), mix = (a, b, t) => a + (b - a) * t, soft = (t) => t * t * (3 - 2 * t);
const HOSTED = !/claude|usercontent/.test(location.hostname) && location.origin !== "null";
const team = clean(q.get("team")), from = clean(q.get("from")), partner = from || team;
const start = new Date(EVENT.start), ET = "America/New_York", here = Intl.DateTimeFormat().resolvedOptions().timeZone;
const fmt = (o, d = start, timeZone = ET) => new Intl.DateTimeFormat("en-US", { timeZone, ...o }).format(d);
const at = (m, tz) => fmt({ hour: "numeric", minute: "2-digit" }, new Date(+start + m * 6e4), tz), bare = (m) => at(m).replace(/ .M/, "");
const LONG = fmt({ weekday: "long", month: "long", day: "numeric" }), SHORT = fmt({ month: "long", day: "numeric" }), onDay = (s, o) => fmt(o, new Date(s + "T17:00:00Z"));
$$("[data-date]").forEach((e) => (e.textContent = LONG)); $("[data-hours]").textContent = `${at(0).replace(":00", "")} to ${at(EVENT.minutes).replace(":00", "")}`;
if (at(0, here) !== at(0)) $("#local").textContent = ` Starts at ${at(0, here)} where you are.`;
const BACK = { yc: ['<svg aria-hidden="true"><use href="#yc"/></svg>', "<span>YC-backed</span>"], a16z: ["", "<span>a16z-backed</span>"] };
const seat = (s) => s.name
  ? `<li class="seat"><span class="face">${s.photo ? `<img src="${esc(s.photo)}" alt="">` : "<i></i>"}</span><b>${esc(s.name)}</b><small>${esc([s.role, s.co].filter(Boolean).join(", "))}</small></li>`
  : (() => { const b = (EVENT.draft || EVENT.labels || s.ok) && BACK[s.b]; return `<li class="seat"><span class="face"><i></i></span><b class="blur" aria-hidden="true">Company name</b><small>${b ? b.join("") : "To be announced"}</small></li>`; })();
const day = [...PANELS, ...OTHER].sort((a, b) => a.at - b.at);
const checkMark = `<svg class="check" aria-hidden="true"><use href="#check"/></svg>`;
const hostLine = (d) => { const t = TEAM.find((x) => x[2] === d.host); return t ? `<p class="mod led"><img src="img/team/${t[2]}.webp" alt="" width="44" height="44" loading="lazy"><b>${t[0]}${checkMark}</b><small>Moderator, ${t[1].split(", Orchid")[0].replace("Co-f", "co-f")} at Orchid</small></p>` : `<p class="mod">Moderator: Orchid team</p>`; };
$("#panels").innerHTML = day.map((d) => `<li class="panel${d.seats ? "" : " short"}"${d.seats ? ` id="p${PANELS.indexOf(d) + 1}"` : ""}><time>${bare(d.at)} to ${at(d.at + d.len)}</time><h3>${d.title}</h3>${d.text ? `<p>${d.text}</p>` : ""}${d.ask ? `<ul class="asks">${d.ask.map((x) => `<li>${x}</li>`).join("")}</ul>` : ""}${d.seats ? `${hostLine(d)}<ul class="seats">${d.seats.map(seat).join("")}</ul>${d.seats.every((s) => s.name) ? "" : `<p class="when">Speakers announced ${onDay(d.reveal, { weekday: "long", month: "long", day: "numeric" })}</p>`}` : ""}</li>`).join("");
$("#rows").innerHTML = day.map((d) => { const i = PANELS.indexOf(d); return `<li${d.seats ? "" : ' class="minor"'}><time>${at(d.at)}</time><b>${d.seats ? `<a href="#p${i + 1}">${d.title}</a>` : d.title}</b><span>${d.seats ? (d.seats.every((s) => s.name) ? d.seats.map((s) => esc(s.co || s.name)).join(", ") : `Speakers announced ${onDay(d.reveal, { month: "long", day: "numeric" })}`) : `${d.len} minutes`}</span></li>`; }).join("");
$("#crew").innerHTML = TEAM.map(([n, r, f, bio, li]) => { const name = `${n}<svg class="check" aria-hidden="true"><use href="#check"/></svg>`; return `<li><img src="img/team/${f}.webp" alt="" width="64" height="64" loading="lazy"><b>${li ? `<a href="https://www.linkedin.com/in/${li}/" target="_blank" rel="noopener" aria-label="${n} on LinkedIn">${name}</a>` : name}</b><small>${r}</small><p>${bio}</p>${(() => { const mine = PANELS.map((p, i) => [p, i]).filter(([p]) => p.host === f); return mine.length ? `<p class="leads">Moderates ${mine.map(([p, i]) => `<a href="#p${i + 1}">${p.title}</a>`).join(" and ")}</p>` : ""; })()}</li>`; }).join("");
$("#proof").innerHTML = PROOF.map((p) => `<div><dt>${p.n}</dt><dd>${p.t}</dd></div>`).join("");
$("#logos").innerHTML = LOGOS.map(([n, f, r]) => `<li><img src="img/logos/${f}" alt="${n === "Veeza" ? "" : n}" loading="lazy" style="width:${Math.round(Math.sqrt(3300 * r))}px;aspect-ratio:${r.toFixed(3)}">${n === "Veeza" ? "Veeza" : ""}</li>`).join("");
$$("[data-doc]").forEach((b) => (b.onclick = () => { $("#docText").innerHTML = POLICIES[b.dataset.doc]; $("#doc").showModal(); $("#doc").scrollTop = 0; $("#docText").focus({ preventScroll: true }); }));
$("#tiers").innerHTML = TIERS.map((t) => `<div class="tier"><h3>${t.t}</h3><p>${t.d}</p><ul>${t.l.map((x) => `<li>${x}</li>`).join("")}</ul><button class="btn light" data-ask="Sponsor" data-what="${t.t}">Ask about this</button></div>`).join("");
$("#qs").innerHTML = FAQ.map(([a, b]) => `<details><summary>${a}</summary><p>${b}</p></details>`).join("");
const items = $$(".panel");
const W = 2079, H = 1136, TOP = 380, PEAK = [790, 458], say = $("#say");
say.innerHTML = `<span>${say.textContent.split(" ").map((w) => `<i>${w}</i>`).join(" ")}</span>`;
const words = $$("i", say), full = EVENT.name; let geo = {};
const setName = () => {
  $$("[data-big]").forEach((e) => (e.innerHTML = [LOGO.top, LOGO.bottom].map((l) => `<span><svg viewBox="0 ${-LOGO.base} ${l.w} 800" aria-hidden="true"><path d="${l.d}"/></svg></span>`).join("")));
  $$(".brand").forEach((e) => { const l = "short" in e.dataset ? LOGO.short : LOGO.full; e.innerHTML = `<svg viewBox="0 ${-LOGO.cap - 130} ${l.w} ${LOGO.cap + 260}" aria-hidden="true"><path d="${l.d}"/></svg>`; });
  $$("[data-name]").forEach((e) => (e.textContent = full));
};
const place = () => {
  const w = $("#s1").clientWidth, h = $("#s1").clientHeight, m = small.matches, px = m ? .5 : .42, py = m ? .5 : .56;
  const k = Math.max(w * 1.04 / W, (h * (1.06 - py)) / (H - PEAK[1]), (w * px) / PEAK[0], (w * (1 - px)) / (W - PEAK[0]));
  const pk = Math.max((h * .5) / (880 - PEAK[1]), w * 1.3 / W); geo = { w, h, k, peak: h * py, pk, run: W * pk - w };
  $$(".stage .land").forEach((l) => Object.assign(l.style, { width: W * k + "px", left: w * px - PEAK[0] * k + "px", top: h * py - (PEAK[1] - TOP) * k + "px", transformOrigin: `${PEAK[0] * k}px ${(880 - TOP) * k}px` }));
  Object.assign($("#scene .land").style, { width: W * pk + "px", left: 0, top: h * (narrow.matches ? .3 : .2) - (PEAK[1] - TOP) * pk + "px" });
  $$("[data-big]").forEach((e) => {
    e.style.fontSize = "100px"; const n = e.children.length, wide = Math.max(...$$("span", e).map((s) => s.offsetWidth));
    const f = Math.min((w * (m ? .93 : .94) * 100) / wide, (geo.peak - (m ? 74 : 78)) / (n * .8 - .12)); e.style.fontSize = f + "px"; e.style.top = geo.peak - f * (n * .8 - .13) + "px";
  });
};
const through = (el, y) => { const r = el.offsetHeight - geo.h; return r > 0 ? (y - el.offsetTop) / r : 0; }, near = (el, y) => y + geo.h > el.offsetTop - 200 && y < el.offsetTop + el.offsetHeight + 200;
const T = (el, x, y, s = 1) => (el.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) scale(${s.toFixed(4)})`);
const fly = $("#top"), prog = $("#program"), am = $("#morning"), nav = $("#nav"), scene = $("#scene"), s2 = $("#s2");
const A = { sky: $("#s1 .sky"), name: $("#s1 .name"), land: $("#s1 .land"), l: $(".leaf.l"), r: $(".leaf.r"), ma: $(".mist.a"), mb: $(".mist.b"), intro: $(".intro") };
const P = { sky: $(".sky", scene), land: $(".land", scene) }, B = { sky: $(".sky", s2), name: $(".name", s2), land: $(".land", s2), last: $(".last") };
const light = (el, d) => { el.style.setProperty("--d", d.toFixed(3)); };
let was = -1;
const draw = (y) => {
  const { w, h } = geo;
  if (!calm && near(fly, y)) {
    const p = clamp(through(fly, y)), g = span(p, 0, .72), k = span(p, .44, .64), lw = A.l.offsetWidth, o = small.matches ? .82 : .66;
    T(A.sky, 0, h * .03 * g, 1 + .1 * g); T(A.name, 0, h * .42 * soft(g), 1 - .1 * g); T(A.land, 0, -h * .06 * g, 1 + .3 * g * g + .1 * g);
    T(A.l, -lw * o - w * .3 * g, 0, 1 + 1.1 * g); T(A.r, lw * o + w * .3 * g, 0, 1 + 1.1 * g); T(A.ma, w * .16 * g, -h * .1 * g, 1 + .4 * g); T(A.mb, -w * .2 * g, h * .08 * g, 1 + .8 * g);
    const i = span(p, .02, .2); T(A.intro, 0, -h * .16 * i); A.intro.style.opacity = 1 - i; A.intro.style.visibility = i === 1 ? "hidden" : "";
    say.style.visibility = k > 0 ? "visible" : "hidden"; say.style.setProperty("--k", .8 * k);
    const s = span(p, .5, .88) * (words.length + 1.5); words.forEach((e, j) => (e.style.opacity = (.08 + .92 * clamp((s - j) / 1.5)) * k));
  }
  if (near(prog, y)) {
    const p = clamp(through(prog, y)); light(scene, soft(span(p, .3, .86)));
    if (!calm) { T(P.land, -geo.run * mix(.03, .97, p), 0); T(P.sky, w * .03 * (.5 - p), 0, 1.06); }
    const mid = h * .55, tops = items.map((e) => e.getBoundingClientRect().top); let j = 0; tops.forEach((t, i) => { if (t < mid) j = i; });
    const f = j < items.length - 1 ? clamp((mid - tops[j]) / (tops[j + 1] - tops[j])) : 0, m = Math.round(mix(day[j].at, day[j + 1]?.at ?? day[j].at, soft(span(f, .55, 1))));
    if (m !== was) { was = m; $("#clock").textContent = bare(m); }
  }
  if (near(am, y)) {
    const p = calm ? 1 : clamp(through(am, y)), u = soft(span(p, 0, .8)); light(s2, soft(span(p, .1, .66)));
    T(B.sky, 0, 0, 1.08 - .08 * u); T(B.name, 0, h * .5 * (1 - u), .92 + .08 * u); T(B.land, 0, 0, 1.34 - .34 * u);
    const c = span(p, .62, .82); B.last.style.opacity = c; B.last.style.visibility = c ? "" : "hidden"; T(B.last, 0, 26 * (1 - c));
  }
  const inP = y + 40 > prog.offsetTop && y + 40 < prog.offsetTop + prog.offsetHeight, inA = y + 40 > am.offsetTop && y + 40 < am.offsetTop + am.offsetHeight, scenic = y + 40 < prog.offsetTop || inP || inA;
  nav.classList.toggle("pale", !scenic || (inP && narrow.matches));
  const tk = $("#ticket"), seen = y + h > tk.offsetTop + 160 && y < tk.offsetTop + tk.offsetHeight - 120;
  document.body.classList.toggle("floating", y > fly.offsetTop + fly.offsetHeight - h * 1.1 && y + h < am.offsetTop + h * .3 && !seen && $("#done").hidden);
};
let now = scrollY, raf = 0;
const tick = () => { const g = scrollY - now; now = Math.abs(g) < .4 || Math.abs(g) > geo.h * 2 ? scrollY : now + g * .16; draw(now); raf = now === scrollY ? 0 : requestAnimationFrame(tick); };
addEventListener("scroll", () => { raf ||= requestAnimationFrame(tick); }, { passive: true });
const lay = () => { place(); now = scrollY; draw(now); };
addEventListener("resize", lay); small.addEventListener("change", lay);
const art = {}, load = async (n) => { try { art[n] = await createImageBitmap(await (await fetch(`img/${n}`)).blob()); } catch { /* the card still draws, on plain blue */ } };
const WORD = new Path2D(LOGO.full.d), F = '"Geist", system-ui, sans-serif';
const card = ({ d = 0, big, sub, logo }) => {
  const c = document.createElement("canvas"); c.width = 1600; c.height = 900; const x = c.getContext("2d"); x.scale(4 / 3, 4 / 3);
  const fit = (t, size, weight, max, track) => { do { x.font = `${weight} ${size}px ${F}`; x.letterSpacing = size * track + "px"; } while (x.measureText(t).width > max && (size -= 2) > 14); return size; };
  x.fillStyle = "#0a1a54"; x.fillRect(0, 0, 1200, 675);
  const lay = (n, a, k, px, py, ph) => { if (art[n] && a > 0) { x.globalAlpha = a; x.drawImage(art[n], px, py, k, ph); x.globalAlpha = 1; } };
  lay("night-sky-2.jpg", 1, 1290, -40, -30, 560); lay("dawn-sky-2.jpg", d, 1290, -40, -30, 560);
  if (d) { const v = x.createLinearGradient(0, 0, 0, 420); v.addColorStop(0, "rgba(28,63,146,1)"); v.addColorStop(.6, "rgba(48,92,176,.75)"); v.addColorStop(1, "rgba(110,135,190,0)"); x.globalAlpha = d; x.fillStyle = v; x.fillRect(0, 0, 1200, 420); x.globalAlpha = 1; }
  x.textBaseline = "alphabetic"; x.fillStyle = "#fff"; const z = 1080 / LOGO.full.w; x.save(); x.translate(60, 262); x.scale(z, z); x.fill(WORD); x.restore();
  const k = 1370, lh = k * 756 / W; lay("night-land-2.webp", 1, k, -90, 196, lh); lay("dawn-land-2.webp", d, k, -90, 196, lh);
  const g = x.createLinearGradient(0, 340, 0, 675); g.addColorStop(0, "rgba(4,10,38,0)"); g.addColorStop(.62, "rgba(4,10,38,.72)"); g.addColorStop(1, "rgba(4,10,38,.86)"); x.fillStyle = g; x.fillRect(0, 340, 1200, 335);
  x.fillStyle = "#fff"; x.textAlign = "left"; let left = 56;
  if (logo) { const r = logo.width / logo.height, lh2 = Math.min(84, 230 / r), lw = lh2 * r; x.fillStyle = "#fff"; x.beginPath(); x.roundRect(56, 516, lw + 36, 108, 14); x.fill(); x.drawImage(logo, 74, 570 - lh2 / 2, lw, lh2); left = 56 + lw + 36 + 26; x.fillStyle = "#fff"; }
  fit(big, 60, 500, 830 - left, -.04); x.fillText(big, left, 578); fit(sub, 27, 400, 830 - left, -.01); x.fillText(sub, left, 620);
  x.textAlign = "right"; x.font = `500 27px ${F}`; x.letterSpacing = "-0.3px"; x.fillText(LONG, 1144, 584); x.font = `400 27px ${F}`; x.fillText("Free, live online", 1144, 620);
  return c;
};
const put = (img, c, key) => { img.src = c.toDataURL("image/jpeg", .93); img.dataset.file = key; };
const save = (img) => { const a = Object.assign(document.createElement("a"), { href: img.src, download: img.dataset.file }); document.body.append(a); a.click(); a.remove(); };
const file = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "card";
const base = () => EVENT.url || location.origin + location.pathname, link = (o) => { const p = new URLSearchParams(o).toString(); return base() + (p ? "?" + p : ""); };
const xUrl = (text) => "https://x.com/intent/post?" + new URLSearchParams({ text }), liUrl = (url) => "https://www.linkedin.com/sharing/share-offsite/?" + new URLSearchParams({ url });
$$("[data-copy]").forEach((b) => b.addEventListener("click", async () => { const t = $("#" + b.dataset.copy), was = b.textContent; try { await navigator.clipboard.writeText(t.value); b.textContent = "Copied"; } catch { t.focus(); t.select(); b.textContent = "Press Cmd C"; } setTimeout(() => (b.textContent = was), 1800); }));
const form = $("#form"), done = $("#done"), tImg = $("#tImg"), LIGHTS = [["Night", 0], ["First light", .5], ["Morning", 1]]; let lit = 0, seats = 1, holder = null;
const who = () => holder || { first: form.first.value.trim(), last: form.last.value.trim(), site: form.site.value.trim() };
const drawTicket = () => { const w = who(), n = [w.first, w.last].filter(Boolean).join(" ") || "Your name"; put(tImg, card({ d: LIGHTS[lit][1], big: n, sub: w.site || "Your company" }), `${file(full)}-${file(n)}.jpg`); tImg.alt = `Ticket for ${n}`; };
let wait = 0; const later = (fn) => { clearTimeout(wait); wait = setTimeout(fn, 140); };
["first", "last", "site"].forEach((n) => form[n].addEventListener("input", () => later(drawTicket)));
$("#light").innerHTML = LIGHTS.map(([t], i) => `<button aria-pressed="${!i}" data-l="${i}">${t}</button>`).join("");
$("#light").addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; lit = +b.dataset.l; $$("#light button").forEach((x) => x.setAttribute("aria-pressed", x === b)); drawTicket(); });
const setSeats = (n) => { seats = clamp(n, 1, 50); $("#seats").textContent = seats; $("#seatNote").textContent = seats === 1 ? "Just me" : `You and ${seats - 1} more`; $("#send").textContent = seats === 1 ? "Get my ticket" : `Get ${seats} tickets`; };
$$("[data-s]").forEach((b) => b.addEventListener("click", () => setSeats(seats + +b.dataset.s)));
const check = (f, err) => {
  const fs = [...f.elements].filter((x) => x.name && x.willValidate), bad = fs.filter((x) => !x.checkValidity() || !x.value.trim()); fs.forEach((x) => x.setAttribute("aria-invalid", bad.includes(x)));
  err.textContent = !bad.length ? "" : bad[0].type === "email" && bad[0].value ? "That email doesn’t look right." : "Fill in the fields marked in red."; bad[0]?.focus(); return !bad.length;
};
const post = async (data) => { if (EVENT.draft) return; const r = await fetch(EVENT.signupUrl, { method: "POST", headers: { "content-type": "text/plain;charset=utf-8" }, body: JSON.stringify({ partner, ...data }) }); if (!r.ok || (await r.json()).ok !== true) throw 0; };
form.addEventListener("submit", async (e) => {
  e.preventDefault(); const err = $("#err"), btn = $("#send"); if (!check(form, err)) return;
  const d = Object.fromEntries(new FormData(form)); for (const k in d) d[k] = d[k].trim(); btn.disabled = true; btn.textContent = "Saving";
  try { await post({ first: `${d.first} ${d.last}`, email: d.email, site: d.site, finish: seats === 1 ? "1 ticket" : `${seats} tickets`, page: full }); }
  catch { err.textContent = "That didn’t go through. Try again in a moment."; return; } finally { btn.disabled = false; setSeats(seats); }
  holder = d; drawTicket(); const url = link({}), text = `I’m going to ${full} on ${SHORT}. It’s a free online conference about AI agents.`;
  $("#dh").textContent = `You’re in, ${d.first}.`; $("#dl").textContent = EVENT.draft ? "This is a draft, so nothing was saved." : seats === 1 ? "Your ticket is saved." : `Your ${seats} tickets are saved.`;
  $("#team").hidden = seats === 1; $("#teamUrl").value = link({ team: d.site }) + "#ticket"; $("#shX").href = xUrl(`${text} ${url}`); $("#shL").href = liUrl(url);
  const end = new Date(+start + EVENT.minutes * 6e4), z = (t) => t.toISOString().replace(/[-:]|\.\d{3}/g, ""), details = `Live online. ${url}`;
  $("#gcal").href = "https://calendar.google.com/calendar/render?" + new URLSearchParams({ action: "TEMPLATE", text: full, dates: `${z(start)}/${z(end)}`, details });
  $("#ocal").href = "https://outlook.live.com/calendar/0/deeplink/compose?" + new URLSearchParams({ path: "/calendar/action/compose", rru: "addevent", subject: full, startdt: start.toISOString(), enddt: end.toISOString(), body: details });
  form.hidden = true; done.hidden = false; $("#dh").focus({ preventScroll: true }); $("#ticket").scrollIntoView({ block: "start" });
});
$("#dlT").addEventListener("click", () => save(tImg));
const tilt = $("#tilt"); if (!calm && matchMedia("(hover: hover)").matches) { const box = $(".ticket"); box.addEventListener("pointermove", (e) => { const r = tilt.getBoundingClientRect(), x = clamp((e.clientX - r.left) / r.width - .5, -.8, .8), y = clamp((e.clientY - r.top) / r.height - .5, -.8, .8); tilt.style.setProperty("--ry", x * 14 + "deg"); tilt.style.setProperty("--rx", -y * 10 + "deg"); }); box.addEventListener("pointerleave", () => { tilt.style.removeProperty("--ry"); tilt.style.removeProperty("--rx"); }); }
if (partner) { form.site.value = team; $("#from").textContent = team ? `Your ${team} ticket is waiting.` : `${from} invited you.`; $("#from").hidden = false; if (team) $("#th").textContent = `Get your ${team} ticket`; }
const kit = q.get("kit"), MODES = [["Attending", () => "is attending", (c) => `Our team will be at ${full} on ${SHORT}, a free online conference about AI agents. Join us:`], ["Speaking", () => "is speaking", (c) => `We’re speaking at ${full} on ${SHORT}, a free online conference about AI agents. Get your ticket:`], ["Sponsoring", () => "is a sponsor", (c) => `We’re sponsoring ${full} on ${SHORT}, a free online conference about AI agents. Get your ticket:`]]
  .filter((_, i) => !i || EVENT.draft || (i === 1 && kit === "speaker") || (i === 2 && kit === "sponsor"));
let mode = kit && !EVENT.draft && MODES.length > 1 ? 1 : 0, logo = null, edited = false; const co = $("#k-co"), kp = $("#k-post"), kImg = $("#kImg");
const drawKit = () => {
  const n = clean(co.value) || "Your company", url = link({ from: n === "Your company" ? "" : n }).replace(/\?from=$/, ""); if (!edited) kp.value = `${MODES[mode][2]()} ${url}`;
  $("#kX").href = xUrl(kp.value); $("#kL").href = liUrl(url); put(kImg, card({ d: .5, big: n, sub: `${MODES[mode][1]()}`.replace(/^i/, "I"), logo }), `${file(full)}-${file(n)}.jpg`); kImg.alt = `${n} ${MODES[mode][1]()}`;
};
const drawTabs = () => { $("#tabs").hidden = MODES.length < 2; $("#tabs").innerHTML = MODES.map((m, i) => `<button aria-pressed="${i === mode}" data-m="${i}">${m[0]}</button>`).join(""); };
$("#tabs").addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; mode = +b.dataset.m; edited = false; drawTabs(); drawKit(); });
let kw = 0; co.addEventListener("input", () => { edited = false; clearTimeout(kw); kw = setTimeout(drawKit, 140); }); kp.addEventListener("input", () => { edited = true; $("#kX").href = xUrl(kp.value); });
$("#k-logo").addEventListener("change", (e) => { const f = e.target.files[0]; if (!f) { logo = null; return drawKit(); } const i = new Image(); i.onload = () => { logo = i.width && i.height ? i : null; drawKit(); }; i.src = URL.createObjectURL(f); });
$("#dlK").addEventListener("click", () => save(kImg));
if (!HOSTED) { $$("#dlT,#dlK").forEach((b) => b.remove()); $("#saveTip").hidden = false; $("#saveTip").textContent = "To save the image, right-click it or press and hold."; $("#press").parentElement.remove(); }
const dlg = $("#ask"), af = $("#askForm"); let kind = "";
$$("[data-ask]").forEach((b) => b.addEventListener("click", () => {
  kind = b.dataset.ask; const sp = kind === "Speak"; $("#ah").textContent = sp ? `Speak at ${full}` : `Sponsor ${full}`; $("#al").textContent = sp ? "Tell us which panel fits. We’ll send the questions ahead of time." : "Leave your details and we’ll send you what’s available.";
  $("#a-what").innerHTML = (sp ? PANELS.map((p) => p.title) : TIERS.map((t) => t.t)).map((t) => `<option${t === b.dataset.what ? " selected" : ""}>${t}</option>`).join(""); af.hidden = false; $("#askDone").hidden = true; dlg.showModal(); af.first.focus();
}));
$("[data-close]").addEventListener("click", () => dlg.close()); dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
af.addEventListener("submit", async (e) => { e.preventDefault(); const err = $("#aerr"), b = $(".dark", af); if (!check(af, err)) return; b.disabled = true; try { await post({ ...Object.fromEntries(new FormData(af)), page: `${full}: ${kind.toLowerCase()}` }); } catch { err.textContent = "That didn’t go through. Try again in a moment."; return; } finally { b.disabled = false; } $("#ad").textContent = EVENT.draft ? "This is a draft, so nothing was sent." : "We’ll reply by email."; af.reset(); af.hidden = true; $("#askDone").hidden = false; $("#askDone h2").focus(); });
const hot = window.claude?.hot, keep = ["t-first", "t-last", "t-email", "t-site", "k-co", "a-first", "a-email", "a-site"];
hot?.snapshot?.(() => ({ v: keep.map((i) => $("#" + i).value), seats })); hot?.ready?.((d) => { d?.v?.forEach((v, i) => { if (v) $("#" + keep[i]).value = v; }); if (d?.seats) setSeats(d.seats); drawTicket(); drawKit(); });

drawTabs(); setName(); lay(); $("#s1").classList.add("in");
Promise.all([document.fonts.load(`600 100px ${F}`), ...["night-sky-2.jpg", "night-land-2.webp", "dawn-sky-2.jpg", "dawn-land-2.webp"].map(load)]).then(() => { lay(); drawTicket(); drawKit(); });
window.site = { jump: (y) => { scrollTo({ top: y, behavior: "instant" }); now = y; draw(y); }, lay, card, file };
}
