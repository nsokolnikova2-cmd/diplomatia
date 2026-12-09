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
      text: 'Дипломатическая миссия «Мёртвая зона» (Энакин Скайуокер, дипломат-советник). Переговоры были тяжёлые, однако стороны смогли договориться и подписали договор о совместном противостоянии КНС, оставив CPT | Crimson в качестве военного атташе.',
      source: null
    },
    {
      date: '2025-10-23',
      d: '23', m: 'октября 2025',
      tag: 'Миссии',
      title: 'Александрия: договориться с Новой Конфедерацией и Легионом Солнца не удалось',
      text: 'Rev Oron и Yun разделились для добычи информации: Oron добился прохода войск через Александрию, Yun вёл переговоры с остальными как представитель совета. Позднее они пришли к единому мнению по ресурсному договору с Братством Дэш (контакт Дэшь FM Krait), после чего вернулись в Александрию для переговоров с Новой Конфедерацией и Легионом Солнца. К согласию не пришли; базы обеих фракций были уничтожены.',
      source: null
    },
    {
      date: '2025-10-16',
      d: '16', m: 'октября 2025',
      tag: 'Миссии',
      title: '«Численность превосходит ожидания»: исследовательская станция и вероятный союзник',
      text: 'Миссия (Мелиор Одана, дипломат-советник 1-го класса, совместно с Rev Oron, дипломат-советником) закончилась весьма успешно. Республика получила возможность разместить исследовательскую станцию — опорный пункт для переправы топлива и медикаментов (бойцов — после обсуждений), а также союзника с высокой вероятностью вступления в состав Галактической Республики.',
      source: null
    },
    {
      date: '2025-09-12',
      d: '12', m: 'сентября 2025',
      tag: 'Миссии',
      title: '«Меж двух огней»: договор с губернатором планеты Yun',
      text: 'Во время Боевого вылета «Меж двух огней» (San Senko, дипломатический посол Республики) переговоры были успешно проведены; подписан договор с Губернатором планеты Yun.',
      source: null
    },
    {
      date: '2025-09-06',
      d: '06', m: 'сентября 2025',
      tag: 'Миссии',
      title: '«Скрытая Атака»: подписан договор с Графом Дуку',
      text: 'Во время Боевого вылета «Скрытая Атака» (San Senko совместно с дипломатом Gavris Miller) переговоры были успешно проведены; Gavris Miller внёс неоценимый вклад. Подписан договор с Графом Дуку.',
      source: null
    },
    {
      date: '2025-09-05',
      d: '05', m: 'сентября 2025',
      tag: 'Миссии',
      title: '«Держава Павшая За Вечер»: согласия не достигнуто',
      text: 'Во время Боевого вылета «Держава Павшая За Вечер» (Rev Oron, атташе Республики, совместно с дипломатом-советником Sona Vett) переговоры с мэром планеты Аделон не увенчались успехом: мэр предложил 10 миллионов кредитов в обмен на присоединение к Республике. К согласию не пришли; по словам участника, задача операции была выполнена, а мэр, судя по всему, погиб после бомбардировки.',
      source: null
    },
    {
      date: '2025-08-31',
      d: '31', m: 'августа 2025',
      tag: 'Миссии',
      title: '«Зима близко»: планета переходит под Великую Армию Республики',
      text: 'Во время Боевого вылета «Зима близко» (San Senko совместно с Obi-Wan Kenobi и Bell Helan) переговоры были успешно проведены; Obi-Wan Kenobi внёс неоценимый вклад. Заключён контракт, по которому планета переходит под Великую Армию Республики.',
      source: null
    },
    {
      date: '2025-08-28',
      d: '28', m: 'августа 2025',
      tag: 'Миссии',
      title: '«Война или Мир»: мир между Родианцами и Вуки на Эндоре',
      text: 'Во время Боевого вылета «Война или Мир» (Gavris Miller, атташе Республики, совместно с мастером Аннархией и мастером Беллом) дипломаты направились на планету Эндор. Между племенами Родианцев и Вуки разгорелся конфликт из-за поломки «Магического камня» — источника Силы, поддерживавшего жизнь и экосистему планеты. Гарантировав помощь сторонам и разобравшись с камнем, дипломаты нашли компромисс и заключили между Вуки и Родианцами мир. Республика получила благоприятные условия для пользования Эндором.',
      source: null
    },
    {
      date: '2025-08-26',
      d: '26', m: 'августа 2025',
      tag: 'Миссии',
      title: '«Тотальный Контроль»: планета переходит под Великую Армию Республики',
      text: 'Во время Боевого вылета «Тотальный Контроль» (San Senko совместно с дипломатом-атташе Sem Hacer, который наблюдал и впитывал информацию) переговоры были успешно проведены: заключён обновлённый контракт с Мэром — вместо нейтралитета планета переходит под Великую Армию Республики. Из-за того, что сенатор Республики «выложил все сразу на разговоре», потери Республики в ресурсах и кредитах уменьшить не удалось.',
      source: null
    },
    {
      date: '2026-12-09',
      d: '09', m: 'декабря 2026',
      tag: 'Заявления',
      title: 'Официальный портал Дипломатического корпуса Республики открыт',
      text: 'Корпус запустил официальный портал: миссия, иерархия, реестр дипломатов и новостная лента. Реестр на портале отображается из официальной таблицы корпуса и обновляется без правки сайта.',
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
      text: 'По словам вукин, кто-то сказал, что клоны выкрали их собрата и отвезли на F-T. Между бойцами-клонами и Вуки разгорелся конфликт, который удалось потушить при вмешательстве Ордена Джедаев. Посол Республики Revard Folkrin договорился с Вуки — они покинули территорию. Скорее всего это была провокация третьей стороны, нацеленная на разрушение отношений Республики и народа Вуки.',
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
