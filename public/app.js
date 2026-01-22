// ===============================
// Skara Bar Merci — app.js (clean)
// ===============================

// ===== MENU DATA (EUR only, 3 languages) =====
const MENU_DATA = [
  {
    id: "salads",
    title: { ru: "🥗 Салаты", en: "🥗 Salads", bg: "🥗 Салати" },
    items: [
      { id: "shopska", name: { ru: "Шопский салат", en: "Shopska salad", bg: "Шопска салата" }, desc: { ru: "Порция 350 г", en: "350 g", bg: "Порция 350 г" }, price: 8.0 },
      { id: "cabbage_carrot", name: { ru: "Салат капуста с морковью", en: "Cabbage & carrot salad", bg: "Салата зеле и моркови" }, desc: { ru: "Порция 300 г", en: "300 g", bg: "Порция 300 г" }, price: 5.0 },
    ],
  },
  {
    id: "mains",
    title: { ru: "🍗 Основные блюда", en: "🍗 Main dishes", bg: "🍗 Основни ястия" },
    items: [
      { id: "chicken_kebab", name: { ru: "Куриный шашлык", en: "Chicken kebab", bg: "Пилешки шашлик" }, desc: { ru: "Порция 400 г", en: "400 g", bg: "Порция 400 г" }, price: 12.5 },
      { id: "pork_kebab", name: { ru: "Свиной шашлык", en: "Pork kebab", bg: "Свински шашлик" }, desc: { ru: "Порция 400 г", en: "400 g", bg: "Порция 400 г" }, price: 12.5 },
      { id: "wings", name: { ru: "Куриные крылышки", en: "Chicken wings", bg: "Пилешки крилца" }, desc: { ru: "Порция 350 г", en: "350 g", bg: "Порция 350 г" }, price: 8.0 },
      { id: "fries_sirene", name: { ru: "Жареный картофель с брынзой", en: "Fried potatoes with sirene", bg: "Пържени картофи със сирене" }, desc: { ru: "Порция 300 г", en: "300 g", bg: "Порция 300 г" }, price: 7.0 },
      { id: "fries", name: { ru: "Жареный картофель", en: "Fried potatoes", bg: "Пържени картофи" }, desc: { ru: "Порция 300 г", en: "300 g", bg: "Порция 300 г" }, price: 5.5 },
      { id: "tortilla", name: { ru: "Тортилья", en: "Tortilla", bg: "Тортила" }, desc: { ru: "Порция", en: "Portion", bg: "Порция" }, price: 8.0 },
    ],
  },
  {
    id: "fish",
    title: { ru: "🐟 Рыба", en: "🐟 Fish", bg: "🐟 Риба" },
    items: [
      { id: "mackerel", name: { ru: "Скумбрия", en: "Mackerel", bg: "Скумрия" }, desc: { ru: "Порция 200 г", en: "200 g", bg: "Порция 200 г" }, price: 4.2 },
    ],
  },
  {
    id: "soups",
    title: { ru: "🥣 Супы", en: "🥣 Soups", bg: "🥣 Супи" },
    items: [
      { id: "borscht", name: { ru: "Борщ", en: "Borscht", bg: "Борш" }, desc: { ru: "Порция", en: "Portion", bg: "Порция" }, price: 6.0 },
      { id: "meatball_soup", name: { ru: "Суп с фрикадельками", en: "Meatball soup", bg: "Супа с кюфтенца" }, desc: { ru: "Порция", en: "Portion", bg: "Порция" }, price: 3.5 },
    ],
  },
  {
    id: "bread",
    title: { ru: "🥖 Хлеб", en: "🥖 Bread", bg: "🥖 Хляб" },
    items: [
      { id: "croatian_pita", name: { ru: "Хорватская пита", en: "Croatian pita", bg: "Хърватска пита" }, desc: { ru: "1 шт.", en: "1 pc", bg: "1 бр." }, price: 1.6 },
    ],
  },
  {
    id: "sauces",
    title: { ru: "🥫 Соусы", en: "🥫 Sauces", bg: "🥫 Сосове" },
    items: [
      { id: "house_sauce", name: { ru: "Фирменный соус", en: "House sauce", bg: "Фирмен сос" }, desc: { ru: "Порция", en: "Portion", bg: "Порция" }, price: 1.6 },
      { id: "ketchup", name: { ru: "Кетчуп", en: "Ketchup", bg: "Кетчуп" }, desc: { ru: "Порция", en: "Portion", bg: "Порция" }, price: 1.6 },
      { id: "mustard", name: { ru: "Горчица", en: "Mustard", bg: "Горчица" }, desc: { ru: "Порция", en: "Portion", bg: "Порция" }, price: 1.6 },
    ],
  },
  {
    id: "soft",
    title: { ru: "🥤 Безалкогольные напитки", en: "🥤 Soft drinks", bg: "🥤 Безалкохолни" },
    items: [
      { id: "cola_033", name: { ru: "Coca-Cola", en: "Coca-Cola", bg: "Coca-Cola" }, desc: { ru: "330 мл", en: "330 ml", bg: "330 мл" }, price: 2.5 },
      { id: "sprite_033", name: { ru: "Sprite", en: "Sprite", bg: "Sprite" }, desc: { ru: "330 мл", en: "330 ml", bg: "330 мл" }, price: 2.5 },
      { id: "fanta_033", name: { ru: "Fanta", en: "Fanta", bg: "Fanta" }, desc: { ru: "330 мл", en: "330 ml", bg: "330 мл" }, price: 2.5 },
      { id: "redbull_033", name: { ru: "Red Bull", en: "Red Bull", bg: "Red Bull" }, desc: { ru: "330 мл", en: "330 ml", bg: "330 мл" }, price: 4.0 },
      { id: "borjomi_05", name: { ru: "Боржоми", en: "Borjomi", bg: "Borjomi" }, desc: { ru: "500 мл", en: "500 ml", bg: "500 мл" }, price: 3.5 },
      { id: "devin_sparkling_05", name: { ru: "Газированная вода Devin", en: "Devin sparkling water", bg: "Газирана вода Devin" }, desc: { ru: "500 мл", en: "500 ml", bg: "500 мл" }, price: 2.05 },
      { id: "devin_still_05", name: { ru: "Негазированная вода Devin", en: "Devin still water", bg: "Негазирана вода Devin" }, desc: { ru: "500 мл", en: "500 ml", bg: "500 мл" }, price: 2.05 },
      { id: "nestea_05", name: { ru: "Холодный чай Nestea", en: "Nestea iced tea", bg: "Студен чай Nestea" }, desc: { ru: "500 мл", en: "500 ml", bg: "500 мл" }, price: 2.6 },
    ],
  },
  {
    id: "beer",
    title: { ru: "🍺 Пиво", en: "🍺 Beer", bg: "🍺 Бира" },
    items: [
      { id: "benedikter_weissbier_05", name: { ru: "Benedikter Weissbier", en: "Benedikter Weissbier", bg: "Benedikter Weissbier" }, desc: { ru: "500 мл", en: "500 ml", bg: "500 мл" }, price: 3.5 },
      { id: "benedikter_hell_05", name: { ru: "Benedikter Hell", en: "Benedikter Hell", bg: "Benedikter Hell" }, desc: { ru: "500 мл", en: "500 ml", bg: "500 мл" }, price: 3.5 },
      { id: "zagorka_05", name: { ru: "Загорка", en: "Zagorka", bg: "Загорка" }, desc: { ru: "500 мл", en: "500 ml", bg: "500 мл" }, price: 2.5 },
      { id: "heineken_033", name: { ru: "Heineken", en: "Heineken", bg: "Heineken" }, desc: { ru: "330 мл", en: "330 ml", bg: "330 мл" }, price: 3.5 },
      { id: "bitburger_05", name: { ru: "Bitburger", en: "Bitburger", bg: "Bitburger" }, desc: { ru: "500 мл", en: "500 ml", bg: "500 мл" }, price: 3.5 },
      { id: "corona_extra_0355", name: { ru: "Corona Extra", en: "Corona Extra", bg: "Corona Extra" }, desc: { ru: "355 мл", en: "355 ml", bg: "355 мл" }, price: 3.5 },
      { id: "staropramen_05", name: { ru: "Staropramen", en: "Staropramen", bg: "Staropramen" }, desc: { ru: "500 мл", en: "500 ml", bg: "500 мл" }, price: 2.5 },
    ],
  },
  {
    id: "wine",
    title: { ru: "🍷 Вино", en: "🍷 Wine", bg: "🍷 Вино" },
    items: [
      { id: "jp_chenet_red_2023", name: { ru: "Красное вино JP. CHENET 2023", en: "JP. CHENET Red Wine 2023", bg: "Червено вино JP. CHENET 2023" }, desc: { ru: "750 мл", en: "750 ml", bg: "750 мл" }, price: 30.0 },
      { id: "pinot_grigio_white", name: { ru: "Белое вино Pinot Grigio Italy", en: "Pinot Grigio (Italy)", bg: "Бяло вино Pinot Grigio (Италия)" }, desc: { ru: "750 мл", en: "750 ml", bg: "750 мл" }, price: 30.0 },
      { id: "pinot_grigio_rose", name: { ru: "Розе Pinot Grigio Rosé", en: "Pinot Grigio Rosé", bg: "Розе Pinot Grigio Rosé" }, desc: { ru: "750 мл", en: "750 ml", bg: "750 мл" }, price: 30.0 },
      { id: "mionetto_prosecco", name: { ru: "Шампанское Mionetto Prosecco", en: "Mionetto Prosecco", bg: "Просеко Mionetto" }, desc: { ru: "750 мл", en: "750 ml", bg: "750 мл" }, price: 26.0 },
      { id: "mont_royal", name: { ru: "Шампанское Mont Royal", en: "Mont Royal", bg: "Mont Royal" }, desc: { ru: "750 мл", en: "750 ml", bg: "750 мл" }, price: 13.0 },
    ],
  },
  {
    id: "vodka",
    title: { ru: "🍸 Водка", en: "🍸 Vodka", bg: "🍸 Водка" },
    items: [
      { id: "poltava_vodka_07", name: { ru: "Полтава", en: "Poltava", bg: "Полтава" }, desc: { ru: "700 мл", en: "700 ml", bg: "700 мл" }, price: 35.0 },
      { id: "zernovaya_vodka_05", name: { ru: "Зерновая", en: "Zernovaya", bg: "Зърнена" }, desc: { ru: "500 мл", en: "500 ml", bg: "500 мл" }, price: 25.0 },
      { id: "ukrainian_platinum_07", name: { ru: "Водка Украинская Платинум", en: "Ukrainian Vodka Platinum", bg: "Украинска водка Platinum" }, desc: { ru: "700 мл", en: "700 ml", bg: "700 мл" }, price: 35.0 },
      { id: "ukrainian_silver_07", name: { ru: "Водка Украинская Сильвер", en: "Ukrainian Vodka Silver", bg: "Украинска водка Silver" }, desc: { ru: "700 мл", en: "700 ml", bg: "700 мл" }, price: 35.0 },
      { id: "amber_soul_07", name: { ru: "Amber Soul", en: "Amber Soul", bg: "Amber Soul" }, desc: { ru: "700 мл — янтарная настойка", en: "700 ml — amber tincture", bg: "700 мл — кехлибарена настойка" }, price: 49.0 },
    ],
  },
  {
    id: "whisky",
    title: { ru: "🥃 Виски", en: "🥃 Whisky", bg: "🥃 Уиски" },
    items: [
      { id: "jack_daniels_1l", name: { ru: "Jack Daniel’s", en: "Jack Daniel’s", bg: "Jack Daniel’s" }, desc: { ru: "1000 мл", en: "1000 ml", bg: "1000 мл" }, price: 100.0 },
      { id: "ballantines_1l", name: { ru: "Ballantine's", en: "Ballantine's", bg: "Ballantine's" }, desc: { ru: "1000 мл", en: "1000 ml", bg: "1000 мл" }, price: 80.0 },
      { id: "jw_red_label_1l", name: { ru: "JOHNNIE WALKER RED LABEL", en: "Johnnie Walker Red Label", bg: "Johnnie Walker Red Label" }, desc: { ru: "1000 мл", en: "1000 ml", bg: "1000 мл" }, price: 80.0 },
      { id: "jameson_1l", name: { ru: "Jameson", en: "Jameson", bg: "Jameson" }, desc: { ru: "1000 мл", en: "1000 ml", bg: "1000 мл" }, price: 100.0 },
      { id: "bushmills_1l", name: { ru: "Bushmills", en: "Bushmills", bg: "Bushmills" }, desc: { ru: "1000 мл", en: "1000 ml", bg: "1000 мл" }, price: 80.0 },
      { id: "tullamore_dew_1l", name: { ru: "Tullamore D.E.W.", en: "Tullamore D.E.W.", bg: "Tullamore D.E.W." }, desc: { ru: "1000 мл", en: "1000 ml", bg: "1000 мл" }, price: 90.0 },
    ],
  },
  {
    id: "rum",
    title: { ru: "🏴‍☠️ Ром", en: "🏴‍☠️ Rum", bg: "🏴‍☠️ Ром" },
    items: [
      { id: "captain_morgan_spiced_gold_1l", name: { ru: "Capitan Morgan Spised Gold", en: "Captain Morgan Spiced Gold", bg: "Captain Morgan Spiced Gold" }, desc: { ru: "1000 мл", en: "1000 ml", bg: "1000 мл" }, price: 80.0 },
      { id: "bacardi_black_1l", name: { ru: "Bacardi Black Rum", en: "Bacardi Black Rum", bg: "Bacardi Black Rum" }, desc: { ru: "1000 мл", en: "1000 ml", bg: "1000 мл" }, price: 80.0 },
      { id: "bacardi_white_1l", name: { ru: "Bacardi White Rum", en: "Bacardi White Rum", bg: "Bacardi White Rum" }, desc: { ru: "1000 мл", en: "1000 ml", bg: "1000 мл" }, price: 80.0 },
    ],
  },
  {
    id: "liqueur",
    title: { ru: "🍹 Ликер", en: "🍹 Liqueur", bg: "🍹 Ликьор" },
    items: [
      { id: "jagermeister_1l", name: { ru: "Jagermeister", en: "Jägermeister", bg: "Jägermeister" }, desc: { ru: "1000 мл", en: "1000 ml", bg: "1000 мл" }, price: 100.0 },
      { id: "baileys_1l", name: { ru: "Baileys", en: "Baileys", bg: "Baileys" }, desc: { ru: "1000 мл", en: "1000 ml", bg: "1000 мл" }, price: 90.0 },
    ],
  },
  {
    id: "martini",
    title: { ru: "🍸 Мартини", en: "🍸 Martini", bg: "🍸 Мартини" },
    items: [
      { id: "martini_bianco_1l", name: { ru: "Martini Bianco", en: "Martini Bianco", bg: "Martini Bianco" }, desc: { ru: "1000 мл", en: "1000 ml", bg: "1000 мл" }, price: 64.0 },
    ],
  },
  {
    id: "brandy",
    title: { ru: "🥃 Бренди", en: "🥃 Brandy", bg: "🥃 Бренди" },
    items: [
      { id: "metaxa_1l", name: { ru: "Metaxa", en: "Metaxa", bg: "Metaxa" }, desc: { ru: "1000 мл", en: "1000 ml", bg: "1000 мл" }, price: 80.0 },
    ],
  },
];

// ===== Helpers =====
function formatEUR(value) {
  const n = Number(value) || 0;
  return `${n.toFixed(2)} €`;
}

function safeText(s) {
  return String(s ?? "").replace(/[<>]/g, "");
}

function findItemById(id) {
  for (const cat of MENU_DATA) {
    const it = cat.items.find((x) => x.id === id);
    if (it) return it;
  }
  return null;
}
// ===== Toast helper =====
let toastTimer = null;

function showToast(title, subtitle = "", ms = 1200) {
  // Debug: you can keep this; remove later if you want
  console.log("🔥 TOAST:", title, subtitle);

  let el = document.getElementById("toast");
  if (!el) {
    el = document.createElement("div");
    el.id = "toast";
    document.body.appendChild(el);
  }

  // Make sure it always has the right class + is not hidden
  el.classList.add("toast");
  el.hidden = false;
  el.style.display = "block";
  el.setAttribute("role", "status");
  el.setAttribute("aria-live", "polite");

  el.innerHTML = subtitle
    ? `<div class="toast__title">${title}</div><div class="toast__subtitle">${subtitle}</div>`
    : `<div class="toast__title">${title}</div>`;

  // Restart animation every time
  el.classList.remove("is-show");
  void el.offsetHeight; // force reflow
  el.classList.add("is-show");

  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.classList.remove("is-show");
  }, Math.max(800, Number(ms) || 1200));
}
// ===== i18n dictionary (site UI) =====
const i18n = {
  ru: {
    brand_accent: "Мерси",
    nav_menu: "Меню",
    nav_delivery: "Доставка",
    nav_reserve: "Бронь",
    nav_contacts: "Контакты",
    hero_badge: "Солнечный берег, Болгария",
    hero_title: "Скара Бар Мерси",
    hero_subtitle: "Шашлык на углях, вкус которого запоминается навсегда.",
    hero_cta_reserve: "Забронировать стол",
    hero_cta_order: "Заказать доставку",
    hero_hours_label: "Часы:",
    hero_hours_value: "12:00–21:00",
    features_title: "Почему выбирают нас",
    features_subtitle: "Вкус, атмосфера и бар — в одном месте.",
    f1_title: "🔥 Шашлык на углях",
    f1_text: "Сочное мясо, ароматный гриль и подача по-домашнему.",
    f2_title: "🥣 Настоящий борщ",
    f2_text: "Тот самый вкус — насыщенный, тёплый, знакомый с детства.",
    f3_title: "🍸 Коктейли и шоты",
    f3_text: "Классика и авторские миксы, крепкий алкоголь и разливное пиво.",
    delivery_title: "Доставка",
    delivery_subtitle: "Доставка и самовывоз доступны каждый день.",
    del_1_title: "🚗 Доставка",
    del_1_text: "По району и ближайшим улицам — быстро и аккуратно.",
    del_2_title: "🛍 Самовывоз",
    del_2_text: "Заберите заказ в заведении без ожидания.",
    del_3_title: "✅ Как заказать",
    del_3_text: "Нажмите “Заказать доставку” или напишите в мессенджер.",
    reserve_title: "Бронирование",
    reserve_subtitle: "Бронируйте как удобно: Instagram, телефон или Telegram.",
    phone_title: "Телефон",
    tg_text: "Написать в Telegram",
    contacts_title: "Контакты",
    contacts_subtitle: "Мы рядом — заходите на шашлык и коктейли.",
    addr_title: "📍 Адрес",
    addr_text: "Солнечный берег, Болгария",
    hours_title: "⏰ Часы",
    hours_text: "Ежедневно 12:00–21:00",
    note_title: "✨ Совет",
    note_text: "Вечером лучше бронировать заранее.",
menu_title: "Меню",
menu_subtitle: "Выберите блюда и добавьте в корзину.",
    // cart UI
    cart_btn: "Корзина",
    cart_title: "Корзина",
    cart_total: "Итого",
    cart_empty: "Корзина пуста. Добавьте блюда из меню.",
    btn_checkout: "Оформить заказ",

    form_phone: "Телефон",
    form_address: "Адрес",
    form_comment: "Комментарий",

    receive_title: "Получение",
    receive_delivery: "Доставка",
    receive_pickup: "Самовывоз",

    pay_title: "Оплата",
    pay_cash: "Наличные",
    pay_card: "Картой (терминал)",
btn_continue: "Продолжить",
    thanks_title: "Спасибо! ✅",
    thanks_text: "Ваш заказ оформлен. Мы скоро свяжемся с вами.",
    ok: "Ок",
continue_btn: "Продолжить",
back_btn: "← Назад к корзине",
    add: "Добавить",
  added_to_cart: "Добавлено в корзину",
delivery_city_title: "Город доставки",
goods_label: "Товары",
delivery_label: "Доставка",
free_delivery_note: "Бесплатная доставка от 50 €",
city_sunny: "Солнечный берег",
city_svetivlas: "Святой Влас",
city_nessebar: "Несебр",
},
  en: {
    brand_accent: "Merci",
    nav_menu: "Menu",
    nav_delivery: "Delivery",
    nav_reserve: "Booking",
    nav_contacts: "Contacts",
    hero_badge: "Sunny Beach, Bulgaria",
    hero_title: "Skara Bar Merci",
    hero_subtitle: "Charcoal kebab with a taste you’ll remember forever.",
    hero_cta_reserve: "Reserve a table",
    hero_cta_order: "Order delivery",
    hero_hours_label: "Hours:",
    hero_hours_value: "12:00–21:00",
    features_title: "Why people choose us",
    features_subtitle: "Taste, vibes and bar — all in one place.",
    f1_title: "🔥 Charcoal kebab",
    f1_text: "Juicy meat, smoky grill aroma, and home-style serving.",
    f2_title: "🥣 Real borscht",
    f2_text: "Rich, warm, and nostalgic — just like childhood.",
    f3_title: "🍸 Cocktails & shots",
    f3_text: "Classics and signature mixes, strong spirits and draft beer.",
    delivery_title: "Delivery",
    delivery_subtitle: "Delivery and pickup available every day.",
    del_1_title: "🚗 Delivery",
    del_1_text: "Fast and careful delivery around the area.",
    del_2_title: "🛍 Pickup",
    del_2_text: "Pick up your order at the bar with no waiting.",
    del_3_title: "✅ How to order",
    del_3_text: "Click “Order delivery” or message us in a messenger.",
    reserve_title: "Booking",
    reserve_subtitle: "Book easily: Instagram, phone or Telegram.",
    phone_title: "Phone",
    tg_text: "Message on Telegram",
    contacts_title: "Contacts",
    contacts_subtitle: "We’re nearby — come for kebab and cocktails.",
    addr_title: "📍 Address",
    addr_text: "Sunny Beach, Bulgaria",
    hours_title: "⏰ Hours",
    hours_text: "Daily 12:00–21:00",
    note_title: "✨ Tip",
    note_text: "Evenings are better booked in advance.",
btn_continue: "Continue",
    cart_btn: "Cart",
    cart_title: "Cart",
    cart_total: "Total",
    cart_empty: "Cart is empty. Add items from the menu.",
    btn_checkout: "Checkout",
menu_title: "Menu",
menu_subtitle: "Choose dishes and add them to the cart.",
    form_phone: "Phone",
    form_address: "Address",
    form_comment: "Comment",

    receive_title: "Receive",
    receive_delivery: "Delivery",
    receive_pickup: "Pickup",

    pay_title: "Payment",
    pay_cash: "Cash",
    pay_card: "Card (terminal)",

    thanks_title: "Thanks! ✅",
    thanks_text: "Your order has been placed. We’ll contact you soon.",
    ok: "OK",
continue_btn: "Continue",
back_btn: "← Back to cart",
    add: "Add",
  added_to_cart: "Added to cart",
delivery_city_title: "Delivery city",
goods_label: "Items",
delivery_label: "Delivery",
free_delivery_note: "Free delivery from 50 €",
city_sunny: "Sunny Beach",
city_svetivlas: "Sveti Vlas",
city_nessebar: "Nessebar",
},
  bg: {
    brand_accent: "Мерси",
    nav_menu: "Меню",
    nav_delivery: "Доставка",
    nav_reserve: "Резервация",
    nav_contacts: "Контакти",
    hero_badge: "Слънчев бряг, България",
    hero_title: "Скара Бар Мерси",
    hero_subtitle: "Шашлык на жар с вкус, който се помни завинаги.",
    hero_cta_reserve: "Резервирай маса",
    hero_cta_order: "Поръчай доставка",
    hero_hours_label: "Работно време:",
    hero_hours_value: "12:00–21:00",
    features_title: "Защо избират нас",
    features_subtitle: "Вкус, атмосфера и бар — на едно място.",
    f1_title: "🔥 Шашлык на жар",
    f1_text: "Сочно месо, аромат от скара и домашно поднасяне.",
    f2_title: "🥣 Истински борш",
    f2_text: "Наситен, топъл и познат вкус — като у дома.",
    f3_title: "🍸 Коктейли и шотове",
    f3_text: "Класика и авторски миксове, силен алкохол и наливна бира.",
    delivery_title: "Доставка",
    delivery_subtitle: "Доставка и взимане на място всеки ден.",
    del_1_title: "🚗 Доставка",
    del_1_text: "Бързо и внимателно в района.",
    del_2_title: "🛍 Вземане на място",
    del_2_text: "Вземи поръчката без чакане.",
    del_3_title: "✅ Как да поръчаш",
    del_3_text: "Натисни “Поръчай доставка” или ни пиши в месинджър.",
    reserve_title: "Резервация",
    reserve_subtitle: "Резервирай лесно: Instagram, телефон или Telegram.",
    phone_title: "Телефон",
    tg_text: "Пиши в Telegram",
    contacts_title: "Контакти",
    contacts_subtitle: "Наблизо сме — ела за скара и коктейли.",
    addr_title: "📍 Адрес",
    addr_text: "Слънчев бряг, България",
    hours_title: "⏰ Работно време",
    hours_text: "Всеки ден 12:00–21:00",
    note_title: "✨ Съвет",
    note_text: "Вечер е по-добре с резервация.",

    cart_btn: "Количка",
    cart_title: "Количка",
    cart_total: "Общо",
    cart_empty: "Количката е празна. Добавете ястия от менюто.",
    btn_checkout: "Поръчай",
menu_title: "Меню",
menu_subtitle: "Изберете ястия и ги добавете в количката.",
    form_phone: "Телефон",
    form_address: "Адрес",
    form_comment: "Коментар",
btn_continue: "Продължи",
    receive_title: "Получаване",
    receive_delivery: "Доставка",
    receive_pickup: "Вземане",

    pay_title: "Плащане",
    pay_cash: "В брой",
    pay_card: "Карта (терминал)",

    thanks_title: "Благодаря! ✅",
    thanks_text: "Поръчката е приета. Ще се свържем скоро.",
    ok: "Ок",
continue_btn: "Продължи",
back_btn: "← Назад към количката",
    add: "Добави",
added_to_cart: "Добавено в количката",
delivery_city_title: "Град за доставка",
goods_label: "Продукти",
delivery_label: "Доставка",
free_delivery_note: "Безплатна доставка от 50 €",
city_sunny: "Слънчев бряг",
city_svetivlas: "Свети Влас",
city_nessebar: "Несебър",
},
};

// ===== DOM refs =====
const tabsEl = document.getElementById("menuTabs");
const gridEl = document.getElementById("menuGrid");

const cartBtn = document.getElementById("cartBtn");
const cartDrawer = document.getElementById("cartDrawer");
const cartBackdrop = document.getElementById("cartBackdrop");
const cartClose = document.getElementById("cartClose");

const cartItemsEl = document.getElementById("cartItems");
const cartTotalEl = document.getElementById("cartTotal");
const cartCountEl = document.getElementById("cartCount");
let orderBtn = document.getElementById("orderBtn");
const cartHintEl = document.getElementById("cartHint");

const phoneInput = document.getElementById("phone");
const addressInput = document.getElementById("address");
const commentInput = document.getElementById("comment");

// ===== Floating cart button (menu only) =====
let floatingCartBtn = null;
let floatingCartCount = null;

function ensureFloatingCartBtn() {
  if (floatingCartBtn) return;

  floatingCartBtn = document.createElement("button");
  floatingCartBtn.id = "floatingCartBtn";
  floatingCartBtn.type = "button";
  floatingCartBtn.className = "floating-cart-btn is-hidden";
  floatingCartBtn.setAttribute("aria-label", "Open cart");

  floatingCartBtn.innerHTML = `
    <span class="floating-cart-text" data-i18n="cart_btn"></span>
    <span class="floating-cart-count" id="floatingCartCount">0</span>
  `;

  document.body.appendChild(floatingCartBtn);
  floatingCartCount = floatingCartBtn.querySelector("#floatingCartCount");

  floatingCartBtn.addEventListener("click", (e) => {
    e.preventDefault();
    openCart();
  });

  const menuSection = document.getElementById("menu");
  if (menuSection && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        const isVisible = entries.some((en) => en.isIntersecting);
        floatingCartBtn.classList.toggle("is-hidden", !isVisible);
      },
      { threshold: 0.12 }
    );
    io.observe(menuSection);
  } else {
    floatingCartBtn.classList.remove("is-hidden");
  }
}

function updateFloatingCartCount() {
  if (!floatingCartCount) return;
  floatingCartCount.textContent = String(cartCount());
}

// ===== State =====
let currentLang = localStorage.getItem("lang") || "ru";
// Cart step: "items" (step 1) | "checkout" (step 2)
let cartStep = "items";

// ===============================
// Mobile cart layout fix (Step 1)
// Goal:
//  - Keep close (X) always clickable
//  - Keep totals + Continue button sticky at the bottom
//  - Keep the items list scrollable on iOS/Android
//  - Avoid mixed/duplicated old CSS by applying a single, deterministic override
// ===============================
function injectMobileCartFixCSS() {
  if (document.getElementById("cartMobileFixCSS")) return;

  const style = document.createElement("style");
  style.id = "cartMobileFixCSS";
  style.textContent = `
    @media (max-width: 900px) {
      /* Cart drawer becomes a column so footer can stick to bottom */
      #cartDrawer {
        display: flex !important;
        flex-direction: column !important;
        height: 100dvh !important;
        max-height: 100dvh !important;
        overflow: hidden !important;
      }

      /* Step 2 (checkout): allow the whole drawer to scroll */
      #cartDrawer.is-checkout {
        overflow-y: auto !important;
        -webkit-overflow-scrolling: touch !important;
      }

      /* Step 2: items list is not the scroller; let it grow naturally */
      #cartDrawer.is-checkout .cart-items {
        flex: 0 0 auto !important;
        overflow: visible !important;
        padding-bottom: 0 !important;
      }

      /* Step 2: footer participates in the scroll flow */
      #cartDrawer.is-checkout .cart-footer {
        position: static !important;
      }

      /* Header stays on top and X is always clickable */
      #cartDrawer .cart-head {
        position: sticky !important;
        top: 0 !important;
        z-index: 20 !important;
        padding-top: calc(env(safe-area-inset-top, 0px) + 10px) !important;
        background: inherit !important;
      }
      #cartDrawer #cartClose {
        position: relative !important;
        z-index: 30 !important;
      }

      /* Items list is the ONLY scrolling area */
      #cartDrawer .cart-items {
        flex: 1 1 auto !important;
        min-height: 0 !important;
        overflow-y: auto !important;
        -webkit-overflow-scrolling: touch !important;
        padding-bottom: calc(var(--cartFooterH, 170px) + env(safe-area-inset-bottom, 0px)) !important;
      }

      /* Footer sticks to the bottom */
      #cartDrawer .cart-footer {
        flex: 0 0 auto !important;
        position: sticky !important;
        bottom: 0 !important;
        z-index: 25 !important;
        padding-bottom: calc(env(safe-area-inset-bottom, 0px) + 12px) !important;
        background: inherit !important;
      }
    }
  `;
  document.head.appendChild(style);
}

function applyMobileCartLayoutFix() {
  if (!cartDrawer) return;

  injectMobileCartFixCSS();

  // Measure footer height and store as CSS var for correct bottom padding on the scroller
  const footer = cartDrawer.querySelector(".cart-footer");
  if (footer) {
    const h = Math.ceil(footer.getBoundingClientRect().height || 0);
    if (h > 0) {
      cartDrawer.style.setProperty("--cartFooterH", `${h}px`);
    }
  }
}
// ===== Cart flow: 2 steps (items -> checkout) =====
function dictNow() {
  return i18n[currentLang] || i18n.ru;
}
function ensureOrderBtn() {
  if (!cartDrawer) return;

  // если кнопка уже есть в DOM — просто привяжем и не дублируем
  const existing = cartDrawer.querySelector("#orderBtn");
  if (existing) {
    orderBtn = existing;
    orderBtn.textContent = dictNow().btn_checkout || "Оформить заказ";
    orderBtn.classList.add("cart-submit");
    if (!orderBtn.dataset.bound) {
      orderBtn.addEventListener("click", (e) => {
        e.preventDefault();
        sendOrder();
      });
      orderBtn.dataset.bound = "1";
    }
    return;
  }

  // если нет — создаём в футере корзины
  const footer = cartDrawer.querySelector(".cart-footer");
  if (!footer) return;

  const btn = document.createElement("button");
  btn.id = "orderBtn";
  btn.type = "button";
  btn.className = "btn btn--primary cart-submit";
  btn.textContent = dictNow().btn_checkout || "Оформить заказ";

  btn.addEventListener("click", (e) => {
    e.preventDefault();
    sendOrder();
  });
  btn.dataset.bound = "1";

  // вставляем перед кнопкой "назад" если она есть
  const back = footer.querySelector("#backBtn");
  if (back) footer.insertBefore(btn, back);
  else footer.appendChild(btn);

  orderBtn = btn;
}
function ensureCartFlowUI() {
  if (!cartDrawer) return;

  const footer = cartDrawer.querySelector(".cart-footer");
  if (!footer) return;

  // кнопка "Продолжить"
  let cont = footer.querySelector("#continueBtn");
  if (!cont) {
    cont = document.createElement("button");
    cont.id = "continueBtn";
    cont.type = "button";
    cont.className = "btn btn--primary cart-continue";
    cont.style.marginTop = "12px";
    cont.addEventListener("click", () => {
      if (cartCount() === 0) return;
      cartStep = "checkout";
      updateCartFlowUI();
      // прокрутить вверх (на шаге 2 скроллится весь drawer)
      cartDrawer.scrollTo({ top: 0, behavior: "smooth" });
    });
    footer.appendChild(cont);
  }

  // кнопка "Назад"
  let back = footer.querySelector("#backBtn");
  if (!back) {
    back = document.createElement("button");
    back.id = "backBtn";
    back.type = "button";
    back.className = "btn btn--ghost cart-back";
    back.style.width = "100%";
    back.style.marginTop = "10px";
    back.addEventListener("click", () => {
      cartStep = "items";
      updateCartFlowUI();
      cartDrawer.scrollTo({ top: 0, behavior: "smooth" });
    });
    footer.appendChild(back);
  }
}

function updateCartFlowUI() {
  if (!cartDrawer) return;

  const dict = dictNow();

  // тексты кнопок
  const cont = cartDrawer.querySelector("#continueBtn");
  const back = cartDrawer.querySelector("#backBtn");
  if (cont) cont.textContent = dict.continue_btn || "Продолжить";
  if (back) back.textContent = dict.back_btn || "← Назад к корзине";

  // все поля формы в корзине (телефон/адрес/коммент)
  const fields = cartDrawer.querySelectorAll(".cart-field");
  // блок prefs (доставка/оплата) — который ты создаёшь ensurePrefsUI()
  const prefsBlock = cartDrawer.querySelector("#prefsBlock");

  // totals block should be visible on BOTH steps
  const totalsBlock = cartTotalEl
    ? (cartTotalEl.closest(".cart-total") || cartTotalEl.parentElement)
    : null;

  const isItems = cartStep === "items";
  const hasItems = cartCount() > 0;

  // ✅ FIX: на шаге checkout даём скроллиться всей корзине,
// потому что часть формы/настроек не внутри .cart-items
const footerEl = cartDrawer.querySelector(".cart-footer");
const itemsEl = cartDrawer.querySelector(".cart-items");

if (!isItems) {
  // скроллим весь drawer (2-я страница)
  cartDrawer.style.overflowY = "auto";
  cartDrawer.style.webkitOverflowScrolling = "touch";

  // чтобы не было двух скроллов одновременно
  if (itemsEl) itemsEl.style.overflowY = "visible";

  // футер становится частью потока (прокручивается)
  if (footerEl) footerEl.style.position = "static";
} else {
  // возвращаем как было на шаге 1
  cartDrawer.style.overflowY = "";
  cartDrawer.style.webkitOverflowScrolling = "";

  if (itemsEl) itemsEl.style.overflowY = "auto";
  if (footerEl) footerEl.style.position = "";
}

  // Step switching:
  //  - Step 1: show items list (scrolls)
  //  - Step 2: hide items list, show checkout form/prefs (drawer scrolls)
  const itemsScroller = cartDrawer.querySelector(".cart-items");
  if (itemsScroller) {
    if (isItems) {
      itemsScroller.style.display = "";
      itemsScroller.style.overflowY = "auto";
      itemsScroller.style.webkitOverflowScrolling = "touch";
    } else {
      // IMPORTANT: do not append step-2 content under the items list
      itemsScroller.style.display = "none";
      itemsScroller.style.overflowY = "";
      itemsScroller.style.webkitOverflowScrolling = "";
    }
  }

  cartDrawer.classList.toggle("is-checkout", !isItems);

  // IMPORTANT: hide any old/legacy choice blocks from HTML permanently
  cartDrawer.querySelectorAll(".cart-choice").forEach((b) => (b.style.display = "none"));

  // Ensure buttons exist
  ensureCartFlowUI();
  ensureOrderBtn();

  // On checkout step we need prefs UI
  if (!isItems) {
    ensurePrefsUI();
  }

  // Step visibility
  fields.forEach((f) => (f.style.display = isItems ? "none" : ""));
  // If we are in checkout, make sure the drawer starts at the top
  if (!isItems) {
    cartDrawer.scrollTo({ top: 0 });
  }
  const prefsNow = cartDrawer.querySelector("#prefsBlock");
  if (prefsNow) prefsNow.style.display = isItems ? "none" : "";

  if (totalsBlock) totalsBlock.style.display = "";

  // Submit button only on checkout step
  if (orderBtn) orderBtn.style.display = isItems ? "none" : "";

  // Continue only on items step when cart has items
  if (cont) cont.style.display = isItems && hasItems ? "" : "none";

  // Back only on checkout step
  if (back) back.style.display = isItems ? "none" : "";

  // When entering checkout: update city/receive/payment + totals
  if (!isItems) {
    updateAddressVisibility();
    updatePrefsUI();
    updateCartTotalsUI();
  } else {
    updateCartTotalsUI();
  }
}
// cart: { [itemId]: qty }
let cart = {};
try {
  const savedCart = JSON.parse(localStorage.getItem("cart") || "{}");
  if (savedCart && typeof savedCart === "object") cart = savedCart;
} catch (_) {}

const orderPrefs = {
  receive: localStorage.getItem("receive") || "delivery", // delivery | pickup
  payment: localStorage.getItem("payment") || "cash",     // cash | card
  city: localStorage.getItem("delivery_city") || "sunny", // sunny | svetivlas | nessebar
};

// ===== Apply language for static UI =====
function applyLang(lang) {
  currentLang = lang;
  localStorage.setItem("lang", lang);

  const dict = i18n[lang] || i18n.ru;
  document.documentElement.lang = lang;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key] != null) el.textContent = dict[key];
  });

  document.querySelectorAll(".lang__btn").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.lang === lang);
  });
}

// ===== Menu render =====
function renderMenu(lang = "ru") {
  if (!tabsEl || !gridEl) return;

  tabsEl.innerHTML = MENU_DATA.map((cat, idx) => {
    const title = cat.title?.[lang] ?? cat.title?.ru ?? "";
    return `<button class="chip ${idx === 0 ? "is-active" : ""}" type="button" data-cat="${cat.id}">${safeText(title)}</button>`;
  }).join("");

  function renderCategory(catId) {
    const cat = MENU_DATA.find((c) => c.id === catId) || MENU_DATA[0];
    const dict = i18n[lang] || i18n.ru;

    gridEl.innerHTML = (cat.items || []).map((it) => {
      const name = it.name?.[lang] ?? it.name?.ru ?? "";
      const desc = it.desc?.[lang] ?? it.desc?.ru ?? "";
      const price = formatEUR(it.price);

      const imgSrc = `assets/img/menu/${it.id}.jpg`;

      return `
        <article class="menu-item">
          <div class="menu-item__media">
            <img
              src="${imgSrc}"
              alt="${safeText(name)}"
              loading="lazy"
              onerror="this.closest('.menu-item__media')?.remove()"
            />
          </div>

          <div class="menu-item__body">
            <h3 class="menu-item__title">${safeText(name)}</h3>
            ${desc ? `<p class="muted">${safeText(desc)}</p>` : ""}
            <div class="muted" style="margin-top:8px;font-weight:700;">${price}</div>
          </div>
          <button class="menu-add-btn" type="button" data-add="1" data-id="${it.id}">
            + ${safeText(dict.add || "Добавить")}
          </button>
        </article>
      `;
    }).join("");
  }

  // tab click
  tabsEl.querySelectorAll("[data-cat]").forEach((btn) => {
    btn.addEventListener("click", () => {
      tabsEl.querySelectorAll(".chip").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      renderCategory(btn.dataset.cat);
    });
  });

  renderCategory(MENU_DATA[0]?.id);
}

// ===== iOS Safari: lock page scroll when cart is open =====
let _scrollLockScrollY = 0;
let _scrollLockBound = false;

function enableScrollLock() {
  if (_scrollLockBound) return;
  _scrollLockBound = true;

  _scrollLockScrollY = window.scrollY || 0;

  // Lock the page (works on iOS)
  document.documentElement.classList.add("no-scroll");
  document.body.classList.add("no-scroll");

  // Freeze body position so it can't scroll behind the drawer
  document.body.style.position = "fixed";
  document.body.style.top = `-${_scrollLockScrollY}px`;
  document.body.style.left = "0";
  document.body.style.right = "0";
  document.body.style.width = "100%";
}

function disableScrollLock() {
  if (!_scrollLockBound) return;
  _scrollLockBound = false;

  document.documentElement.classList.remove("no-scroll");
  document.body.classList.remove("no-scroll");

  // Restore body
  document.body.style.position = "";
  document.body.style.top = "";
  document.body.style.left = "";
  document.body.style.right = "";
  document.body.style.width = "";

  window.scrollTo(0, _scrollLockScrollY);
}

// Prevent iOS from scrolling the page behind the drawer
function bindIOSScrollTrap() {
  if (!cartDrawer) return;
  if (cartDrawer.dataset.scrollTrapBound === "1") return;

  const trap = (e) => {
  // Блокируем свайпы ТОЛЬКО вне корзины.
  // Внутри корзины всегда разрешаем (body уже залочен).
  const insideDrawer = e.target.closest("#cartDrawer");
  if (!insideDrawer) e.preventDefault();
};

  // iOS needs passive:false for preventDefault
  document.addEventListener("touchmove", trap, { passive: false });
  cartDrawer._iosTrap = trap;
  cartDrawer.dataset.scrollTrapBound = "1";
}

function unbindIOSScrollTrap() {
  if (!cartDrawer) return;
  const trap = cartDrawer._iosTrap;
  if (trap) {
    document.removeEventListener("touchmove", trap, { passive: false });
    cartDrawer._iosTrap = null;
  }
}

// ===== Cart drawer open/close =====
function openCart() {
  if (!cartDrawer || !cartBackdrop) return;
  cartDrawer.classList.add("is-open");
  cartDrawer.setAttribute("aria-hidden", "false");
  cartBackdrop.hidden = false;

  enableScrollLock();
  bindIOSScrollTrap();

  // always start from step 1 (items)
  cartStep = "items";

  // make sure step buttons exist
  ensureCartFlowUI();
  ensureOrderBtn();
  // make sure prefs exist on checkout step
  ensurePrefsUI();

renderCart();
updatePrefsUI();
updateCartFlowUI();
applyMobileCartLayoutFix();
updateCartFlowUI(); // повторно после расчёта layout
}

function closeCart() {
  if (!cartDrawer || !cartBackdrop) return;
  cartDrawer.classList.remove("is-open");
  cartDrawer.setAttribute("aria-hidden", "true");
  cartBackdrop.hidden = true;

  // Remove cart panel footer height override so next open recalculates it
  cartDrawer.style.removeProperty("--cartFooterH");

  unbindIOSScrollTrap();
  disableScrollLock();

  if (cartHintEl) cartHintEl.hidden = true;
}

if (cartBtn) cartBtn.addEventListener("click", (e) => { e.preventDefault(); openCart(); });
if (cartClose) cartClose.addEventListener("click", closeCart);
if (cartBackdrop) cartBackdrop.addEventListener("click", closeCart);

// ===== Cart math =====
// ===== Delivery pricing =====
const FREE_DELIVERY_FROM = 50;
const DELIVERY_FEES = {
  sunny: 3.5,       // Солнечный берег
  svetivlas: 4.5,   // Святой Влас
  nessebar: 6.0,    // Несебр
};

function cartSubtotal() {
  return cartTotal();
}

function deliveryFee(subtotal) {
  if (orderPrefs.receive !== "delivery") return 0;
  const sub = Number(subtotal) || 0;
  if (sub >= FREE_DELIVERY_FROM) return 0;
  return Number(DELIVERY_FEES[orderPrefs.city]) || 0;
}

function orderGrandTotal() {
  const sub = cartSubtotal();
  return sub + deliveryFee(sub);
}
function cartCount() {
  return Object.values(cart).reduce((sum, q) => sum + (Number(q) || 0), 0);
}

function cartTotal() {
  let total = 0;
  for (const [id, qty] of Object.entries(cart)) {
    const it = findItemById(id);
    if (!it) continue;
    total += (Number(it.price) || 0) * (Number(qty) || 0);
  }
  return total;
}

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function setCartCountUI() {
  const count = cartCount();
  if (cartCountEl) cartCountEl.textContent = String(count);
  updateFloatingCartCount();
}

function renderCart() {
  setCartCountUI();

  if (!cartItemsEl || !cartTotalEl) return;

  const dict = i18n[currentLang] || i18n.ru;

  const ids = Object.keys(cart);
  if (ids.length === 0) {
    cartItemsEl.innerHTML = `<p class="muted" style="margin:0;">${safeText(dict.cart_empty)}</p>`;
    cartTotalEl.textContent = formatEUR(0);
    return;
  }

  const rows = ids.map((id) => {
    const qty = Number(cart[id]) || 0;
    const it = findItemById(id);
    if (!it || qty <= 0) return "";

    const name = it.name?.[currentLang] ?? it.name?.ru ?? "";
    const sum = (Number(it.price) || 0) * qty;

    return `
      <div class="cart-row" style="display:flex; gap:10px; justify-content:space-between; align-items:center; padding:10px 0; border-bottom:1px solid rgba(255,255,255,.08);">
        <div style="min-width:0;">
          <div style="font-weight:700; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${safeText(name)}</div>
          <div class="muted" style="font-size:13px;">${formatEUR(it.price)} × ${qty} = <b style="color:#fff">${formatEUR(sum)}</b></div>
        </div>
        <div style="display:flex; gap:6px; align-items:center;">
          <button class="qty-btn" type="button" data-dec="1" data-id="${id}" style="width:34px;height:34px;border-radius:10px;border:1px solid rgba(255,255,255,.15);background:rgba(255,255,255,.06);color:#fff;cursor:pointer;">−</button>
          <button class="qty-btn" type="button" data-inc="1" data-id="${id}" style="width:34px;height:34px;border-radius:10px;border:1px solid rgba(255,255,255,.15);background:rgba(255,255,255,.06);color:#fff;cursor:pointer;">+</button>
        </div>
      </div>
    `;
  }).join("");

  cartItemsEl.innerHTML = rows;
  // totals are controlled by updateCartTotalsUI (step-aware)
  updateCartTotalsUI();
}

document.addEventListener("click", (e) => {
  // ADD from menu
  const addBtn = e.target.closest("[data-add][data-id]");
  if (addBtn) {
    const id = addBtn.getAttribute("data-id");

    cart[id] = (Number(cart[id]) || 0) + 1;
    saveCart();
    renderCart();

    // toast
    const dict = i18n[currentLang] || i18n.ru;
    const it = findItemById(id);
    const name = it?.name?.[currentLang] || it?.name?.ru || "";
    showToast("✅ " + (dict.added_to_cart || "Добавлено в корзину"), name, 1200);

    if (floatingCartBtn) pulseEl(floatingCartBtn);

    return;
  }

  // INC inside cart
  const incBtn = e.target.closest("[data-inc][data-id]");
  if (incBtn) {
    const id = incBtn.getAttribute("data-id");
    cart[id] = (Number(cart[id]) || 0) + 1;
    saveCart();
    renderCart();
    return;
  }

  // DEC inside cart
  const decBtn = e.target.closest("[data-dec][data-id]");
  if (decBtn) {
    const id = decBtn.getAttribute("data-id");
    const next = (Number(cart[id]) || 0) - 1;
    if (next <= 0) delete cart[id];
    else cart[id] = next;
    saveCart();
    renderCart();
    return;
  }
});

function updateCartTotalsUI() {
  if (!cartDrawer || !cartTotalEl) return;

  const dict = dictNow();
  const sub = cartSubtotal();
  const fee = deliveryFee(sub);
  const grand = sub + fee;

  const totalsBlock = cartTotalEl.closest(".cart-total") || cartTotalEl.parentElement;
  if (!totalsBlock) return;

  let breakdown = totalsBlock.querySelector("#totalsBreakdown");
  if (!breakdown) {
    breakdown = document.createElement("div");
    breakdown.id = "totalsBreakdown";
    breakdown.className = "cart-breakdown";
    breakdown.style.marginTop = "6px";
    totalsBlock.appendChild(breakdown);
  }

  if (cartStep === "items") {
    cartTotalEl.textContent = formatEUR(sub);
    breakdown.innerHTML = "";
    return;
  }

  // Шаг 2: товары + доставка (если доставка)
  const parts = [];
  parts.push(`<div class="muted">${safeText(dict.goods_label || "Items")}: <b style="color:#fff">${formatEUR(sub)}</b></div>`);

  if (orderPrefs.receive === "delivery") {
    const feeLabel = sub >= FREE_DELIVERY_FROM ? formatEUR(0) : formatEUR(fee);
    parts.push(`<div class="muted">${safeText(dict.delivery_label || "Delivery")}: <b style="color:#fff">${feeLabel}</b></div>`);
  }

  breakdown.innerHTML = parts.join("");
  cartTotalEl.textContent = formatEUR(grand);
}

function ensurePrefsUI() {
  if (!cartDrawer) return;

  // If already exists — don’t duplicate
  if (cartDrawer.querySelector("#prefsBlock")) return;

  // Insert prefs block right before the order button (checkout step)
    ensureOrderBtn();
  const orderBtnNode = cartDrawer.querySelector("#orderBtn");
  if (!orderBtnNode) return;

  const block = document.createElement("div");
  block.id = "prefsBlock";
  block.style.marginTop = "12px";

block.innerHTML = `
  <div style="margin-top:10px;">
    <div class="muted" id="receiveTitle" style="font-size:13px; margin-bottom:6px;"></div>
    <div class="pref-row">
      <button type="button" class="pref-btn" data-receive="delivery"></button>
      <button type="button" class="pref-btn" data-receive="pickup"></button>
    </div>
  </div>

  <div id="cityWrap" style="margin-top:12px;">
    <div class="muted" id="cityTitle" style="font-size:13px; margin-bottom:6px;"></div>
    <select id="deliveryCity" class="cart-select">
      <option value="sunny"></option>
      <option value="svetivlas"></option>
      <option value="nessebar"></option>
    </select>
    <div class="muted" id="freeDeliveryNote" style="font-size:12px; margin-top:6px; opacity:.85;"></div>
  </div>

  <div style="margin-top:12px;">
    <div class="muted" id="payTitle" style="font-size:13px; margin-bottom:6px;"></div>
    <div class="pref-row">
      <button type="button" class="pref-btn" data-payment="cash"></button>
      <button type="button" class="pref-btn" data-payment="card"></button>
    </div>
  </div>
`;

  // Insert BEFORE order button
  orderBtnNode.parentElement.insertBefore(block, orderBtnNode);

  // One-time listener (важно: НЕ внутри click)
  const citySelect = block.querySelector("#deliveryCity");
  if (citySelect) {
    citySelect.addEventListener("change", () => {
      orderPrefs.city = citySelect.value || "sunny";
      localStorage.setItem("delivery_city", orderPrefs.city);
      updatePrefsUI();
      updateCartTotalsUI();
    });
  }

  // Buttons listener
  block.addEventListener("click", (e) => {
    const r = e.target.closest("[data-receive]");
    if (r) {
      orderPrefs.receive = r.getAttribute("data-receive");
      localStorage.setItem("receive", orderPrefs.receive);
      updatePrefsUI();
      updateAddressVisibility();
      updateCartTotalsUI();
      return;
    }

    const p = e.target.closest("[data-payment]");
    if (p) {
      orderPrefs.payment = p.getAttribute("data-payment");
      localStorage.setItem("payment", orderPrefs.payment);
      updatePrefsUI();
      return;
    }
  });

  updatePrefsUI();
  updateAddressVisibility();
}

function updatePrefsUI() {
  const dict = i18n[currentLang] || i18n.ru;
  const block = document.getElementById("prefsBlock");
  if (!block) return;

  const receiveTitle = block.querySelector("#receiveTitle");
  const payTitle = block.querySelector("#payTitle");
  const cityWrap = block.querySelector("#cityWrap");
  const cityTitle = block.querySelector("#cityTitle");
  const citySelect = block.querySelector("#deliveryCity");
  const freeNote = block.querySelector("#freeDeliveryNote");

  if (receiveTitle) receiveTitle.textContent = dict.receive_title || "Получение";
  if (payTitle) payTitle.textContent = dict.pay_title || "Оплата";
  if (cityTitle) cityTitle.textContent = dict.delivery_city_title || "Город доставки";
  if (freeNote) freeNote.textContent = dict.free_delivery_note || "Бесплатная доставка от 50 €";

  const btnDelivery = block.querySelector('[data-receive="delivery"]');
  const btnPickup = block.querySelector('[data-receive="pickup"]');
  const btnCash = block.querySelector('[data-payment="cash"]');
  const btnCard = block.querySelector('[data-payment="card"]');

  if (btnDelivery) btnDelivery.textContent = dict.receive_delivery || "Доставка";
  if (btnPickup) btnPickup.textContent = dict.receive_pickup || "Самовывоз";
  if (btnCash) btnCash.textContent = dict.pay_cash || "Наличные";
  if (btnCard) btnCard.textContent = dict.pay_card || "Картой (терминал)";

  if (citySelect) {
    const optSunny = citySelect.querySelector('option[value="sunny"]');
    const optVlas = citySelect.querySelector('option[value="svetivlas"]');
    const optNesse = citySelect.querySelector('option[value="nessebar"]');

    if (optSunny) optSunny.textContent = dict.city_sunny || "Sunny Beach";
    if (optVlas) optVlas.textContent = dict.city_svetivlas || "Sveti Vlas";
    if (optNesse) optNesse.textContent = dict.city_nessebar || "Nessebar";

    citySelect.value = orderPrefs.city || "sunny";
  }

  // city selector only for delivery
  if (cityWrap) cityWrap.style.display = orderPrefs.receive === "delivery" ? "" : "none";

    // reset
  [btnDelivery, btnPickup, btnCash, btnCard].forEach((b) => b && b.classList.remove("is-active"));

  // active
  if (btnDelivery && orderPrefs.receive === "delivery") btnDelivery.classList.add("is-active");
  if (btnPickup && orderPrefs.receive === "pickup") btnPickup.classList.add("is-active");
  if (btnCash && orderPrefs.payment === "cash") btnCash.classList.add("is-active");
  if (btnCard && orderPrefs.payment === "card") btnCard.classList.add("is-active");


  updateCartTotalsUI();
}

function updateAddressVisibility() {
  if (!addressInput) return;
  const field = addressInput.closest(".cart-field");
  if (!field) return;

  // адрес нужен только при доставке
  field.style.display = (orderPrefs.receive === "delivery") ? "" : "none";
}

let thanksTimer = null;
// Guard: allow showing thanks modal ONLY after successful order
let allowThanksModal = false;

function ensureThanksModal() {
  let backdrop = document.getElementById("thanksBackdrop");
  let modal = document.getElementById("thanksModal");

  if (!backdrop) {
    backdrop = document.createElement("div");
    backdrop.id = "thanksBackdrop";
    backdrop.className = "modal-backdrop";
    backdrop.hidden = true;
    backdrop.addEventListener("click", hideThanksModal);
    document.body.appendChild(backdrop);
  } else {
    backdrop.hidden = true;
  }

  if (!modal) {
    modal = document.createElement("div");
    modal.id = "thanksModal";
    modal.className = "modal";
    modal.hidden = true;
    modal.innerHTML = `
      <div class="modal_card" role="dialog" aria-modal="true">
        <div class="modal_icon">✅</div>
        <div class="modal_title" id="thanksTitle"></div>
        <div class="modal_text muted" id="thanksText"></div>
        <button class="btn btn--primary modal_ok" type="button" id="thanksOK">OK</button>
      </div>
    `;
    document.body.appendChild(modal);
  } else {
    modal.hidden = true;
  }

  const okBtn = modal.querySelector("#thanksOK");
  if (okBtn && !okBtn.dataset.bound) {
    okBtn.addEventListener("click", (e) => {
      e.preventDefault();
      hideThanksModal();
    });
    okBtn.dataset.bound = "1";
  }

  // Fallback delegated click handler for OK button
  if (!modal.dataset.bound) {
    modal.addEventListener("click", (e) => {
      const ok = e.target.closest("#thanksOK");
      if (ok) {
        e.preventDefault();
        hideThanksModal();
      }
    });
    modal.dataset.bound = "1";
  }

  // Defensive: ensure modal can receive clicks
  modal.style.pointerEvents = "auto";

  return { backdrop, modal };
}


function showThanksModal(title, text, durationMs = 4000) {
  // IMPORTANT: never show this modal on page load.
  // It must appear ONLY after a successful order.
  if (!allowThanksModal) return;

  const { backdrop, modal } = ensureThanksModal();

  // Always use current language (fallback to RU)
  const dict = i18n[currentLang] || i18n.ru;
  const safeTitle = title ?? dict.thanks_title ?? "Thanks! ✅";
  const safeText = text ?? dict.thanks_text ?? "";

  // Localize OK button
  const okBtn = modal.querySelector("#thanksOK");
  if (okBtn) okBtn.textContent = dict.ok || "OK";

  const t = modal.querySelector("#thanksTitle");
  const p = modal.querySelector("#thanksText");
  if (t) t.textContent = safeTitle;
  if (p) p.textContent = safeText;

  // показать (важно: и hidden, и display, и pointer-events)
  backdrop.hidden = false;
  backdrop.style.display = "block";
  backdrop.style.pointerEvents = "auto";

  modal.hidden = false;
  modal.style.display = "grid";
  modal.style.pointerEvents = "auto";

  // Ensure modal is on top and clickable on iOS/Safari
  backdrop.style.zIndex = "99998";
  modal.style.zIndex = "99999";

  const card = modal.querySelector(".modal_card");
  if (card) card.style.pointerEvents = "auto";

  const okBtn3 = modal.querySelector("#thanksOK");
  if (okBtn3) okBtn3.style.pointerEvents = "auto";

  // Фокус на кнопку OK для iOS/Safari
  const okBtn2 = modal.querySelector("#thanksOK");
  okBtn2?.focus();

  // авто-закрытие
  if (thanksTimer) clearTimeout(thanksTimer);
  thanksTimer = setTimeout(() => hideThanksModal(), Math.max(3000, Number(durationMs) || 4000));
}
function hideThanksModal() {
  // After closing, block any future showing until next successful order
  allowThanksModal = false;

  const backdrop = document.getElementById("thanksBackdrop");
  const modal = document.getElementById("thanksModal");

  if (thanksTimer) {
    clearTimeout(thanksTimer);
    thanksTimer = null;
  }

  if (backdrop) {
    backdrop.hidden = true;
    backdrop.style.display = "none";
    backdrop.style.pointerEvents = "none";
  }

  if (modal) {
    modal.hidden = true;
    modal.style.display = "none";
    modal.style.pointerEvents = "none";
  }
}

function buildOrderPayloadForServer() {
  const items = Object.entries(cart)
    .map(([id, qty]) => {
      const it = findItemById(id);
      if (!it) return null;
      const q = Number(qty) || 0;
      if (q <= 0) return null;
      return {
        // В БОТЕ всегда русский name:
        name: it.name?.ru ?? it.name?.en ?? it.name?.bg ?? id,
        qty: q,
        price: Number(it.price) || 0,
      };
    })
    .filter(Boolean);

  const subtotal = Number(cartSubtotal()) || 0;
  const fee = Number(deliveryFee(subtotal)) || 0;
  const total = subtotal + fee;

  return {
    phone: (phoneInput?.value || "").trim(),
    address: (addressInput?.value || "").trim(),
    comment: (commentInput?.value || "").trim(),
    receive: orderPrefs.receive,   // delivery | pickup
    payment: orderPrefs.payment,   // cash | card
    city: orderPrefs.city,
    subtotal,
    deliveryFee: fee,
    total,
    items,
  };
}

async function sendOrder() {
  const dict = i18n[currentLang] || i18n.ru;



  if (cartCount() === 0) {
    openCart();
    if (cartHintEl) {
      cartHintEl.hidden = false;
      cartHintEl.textContent = dict.cart_empty;
    }
    return;
  }

  const phone = (phoneInput?.value || "").trim();
  const address = (addressInput?.value || "").trim();

  if (!phone) {
    openCart();
    if (cartHintEl) {
      cartHintEl.hidden = false;
      cartHintEl.textContent = `${dict.form_phone}: *`;
    }
    phoneInput?.focus();
    return;
  }

  // address required only if delivery
  if (orderPrefs.receive === "delivery" && !address) {
    openCart();
    if (cartHintEl) {
      cartHintEl.hidden = false;
      cartHintEl.textContent = `${dict.form_address}: *`;
    }
    addressInput?.focus();
    return;
  }

  const payload = buildOrderPayloadForServer();

  try {
    const res = await fetch("/api/order", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(payload),
});

    if (!res.ok) throw new Error("bad response");

    // success
    cart = {};
    saveCart();
    renderCart();
    closeCart();

    // show modal 3–5 sec
    allowThanksModal = true;
    showThanksModal(undefined, undefined, 4000);

    // clear comment (optional)
    if (commentInput) commentInput.value = "";
  } catch (err) {
    console.error(err);
    allowThanksModal = false;
    openCart();
    if (cartHintEl) {
      cartHintEl.hidden = false;
      cartHintEl.textContent = "Ошибка отправки заказа. Проверьте, запущен ли бот (localhost:3001).";
    }
  }
}

// click on order button (guarded; works with dynamically created button)
function bindOrderBtnOnce() {
  const btn = document.getElementById("orderBtn");
  if (!btn || btn.dataset.bound) return;
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    sendOrder();
  });
  btn.dataset.bound = "1";
}
bindOrderBtnOnce();

const burger = document.querySelector(".burger");
const mobile = document.querySelector(".mobile");

if (burger && mobile) {
  burger.addEventListener("click", () => {
    const open = mobile.classList.toggle("is-open");
    burger.setAttribute("aria-expanded", String(open));
    mobile.setAttribute("aria-hidden", String(!open));
  });

  mobile.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      mobile.classList.remove("is-open");
      burger.setAttribute("aria-expanded", "false");
      mobile.setAttribute("aria-hidden", "true");
    });
  });
}

const revealEls = Array.from(document.querySelectorAll(".reveal"));
if (revealEls.length) {
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("is-visible")),
    { threshold: 0.12 }
  );
  revealEls.forEach((el) => io.observe(el));
}

const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = String(new Date().getFullYear());

document.querySelectorAll(".lang__btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const lang = btn.dataset.lang || "ru";
    applyLang(lang);
    renderMenu(lang);
    renderCart();
    updatePrefsUI();
    updateAddressVisibility();
  ensureCartFlowUI();
updateCartFlowUI();
  });
});

function goToMenu() {
  const el = document.querySelector("#menu");
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "start" });
}

document.addEventListener("click", (e) => {
  const a = e.target.closest('a[href="#menu"]');
  const btn = e.target.closest('[data-go="menu"]');
  if (a || btn) {
    e.preventDefault();
    goToMenu();
  }
});

applyLang(currentLang);
renderMenu(currentLang);
renderCart();

// init floating cart button
ensureFloatingCartBtn();
updateFloatingCartCount();


function pulseEl(el) {
  if (!el) return;
  el.classList.remove("pulse");
  // reflow для перезапуска анимации
  void el.offsetWidth;
  el.classList.add("pulse");
}


// Hide address if pickup on load
updateAddressVisibility();

// ===============================
// BOOT GUARD: never show "Thanks" modal on page load
// (fixes cases where modal HTML/CSS leaves it visible)
// ===============================
function forceHideThanksModalOnBoot() {
  // block showing until an actual successful order
  allowThanksModal = false;

  const backdrop = document.getElementById("thanksBackdrop");
  const modal = document.getElementById("thanksModal");

  if (thanksTimer) {
    clearTimeout(thanksTimer);
    thanksTimer = null;
  }

  if (backdrop) {
    backdrop.hidden = true;
    backdrop.style.display = "none";
    backdrop.style.pointerEvents = "none";
    backdrop.setAttribute("aria-hidden", "true");
  }

  if (modal) {
    modal.hidden = true;
    modal.style.display = "none";
    modal.style.pointerEvents = "none";
    modal.setAttribute("aria-hidden", "true");
  }
}

// Run immediately (in case elements already exist)
forceHideThanksModalOnBoot();

// Run on DOM ready
document.addEventListener("DOMContentLoaded", forceHideThanksModalOnBoot);

// Run on full load
window.addEventListener("load", forceHideThanksModalOnBoot);

// Run when returning from back/forward cache (iOS Safari часто так делает)
window.addEventListener("pageshow", forceHideThanksModalOnBoot);

// Re-apply cart layout fix on resize/orientation changes (mobile Safari/Chrome)
window.addEventListener("resize", () => {
  if (cartDrawer?.classList.contains("is-open")) applyMobileCartLayoutFix();
});
window.addEventListener("orientationchange", () => {
  if (cartDrawer?.classList.contains("is-open")) {
    // slight delay so viewport metrics are updated
    setTimeout(applyMobileCartLayoutFix, 60);
  }
});