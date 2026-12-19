/* Збирач сторінок «Віктор і Я».
   Шапка й підвал живуть тут в одному місці — правиш раз, їде на всі сторінки.
   Запуск:  node build.mjs   */
import { writeFileSync } from "node:fs";

const TEL_HUMAN = "+380 99 449 69 38";
const TEL_LINK  = "+380994496938";
const ADDRESS   = "вул. Грушевського, 5";
const CITY      = "Червоноград (Шептицький), 80109";
const HOURS     = "Вт – Нд, 12:00 – 22:00";
const INSTA     = "https://www.instagram.com/viktor_i_ya_restaurant/";
const MAP_LINK  = "https://www.openstreetmap.org/node/4285239789";

const NAV = [
  ["index.html",    "Головна"],
  ["menu.html",     "Меню"],
  ["gallery.html",  "Галерея"],
  ["events.html",   "Свята"],
  ["contacts.html", "Контакти"],
];

const head = (here, title, desc) => `<!DOCTYPE html>
<html lang="uk">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${desc}">
<meta name="theme-color" content="#0A1119">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Commissioner:wght@200;300;400;500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="css/style.css">
</head>
<body>

<div class="vy-progress" aria-hidden="true"></div>
<canvas id="vy-snow" aria-hidden="true"></canvas>

<header class="vy-head">
  <a class="vy-logo" href="index.html" aria-label="Віктор і Я — на головну">
    <b>Віктор <i>і</i> Я</b>
    <span>Ресторан • Караоке</span>
  </a>

  <nav class="vy-nav" id="vyNav">
${NAV.map(([href, name]) =>
  `    <a href="${href}"${href === here ? ' class="is-here" aria-current="page"' : ""}>${name}</a>`).join("\n")}
  </nav>

  <div class="vy-head-side">
    <a class="vy-btn vy-btn--neon" href="tel:${TEL_LINK}">Подзвонити</a>
    <button class="vy-burger" id="vyBurger" aria-label="Меню сайту" aria-expanded="false" aria-controls="vyNav">
      <span></span><span></span>
    </button>
  </div>
</header>
`;

const flake = `
<button class="vy-flake" id="vySnowBtn" aria-pressed="true" title="Вимкнути сніг">
  <span aria-hidden="true">❄</span>
  <span class="vy-sr">Сніг</span>
</button>`;

const foot = (endTitle, endText) => `
<section class="vy-end">
  <h2 class="vy-h1">${endTitle}</h2>
  <p class="vy-lead">${endText}</p>
  <a class="vy-btn" href="tel:${TEL_LINK}">${TEL_HUMAN}</a>
</section>

<footer class="vy-foot">
  <span>© Ресторан «Віктор і Я», ${ADDRESS}, ${CITY}</span>
  <div class="vy-socials">
    <a href="${INSTA}" target="_blank" rel="noopener">Instagram</a>
    <a href="tel:${TEL_LINK}">${TEL_HUMAN}</a>
    <a href="${MAP_LINK}" target="_blank" rel="noopener">Ми на карті</a>
  </div>
</footer>

<div class="vy-toast" id="vyToast" role="status" aria-live="polite"></div>
${flake}
<script src="js/app.js"></script>
</body>
</html>
`;

const light = `
<div class="vy-light" id="vyLight" role="dialog" aria-modal="true" aria-label="Перегляд знімка">
  <button class="vy-light-close" id="vyLightClose" aria-label="Закрити">✕</button>
  <button class="vy-light-nav vy-light-prev" id="vyLightPrev" aria-label="Попередній">‹</button>
  <button class="vy-light-nav vy-light-next" id="vyLightNext" aria-label="Наступний">›</button>
  <figure>
    <img id="vyLightImg" src="" alt="">
    <figcaption><span id="vyLightCap"></span><em id="vyLightKind"></em></figcaption>
  </figure>
</div>`;

/* ───────── знімки галереї ───────── */
const SHOTS = [
  ["fasad",            "Неон над входом",        "фасад",   "fasad"],
  ["vhid",             "Тераса біля входу",      "фасад",   "fasad"],
  ["zala-bankett",     "Велика зала",            "інтер'єр","interier"],
  ["zala-nakryta",     "Накритий стіл",          "інтер'єр","interier"],
  ["zala-oficiant",    "Зала перед гостями",     "інтер'єр","interier"],
  ["zala-yalynka",     "Святкова зала",          "інтер'єр","interier"],
  ["yalynka",          "Ялинка у залі",          "свята",   "svyata"],
  ["bankett-rozhevyi", "Бенкет у пудровому",     "бенкети", "bankett"],
  ["bankett-vesillya", "Весільне оформлення",    "бенкети", "bankett"],
  ["bankett-velykyi",  "Довгий стіл на гостей",  "бенкети", "bankett"],
  ["bankett-kulky",    "День народження",        "свята",   "svyata"],
  ["svyato-shary",     "Фотозона зі сферами",    "свята",   "svyata"],
  ["burata",           "Бурата з хамоном",       "страви",  "stravy"],
  ["dorado",           "Дорадо на дошці",        "страви",  "stravy"],
  ["vohon",            "Подача на вогні",        "страви",  "stravy"],
  ["brusketty",        "Брускети-асорті",        "страви",  "stravy"],
  ["podacha",          "Авторська подача",       "страви",  "stravy"],
  ["salat-tomaty",     "Салат із томатами",      "страви",  "stravy"],
  ["salat-hrinky",     "Салат із грінками",      "страви",  "stravy"],
  ["kanape",           "Канапе до фуршету",      "страви",  "stravy"],
  ["ustrytsi",         "Устриці з лимоном",      "страви",  "stravy"],
  ["stil",             "Стіл перед гостями",     "деталі",  "detali"],
  ["dytyache",         "Дитяча подача",          "діти",    "dity"],
  ["vedmedyk",         "Ведмедик на святі",      "діти",    "dity"],
  ["aperol",           "Аперитив",               "бар",     "bar"],
  ["mohito",           "Мохіто",                 "бар",     "bar"],
  ["vyno",             "Келих вина",             "бар",     "bar"],
  ["voda",             "Лід у келиху",           "бар",     "bar"],
  ["karaoke",          "Неон, під яким співають","караоке", "karaoke"],
  ["dekor",            "Деталі оформлення",      "деталі",  "detali"],
  ["kvity",            "Квіти у залі",           "деталі",  "detali"],
  ["podruhy",          "Зустріч за столом",      "деталі",  "detali"],
];

const tile = ([file, name, kind, tag]) => `
      <figure class="vy-tile" tabindex="0" role="button" data-vy-tag="${tag}"
              data-vy-name="${name}" data-vy-kind="${kind}" data-vy-full="assets/img/${file}.webp">
        <img src="assets/img/sq/${file}.webp" alt="${name}" loading="lazy" decoding="async" width="860" height="860">
        <figcaption class="vy-tile-cap"><b>${name}</b><span>${kind}</span></figcaption>
      </figure>`;

const GAL_FILTERS = [
  ["*", "Усе"], ["fasad", "Фасад"], ["interier", "Інтер'єр"], ["bankett", "Бенкети"],
  ["svyata", "Свята"], ["stravy", "Страви"], ["bar", "Бар"], ["dity", "Діти"],
  ["karaoke", "Караоке"], ["detali", "Деталі"],
];

const filters = (name, list) => `
    <div class="vy-filters" data-vy-filter="${name}">
${list.map(([tag, label], i) =>
  `      <button type="button" data-vy-pick="${tag}"${i === 0 ? ' class="is-on"' : ""}>${label}</button>`).join("\n")}
    </div>`;

/* ───────── страви ───────── */
const DISHES = [
  ["burata", "Салат з буратою та хамоном",
   "Подається з в'яленими помідорами, міксом зелені та помідорами чері, томленими у спеціальному соусі.", "салати", "salaty"],
  ["dorado", "Дорадо",
   "Ніжна всередині, з хрусткою скоринкою, ароматом лимона і трав. Тільки свіжі інгредієнти.", "гарячі страви", "haryachi"],
  ["vohon", "Подача на вогні",
   "Та сама шоу-подача: страву завершують просто перед вами, за столом.", "гарячі страви", "haryachi"],
  ["podacha", "Авторська подача",
   "Кухня подає страву так, що її хочеться спершу сфотографувати.", "гарячі страви", "haryachi"],
  ["brusketty", "Брускети-асорті",
   "Авокадо, хамон, лосось і паштет — чотири смаки на одній дошці.", "закуски", "zakusky"],
  ["ustrytsi", "Устриці",
   "Подаються на льоду з лимоном.", "закуски", "zakusky"],
  ["kanape", "Канапе до фуршету",
   "Маленькі закуски на шпажках — для вітального столу та фуршетів.", "закуски", "zakusky"],
  ["salat-tomaty", "Салат із томатами та сиром",
   "Свіжі томати, зелень і м'який сир під соусом.", "салати", "salaty"],
  ["salat-hrinky", "Салат із грінками",
   "Мікс зелені, овочі та хрусткі грінки.", "салати", "salaty"],
  ["mohito", "Мохіто",
   "Ковток літа у кожному келиху — м'ята, лайм, лід.", "бар", "bar"],
  ["aperol", "Аперитив",
   "Класичний аперитив із цитрусом — до початку вечері.", "бар", "bar"],
  ["vyno", "Келих вина",
   "Карта вин — до страв або просто до вечора.", "бар", "bar"],
];

const dish = ([file, name, text, kindName, tag]) => `
      <article class="vy-dish" data-vy-tag="${tag}">
        <div class="vy-dish-pic">
          <img src="assets/img/${file}.webp" alt="${name}" loading="lazy" decoding="async">
        </div>
        <div class="vy-dish-body">
          <h3 class="vy-h3">${name}</h3>
          <p>${text}</p>
          <div class="vy-dish-kind">${kindName}</div>
        </div>
      </article>`;

const DISH_FILTERS = [
  ["*", "Усе меню"], ["zakusky", "Закуски"], ["salaty", "Салати"],
  ["haryachi", "Гарячі страви"], ["bar", "Бар"],
];

/* ───────── бронь ───────── */
const bookForm = `
    <form class="vy-form" id="vyForm" novalidate>
      <div class="vy-field">
        <label for="vyName">Ім'я</label>
        <input id="vyName" name="name" type="text" required autocomplete="name" placeholder="Як до вас звертатись">
        <em>Напишіть, будь ласка, ім'я</em>
      </div>
      <div class="vy-field">
        <label for="vyPhone">Телефон</label>
        <input id="vyPhone" name="phone" type="tel" required autocomplete="tel" placeholder="+380 __ ___ __ __">
        <em>Потрібен номер для підтвердження</em>
      </div>
      <div class="vy-field">
        <label for="vyDate">Дата</label>
        <input id="vyDate" name="date" type="date" required>
        <em>Оберіть дату</em>
      </div>
      <div class="vy-field">
        <label for="vyTime">Час</label>
        <select id="vyTime" name="time">
${["12:00","13:00","14:00","15:00","16:00","17:00","18:00","19:00","20:00","21:00"]
  .map(t => `          <option${t === "19:00" ? " selected" : ""}>${t}</option>`).join("\n")}
        </select>
      </div>
      <div class="vy-field">
        <label for="vyGuests">Гостей</label>
        <select id="vyGuests" name="guests">
${[1,2,3,4,5,6,8,10,12,"15+"].map(g => `          <option${g === 2 ? " selected" : ""}>${g}</option>`).join("\n")}
        </select>
      </div>
      <div class="vy-field">
        <label for="vyReason">Привід</label>
        <select id="vyReason" name="reason">
          <option>Вечеря</option>
          <option>День народження</option>
          <option>Бенкет</option>
          <option>Бізнес-ланч</option>
          <option>Сімейні вихідні</option>
          <option>Караоке</option>
        </select>
      </div>
      <div class="vy-field vy-field--wide">
        <label for="vyNote">Побажання</label>
        <textarea id="vyNote" name="note" placeholder="Столик біля вікна, дитячий стільчик, торт — напишіть, що врахувати"></textarea>
      </div>
      <div class="vy-form-foot">
        <button class="vy-btn" type="submit">Надіслати заявку</button>
        <p>Форма нічого не надсилає: сторінка працює без сервера. Щоб забронювати напевно — зателефонуйте.</p>
      </div>
    </form>

    <div class="vy-done" id="vyDone">
      <h3 class="vy-h3">Заявку складено</h3>
      <p id="vyDoneLine"></p>
      <p>Але надіслати її нікуди: це локальний макет. Наберіть <a href="tel:${TEL_LINK}">${TEL_HUMAN}</a> — і столик ваш.</p>
      <button type="button" id="vyAgain">Скласти ще раз</button>
    </div>`;

export { head, foot, light, tile, SHOTS, GAL_FILTERS, filters, dish, DISHES, DISH_FILTERS,
         bookForm, TEL_HUMAN, TEL_LINK, ADDRESS, CITY, HOURS, INSTA, MAP_LINK };
