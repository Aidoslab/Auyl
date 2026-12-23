// ---- Осы жерді өзгертіңіз ----
const SHOP = {
  whatsapp: '',              // мысалы: '77001234567' (тек сандар)
  phone: 'Нөміріңізді қосыңыз',
  address: 'Мекенжайыңызды қосыңыз',
  hours: 'Жұмыс уақытын қосыңыз',
};
const S = ['S', 'M', 'L', 'XL', 'XXL'], P = ['30', '32', '34', '36', '38'], F = ['40', '41', '42', '43', '44', '45'];
const ITEMS = [
  { id: 'suit', cat: 'Ресми', name: 'Торкөз костюм', price: 95000, sizes: S, text: 'Пиджак, кеудеше және шалбар. Жұмысқа және салтанатты кешке.' },
  { id: 'bomber', cat: 'Сырт киім', name: 'Бомбер күрте', price: 45000, sizes: S, text: 'Терракота түсті жеңіл бомбер, алды сыдырмалы.' },
  { id: 'denim', cat: 'Сырт киім', name: 'Джинсы күрте', price: 39000, sizes: S, text: 'Қою көк джинсы күрте, жағасы қоңыр.' },
  { id: 'jacket', cat: 'Сырт киім', name: 'Былғары күрте', price: 75000, sizes: S, text: 'Қысқа пішімді қара күрте. Джинсы және футболкамен жақсы үйлеседі.' },
  { id: 'shirt', cat: 'Ресми', name: 'Ақ көйлек', price: 18000, sizes: S, text: 'Костюммен де, жеке де киюге болатын көйлек.' },
  { id: 'sweat', cat: 'Күнделікті', name: 'Ақ свитшот', price: 26000, sizes: S, text: 'Дөңгелек жағалы, бір түсті свитшот.' },
  { id: 'chinos', cat: 'Күнделікті', name: 'Чинос шалбар', price: 22000, sizes: P, text: 'Құм түстес шалбар. Өлшемі бел айналымы бойынша, дюйммен.' },
  { id: 'long', cat: 'Күнделікті', name: 'Қара лонгслив', price: 14000, sizes: S, text: 'Ұзын жеңді, бір түсті қара лонгслив.' },
  { id: 'tee', cat: 'Күнделікті', name: 'Ақ футболка', price: 9000, sizes: S, text: 'Күнделікті киетін бір түсті футболка.' },
  { id: 'jeans', cat: 'Күнделікті', name: 'Тік джинсы', price: 24000, sizes: P, text: 'Тік пішімді джинсы. Өлшемі бел айналымы бойынша, дюйммен.' },
  { id: 'sneaker', cat: 'Аяқ киім', name: 'Кроссовка', price: 38000, sizes: F, text: 'Торлы үсті, қалың ақ табаны бар күнделікті кроссовка.' },
  { id: 'shoes', cat: 'Аяқ киім', name: 'Былғары туфли', price: 42000, sizes: F, text: 'Костюмге және классикалық шалбарға арналған туфли.' },
];
// ------------------------------
{
  const $ = id => document.getElementById(id);
  const money = n => String(n).replace(/\B(?=(\d{3})+$)/g, ' ') + ' ₸';
  const find = id => ITEMS.find(i => i.id === id);
  const src = i => `images/${i.id}.jpg`;
  let cat = 'Барлығы', cur, size, cart = [];
  try { cart = JSON.parse(localStorage.getItem('cart') || '[]').filter(l => find(l.id)); } catch {}

  // Каталог: ортадан алыстаған сайын карточка тереңге бұрылады
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const bend = () => {
    const g = $('grid'), mid = g.scrollLeft + g.clientWidth / 2; if (still) return;
    for (const c of g.children) {
      const d = (c.offsetLeft + c.offsetWidth / 2 - mid) / c.offsetWidth, a = Math.min(Math.abs(d), 3);
      c.firstElementChild.style.transform = `translateX(${-d * Math.min(a, 2) * 5}%) translateZ(${-a * 90}px) rotateY(${Math.max(-1, Math.min(1, d)) * -38}deg)`;
      c.style.zIndex = 10 - Math.round(a * 2);
    }
  };
  const step = n => { const g = $('grid'), mid = g.scrollLeft + g.clientWidth / 2, c = [...g.children], at = c.reduce((b, e, i) => Math.abs(e.offsetLeft + e.offsetWidth / 2 - mid) < Math.abs(c[b].offsetLeft + c[b].offsetWidth / 2 - mid) ? i : b, 0), to = c[Math.max(0, Math.min(c.length - 1, at + n))]; g.scrollTo({ left: to.offsetLeft + to.offsetWidth / 2 - g.clientWidth / 2, behavior: still ? 'auto' : 'smooth' }); };
  const drawGrid = () => {
    $('filters').innerHTML = ['Барлығы', ...new Set(ITEMS.map(i => i.cat))].map(c => `<button data-cat="${c}" aria-pressed="${c === cat}">${c}</button>`).join('');
    $('grid').innerHTML = ITEMS.filter(i => cat === 'Барлығы' || i.cat === cat).map(i => `<button class="card" data-id="${i.id}"><span class="tilt"><img src="${src(i)}" alt="" loading="lazy"><span>${i.name}</span><span class="price">${money(i.price)}</span></span></button>`).join('');
    $('grid').scrollLeft = 0; bend();
  };
  const drawSizes = () => {
    $('iSizes').innerHTML = cur.sizes.map(s => `<button data-size="${s}" aria-pressed="${s === size}">${s}</button>`).join('');
    $('add').disabled = !size; $('add').textContent = size ? 'Себетке салу' : 'Өлшемін таңдаңыз';
  };
  const drawCart = () => {
    try { localStorage.setItem('cart', JSON.stringify(cart)); } catch {}
    $('count').textContent = cart.reduce((a, l) => a + l.n, 0);
    $('lines').innerHTML = cart.map((l, k) => { const i = find(l.id); return `<div class="row"><img src="${src(i)}" alt=""><div>${i.name}<small>Өлшемі ${l.size}</small>${money(i.price * l.n)}</div><div class="q"><button data-q="-1" data-k="${k}" aria-label="Азайту">−</button><b>${l.n}</b><button data-q="1" data-k="${k}" aria-label="Көбейту">+</button></div></div>`; }).join('') || '<p>Себет бос. Каталогтан тауар таңдаңыз.</p>';
    $('total').textContent = cart.length ? 'Барлығы: ' + money(cart.reduce((a, l) => a + find(l.id).price * l.n, 0)) : '';
    $('order').hidden = !cart.length; $('order').style.display = cart.length ? '' : 'none'; $('msg').textContent = '';
  };
  $('filters').onclick = e => { const b = e.target.closest('[data-cat]'); if (b) { cat = b.dataset.cat; drawGrid(); $('filters').querySelector('[aria-pressed=true]').focus(); } };
  const color = () => cur.id === 'sneaker' ? $('colors').querySelector('[aria-pressed=true]').textContent.trim() : '';
  const open = id => {
    cur = find(id); size = null;
    $('iImg').src = src(cur); $('iImg').alt = cur.name; $('iName').textContent = cur.name; $('iPrice').textContent = money(cur.price); $('iText').textContent = cur.text + (color() ? ` Таңдалған түсі: ${color().toLowerCase()}.` : '');
    drawSizes(); $('item').showModal();
  };
  window.openItem = open; // 3D дүкендегі киімді басқанда
  $('grid').onclick = e => { const b = e.target.closest('[data-id]'); if (b) open(b.dataset.id); };
  document.querySelector('[data-open]').onclick = e => open(e.currentTarget.dataset.open);
  $('grid').addEventListener('scroll', bend, { passive: true }); addEventListener('resize', bend);
  $('grid').onkeydown = e => { const n = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (n) { e.preventDefault(); step(n); } };
  $('prev').onclick = () => step(-1); $('next').onclick = () => step(1);
  $('iSizes').onclick = e => { if (e.target.dataset.size) { size = e.target.dataset.size; drawSizes(); $('iSizes').querySelector('[aria-pressed=true]').focus(); } };
  $('add').onclick = () => {
    const pick = size + (color() ? ', ' + color().toLowerCase() : ''), l = cart.find(l => l.id === cur.id && l.size === pick);
    l ? l.n++ : cart.push({ id: cur.id, size: pick, n: 1 });
    drawCart(); $('item').close(); $('cart').showModal();
  };
  $('openCart').onclick = () => $('cart').showModal();
  $('lines').onclick = e => { const b = e.target.closest('[data-q]'); if (!b) return; const l = cart[b.dataset.k]; l.n += +b.dataset.q; cart = cart.filter(x => x.n > 0); drawCart(); };
  document.querySelectorAll('dialog').forEach(d => d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-close]')) d.close(); }));
  $('order').onclick = () => {
    const t = 'Сәлеметсіз бе! Тапсырыс:\n' + cart.map(l => `${find(l.id).name}, ${l.size}, ${l.n} дана`).join('\n') + '\n' + $('total').textContent;
    if (SHOP.whatsapp) location.href = `https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(t)}`;
    else $('msg').textContent = 'Тапсырыс әлі жіберілген жоқ: дүкеннің WhatsApp нөмірі қосылмаған.\n\n' + t;
  };
  const size4 = c => S[c < 94 ? 0 : c < 100 ? 1 : c < 106 ? 2 : c < 114 ? 3 : 4], R = ['86–93', '94–99', '100–105', '106–113', '114–121'];
  const fit = () => { const f = size4(+$('chest').value); $('cm').textContent = $('chest').value; $('fit').textContent = f; $('scale').innerHTML = S.map((s, i) => `<div class="${s === f ? 'on' : ''}">${s}<br>${R[i]}</div>`).join(''); };
  $('chest').oninput = fit;
  $('info').innerHTML = [['Телефон', SHOP.phone], ['Мекенжай', SHOP.address], ['Жұмыс уақыты', SHOP.hours]].map(r => `<div><dt>${r[0]}</dt><dd>${r[1]}</dd></div>`).join('');
  drawGrid(); drawCart(); fit();
  const pic = document.querySelector('.split img');
  const zoom = () => { const r = pic.parentElement.getBoundingClientRect(); if (r.bottom > 0 && r.top < innerHeight) pic.style.transform = `scale(${1.02 + .16 * (r.bottom / (innerHeight + r.height))})`; };
  if (!still) { addEventListener('scroll', zoom, { passive: true }); zoom(); }
}
