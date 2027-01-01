/* ВСЕ ССЫЛКИ САЙТА В ОДНОМ МЕСТЕ.
   Завели канал: вставьте адрес между кавычками, и он сам появится на главной,
   на странице игры, в гайде и на странице rustamchu.ru/links/, которую открывает игра.
   Пустые строки на сайте не видны. Игру для этого обновлять не надо. */
window.LINKS = {
  rustore:   "",   // страница «Отсечённых земель» в RuStore
  vk:        "",
  vkvideo:   "",
  telegram:  "https://t.me/rust_a_m",   // сейчас личный, замените на канал игры
  max:       "",
  habr:      "",
  dtf:       "",
  pikabu:    "",
  tenchat:   "",
  youtube:   "",
  instagram: "",   // появится с обязательной пометкой о запрете Meta в РФ
  github:    "https://github.com/RustamChu",
  ishodniki: "",   // открытый репозиторий с исходниками игры
  mail:      "rustamchuchuev111@gmail.com"   // лучше завести отдельную почту для игроков
};
/* ниже ничего менять не нужно: показывает ссылки на страницах */
window.showLinks = function(){
  const L = window.LINKS, $ = i => document.getElementById(i);
  const N = {rustore:['RuStore','Скачать игру и оставить отзыв'],vk:['ВКонтакте','Новости, клипы, сообщество'],vkvideo:['VK Видео','Длинные ролики'],telegram:['Telegram','Написать автору'],max:['MAX','Короткие новости'],habr:['Хабр','Как это устроено внутри'],dtf:['DTF','Дневник разработки'],pikabu:['Пикабу','Истории из разработки'],tenchat:['TenChat','Для заказчиков'],youtube:['YouTube','Ролики'],instagram:['Instagram*','Кадры и рисунки'],ishodniki:['Исходный код игры','По лицензии GPL-3.0'],github:['GitHub','Код проектов']};
  const add = (href, name, text) => { const a = document.createElement('a'), b = document.createElement('b'), s = document.createElement('span'); a.href = href; b.textContent = name; s.textContent = text; a.append(b, s); $('list').append(a); };
  if ($('list')) { for (const k in N) if (L[k]) add(L[k], N[k][0], N[k][1]); if (L.mail) add('mailto:' + L.mail, 'Почта', L.mail); }
  document.querySelectorAll('[data-store]').forEach(a => { if (L.rustore) { a.href = L.rustore; a.removeAttribute('aria-disabled'); a.textContent = 'Скачать в RuStore'; } });
  document.querySelectorAll('[data-mail]').forEach(a => { a.href = 'mailto:' + L.mail; if (!a.textContent) a.textContent = L.mail; });
  if ($('meta')) $('meta').hidden = !L.instagram;
};
