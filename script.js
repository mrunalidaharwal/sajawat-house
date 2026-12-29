(() => {
  const D = window.SAJAWAT, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const icon = (n) => `<svg aria-hidden="true"><use href="#i-${n}"/></svg>`;
  document.documentElement.classList.add("js");
  $("#year").textContent = new Date().getFullYear();

  /* WhatsApp. With no number set, wa.me still opens WhatsApp with the
     message ready and lets the visitor pick the chat. */
  const num = (D.contact.whatsapp || "").replace(/\D/g, "");
  const wa = (msg) => `https://wa.me/${num}?text=${encodeURIComponent(msg)}`;
  $$("[data-wa]").forEach((a) => { a.href = wa(a.dataset.wa); a.target = "_blank"; a.rel = "noopener"; });
  const askFor = (p) => `Hello Sajawat House, I am interested in "${p.name}" from your website. Please share the details and pricing.`;

  /* Contact details and social links */
  const c = D.contact, todo = (t) => `<span class="todo">${t}</span>`;
  const tel = c.phone.replace(/[^\d+]/g, "");
  const details = [
    ["Phone", c.phone ? `<a href="tel:${esc(tel)}">${esc(c.phone)}</a>` : todo("Add phone number")],
    ["Email", c.email ? `<a href="mailto:${esc(c.email)}">${esc(c.email)}</a>` : todo("Add email address")],
    ["Studio", c.address ? esc(c.address) : todo("Add studio address")],
    ["Hours", c.hours ? esc(c.hours) : todo("Add working hours")],
  ];
  $("#contactList").innerHTML = details.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("");
  $("#footContact").innerHTML = details.slice(0, 3).map(([, v]) => `<div>${v}</div>`).join("");
  const nets = Object.entries(D.social).filter(([, u]) => u);
  $$("[data-socials]").forEach((el) => el.innerHTML = nets.map(([n, u]) =>
    `<a href="${esc(u)}" target="_blank" rel="noopener">${n === "instagram" ? icon("ig") : ""}${n[0].toUpperCase() + n.slice(1)}</a>`).join(""));
  $$("[data-social]").forEach((a) => { a.href = D.social[a.dataset.social]; a.target = "_blank"; a.rel = "noopener"; });

  /* Shortlist, kept on this device */
  let saved = [];
  try { saved = JSON.parse(localStorage.getItem("sajawat-shortlist")) || []; } catch {}
  saved = saved.filter((id) => D.products.some((p) => p.id === id));
  const find = (id) => D.products.find((p) => p.id === id);
  const price = (p) => p.price || "Price on enquiry";

  function syncList() {
    try { localStorage.setItem("sajawat-shortlist", JSON.stringify(saved)); } catch {}
    const n = $("#listCount"); n.textContent = saved.length; n.hidden = !saved.length;
    $("#openList").setAttribute("aria-label", `Open your shortlist, ${saved.length} saved`);
    $$("[data-save]").forEach((b) => {
      const on = saved.includes(b.dataset.save);
      b.setAttribute("aria-pressed", on);
      if (b.dataset.text) b.textContent = on ? "Remove from shortlist" : "Add to shortlist";
    });
    $("#listFoot").hidden = !saved.length;
    $("#listBody").innerHTML = saved.length
      ? saved.map(find).map((p) => `<div class="li"><img src="${esc(p.image)}" alt=""><div><b>${esc(p.name)}</b>${esc(price(p))}</div><button class="icon-btn" type="button" data-save="${esc(p.id)}" aria-label="Remove ${esc(p.name)}">${icon("x")}</button></div>`).join("")
      : `<div class="empty"><p>Nothing saved yet. Tap the heart on any setup you like, then send them all to us in one message.</p><a class="btn btn-main" href="#collection" data-close>Browse the collection</a></div>`;
  }

  /* Collection */
  const used = D.categories.filter((k) => D.products.some((p) => p.category === k.id));
  $("#filters").innerHTML = [{ id: "all", name: "All" }, ...used].map((k) => `<button type="button" data-filter="${esc(k.id)}">${esc(k.name)}</button>`).join("");
  function show(cat) {
    $$("[data-filter]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.filter === cat));
    $("#grid").innerHTML = D.products.filter((p) => cat === "all" || p.category === cat).map((p) => `
      <article class="card">
        <div class="card-img">
          <button class="open" type="button" data-open="${esc(p.id)}" aria-label="View ${esc(p.name)}"><img src="${esc(p.image)}" alt="${esc(p.alt)}" loading="lazy" style="object-position:${esc(p.pos || "50% 50%")}"></button>
          <button class="icon-btn save" type="button" data-save="${esc(p.id)}" aria-label="Shortlist ${esc(p.name)}">${icon("heart")}</button>
        </div>
        <h3>${esc(p.name)}</h3><p>${esc(p.short)}</p><div class="price">${esc(price(p))}</div>
        <div class="row"><a class="btn btn-main" href="${wa(askFor(p))}" target="_blank" rel="noopener" aria-label="Enquire about ${esc(p.name)} on WhatsApp">${icon("wa")}Enquire</a><button class="btn btn-line" type="button" data-open="${esc(p.id)}" aria-label="Details of ${esc(p.name)}">View details</button></div>
      </article>`).join("");
    syncList();
  }

  const quick = $("#quick"), list = $("#list");
  function openQuick(p) {
    $("#quickBody").innerHTML = `<img src="${esc(p.image)}" alt="${esc(p.alt)}" style="object-position:${esc(p.pos || "50% 50%")}"><div class="q-copy"><h2 id="qName">${esc(p.name)}</h2><p>${esc(p.detail)}</p><div class="price">${esc(price(p))}</div><div class="row"><a class="btn btn-main" href="${wa(askFor(p))}" target="_blank" rel="noopener">${icon("wa")}Enquire</a><button class="btn btn-line" type="button" data-text="1" data-save="${esc(p.id)}"></button></div>${p.post ? `<a href="${esc(p.post)}" target="_blank" rel="noopener">See it on Instagram</a>` : ""}</div>`;
    syncList(); quick.showModal();
  }

  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-filter],[data-cat],[data-open],[data-save],[data-close]");
    if (e.target === quick || e.target === list) return e.target.close(); // click on the backdrop
    if (!t) return;
    const d = t.dataset;
    if (d.filter) show(d.filter);
    if (d.cat) show(d.cat);
    if (d.open) openQuick(find(d.open));
    if (d.save) { saved = saved.includes(d.save) ? saved.filter((x) => x !== d.save) : [...saved, d.save]; syncList(); }
    if ("close" in d) t.closest("dialog").close();
  });
  $("#openList").onclick = () => list.showModal();
  $("#sendList").onclick = () => window.open(wa(`Hello Sajawat House, I would like details and pricing for these setups:\n${saved.map((id) => "- " + find(id).name).join("\n")}`), "_blank", "noopener");
  show("all");

  /* Instagram gallery */
  $("#igGrid").innerHTML = D.gallery.map((g) => `<a href="https://www.instagram.com/${g.type || "reel"}/${esc(g.code)}/" target="_blank" rel="noopener"><img src="assets/gallery/${esc(g.code)}.webp" alt="${esc(g.alt)}" loading="lazy"><span>${esc(g.label)}</span></a>`).join("");

  /* Reviews */
  let r = 0;
  const review = (i) => {
    r = (i + D.reviews.length) % D.reviews.length;
    const v = D.reviews[r];
    $("#rev").innerHTML = `${v.sample ? '<span class="tag">Sample review, to be replaced</span>' : ""}<blockquote>${esc(v.text)}</blockquote><cite><b>${esc(v.name)}</b><br>${esc(v.event)}</cite>`;
    $("#revPos").textContent = `${r + 1} of ${D.reviews.length}`;
  };
  review(0);
  $("#revPrev").onclick = () => review(r - 1);
  $("#revNext").onclick = () => review(r + 1);

  /* Enquiry form */
  const form = $("#form"), msg = $("#formMsg"), btn = $("#submitBtn");
  if (D.formEndpoint) btn.textContent = "Send enquiry";
  const today = new Date(); today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
  form.date.min = today.toISOString().slice(0, 10);
  const rules = {
    name: (v) => v.trim() ? "" : "Please enter your name.",
    phone: (v) => /^\d{10,13}$/.test(v.replace(/[\s()+-]/g, "")) ? "" : "Enter a phone number with at least 10 digits.",
    occasion: (v) => v ? "" : "Choose the occasion.",
    date: (v) => v && v < form.date.min ? "Choose a date that hasn't passed." : "",
  };
  function check(k) {
    const el = form.elements[k], text = rules[k](el.value);
    let s = el.parentElement.querySelector(".err");
    if (text) {
      if (!s) { s = document.createElement("span"); s.className = "err"; s.id = "err-" + k; el.after(s); }
      s.textContent = text; el.setAttribute("aria-invalid", "true"); el.setAttribute("aria-describedby", s.id);
    } else { s?.remove(); el.removeAttribute("aria-invalid"); el.removeAttribute("aria-describedby"); }
    return !text;
  }
  form.addEventListener("input", (e) => { if (e.target.hasAttribute("aria-invalid")) check(e.target.name); });
  form.addEventListener("submit", async (e) => {
    e.preventDefault(); msg.textContent = "";
    const bad = Object.keys(rules).filter((k) => !check(k));
    if (bad.length) return form.elements[bad[0]].focus();
    const f = Object.fromEntries(new FormData(form));
    if (D.formEndpoint) {
      btn.disabled = true; btn.textContent = "Sending";
      try {
        const res = await fetch(D.formEndpoint, { method: "POST", headers: { Accept: "application/json" }, body: new FormData(form) });
        if (!res.ok) throw 0;
        form.reset(); msg.textContent = "Thank you. Your enquiry has been sent.";
      } catch { msg.textContent = "That didn't go through. Please try again or use the WhatsApp button."; }
      btn.disabled = false; btn.textContent = "Send enquiry";
      return;
    }
    const lines = [["Name", f.name], ["Phone", f.phone], ["Occasion", f.occasion], ["Date", f.date], ["Venue", f.venue], ["Details", f.message]]
      .filter(([, v]) => v && v.trim()).map(([k, v]) => `${k}: ${v.trim()}`);
    window.open(wa(`Hello Sajawat House, I would like to make an enquiry.\n${lines.join("\n")}`), "_blank", "noopener");
    msg.textContent = "WhatsApp is opening with your details filled in. Press send there to reach us.";
  });

  /* Mobile menu */
  const nav = $("#nav"), burger = $("#burger");
  const menu = (on) => { nav.classList.toggle("open", on); burger.setAttribute("aria-expanded", on); document.body.style.overflow = on ? "hidden" : ""; };
  burger.onclick = () => menu(!nav.classList.contains("open"));
  nav.addEventListener("click", (e) => { if (e.target.closest("a")) menu(false); });
  addEventListener("keydown", (e) => { if (e.key === "Escape" && nav.classList.contains("open")) { menu(false); burger.focus(); } });
  matchMedia("(min-width:1081px)").addEventListener("change", () => menu(false));

  /* Hero video */
  const vid = $("#heroVideo"), pause = $("#heroPause");
  const label = () => { pause.textContent = vid.paused ? "Play" : "Pause"; pause.setAttribute("aria-label", vid.paused ? "Play video" : "Pause video"); };
  vid.addEventListener("play", label); vid.addEventListener("pause", label);
  pause.onclick = () => vid.paused ? vid.play() : vid.pause();
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) { vid.autoplay = false; vid.pause(); }
  label();

  /* Scroll: image reveals, current nav link, floating button */
  const seen = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); seen.unobserve(e.target); } }), { threshold: 0.12 });
  $$(".reveal").forEach((el) => seen.observe(el));
  const links = $$("#nav a");
  const spy = new IntersectionObserver((es) => es.forEach((e) => { const l = links.find((a) => a.hash === "#" + e.target.id); if (l) l.classList.toggle("on", e.isIntersecting); }), { rootMargin: "-45% 0px -50% 0px" });
  links.forEach((a) => spy.observe($(a.hash)));
  new IntersectionObserver(([e]) => $("#fab").classList.toggle("away", e.isIntersecting)).observe($("#contact"));
})();
