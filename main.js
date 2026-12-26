const photo = (id, width = 1800) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;

const destinations = [
  {
    country: 'Франция', english: 'FRANCE', region: 'ЕВРОПА', subtitle: 'Искусство жить красиво',
    copy: 'Медленные завтраки, золотой свет на старых фасадах и дороги, которые хочется проехать без спешки.',
    best: 'МАЙ—СЕНТЯБРЬ', coords: '48°51′ N　2°21′ E',
    image: photo('photo-1502602898657-3e91760cbb34'),
    cities: [
      {name:'Париж', english:'PARIS', note:'Город света и длинных вечеров', image:photo('photo-1499856871958-5b9627545d1a',700), subtitle:'Оставьте план на потом.', description:'Утро с кофе на углу, прогулка вдоль Сены и город, который каждый раз рассказывает новую историю.', tags:['ИСКУССТВО','КАФЕ','ПРОГУЛКИ'], coords:'48°51′ N　2°21′ E'},
      {name:'Ницца', english:'NICE', note:'Лазурный берег, совсем рядом', image:photo('photo-1498307833015-e7b400441eb8',700), subtitle:'Соль на коже, солнце в бокале.', description:'Пастельные фасады старого города встречаются с бирюзовым морем — день здесь легко растянуть до вечера.', tags:['МОРЕ','СТАРЫЙ ГОРОД','СОЛНЦЕ'], coords:'43°42′ N　7°16′ E'},
      {name:'Анси', english:'ANNECY', note:'Альпийская тишина у воды', image:photo('photo-1500530855697-b586d89ba3ee',700), subtitle:'Горы отражаются в каждом окне.', description:'Каналы, цветочные мосты и озеро среди Альп. Идеальное место, чтобы сменить городской ритм на неспешный.', tags:['ОЗЕРО','АЛЬПЫ','ВЕЛОПРОГУЛКИ'], coords:'45°54′ N　6°07′ E'},
      {name:'Бордо', english:'BORDEAUX', note:'Вино, камень и река', image:photo('photo-1533105079780-92b9be482077',700), subtitle:'Хороший вкус — в мелочах.', description:'Светлый южный камень, извилистые улицы и длинный стол в маленьком винном баре у набережной.', tags:['АРХИТЕКТУРА','ВИНО','ГАСТРОНОМИЯ'], coords:'44°50′ N　0°34′ W'}
    ]
  },
  {
    country: 'Япония', english: 'JAPAN', region: 'АЗИЯ', subtitle: 'Тишина между мгновениями',
    copy: 'Неоновые улицы и горные тропы. Чай, поезда и красота в вещах, на которые обычно не смотришь.',
    best: 'МАРТ—МАЙ', coords: '35°40′ N　139°41′ E', image:photo('photo-1493976040374-85c8e12f0c0e'),
    cities: [
      {name:'Киото',english:'KYOTO',note:'Храмы в утреннем тумане',image:photo('photo-1493976040374-85c8e12f0c0e',700),subtitle:'Дайте городу проснуться.',description:'Кедровые ворота, чайные домики и тихие улочки, где история чувствуется в каждом шаге.',tags:['ХРАМЫ','ТРАДИЦИИ','САДЫ'],coords:'35°00′ N　135°46′ E'},
      {name:'Токио',english:'TOKYO',note:'Неон и скрытые переулки',image:photo('photo-1540959733332-eab4deabeeaf',700),subtitle:'Город на вашей частоте.',description:'Потеряйтесь среди улиц Сибуи, найдите виниловый бар и дайте этому огромному городу удивить вас.',tags:['ГОРОД','ЕДА','НОЧЬ'],coords:'35°40′ N　139°41′ E'},
      {name:'Хаконе',english:'HAKONE',note:'Горячие источники у Фудзи',image:photo('photo-1478436127897-769e1b3f0f36',700),subtitle:'Горы, облака, горячая вода.',description:'Открытая купальня, пар над лесом и вид на Фудзи. Здесь лучше всего ничего не планировать.',tags:['ОНСЭН','ГОРЫ','ОТДЫХ'],coords:'35°14′ N　139°06′ E'},
      {name:'Наосима',english:'NAOSHIMA',note:'Остров современного искусства',image:photo('photo-1518005020951-eccb494ad742',700),subtitle:'Искусство у самого моря.',description:'Уединённый остров, где архитектура, море и современное искусство становятся частью одного пейзажа.',tags:['ИСКУССТВО','ОСТРОВ','АРХИТЕКТУРА'],coords:'34°27′ N　133°59′ E'}
    ]
  },
  {
    country: 'Исландия', english: 'ICELAND', region: 'СЕВЕРНАЯ ЕВРОПА', subtitle: 'На краю привычного мира',
    copy: 'Чёрные пляжи, ледниковые лагуны и небо, которое меняет цвет быстрее, чем вы успеете достать камеру.',
    best: 'ИЮНЬ—СЕНТЯБРЬ', coords: '64°08′ N　21°56′ W', image:photo('photo-1476610182048-b716b8518aae'),
    cities: [
      {name:'Рейкьявик',english:'REYKJAVÍK',note:'Маленькая столица больших идей',image:photo('photo-1476610182048-b716b8518aae',700),subtitle:'Город с северным характером.',description:'Цветные крыши, тёплые бассейны под открытым небом и кофейни, в которых можно переждать любой ветер.',tags:['ГОРОД','ТЕРМАЛЬНЫЕ ВОДЫ','ДИЗАЙН'],coords:'64°08′ N　21°56′ W'},
      {name:'Вик',english:'VÍK',note:'Чёрный песок и Атлантика',image:photo('photo-1473116763249-2faaef81ccda',700),subtitle:'Там, где земля кончается.',description:'Дорога приводит к океану, базальтовым скалам и бескрайнему чёрному берегу под низким небом.',tags:['ОКЕАН','ПЛЯЖ','ПЕЙЗАЖИ'],coords:'63°25′ N　19°00′ W'},
      {name:'Акюрейри',english:'AKUREYRI',note:'Тихая гавань северного фьорда',image:photo('photo-1464822759023-fed622ff2c3b',700),subtitle:'Север дышит медленнее.',description:'Маленькие улочки спускаются к фьорду, а за городом уже ждут водопады и широкие долины.',tags:['ФЬОРДЫ','ВОДОПАДЫ','СЕВЕР'],coords:'65°41′ N　18°05′ W'},
      {name:'Хёбн',english:'HÖFN',note:'Ледники и рыбацкие лодки',image:photo('photo-1464278533981-50106e6176b1',700),subtitle:'Ледниковая тишина.',description:'На краю ледниковой лагуны жизнь замедляется. В ясный день вода отражает горы, словно зеркало.',tags:['ЛЕДНИКИ','ЛАГУНА','ДОРОГА'],coords:'64°15′ N　15°12′ W'}
    ]
  },
  {
    country: 'Перу', english: 'PERU', region: 'ЮЖНАЯ АМЕРИКА', subtitle: 'Следуйте за облаками',
    copy: 'Дорога в Анды ведёт сквозь древние города, террасные долины и рынки, полные ароматов и цвета.',
    best: 'МАЙ—ОКТЯБРЬ', coords: '13°31′ S　71°58′ W', image:photo('photo-1526392060635-9d6019884377'),
    cities: [
      {name:'Куско',english:'CUSCO',note:'Город между эпохами',image:photo('photo-1526392060635-9d6019884377',700),subtitle:'Высоко над повседневным.',description:'Каменные стены инков, балконы с цветами и горный воздух. Куско хочется рассматривать медленно.',tags:['АНДЫ','ИСТОРИЯ','РЫНКИ'],coords:'13°31′ S　71°58′ W'},
      {name:'Лима',english:'LIMA',note:'Океанский воздух и кухня мира',image:photo('photo-1531968455001-5c5272a41129',700),subtitle:'Вкус места — на первом месте.',description:'Туманное побережье, тихие дворики и одна из самых интересных кухонь континента.',tags:['ЕДА','ОКЕАН','АРХИТЕКТУРА'],coords:'12°02′ S　77°02′ W'},
      {name:'Арекипа',english:'AREQUIPA',note:'Белый город у вулканов',image:photo('photo-1516026672322-bc52d61a55d5',700),subtitle:'Город, высеченный из света.',description:'Белый вулканический камень сияет на солнце, а горы на горизонте напоминают о масштабе Анд.',tags:['ВУЛКАНЫ','ИСТОРИЯ','СОЛНЦЕ'],coords:'16°24′ S　71°32′ W'},
      {name:'Паракас',english:'PARACAS',note:'Пустыня встречается с морем',image:photo('photo-1469474968028-56623f02e42e',700),subtitle:'Пейзаж вне времени.',description:'Золотые дюны обрываются в холодный Тихий океан. Один из тех пейзажей, которые остаются с вами.',tags:['ПУСТЫНЯ','МОРЕ','ПРИРОДА'],coords:'13°50′ S　76°15′ W'}
    ]
  }
];

const backdrop = document.querySelector('#backdrop');
const countryList = document.querySelector('#countryList');
const cityList = document.querySelector('#cityList');
const cityDrawer = document.querySelector('#cityDrawer');
const cityScreen = document.querySelector('#cityScreen');
const mapPanel = document.querySelector('#mapPanel');
const hero = document.querySelector('.hero');
const curtain = document.querySelector('#curtain');
let countryIndex = 0;
let cityIndex = 0;
let inCity = false;
let busy = false;
let touchStartY = 0;

const current = () => destinations[countryIndex];
const currentCity = () => current().cities[cityIndex];
const setBackdrop = (url) => {
  backdrop.style.backgroundImage = `url("${url}")`;
  backdrop.classList.remove('shift');
  requestAnimationFrame(() => requestAnimationFrame(() => backdrop.classList.add('shift')));
};

function buildCountryNav() {
  countryList.innerHTML = destinations.map((item, index) => `<button class="country-tab${index === countryIndex ? ' active' : ''}" type="button" data-country="${index}">${item.country}</button>`).join('');
  document.querySelector('#mapCountryList').innerHTML = destinations.map((item, index) => `<button class="map-country-button" type="button" data-country="${index}">${String(index + 1).padStart(2,'0')}　${item.country}</button>`).join('');
}

function renderCountry(animate = true) {
  const item = current();
  if (animate) hero.classList.add('out');
  setBackdrop(item.image);
  document.querySelector('#countryEyebrow').textContent = `${item.english} · ${item.region}`;
  document.querySelector('#countryTitle').textContent = item.country;
  document.querySelector('#countrySubtitle').textContent = item.subtitle;
  document.querySelector('#countryCopy').textContent = item.copy;
  document.querySelector('#countryCitiesCount').textContent = `${String(item.cities.length).padStart(2,'0')} ГОРОДА`;
  document.querySelector('#countryBestTime').textContent = `ЛУЧШЕЕ ВРЕМЯ · ${item.best}`;
  document.querySelector('#locationStamp').textContent = item.coords;
  document.querySelector('#railIndex').textContent = `${String(countryIndex + 1).padStart(2,'0')} / ${String(destinations.length).padStart(2,'0')}`;
  document.querySelector('#progressLabel').textContent = String(countryIndex + 1).padStart(2,'0');
  document.querySelector('#progressFill').style.width = `${((countryIndex + 1) / destinations.length) * 100}%`;
  countryList.querySelectorAll('.country-tab').forEach((tab, index) => tab.classList.toggle('active', index === countryIndex));
  renderCities();
  window.setTimeout(() => hero.classList.remove('out'), animate ? 180 : 0);
}

function renderCities() {
  cityList.innerHTML = current().cities.map((city, index) => `<button type="button" class="city-card" data-city="${index}"><span class="city-thumb" style="background-image:url('${city.image}')"></span><span class="city-card-info"><small>${city.english}</small><strong>${city.name}</strong><em>${city.note}</em></span><span class="city-arrow">↗</span></button>`).join('');
  document.querySelector('#drawerCount').textContent = `01 — ${String(current().cities.length).padStart(2,'0')}`;
}

function setCountry(index) {
  if (index < 0 || index >= destinations.length || index === countryIndex) return;
  countryIndex = index;
  cityIndex = 0;
  if (inCity) showCity(0, false);
  renderCountry();
}

function showCity(index, animate = true) {
  cityIndex = (index + current().cities.length) % current().cities.length;
  const city = currentCity();
  inCity = true;
  cityDrawer.classList.remove('open');
  cityScreen.classList.add('active');
  cityScreen.setAttribute('aria-hidden', 'false');
  hero.style.visibility = 'hidden';
  setBackdrop(city.image.replace('&w=700', '&w=1800'));
  document.querySelector('#cityCountryLabel').textContent = `${current().english} · ГОРОД ${String(cityIndex + 1).padStart(2,'0')}`;
  document.querySelector('#cityTitle').textContent = city.name;
  document.querySelector('#cityDescription').textContent = city.subtitle;
  document.querySelector('#cityDetail').textContent = city.description;
  document.querySelector('#cityTags').innerHTML = city.tags.map(tag => `<span class="city-tag">${tag}</span>`).join('');
  document.querySelector('#cityCaption').textContent = `${city.english}, ${current().english}`;
  document.querySelector('#locationStamp').textContent = city.coords;
  if (animate) {
    cityScreen.classList.remove('active');
    requestAnimationFrame(() => requestAnimationFrame(() => cityScreen.classList.add('active')));
  }
}

function leaveCity() {
  inCity = false;
  cityScreen.classList.remove('active');
  cityScreen.setAttribute('aria-hidden', 'true');
  hero.style.visibility = '';
  renderCountry();
}

function openCity(index) {
  if (busy) return;
  busy = true;
  cityIndex = index;
  curtain.classList.remove('leave');
  curtain.classList.add('run');
  window.setTimeout(() => {
    showCity(index, false);
    curtain.classList.add('leave');
    window.setTimeout(() => { curtain.classList.remove('run','leave'); busy = false; }, 650);
  }, 520);
}

function nextCity(direction) {
  if (!inCity || busy) return;
  const next = (cityIndex + direction + current().cities.length) % current().cities.length;
  showCity(next);
}

countryList.addEventListener('click', event => {
  const button = event.target.closest('[data-country]');
  if (button) setCountry(Number(button.dataset.country));
});
cityList.addEventListener('click', event => {
  const button = event.target.closest('[data-city]');
  if (button) openCity(Number(button.dataset.city));
});
document.querySelector('#exploreButton').addEventListener('click', () => cityDrawer.classList.toggle('open'));
document.querySelector('#backButton').addEventListener('click', leaveCity);
document.querySelector('#cityNext').addEventListener('click', () => nextCity(1));
document.querySelector('#mapToggle').addEventListener('click', event => {
  const open = !mapPanel.classList.contains('open');
  mapPanel.classList.toggle('open', open);
  mapPanel.setAttribute('aria-hidden', String(!open));
  event.currentTarget.setAttribute('aria-expanded', String(open));
  cityDrawer.classList.remove('open');
});
document.querySelector('#mapClose').addEventListener('click', () => {
  mapPanel.classList.remove('open');
  mapPanel.setAttribute('aria-hidden','true');
  document.querySelector('#mapToggle').setAttribute('aria-expanded','false');
});
mapPanel.addEventListener('click', event => {
  const target = event.target.closest('[data-country]');
  if (!target) return;
  setCountry(Number(target.dataset.country));
  mapPanel.classList.remove('open');
  mapPanel.setAttribute('aria-hidden','true');
  document.querySelector('#mapToggle').setAttribute('aria-expanded','false');
});
mapPanel.querySelectorAll('.map-pin').forEach(pin => pin.addEventListener('keydown', event => {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    setCountry(Number(pin.dataset.country));
    mapPanel.classList.remove('open');
    mapPanel.setAttribute('aria-hidden','true');
    document.querySelector('#mapToggle').setAttribute('aria-expanded','false');
  }
}));
mapPanel.querySelectorAll('.map-pin').forEach(pin => pin.addEventListener('click', () => {
  setCountry(Number(pin.dataset.country));
  mapPanel.classList.remove('open');
  mapPanel.setAttribute('aria-hidden','true');
  document.querySelector('#mapToggle').setAttribute('aria-expanded','false');
}));

let wheelLocked = false;
window.addEventListener('wheel', event => {
  if (Math.abs(event.deltaY) < 20 || wheelLocked || mapPanel.classList.contains('open')) return;
  if (cityDrawer.classList.contains('open')) {
    if (event.target.closest('.city-drawer') && Math.abs(event.deltaY) > 30) return;
    cityDrawer.classList.remove('open');
  }
  wheelLocked = true;
  window.setTimeout(() => { wheelLocked = false; }, 850);
  if (inCity) nextCity(event.deltaY > 0 ? 1 : -1);
  else setCountry(countryIndex + (event.deltaY > 0 ? 1 : -1));
}, {passive:true});
window.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    if (mapPanel.classList.contains('open')) document.querySelector('#mapClose').click();
    else if (inCity) leaveCity();
    else cityDrawer.classList.remove('open');
  }
  if (event.key === 'ArrowDown' || event.key === 'ArrowRight') inCity ? nextCity(1) : setCountry(countryIndex + 1);
  if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') inCity ? nextCity(-1) : setCountry(countryIndex - 1);
});
window.addEventListener('touchstart', event => { touchStartY = event.touches[0].clientY; }, {passive:true});
window.addEventListener('touchend', event => {
  if (mapPanel.classList.contains('open')) return;
  const diff = touchStartY - event.changedTouches[0].clientY;
  if (Math.abs(diff) < 55) return;
  if (cityDrawer.classList.contains('open')) { cityDrawer.classList.remove('open'); return; }
  inCity ? nextCity(diff > 0 ? 1 : -1) : setCountry(countryIndex + (diff > 0 ? 1 : -1));
}, {passive:true});
window.addEventListener('pointermove', event => {
  if (matchMedia('(pointer: coarse)').matches || mapPanel.classList.contains('open')) return;
  const x = (event.clientX / innerWidth - .5) * -7;
  const y = (event.clientY / innerHeight - .5) * -5;
  backdrop.style.backgroundPosition = `calc(50% + ${x}px) calc(50% + ${y}px)`;
});

buildCountryNav();
renderCountry(false);
