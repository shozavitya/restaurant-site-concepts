/* «Віктор і Я» — спільний скрипт усіх сторінок.
   Усе на рідних API: IntersectionObserver, rAF, canvas. Жодних бібліотек. */
(function () {
  "use strict";

  var $  = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ───────── Шапка, прогрес, активний пункт ───────── */
  var head = $(".vy-head");
  var bar  = $(".vy-progress");

  function onScroll() {
    var y = window.scrollY;
    if (head) head.classList.toggle("is-stuck", y > 40);
    if (bar) {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = "scaleX(" + (max > 0 ? Math.min(y / max, 1) : 0) + ")";
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* Підсвітка пункту меню за секцією — лише на сторінці з якорями */
  var spy = $$(".vy-nav a[href^='#']");
  if (spy.length) {
    var seen = {};
    var spyWatch = new IntersectionObserver(function (rows) {
      rows.forEach(function (r) { seen[r.target.id] = r.isIntersecting ? r.intersectionRatio : 0; });
      var best = "", top = 0;
      Object.keys(seen).forEach(function (id) { if (seen[id] > top) { top = seen[id]; best = id; } });
      spy.forEach(function (a) { a.classList.toggle("is-here", a.getAttribute("href") === "#" + best); });
    }, { threshold: [0, .25, .5, .75], rootMargin: "-88px 0px -40% 0px" });
    spy.forEach(function (a) {
      var el = document.getElementById(a.getAttribute("href").slice(1));
      if (el) spyWatch.observe(el);
    });
  }

  /* ───────── Бургер ───────── */
  var burger = $("#vyBurger"), nav = $("#vyNav");
  if (burger && nav) {
    burger.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      burger.classList.toggle("is-open", open);
      burger.setAttribute("aria-expanded", open ? "true" : "false");
      document.body.style.overflow = open ? "hidden" : "";
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A" && nav.classList.contains("is-open")) burger.click();
    });
  }

  /* ───────── Поява блоків ───────── */
  var rise = $$(".vy-rise");
  if (rise.length) {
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
  }

  /* ───────── Заголовок по літерах ───────── */
  var letters = $("[data-vy-letters]");
  if (letters && !calm) {
    var walk = function (node, box, step) {
      Array.prototype.slice.call(node.childNodes).forEach(function (kid) {
        if (kid.nodeType === 3) {
          kid.nodeValue.split("").forEach(function (ch) {
            if (ch === " ") { box.appendChild(document.createTextNode(" ")); return; }
            var s = document.createElement("span");
            s.className = "vy-ch";
            s.textContent = ch;
            s.style.animationDelay = (step.n++ * 36 + 160) + "ms";
            box.appendChild(s);
          });
        } else if (kid.nodeType === 1) {
          var clone = document.createElement(kid.tagName);
          walk(kid, clone, step);
          box.appendChild(clone);
        }
      });
    };
    var fresh = document.createElement("span");
    walk(letters, fresh, { n: 0 });
    letters.textContent = "";
    letters.appendChild(fresh);
  }

  /* ───────── Відео: самі стартують і крутяться по колу ─────────
     Автозапуск дозволено лише беззвучному відео, тому muted ставимо
     й у розмітці, й тут — Safari читає саме властивість. */
  var films = $$("video[data-vy-film]");
  if (films.length) {
    films.forEach(function (v) {
      v.muted = true;
      v.loop = true;
      v.defaultMuted = true;
      v.playsInline = true;
      v.setAttribute("playsinline", "");
      v.setAttribute("webkit-playsinline", "");
    });

    var play = function (v) {
      var p = v.play();
      if (p && p.catch) p.catch(function () { /* вкладка ще не активна — спробуємо пізніше */ });
    };

    /* Перше відео сторінки вантажимо одразу, решту — коли підходить глядач */
    var filmWatch = new IntersectionObserver(function (rows) {
      rows.forEach(function (r) {
        var v = r.target;
        if (r.isIntersecting) {
          if (v.preload === "none") { v.preload = "auto"; v.load(); }
          play(v);
        } else if (!v.paused) {
          v.pause();
        }
      });
    }, { threshold: .18, rootMargin: "220px 0px" });
    films.forEach(function (v) { filmWatch.observe(v); });

    /* Браузер глушить автозапуск до першої взаємодії — піднімаємо тоді */
    var wake = function () {
      films.forEach(function (v) {
        var box = v.getBoundingClientRect();
        if (v.paused && box.bottom > 0 && box.top < window.innerHeight) play(v);
      });
    };
    ["click", "touchstart", "keydown", "scroll"].forEach(function (ev) {
      window.addEventListener(ev, wake, { passive: true, once: true });
    });
    document.addEventListener("visibilitychange", function () { if (!document.hidden) wake(); });
  }

  /* ───────── Сніг ───────── */
  var snowCan = $("#vy-snow"), snowBtn = $("#vySnowBtn");
  if (snowCan && snowBtn) {
    var ctx = snowCan.getContext("2d"), flakes = [], tick = 0, on = false;

    var fit = function () {
      snowCan.width  = window.innerWidth;
      snowCan.height = window.innerHeight;
      var want = Math.round(Math.min(window.innerWidth, 1500) / 11);
      flakes = [];
      for (var i = 0; i < want; i++) {
        flakes.push({
          x: Math.random() * snowCan.width,
          y: Math.random() * snowCan.height,
          r: Math.random() * 2.1 + .7,
          sp: Math.random() * .55 + .22,
          dr: Math.random() * .5 - .25,
          op: Math.random() * .5 + .3
        });
      }
    };

    var draw = function () {
      if (!on) return;
      ctx.clearRect(0, 0, snowCan.width, snowCan.height);
      for (var i = 0; i < flakes.length; i++) {
        var f = flakes[i];
        f.y += f.sp;
        f.x += Math.sin((f.y + i * 18) / 58) * f.dr;
        if (f.y > snowCan.height + 6) { f.y = -6; f.x = Math.random() * snowCan.width; }
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, 6.2832);
        ctx.fillStyle = "rgba(255, 253, 248, " + f.op + ")";
        ctx.fill();
      }
      tick = requestAnimationFrame(draw);
    };

    var setSnow = function (want, remember) {
      on = want && !calm;
      snowCan.classList.toggle("is-on", on);
      snowBtn.setAttribute("aria-pressed", want ? "true" : "false");
      snowBtn.title = want ? "Вимкнути сніг" : "Увімкнути сніг";
      if (remember) { try { localStorage.setItem("vy-snow", want ? "1" : "0"); } catch (e) {} }
      cancelAnimationFrame(tick);
      if (on) { fit(); draw(); } else { ctx.clearRect(0, 0, snowCan.width, snowCan.height); }
    };

    var saved = null;
    try { saved = localStorage.getItem("vy-snow"); } catch (e) {}
    setSnow(saved === null ? true : saved === "1", false);

    snowBtn.addEventListener("click", function () {
      setSnow(snowBtn.getAttribute("aria-pressed") !== "true", true);
    });
    window.addEventListener("resize", function () { if (on) fit(); });
    document.addEventListener("visibilitychange", function () {
      if (!on) return;
      cancelAnimationFrame(tick);
      if (!document.hidden) draw();
    });
  }

  /* ───────── Фільтри: галерея і меню ───────── */
  $$("[data-vy-filter]").forEach(function (box) {
    var what = box.getAttribute("data-vy-filter");
    var items = $$("[data-vy-group='" + what + "'] [data-vy-tag]");
    box.addEventListener("click", function (e) {
      var btn = e.target.closest("button[data-vy-pick]");
      if (!btn) return;
      var pick = btn.getAttribute("data-vy-pick");
      $$("button", box).forEach(function (b) { b.classList.toggle("is-on", b === btn); });
      items.forEach(function (it) {
        it.classList.toggle("is-hidden", pick !== "*" && it.getAttribute("data-vy-tag") !== pick);
      });
    });
  });

  /* ───────── Перегляд знімка ───────── */
  var light = $("#vyLight");
  if (light) {
    var lImg = $("#vyLightImg"), lCap = $("#vyLightCap"), lKind = $("#vyLightKind");
    var pool = [], at = 0, cameFrom = null;

    var show = function (i) {
      if (!pool.length) return;
      at = (i + pool.length) % pool.length;
      var t = pool[at];
      var pic = t.getAttribute("data-vy-full") || $("img", t).src;
      lImg.src = pic;
      lImg.alt = t.getAttribute("data-vy-name") || "";
      lCap.textContent = t.getAttribute("data-vy-name") || "";
      lKind.textContent = t.getAttribute("data-vy-kind") || "";
    };

    var open = function (t) {
      pool = $$("[data-vy-group] .vy-tile").filter(function (x) { return !x.classList.contains("is-hidden"); });
      var i = pool.indexOf(t);
      if (i < 0) return;
      cameFrom = t;
      show(i);
      light.classList.add("is-open");
      document.body.style.overflow = "hidden";
      $("#vyLightClose").focus();
    };

    var shut = function () {
      light.classList.remove("is-open");
      document.body.style.overflow = "";
      if (cameFrom) { cameFrom.focus(); cameFrom = null; }
    };

    document.addEventListener("click", function (e) {
      var t = e.target.closest(".vy-tile");
      if (t) { e.preventDefault(); open(t); }
    });
    document.addEventListener("keydown", function (e) {
      var t = document.activeElement;
      if ((e.key === "Enter" || e.key === " ") && t && t.classList.contains("vy-tile")) {
        e.preventDefault(); open(t);
      }
      if (!light.classList.contains("is-open")) return;
      if (e.key === "Escape") shut();
      if (e.key === "ArrowRight") show(at + 1);
      if (e.key === "ArrowLeft")  show(at - 1);
    });
    $("#vyLightClose").addEventListener("click", shut);
    $("#vyLightPrev").addEventListener("click", function () { show(at - 1); });
    $("#vyLightNext").addEventListener("click", function () { show(at + 1); });
    light.addEventListener("click", function (e) { if (e.target === light) shut(); });
  }

  /* ───────── Підказка там, де сайт нічого не вміє ───────── */
  var toast = $("#vyToast"), toastTick;
  var say = function (text) {
    if (!toast) return;
    toast.textContent = text;
    toast.classList.add("is-up");
    clearTimeout(toastTick);
    toastTick = setTimeout(function () { toast.classList.remove("is-up"); }, 4200);
  };
  $$("[data-vy-say]").forEach(function (el) {
    el.addEventListener("click", function (e) { e.preventDefault(); say(el.getAttribute("data-vy-say")); });
  });

  /* ───────── Заявка на столик ─────────
     Сервера немає: показуємо, що форма зібрала, і просимо подзвонити. */
  var form = $("#vyForm");
  if (form) {
    var day = $("#vyDate");
    if (day) {
      var now = new Date();
      day.min = now.toISOString().slice(0, 10);
      now.setDate(now.getDate() + 1);
      day.value = now.toISOString().slice(0, 10);
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var bad = 0;
      $$(".vy-field", form).forEach(function (f) {
        var ctl = $("input, select, textarea", f);
        if (!ctl || !ctl.required) return;
        var empty = !ctl.value.trim();
        f.classList.toggle("is-bad", empty);
        if (empty) bad++;
      });
      if (bad) { say("Заповніть, будь ласка, виділені поля"); return; }

      var when = $("#vyDate").value.split("-");
      $("#vyDoneLine").textContent =
        "Чекаємо на вас " + when[2] + "." + when[1] + " о " + $("#vyTime").value +
        ", гостей — " + $("#vyGuests").value + ".";
      form.classList.add("is-sent");
      $("#vyDone").scrollIntoView({ block: "center", behavior: calm ? "auto" : "smooth" });
    });

    $$(".vy-field input, .vy-field select", form).forEach(function (ctl) {
      ctl.addEventListener("input", function () { ctl.closest(".vy-field").classList.remove("is-bad"); });
    });

    var again = $("#vyAgain");
    if (again) {
      again.addEventListener("click", function () {
        form.reset();
        form.classList.remove("is-sent");
        if (day) { var d = new Date(); d.setDate(d.getDate() + 1); day.value = d.toISOString().slice(0, 10); }
      });
    }
  }
})();
