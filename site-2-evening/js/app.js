/* «Віктор і Я» — один скрипт на всю сторінку.
   Без бібліотек: усе на рідних API браузера. */
(function () {
  "use strict";

  var $  = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ─────────── матеріал ─────────── */
  var SHOTS = [
    ["fasad",      "Неон над входом",        "Фасад",    "detali"],
    ["vhid",       "Тераса біля входу",      "Фасад",    "detali"],
    ["zala",       "Велика зала",            "Інтер'єр", "zal"],
    ["zala-dovha", "Довгий стіл на гостей",  "Бенкет",   "bankett"],
    ["bankett",    "Бенкет у пудровому",     "Бенкет",   "bankett"],
    ["vesillya",   "Весільне оформлення",    "Бенкет",   "bankett"],
    ["yalynka",    "Ялинка у залі",          "Свята",    "zal"],
    ["karaoke",    "Неон, під яким співають","Караоке",  "zal"],
    ["dorado",     "Дорадо",                 "Кухня",    "kuhnya"],
    ["burata",     "Бурата з хамоном",       "Кухня",    "kuhnya"],
    ["vohon",      "Подача на вогні",        "Кухня",    "kuhnya"],
    ["podacha",    "Авторська подача",       "Кухня",    "kuhnya"],
    ["brusketty",  "Брускети-асорті",        "Кухня",    "kuhnya"],
    ["ustrytsi",   "Устриці",                "Кухня",    "kuhnya"],
    ["mohito",     "Мохіто",                 "Бар",      "kuhnya"],
    ["dekor",      "Деталі оформлення",      "Деталі",   "detali"],
    ["kvity",      "Квіти у залі",           "Деталі",   "detali"],
    ["stil",       "Накритий стіл",          "Деталі",   "detali"]
  ];

  var DISHES = [
    ["burata",    "Салат з буратою та хамоном",
     "Подається з в'яленими помідорами, міксом зелені та помідорами чері, томленими у спеціальному соусі.", "салати", "salaty"],
    ["dorado",    "Дорадо",
     "Ніжна всередині, з хрусткою скоринкою, ароматом лимона і трав. Тільки свіжі інгредієнти.", "гарячі страви", "haryache"],
    ["vohon",     "Подача на вогні",
     "Та сама шоу-подача: страву завершують просто перед вами, за столом.", "гарячі страви", "haryache"],
    ["podacha",   "Авторська подача",
     "Кухня подає страву так, що її хочеться спершу сфотографувати.", "гарячі страви", "haryache"],
    ["brusketty", "Брускети-асорті",
     "Авокадо, хамон, лосось і паштет — чотири смаки на одній дошці.", "закуски", "zakusky"],
    ["ustrytsi",  "Устриці",
     "Подаються на льоду з лимоном.", "закуски", "zakusky"],
    ["kanape",    "Канапе до фуршету",
     "Маленькі закуски на шпажках — для вітального столу та фуршетів.", "закуски", "zakusky"],
    ["salat-tomaty", "Салат із томатами та сиром",
     "Свіжі томати, зелень і м'який сир під соусом.", "салати", "salaty"],
    ["mohito",    "Мохіто",
     "Ковток літа у кожному келиху — м'ята, лайм, лід.", "бар", "bar"],
    ["aperol",    "Аперитив",
     "Класичний аперитив із цитрусом — до початку вечері.", "бар", "bar"],
    ["vyno",      "Келих вина",
     "Карта вин — до страв або просто до вечора.", "бар", "bar"]
  ];

  /* ─────────── підказка ─────────── */
  var toast = $("#vxToast"), toastT;
  function say(text) {
    toast.textContent = text;
    toast.classList.add("is-up");
    clearTimeout(toastT);
    toastT = setTimeout(function () { toast.classList.remove("is-up"); }, 4400);
  }

  /* ─────────── галерея ─────────── */
  var grid = $("#vxGrid");
  SHOTS.forEach(function (s, i) {
    var fig = document.createElement("figure");
    fig.className = "vx-tile";
    fig.tabIndex = 0;
    fig.setAttribute("role", "button");
    fig.setAttribute("data-vx-tag", s[3]);
    fig.setAttribute("data-vx-i", i);
    fig.innerHTML =
      '<img src="assets/img/gal/' + s[0] + '.webp" alt="' + s[1] + '" loading="lazy" decoding="async" width="720" height="960">' +
      '<figcaption><b>' + s[1] + '</b><span>' + s[2] + '</span></figcaption>';
    grid.appendChild(fig);
  });

  /* ─────────── меню ─────────── */
  var menu = $("#vxMenu");
  DISHES.forEach(function (d) {
    var art = document.createElement("article");
    art.className = "vx-dish";
    art.setAttribute("data-vx-tag", d[4]);
    art.innerHTML =
      '<div class="vx-dish-pic"><img src="assets/img/' + d[0] + '.webp" alt="' + d[1] + '" loading="lazy" decoding="async"></div>' +
      '<div class="vx-dish-body"><h3 class="vx-h3">' + d[1] + '</h3><p>' + d[2] + '</p>' +
      '<div class="vx-dish-kind">' + d[3] + '</div></div>';
    menu.appendChild(art);
  });

  /* ─────────── фільтри ─────────── */
  $$("[data-vx-filter]").forEach(function (box) {
    var group = box.closest("[data-vx-group]");
    box.addEventListener("click", function (e) {
      var btn = e.target.closest("button[data-vx-pick]");
      if (!btn) return;
      var pick = btn.getAttribute("data-vx-pick");
      $$("button", box).forEach(function (b) { b.classList.toggle("is-on", b === btn); });
      $$("[data-vx-tag]", group).forEach(function (it) {
        it.classList.toggle("is-hidden", pick !== "*" && it.getAttribute("data-vx-tag") !== pick);
      });
    });
  });

  /* ─────────── шапка і прогрес ─────────── */
  var head = $("#vxHead"), bar = $("#vxProgress");
  function onScroll() {
    var y = scrollY;
    head.classList.toggle("is-stuck", y > 40);
    var max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = "scaleX(" + (max > 0 ? Math.min(y / max, 1) : 0) + ")";
  }
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* активний пункт меню */
  var links = $$(".vx-nav a[href^='#']");
  var seen = {};
  var spy = new IntersectionObserver(function (rows) {
    rows.forEach(function (r) { seen[r.target.id] = r.isIntersecting ? r.intersectionRatio : 0; });
    var best = "", top = 0;
    Object.keys(seen).forEach(function (id) { if (seen[id] > top) { top = seen[id]; best = id; } });
    links.forEach(function (a) { a.classList.toggle("is-here", a.getAttribute("href") === "#" + best); });
  }, { threshold: [0, .25, .5, .75], rootMargin: "-86px 0px -40% 0px" });
  links.forEach(function (a) {
    var el = document.getElementById(a.getAttribute("href").slice(1));
    if (el) spy.observe(el);
  });

  /* ─────────── бургер ─────────── */
  var burger = $("#vxBurger"), nav = $("#vxNav");
  burger.addEventListener("click", function () {
    var open = nav.classList.toggle("is-open");
    burger.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", open ? "true" : "false");
    document.body.classList.toggle("vx-locked", open);
  });
  nav.addEventListener("click", function (e) {
    if (e.target.tagName === "A" && nav.classList.contains("is-open")) burger.click();
  });

  /* ─────────── поява блоків ─────────── */
  var rise = $$(".vx-rise");
  if (calm) {
    rise.forEach(function (el) { el.classList.add("is-seen"); });
  } else {
    var riseWatch = new IntersectionObserver(function (rows, me) {
      rows.forEach(function (r) {
        if (!r.isIntersecting) return;
        r.target.classList.add("is-seen");
        me.unobserve(r.target);
      });
    }, { threshold: .12, rootMargin: "0px 0px -8% 0px" });
    rise.forEach(function (el) { riseWatch.observe(el); });
  }

  /* ─────────── відео: самі стартують, крутяться по колу ─────────── */
  var films = $$("video[data-vx-film]");
  films.forEach(function (v) {
    v.muted = true; v.defaultMuted = true; v.loop = true;
    v.playsInline = true; v.setAttribute("playsinline", "");
  });
  function play(v) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
  var filmWatch = new IntersectionObserver(function (rows) {
    rows.forEach(function (r) {
      var v = r.target;
      if (r.isIntersecting) {
        if (v.preload === "none") { v.preload = "auto"; v.load(); }
        play(v);
      } else if (!v.paused) v.pause();
    });
  }, { threshold: .15, rootMargin: "220px 0px" });
  films.forEach(function (v) { filmWatch.observe(v); });

  /* браузер глушить автозапуск до першої дії — піднімаємо тоді */
  function wake() {
    films.forEach(function (v) {
      var b = v.getBoundingClientRect();
      if (v.paused && b.bottom > 0 && b.top < innerHeight) play(v);
    });
  }
  ["click", "touchstart", "keydown", "scroll"].forEach(function (ev) {
    addEventListener(ev, wake, { passive: true, once: true });
  });
  document.addEventListener("visibilitychange", function () { if (!document.hidden) wake(); });

  /* ─────────── повний екран ─────────── */
  var light = $("#vxLight"), lImg = $("#vxLightImg"),
      lCap = $("#vxLightCap"), lKind = $("#vxLightKind");
  var pool = [], at = 0, lightOn = false, cameFrom = null;

  function paint(i) {
    at = (i + pool.length) % pool.length;
    var s = pool[at];
    lImg.src = "assets/img/" + s[0] + ".webp";
    lImg.alt = s[1];
    lCap.textContent = s[1];
    lKind.textContent = s[2];
  }
  function open(tile) {
    pool = $$(".vx-tile", grid)
      .filter(function (t) { return !t.classList.contains("is-hidden"); })
      .map(function (t) { return SHOTS[+t.getAttribute("data-vx-i")]; });
    var vis = $$(".vx-tile", grid).filter(function (t) { return !t.classList.contains("is-hidden"); });
    var i = vis.indexOf(tile);
    if (i < 0) return;
    cameFrom = tile;
    paint(i);
    light.classList.add("is-open");
    lightOn = true;
    document.body.classList.add("vx-locked");
    $("#vxLightX").focus();
  }
  function shut() {
    light.classList.remove("is-open");
    lightOn = false;
    document.body.classList.remove("vx-locked");
    if (cameFrom) { cameFrom.focus(); cameFrom = null; }
  }
  grid.addEventListener("click", function (e) {
    var t = e.target.closest(".vx-tile");
    if (t) open(t);
  });
  grid.addEventListener("keydown", function (e) {
    var t = e.target.closest(".vx-tile");
    if (t && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); open(t); }
  });
  $("#vxLightX").addEventListener("click", shut);
  $("#vxLightP").addEventListener("click", function () { paint(at - 1); });
  $("#vxLightN").addEventListener("click", function () { paint(at + 1); });
  light.addEventListener("click", function (e) { if (e.target === light) shut(); });
  addEventListener("keydown", function (e) {
    if (!lightOn) return;
    if (e.key === "Escape")     shut();
    if (e.key === "ArrowRight") paint(at + 1);
    if (e.key === "ArrowLeft")  paint(at - 1);
  });

  /* ─────────── сніг ─────────── */
  var can = $("#vxSnow"), snowBtn = $("#vxSnowBtn"), ctx = can.getContext("2d");
  var flakes = [], tick = 0, snowOn = false, wind = 0, lastX = 0;

  function fill() {
    can.width = innerWidth; can.height = innerHeight;
    var want = Math.round(Math.min(innerWidth, 1600) / 8);
    flakes = [];
    for (var i = 0; i < want; i++) {
      var plan = Math.random();
      flakes.push({
        x: Math.random() * can.width,
        y: Math.random() * can.height,
        r: 0.4 + plan * 1.3,
        sp: 0.2 + plan * 0.7,
        dr: (Math.random() - 0.5) * 0.4,
        ph: Math.random() * 6.28,
        plan: plan
      });
    }
  }
  function draw() {
    if (!snowOn) return;
    ctx.clearRect(0, 0, can.width, can.height);
    var t = performance.now() / 1000;
    for (var i = 0; i < flakes.length; i++) {
      var f = flakes[i];
      f.y += f.sp;
      f.x += Math.sin(t * 0.7 + f.ph) * f.dr + wind * f.plan * 0.6;
      if (f.y > can.height + 4) { f.y = -4; f.x = Math.random() * can.width; }
      if (f.x < -6) f.x = can.width + 6;
      if (f.x > can.width + 6) f.x = -6;
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, 6.2832);
      ctx.fillStyle = "rgba(246, 238, 228, " + (0.12 + f.plan * 0.38) + ")";
      ctx.fill();
    }
    wind *= 0.94;
    tick = requestAnimationFrame(draw);
  }
  function setSnow(want, remember) {
    snowOn = want && !calm;
    can.classList.toggle("is-on", snowOn);
    snowBtn.setAttribute("aria-pressed", want ? "true" : "false");
    snowBtn.title = want ? "Вимкнути сніг" : "Увімкнути сніг";
    if (remember) { try { localStorage.setItem("vx-snow", want ? "1" : "0"); } catch (e) {} }
    cancelAnimationFrame(tick);
    if (snowOn) { fill(); draw(); }
    else ctx.clearRect(0, 0, can.width, can.height);
  }
  var saved = null;
  try { saved = localStorage.getItem("vx-snow"); } catch (e) {}
  setSnow(saved === null ? true : saved === "1", false);

  snowBtn.addEventListener("click", function () {
    setSnow(snowBtn.getAttribute("aria-pressed") !== "true", true);
  });
  addEventListener("resize", function () { if (snowOn) fill(); });
  addEventListener("pointermove", function (e) {
    if (!snowOn) return;
    wind += (e.clientX - lastX) * 0.004;
    wind = Math.max(-2.2, Math.min(2.2, wind));
    lastX = e.clientX;
  }, { passive: true });
  document.addEventListener("visibilitychange", function () {
    if (!snowOn) return;
    cancelAnimationFrame(tick);
    if (!document.hidden) draw();
  });

  /* ─────────── бронь ─────────── */
  var form = $("#vxForm"), slots = $("#vxSlots"), out = $("#vxGuests"),
      less = $("#vxLess"), more = $("#vxMore"), date = $("#vxDate"),
      sent = $("#vxSent"), sentTx = $("#vxSentText");
  var recapDate = $("#vxRecapDate"), recapTime = $("#vxRecapTime"), recapGuests = $("#vxRecapGuests");
  var TIMES = ["12:00","13:00","14:00","15:00","16:00","17:00","18:00","19:00","20:00","21:00"];
  var guests = 2, time = "19:00";

  TIMES.forEach(function (t) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "vx-slot" + (t === time ? " is-on" : "");
    b.textContent = t;
    b.setAttribute("aria-pressed", t === time ? "true" : "false");
    b.addEventListener("click", function () {
      time = t;
      $$(".vx-slot", slots).forEach(function (x) {
        var on = x === b;
        x.classList.toggle("is-on", on);
        x.setAttribute("aria-pressed", on ? "true" : "false");
      });
      recapTime.textContent = t;
    });
    slots.appendChild(b);
  });

  function drawGuests() {
    out.textContent = guests;
    recapGuests.textContent = guests;
    less.disabled = guests <= 1;
    more.disabled = guests >= 30;
  }
  less.addEventListener("click", function () { if (guests > 1)  { guests--; drawGuests(); } });
  more.addEventListener("click", function () { if (guests < 30) { guests++; drawGuests(); } });
  drawGuests();

  function asDay(d) { return d.toISOString().slice(0, 10); }
  function human(iso) { var p = iso.split("-"); return p[2] + "." + p[1]; }

  var today = new Date();
  date.min = asDay(today);
  var start = new Date(today);
  start.setDate(start.getDate() + 1);
  if (start.getDay() === 1) start.setDate(start.getDate() + 1);   // понеділок зачинено
  date.value = asDay(start);
  recapDate.textContent = human(date.value);

  date.addEventListener("input", function () {
    recapDate.textContent = date.value ? human(date.value) : "—";
    date.closest(".vx-f").classList.remove("is-bad");
    if (date.value && new Date(date.value + "T12:00").getDay() === 1) {
      say("Понеділок — вихідний. Оберіть інший день.");
    }
  });
  $$("input, textarea", form).forEach(function (c) {
    c.addEventListener("input", function () { c.closest(".vx-f").classList.remove("is-bad"); });
  });

  function bad(ctl, why) { ctl.closest(".vx-f").classList.add("is-bad"); say(why); }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = $("#vxName"), phone = $("#vxPhone"), note = $("#vxNote");
    $$(".vx-f", form).forEach(function (f) { f.classList.remove("is-bad"); });

    if (!name.value.trim()) return bad(name, "Напишіть ім'я — без нього бронь не оформлять");
    if (phone.value.replace(/\D/g, "").length < 9) return bad(phone, "Перевірте номер телефону");
    if (!date.value) return bad(date, "Оберіть дату візиту");
    if (new Date(date.value + "T12:00").getDay() === 1)
      return bad(date, "Понеділок — вихідний. Оберіть інший день.");

    sentTx.textContent =
      "Бронь у «Віктор і Я»\n" +
      "Ім'я: " + name.value.trim() + "\n" +
      "Телефон: " + phone.value.trim() + "\n" +
      "Дата: " + human(date.value) + ", " + time + "\n" +
      "Гостей: " + guests +
      (note.value.trim() ? "\nПобажання: " + note.value.trim() : "");

    sent.classList.add("is-live");
    sent.scrollIntoView({ block: "center", behavior: calm ? "auto" : "smooth" });
  });

  $("#vxCopy").addEventListener("click", function () {
    var text = sentTx.textContent;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        function () { say("Заявку скопійовано — лишилось надіслати закладу"); },
        function () { say("Не вдалося скопіювати — виділіть текст вручну"); }
      );
      return;
    }
    var ta = document.createElement("textarea");
    ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select();
    try { say(document.execCommand("copy") ? "Заявку скопійовано" : "Виділіть текст вручну"); }
    catch (err) { say("Виділіть текст вручну"); }
    ta.remove();
  });

  $("#vxReset").addEventListener("click", function () {
    sent.classList.remove("is-live");
    form.scrollIntoView({ block: "center", behavior: calm ? "auto" : "smooth" });
  });
})();
