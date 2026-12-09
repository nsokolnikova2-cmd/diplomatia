/* Дипломаты Джедаи — данные и отрисовка новостной ленты и летописи эпохи.
   Источники: официальная отчётность корпуса и открытый канон.
   Вымышленные события сюда намеренно не вносятся. */

(function () {
  'use strict';

  // Новости корпуса (по официальным документам и реестру)
  var NEWS = [
    {
      date: '2026-05-25',
      d: '25', m: 'мая 2026',
      tag: 'Миссии',
      title: '«Мёртвая зона»: договор о совместном противостоянии КНС',
      text: 'Во время дипломатической миссии «Мёртвая зона» (Яназин Скайвокер, дипломат-советник) переговоры были тяжёлыми, однако стороны договорились и подписали договор о совместном противостоянии КНС. Военным атташе при миссии оставлен CPT | Crimson.',
      source: null
    },
    {
      date: '2025-10-23',
      d: '23', m: 'октября 2025',
      tag: 'Миссии',
      title: 'Александрин: договориться с фракциями не удалось',
      text: 'Во время дипломатической миссии (Revard Folkrin совместно с Yun) войска благополучно прошли через город Александрин, однако договориться с Новой Конфедерацией и Легионом Солнца не удалось. Боевой вылет завершён без подписания соглашения.',
      source: null
    },
    {
      date: '2025-10-16',
      d: '16', m: 'октября 2025',
      tag: 'Миссии',
      title: '«Численность превосходит ожидания»: опорный пункт и вероятный союзник',
      text: 'Во время миссии под таким названием (Мелиор Дана, дипломат-советник 1-го класса, совместно с Rev Oron) Республика получила возможность разместить исследовательскую станцию — опорный пункт для переправы топлива и медикаментов — а также союзника с высокой вероятностью вступления в состав Галактической Республики.',
      source: null
    },
    {
      date: '2025-09-12',
      d: '12', m: 'сентября 2025',
      tag: 'Миссии',
      title: '«Меж двух огней»: договор с губернатором Yun',
      text: 'Во время Боевого вылета под названием «Меж двух огней» (San Senko, дипломатический посол Республики) переговоры были успешно проведены, подписан договор с Губернатором планеты Yun.',
      source: null
    },
    {
      date: '2025-09-06',
      d: '06', m: 'сентября 2025',
      tag: 'Миссии',
      title: '«Скрытая Атака»: договор с Грейсоном Джук',
      text: 'Во время Боевого вылета под названием «Скрытая Атака» (San Senko совместно с дипломатом Garite Milan) переговоры были успешно проведены, подписан договор с Грейсоном Джук.',
      source: null
    },
    {
      date: '2025-09-05',
      d: '05', m: 'сентября 2025',
      tag: 'Миссии',
      title: '«Держава Падшая За Вечер»: согласия не достигнуто',
      text: 'Во время Боевого вылета (Revard Folkrin совместно с дипломатом-советником) переговоры успехом не увенчались: Республика предложила 10 миллионов кредитов в обмен на присоединение, однако стороны к согласию не пришли. Задачи операции были выполнены; «мар», по всей видимости, погиб после бомбардировки.',
      source: null
    },
    {
      date: '2025-08-31',
      d: '31', m: 'августа 2025',
      tag: 'Миссии',
      title: '«Зима Близко»: контракт о передаче планеты Республике',
      text: 'Во время Боевого вылета под названием «Зима Близко» (San Senko совместно с Obi-Wan Kenobi и Bell Melan) переговоры были успешно проведены, заключён контракт о передаче планеты под Великую Армию Республики.',
      source: null
    },
    {
      date: '2025-08-28',
      d: '28', m: 'августа 2025',
      tag: 'Миссии',
      title: '«Война или Мир»: спор Родрианцев и Вуки улажен',
      text: 'Во время Боевого вылета под названием «Война или Мир» (Garite Milan, атташе, совместно с мастерами Анарюкией и Банном) был урегулирован конфликт Родрианцев и Вуки вокруг «магического камня» — источника Силы, поддерживавшего жизнь и экосистему планеты. Стороны пришли к компромиссу, Республика получила благоприятные условия для пользования ресурсами.',
      source: null
    },
    {
      date: '2025-08-26',
      d: '26', m: 'августа 2025',
      tag: 'Миссии',
      title: '«Тотальный Контроль»: планета переходит под Великую Армию Республики',
      text: 'Во время Боевого вылета (San Senko совместно с дипломатом-атташе Sem) переговоры были успешно проведены: заключён обоюдный контракт с Мэром, по которому планета вместо нейтралитета переходит под Великую Армию Республики. Ресурсные и кредитные потери Республики уменьшить не удалось.',
      source: null
    },
    {
      date: '2026-12-09',
      d: '09', m: 'декабря 2026',
      tag: 'Заявления',
      title: 'Официальный портал Дипломатического корпуса Республики открыт',
      text: 'Корпус запустил официальный портал: миссия, иерархия, реестр дипломатов и ссылки на официальные документы. Реестр на портале отображается из официальной таблицы корпуса и обновляется без правки сайта.',
      source: null
    },
    {
      date: '2026-11-30',
      d: '30', m: 'ноября 2026',
      tag: 'Состав',
      title: 'В корпус зачислен атташе Kit Fisto',
      text: 'По данным официальной таблицы корпуса, 30.11.2026 в Дипломатический корпус зачислен атташе Kit Fisto (DIP | AT).',
      source: { label: 'Официальный реестр', url: 'https://docs.google.com/spreadsheets/d/1hbJTbimy4dDpSPXBqUUpP_0-EzgLVhvYc5M1h-9zhYE/edit?usp=sharing' }
    },
    {
      date: '2026-11-23',
      d: '23', m: 'ноября 2026',
      tag: 'Инциденты',
      title: 'Инцидент с Вуки урегулирован дипломатическим вмешательством',
      text: 'На точке F-T между бойцами-клонами и Вуки разгорелся конфликт после сообщения о похищении представителя племени. Дипломаты Ордена и посол Республики мирно разрешили ситуацию; Вуки покинули территорию. По наблюдениям, речь могла идти о провокации, нацеленной на разрушение отношений Республики и народа Вуки.',
      source: { label: 'Отчёт № 047 · пример', url: 'https://docs.google.com/document/d/14ZTZvZdSVXhZbmJy6YLS2XKO9jZNT5XvTemHGJi6NO0/edit?usp=sharing' }
    },
    {
      date: '2026-11-06',
      d: '06', m: 'ноября 2026',
      tag: 'Состав',
      title: 'В корпус зачислен атташе Jony Roger',
      text: 'По данным официальной таблицы корпуса, 06.11.2026 в Дипломатический корпус зачислен атташе Jony Roger (DIP | AT).',
      source: { label: 'Официальный реестр', url: 'https://docs.google.com/spreadsheets/d/1hbJTbimy4dDpSPXBqUUpP_0-EzgLVhvYc5M1h-9zhYE/edit?usp=sharing' }
    },
    {
      date: '2026-10-14',
      d: '14', m: 'октября 2026',
      tag: 'Состав',
      title: 'В корпус зачислена дипломат-советник Luminara Unduli',
      text: 'По данным официальной таблицы корпуса, 14.10.2026 в Дипломатический корпус зачислена дипломат-советник Luminara Unduli (DIP | C).',
      source: { label: 'Официальный реестр', url: 'https://docs.google.com/spreadsheets/d/1hbJTbimy4dDpSPXBqUUpP_0-EzgLVhvYc5M1h-9zhYE/edit?usp=sharing' }
    },
    {
      date: '2026-10-03',
      d: '03', m: 'октября 2026',
      tag: 'Состав',
      title: 'В корпус зачислен атташе Adi Gallia',
      text: 'По данным официальной таблицы корпуса, 03.10.2026 в Дипломатический корпус зачислен атташе Adi Gallia (DIP | AT).',
      source: { label: 'Официальный реестр', url: 'https://docs.google.com/spreadsheets/d/1hbJTbimy4dDpSPXBqUUpP_0-EzgLVhvYc5M1h-9zhYE/edit?usp=sharing' }
    }
  ];

  // Летопись эпохи (открытый канон, для справки)
  var CHRONICLE = [
    {
      date: '21 ДБЯ',
      tag: 'История',
      title: 'Мирная инициатива',
      text: 'Сенатор Конфедерации Мина Бонтери и сенатор Республики Падме Амидала добились согласия на переговоры о мире между Галактической Республикой и Конфедерацией независимых систем. Инициатива сорвана после теракта на Корусанте и гибели Бонтери; переговоры так и не состоялись.'
    },
    {
      date: '21 ДБЯ',
      tag: 'История',
      title: 'Конференция на Мандалоре',
      text: 'На нейтральной планете Мандалор под председательством герцогини Сатин Крайз состоялась конференция делегаций Республики (Амидала, Органа, Мотма) и Конфедерации (Лавис, Во Этелл, Амита Фонти). Переговоры по признанию легитимности КНС зашли в тупик и были прерваны.'
    }
  ];

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }

  function itemHtml(n) {
    var src = n.source
      ? '<a class="news-source" href="' + esc(n.source.url) + '" target="_blank" rel="noopener noreferrer">' + esc(n.source.label) + ' ↗</a>'
      : '';
    return (
      '<li class="news-item">' +
        '<div class="news-date" aria-hidden="true"><span class="d">' + esc(n.d) + '</span><span class="m">' + esc(n.m) + '</span></div>' +
        '<div class="news-body">' +
          '<span class="tag tag-soft">' + esc(n.tag) + '</span>' +
          '<h3>' + esc(n.title) + '</h3>' +
          '<p>' + esc(n.text) + '</p>' +
          src +
        '</div>' +
      '</li>'
    );
  }

  function chronicleHtml(c) {
    return (
      '<li class="news-item chronicle-item">' +
        '<div class="news-date" aria-hidden="true"><span class="d d-era">' + esc(c.date) + '</span></div>' +
        '<div class="news-body">' +
          '<span class="tag tag-history">' + esc(c.tag) + '</span>' +
          '<h3>' + esc(c.title) + '</h3>' +
          '<p>' + esc(c.text) + '</p>' +
        '</div>' +
      '</li>'
    );
  }

  var sorted = NEWS.slice().sort(function (a, b) { return b.date.localeCompare(a.date); });

  // Блок «Обновлено» в подвале
  var footUpdated = document.getElementById('foot-updated');
  if (footUpdated && sorted.length) {
    var latest = sorted[0];
    var parts = latest.date.split('-');
    footUpdated.textContent = 'Обновлено: ' + parts[2] + '.' + parts[1] + '.' + parts[0];
  }

  // Лента на главной (последние 5)
  var homeList = document.getElementById('home-news');
  if (homeList) {
    homeList.innerHTML = sorted.slice(0, 5).map(itemHtml).join('');
  }

  // Страница «Новости»: фильтры, поиск, летопись
  var listEl = document.getElementById('news-list');
  if (listEl) {
    var chips = document.querySelectorAll('.chip[data-tag]');
    var searchEl = document.getElementById('news-search');
    var emptyEl = document.getElementById('news-empty');
    var state = { tag: 'Все', q: '' };

    function matches(n) {
      if (state.tag !== 'Все' && n.tag !== state.tag) return false;
      if (!state.q) return true;
      var hay = (n.title + ' ' + n.text + ' ' + n.tag).toLowerCase();
      return hay.indexOf(state.q) !== -1;
    }

    function render() {
      var items = sorted.filter(matches);
      listEl.innerHTML = items.map(itemHtml).join('');
      if (emptyEl) emptyEl.hidden = items.length !== 0;
    }

    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        state.tag = chip.getAttribute('data-tag');
        chips.forEach(function (c) { c.setAttribute('aria-pressed', String(c === chip)); });
        render();
      });
    });

    if (searchEl) {
      try {
        var q = new URLSearchParams(window.location.search).get('q');
        if (q) { state.q = q.toLowerCase(); searchEl.value = q; }
      } catch (e) { /* старые браузеры — просто без параметра */ }
      searchEl.addEventListener('input', function () {
        state.q = searchEl.value.trim().toLowerCase();
        render();
      });
    }

    render();

    var chronList = document.getElementById('chronicle-list');
    if (chronList) chronList.innerHTML = CHRONICLE.map(chronicleHtml).join('');
  }
})();
