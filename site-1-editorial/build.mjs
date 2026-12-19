/* Збирає сторінки з частин у parts.mjs.  node build.mjs  */
import { writeFileSync } from "node:fs";
import * as P from "./parts.mjs";

const w = (file, html) => { writeFileSync(file, html, "utf8"); console.log("  " + file); };

/* Малий заголовок внутрішніх сторінок — без відео, щоб вантажилось швидко */
const topper = (pic, eyebrow, title, text) => `
<section class="vy-hero" style="min-height:min(62vh, 580px)">
  <div class="vy-hero-media">
    <img src="assets/img/${pic}.webp" alt="" aria-hidden="true" fetchpriority="high">
  </div>
  <div class="vy-hero-in">
    <p class="vy-eyebrow">${eyebrow}</p>
    <h1 class="vy-h1">${title}</h1>
    <p class="vy-hero-sub vy-lead">${text}</p>
  </div>
</section>`;

/* ══════════════════ ГОЛОВНА ══════════════════ */
w("index.html", P.head("index.html",
  "Віктор і Я — ресторан і караоке у Червонограді",
  "Сімейний ресторан «Віктор і Я»: авторське меню та шоу-подача, бенкетні зали, бізнес-ланчі, організація свят. вул. Грушевського, 5.") + `
<main>

<section class="vy-hero" id="top">
  <div class="vy-hero-media">
    <video data-vy-film muted loop playsinline autoplay preload="auto"
           poster="assets/img/poster-hero.webp" aria-hidden="true">
      <source src="assets/video/hero.mp4" type="video/mp4">
    </video>
  </div>

  <div class="vy-hero-in">
    <p class="vy-eyebrow">Сімейний ресторан • Червоноград</p>
    <h1 class="vy-display" data-vy-letters>Віктор <em>і</em> Я</h1>
    <p class="vy-hero-sub vy-lead">Неон над входом, велика зала під свято і кухня, яка подає страву як виставу.</p>

    <div class="vy-hero-acts">
      <a class="vy-btn" href="#bron">Забронювати стіл</a>
      <a class="vy-btn vy-btn--ghost" href="menu.html">Подивитись меню</a>
    </div>

    <div class="vy-hero-facts">
      <div><b>Вт – Нд</b><span>12:00 – 22:00</span></div>
      <div><b>Грушевського, 5</b><span>Червоноград</span></div>
      <div><b>Бенкетні зали</b><span>свята під ключ</span></div>
      <div><b>Караоке</b><span>до пізнього вечора</span></div>
    </div>
  </div>
</section>

<div class="vy-ticker" aria-hidden="true">
  <div class="vy-ticker-run">
    <b>Авторське меню</b><b>Шоу-подача</b><b>Бенкетні зали</b><b>Бізнес-ланчі</b><b>Організація свят</b><b>Караоке</b><b>Дитячі свята</b><b>Сімейні вихідні</b>
    <b>Авторське меню</b><b>Шоу-подача</b><b>Бенкетні зали</b><b>Бізнес-ланчі</b><b>Організація свят</b><b>Караоке</b><b>Дитячі свята</b><b>Сімейні вихідні</b>
  </div>
</div>

<section class="vy-sect vy-sect--light" id="pro">
  <div class="vy-wrap">
    <div class="vy-about">
      <div class="vy-rise">
        <p class="vy-eyebrow">Про заклад</p>
        <h2 class="vy-h2">Сімейний ресторан, у якому<br>святкують по-справжньому</h2>
        <div class="vy-about-text">
          <p>«Віктор і Я» стоїть на Грушевського під червоним неоном, який у Червонограді знають без адреси.</p>
          <p>Усередині — великі зали з люстрами й колонами: у буднє тут обідають, у вихідні накривають довгий стіл на все товариство. Весілля, хрестини, дні народження, корпоратив, дівич-вечір — зала перевдягається під привід.</p>
          <p>Кухня тримається авторського меню: дорадо з хрусткою скоринкою, бурата з хамоном, подача на вогні просто біля столу. Для дітей — своя подача й розваги, щоб батьки встигли повечеряти спокійно.</p>
        </div>
      </div>

      <div class="vy-collage vy-rise" style="--vy-delay:120ms">
        <figure><img src="assets/img/zala-bankett.webp" alt="Велика зала з люстрами" loading="lazy" decoding="async"></figure>
        <figure><img src="assets/img/sq/dorado.webp" alt="Дорадо на дерев'яній дошці" loading="lazy" decoding="async"></figure>
        <figure><img src="assets/img/sq/karaoke.webp" alt="Неоновий напис караоке" loading="lazy" decoding="async"></figure>
      </div>
    </div>

    <dl class="vy-facts vy-rise">
      <div class="vy-fact"><dt>Вт – Нд</dt><dd>12:00 – 22:00</dd></div>
      <div class="vy-fact"><dt>Зали</dt><dd>бенкетні, під свято</dd></div>
      <div class="vy-fact"><dt>Кухня</dt><dd>авторська, з шоу-подачею</dd></div>
      <div class="vy-fact"><dt>Будні</dt><dd>бізнес-ланчі</dd></div>
    </dl>
  </div>
</section>

<section class="vy-band">
  <video data-vy-film muted loop playsinline preload="none"
         poster="assets/img/poster-stravy.webp" aria-hidden="true">
    <source src="assets/video/stravy.mp4" type="video/mp4">
  </video>
  <div>
    <blockquote>Рівень смаку&nbsp;— <em>неосяжний</em></blockquote>
    <cite>так про заклад пишуть самі господарі</cite>
  </div>
</section>

<section class="vy-sect vy-sect--light" id="stravy">
  <div class="vy-wrap">
    <div class="vy-head-row vy-rise">
      <div>
        <p class="vy-eyebrow">Кухня</p>
        <h2 class="vy-h2">Кілька страв із меню</h2>
      </div>
      <a class="vy-btn vy-btn--dark" href="menu.html">Усе меню</a>
    </div>

    <div class="vy-menu vy-rise">
${P.DISHES.slice(0, 6).map(P.dish).join("\n")}
    </div>
  </div>
</section>

<section class="vy-sect vy-sect--dark" id="svyata">
  <div class="vy-wrap">
    <div class="vy-head-row vy-rise">
      <div>
        <p class="vy-eyebrow">Свята</p>
        <h2 class="vy-h2">Привід знайдеться</h2>
      </div>
      <a class="vy-btn vy-btn--ghost" href="events.html">Про бенкети</a>
    </div>

    <div class="vy-occ vy-rise">
      <article class="vy-occ-card">
        <img src="assets/img/bankett-vesillya.webp" alt="Зала у весільному оформленні" loading="lazy" decoding="async">
        <div><span>до 100+ гостей</span><h3 class="vy-h3">Весілля</h3>
          <p>Велика зала, оформлення, довгий стіл і кухня, яка встигає на всіх.</p></div>
      </article>
      <article class="vy-occ-card">
        <img src="assets/img/bankett-kulky.webp" alt="Стіл до дня народження з кульками" loading="lazy" decoding="async">
        <div><span>будь-який вік</span><h3 class="vy-h3">День народження</h3>
          <p>Від тихої вечері вдвох до зали з кульками, тортом і караоке.</p></div>
      </article>
      <article class="vy-occ-card">
        <img src="assets/img/bankett-rozhevyi.webp" alt="Зала у пудровому оформленні" loading="lazy" decoding="async">
        <div><span>дівич-вечір</span><h3 class="vy-h3">Дівич-бранч</h3>
          <p>Пудрове оформлення, фуршет, фотозона — і цілий вечір тільки свої.</p></div>
      </article>
      <article class="vy-occ-card">
        <img src="assets/img/vedmedyk.webp" alt="Ведмедик на дитячому святі" loading="lazy" decoding="async">
        <div><span>для найменших</span><h3 class="vy-h3">Дитяче свято</h3>
          <p>Своя подача, аніматор і простір, де дітям можна бути дітьми.</p></div>
      </article>
    </div>
  </div>
</section>

<section class="vy-sect vy-sect--deep" id="galereya" data-vy-group="gal">
  <div class="vy-wrap">
    <div class="vy-head-row vy-rise">
      <div>
        <p class="vy-eyebrow">Галерея</p>
        <h2 class="vy-h2">Як у нас виглядає вечір</h2>
      </div>
      <a class="vy-btn vy-btn--ghost" href="gallery.html">Уся галерея</a>
    </div>

    <div class="vy-grid vy-rise">
${["fasad","zala-bankett","bankett-vesillya","dorado","karaoke","yalynka","vohon","podruhy"]
  .map(k => P.tile(P.SHOTS.find(s => s[0] === k))).join("\n")}
    </div>
  </div>
</section>

<section class="vy-sect vy-sect--dark" id="bron">
  <div class="vy-wrap">
    <div class="vy-head-row vy-rise">
      <div>
        <p class="vy-eyebrow">Бронювання</p>
        <h2 class="vy-h2">Залишити столик за собою</h2>
      </div>
      <a class="vy-btn vy-btn--neon" href="tel:${P.TEL_LINK}">${P.TEL_HUMAN}</a>
    </div>
    <div class="vy-rise">
${P.bookForm}
    </div>
  </div>
</section>

</main>
${P.light}
` + P.foot("До зустрічі у «Вікторі і Я»", "Подзвоніть — підкажемо вільний час і допоможемо з приводом."));

/* ══════════════════ МЕНЮ ══════════════════ */
w("menu.html", P.head("menu.html",
  "Меню — ресторан «Віктор і Я»",
  "Авторське меню ресторану «Віктор і Я»: закуски, салати, гарячі страви, бар. Шоу-подача просто біля столу.") +
topper("burata", "Кухня", "Меню",
  "Авторські страви, шоу-подача і бар. Нижче — те, що ресторан показує сам: справжні страви з його кухні.") + `
<main>

<section class="vy-sect vy-sect--light" data-vy-group="dish">
  <div class="vy-wrap">
    <div class="vy-head-row vy-rise">
      <div>
        <p class="vy-eyebrow">Що подаємо</p>
        <h2 class="vy-h2">Обирайте категорію</h2>
      </div>
${P.filters("dish", P.DISH_FILTERS)}
    </div>

    <div class="vy-menu vy-rise">
${P.DISHES.map(P.dish).join("\n")}
    </div>

    <div class="vy-note vy-rise">
      <b>Ціни й повний перелік</b>
      <span>— за телефоном <a href="tel:${P.TEL_LINK}">${P.TEL_HUMAN}</a> або в закладі. Тут показано частину меню, яку ресторан публікує сам.</span>
    </div>
  </div>
</section>

<section class="vy-band">
  <video data-vy-film muted loop playsinline preload="none"
         poster="assets/img/poster-kuhnya.webp" aria-hidden="true">
    <source src="assets/video/kuhnya.mp4" type="video/mp4">
  </video>
  <div>
    <blockquote>Страва виходить<br><em>просто зі сковороди</em></blockquote>
    <cite>кухня «Віктор і Я»</cite>
  </div>
</section>

<section class="vy-sect vy-sect--dark">
  <div class="vy-wrap">
    <div class="vy-head-row vy-rise">
      <div>
        <p class="vy-eyebrow">Будні</p>
        <h2 class="vy-h2">Бізнес-ланч</h2>
      </div>
    </div>
    <div class="vy-about vy-rise">
      <div>
        <div class="vy-about-text">
          <p style="color:var(--vy-cream)">У будні ресторан накриває бізнес-ланчі — швидко, без очікування й за окремим меню дня.</p>
          <p style="color:var(--vy-mute-dark)">Склад і ціну дня підкажуть за телефоном: меню змінюється.</p>
        </div>
        <a class="vy-btn vy-btn--neon" href="tel:${P.TEL_LINK}" style="margin-top:22px">Дізнатись меню дня</a>
      </div>
      <div class="vy-collage">
        <figure><img src="assets/img/zala-oficiant.webp" alt="Зала перед гостями" loading="lazy" decoding="async"></figure>
        <figure><img src="assets/img/sq/salat-hrinky.webp" alt="Салат із грінками" loading="lazy" decoding="async"></figure>
        <figure><img src="assets/img/sq/podacha.webp" alt="Авторська подача" loading="lazy" decoding="async"></figure>
      </div>
    </div>
  </div>
</section>

</main>
` + P.foot("Столик на вечерю", "Подзвоніть — підкажемо, що сьогодні найкраще вдалося кухні."));

/* ══════════════════ ГАЛЕРЕЯ ══════════════════ */
w("gallery.html", P.head("gallery.html",
  "Галерея — ресторан «Віктор і Я»",
  "Фасад, зали, бенкети, страви й деталі ресторану «Віктор і Я» у Червонограді.") +
topper("zala-bankett", "Знімки", "Галерея",
  "Фасад під неоном, зали, накриті столи, страви та свята — усе знято в самому закладі.") + `
<main>

<section class="vy-sect vy-sect--deep" data-vy-group="gal">
  <div class="vy-wrap">
    <div class="vy-head-row vy-rise">
      <div>
        <p class="vy-eyebrow">${P.SHOTS.length} знімків</p>
        <h2 class="vy-h2">Оберіть, що подивитись</h2>
      </div>
${P.filters("gal", P.GAL_FILTERS)}
    </div>

    <div class="vy-grid vy-rise">
${P.SHOTS.map(P.tile).join("\n")}
    </div>
  </div>
</section>

<section class="vy-sect vy-sect--dark">
  <div class="vy-wrap">
    <div class="vy-head-row vy-rise">
      <div>
        <p class="vy-eyebrow">Відео</p>
        <h2 class="vy-h2">Вечір у русі</h2>
      </div>
    </div>
    <div class="vy-reels vy-rise">
      <figure class="vy-reel">
        <video data-vy-film muted loop playsinline preload="none" poster="assets/img/poster-hero.webp">
          <source src="assets/video/hero.mp4" type="video/mp4">
        </video>
        <figcaption><b>Від входу до зали</b><span>фасад • зала</span></figcaption>
      </figure>
      <figure class="vy-reel">
        <video data-vy-film muted loop playsinline preload="none" poster="assets/img/poster-stravy.webp">
          <source src="assets/video/stravy.mp4" type="video/mp4">
        </video>
        <figcaption><b>Накритий стіл</b><span>страви</span></figcaption>
      </figure>
      <figure class="vy-reel">
        <video data-vy-film muted loop playsinline preload="none" poster="assets/img/poster-zala.webp">
          <source src="assets/video/zala.mp4" type="video/mp4">
        </video>
        <figcaption><b>Зала перед гостями</b><span>інтер'єр</span></figcaption>
      </figure>
      <figure class="vy-reel">
        <video data-vy-film muted loop playsinline preload="none" poster="assets/img/poster-kuhnya.webp">
          <source src="assets/video/kuhnya.mp4" type="video/mp4">
        </video>
        <figcaption><b>Просто зі сковороди</b><span>кухня</span></figcaption>
      </figure>
    </div>
  </div>
</section>

</main>
${P.light}
` + P.foot("Хочете так само у себе на святі?", "Зала, оформлення й кухня — за один дзвінок."));

/* ══════════════════ СВЯТА ══════════════════ */
w("events.html", P.head("events.html",
  "Свята й бенкети — ресторан «Віктор і Я»",
  "Весілля, дні народження, дівич-вечори, дитячі свята й корпоративи у бенкетних залах ресторану «Віктор і Я».") +
topper("bankett-rozhevyi", "Бенкети", "Свята під ключ",
  "Зала перевдягається під привід: від тихої сімейної вечері до весілля на все товариство.") + `
<main>

<section class="vy-sect vy-sect--light">
  <div class="vy-wrap">
    <div class="vy-head-row vy-rise">
      <div>
        <p class="vy-eyebrow">Приводи</p>
        <h2 class="vy-h2">З чим до нас приходять</h2>
      </div>
      <a class="vy-btn vy-btn--dark" href="tel:${P.TEL_LINK}">Обговорити свято</a>
    </div>

    <div class="vy-occ vy-rise">
      <article class="vy-occ-card">
        <img src="assets/img/bankett-vesillya.webp" alt="Весільне оформлення зали" loading="lazy" decoding="async">
        <div><span>велика зала</span><h3 class="vy-h3">Весілля</h3>
          <p>Оформлення, довгий стіл, кухня на все товариство і місце для танців.</p></div>
      </article>
      <article class="vy-occ-card">
        <img src="assets/img/bankett-velykyi.webp" alt="Довгий накритий стіл" loading="lazy" decoding="async">
        <div><span>корпоратив</span><h3 class="vy-h3">Колективом</h3>
          <p>Накриємо стіл на відділ чи на всю компанію — з караоке під кінець вечора.</p></div>
      </article>
      <article class="vy-occ-card">
        <img src="assets/img/bankett-kulky.webp" alt="Стіл до дня народження" loading="lazy" decoding="async">
        <div><span>будь-який вік</span><h3 class="vy-h3">День народження</h3>
          <p>Кульки, торт, своя музика — від дитячого ранку до дорослого вечора.</p></div>
      </article>
      <article class="vy-occ-card">
        <img src="assets/img/svyato-shary.webp" alt="Фотозона зі сферами" loading="lazy" decoding="async">
        <div><span>дівич-бранч</span><h3 class="vy-h3">Дівич-вечір</h3>
          <p>Пудрове оформлення, фуршет і фотозона, біля якої затримуються всі.</p></div>
      </article>
      <article class="vy-occ-card">
        <img src="assets/img/vedmedyk.webp" alt="Ведмедик на дитячому святі" loading="lazy" decoding="async">
        <div><span>для дітей</span><h3 class="vy-h3">Дитяче свято</h3>
          <p>Дитяча подача, розваги й простір, де можна галасувати.</p></div>
      </article>
      <article class="vy-occ-card">
        <img src="assets/img/yalynka.webp" alt="Ялинка у залі" loading="lazy" decoding="async">
        <div><span>грудень – січень</span><h3 class="vy-h3">Новий рік</h3>
          <p>Зала під гірляндами, ялинка і святкове меню — місця розбирають заздалегідь.</p></div>
      </article>
    </div>
  </div>
</section>

<section class="vy-band">
  <video data-vy-film muted loop playsinline preload="none"
         poster="assets/img/poster-zala.webp" aria-hidden="true">
    <source src="assets/video/zala.mp4" type="video/mp4">
  </video>
  <div>
    <blockquote>Зала, яку<br><em>перевдягають</em> під вас</blockquote>
    <cite>оформлення бере на себе заклад</cite>
  </div>
</section>

<section class="vy-sect vy-sect--deep" data-vy-group="gal">
  <div class="vy-wrap">
    <div class="vy-head-row vy-rise">
      <div>
        <p class="vy-eyebrow">Як це виглядало</p>
        <h2 class="vy-h2">Свята, що вже відбулись</h2>
      </div>
    </div>
    <div class="vy-grid vy-rise">
${["bankett-rozhevyi","bankett-vesillya","bankett-velykyi","bankett-kulky","svyato-shary","yalynka","zala-yalynka","dekor","kvity","stil","dytyache","vedmedyk"]
  .map(k => P.tile(P.SHOTS.find(s => s[0] === k))).join("\n")}
    </div>
  </div>
</section>

<section class="vy-sect vy-sect--dark" id="bron">
  <div class="vy-wrap">
    <div class="vy-head-row vy-rise">
      <div>
        <p class="vy-eyebrow">Заявка</p>
        <h2 class="vy-h2">Розкажіть про свято</h2>
      </div>
      <a class="vy-btn vy-btn--neon" href="tel:${P.TEL_LINK}">${P.TEL_HUMAN}</a>
    </div>
    <div class="vy-rise">
${P.bookForm}
    </div>
  </div>
</section>

</main>
${P.light}
` + P.foot("Дата вільна?", "Наберіть — перевіримо залу на ваш день."));

/* ══════════════════ КОНТАКТИ ══════════════════ */
w("contacts.html", P.head("contacts.html",
  "Контакти — ресторан «Віктор і Я»",
  "вул. Грушевського, 5, Червоноград. Телефон +380 99 449 69 38. Вт–Нд, 12:00–22:00.") +
topper("vhid", "Де нас шукати", "Контакти",
  "Під червоним неоном на Грушевського. Подзвоніть заздалегідь — особливо у вихідні.") + `
<main>

<section class="vy-sect vy-sect--light">
  <div class="vy-wrap">
    <dl class="vy-contact vy-rise">
      <div>
        <dt>Адреса</dt>
        <dd>${P.ADDRESS}<small>${P.CITY}</small></dd>
      </div>
      <div>
        <dt>Телефон</dt>
        <dd><a href="tel:${P.TEL_LINK}">${P.TEL_HUMAN}</a><small>бронювання і питання по бенкетах</small></dd>
      </div>
      <div>
        <dt>Години</dt>
        <dd>12:00 – 22:00<small>вівторок – неділя, понеділок вихідний</small></dd>
      </div>
      <div>
        <dt>Instagram</dt>
        <dd><a href="${P.INSTA}" target="_blank" rel="noopener">@viktor_i_ya_restaurant</a><small>свіжі страви й свята</small></dd>
      </div>
    </dl>

    <div class="vy-map vy-rise">
      <iframe title="Ресторан «Віктор і Я» на карті" loading="lazy"
        src="https://www.openstreetmap.org/export/embed.html?bbox=24.2308%2C50.3876%2C24.2429%2C50.3933&layer=mapnik&marker=50.3904258%2C24.2368466"></iframe>
    </div>
    <p class="vy-note vy-rise">
      <b>Відкрити в картах</b>
      <span>— <a href="${P.MAP_LINK}" target="_blank" rel="noopener">OpenStreetMap</a>, точка стоїть на самому закладі.</span>
    </p>
  </div>
</section>

<section class="vy-sect vy-sect--dark" id="bron">
  <div class="vy-wrap">
    <div class="vy-head-row vy-rise">
      <div>
        <p class="vy-eyebrow">Бронювання</p>
        <h2 class="vy-h2">Столик на ваш вечір</h2>
      </div>
      <a class="vy-btn vy-btn--neon" href="tel:${P.TEL_LINK}">${P.TEL_HUMAN}</a>
    </div>
    <div class="vy-rise">
${P.bookForm}
    </div>
  </div>
</section>

</main>
` + P.foot("Чекаємо на вас", "Вт – Нд, з 12:00 до 22:00, вул. Грушевського, 5."));

console.log("\nГотово.");
