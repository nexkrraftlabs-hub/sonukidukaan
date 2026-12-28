const SLIDES = [
  ['freshness-at-your-door', 'vegetables-fruits', '#cdf4cc', '#d3f5d4', '#c6f0c5', t('Fresh', 'ताज़ा'), t('The sabzi bag, packed for you.', 'सब्ज़ी का थैला, आपके लिए तैयार।'), t('Vegetables, fruit and milk for today’s cooking.', 'आज की रसोई के लिए सब्ज़ी, फल और दूध।'), t('Shop vegetables', 'सब्ज़ियाँ देखें')],
  ['everyday-essentials', 'oil-ghee-masala', '#fdeda9', '#fdf1bc', '#fde99f', t('Staples', 'राशन'), t('A month of rashan in one go.', 'महीने भर का राशन, एक बार में।'), t('Rice, dal, oil and every spice in the masala box.', 'चावल, दाल, तेल और मसालेदानी के सारे मसाले।'), t('Shop spices and oil', 'मसाले और तेल देखें')],
  ['snack-time', 'chips-namkeen', '#e6dafc', '#ece2fd', '#e7dbfc', t('Snacks', 'नाश्ता'), t('Chai is on. Bring the crunch.', 'चाय चढ़ गई, कुछ कुरकुरा हो जाए।'), t('Chips, cookies and cold drinks for four o’clock.', 'शाम के लिए चिप्स, कुकीज़ और कोल्ड ड्रिंक।'), t('Shop snacks', 'नाश्ता देखें')],
  ['care-for-your-home', 'cleaners-repellents', '#a8e2fc', '#b0e6fc', '#b5e7fb', t('Home', 'घर'), t('Clean house, sorted Sunday.', 'साफ़ घर, सुकून का इतवार।'), t('Detergent, tissues and the bathroom basics.', 'डिटर्जेंट, टिशू और बाथरूम का ज़रूरी सामान।'), t('Shop cleaning', 'सफ़ाई का सामान देखें')]
];
const STORES = [['grocery-store', t('Grocery', 'किराना'), 'vegetables-fruits'], ['beauty-store', t('Beauty', 'ब्यूटी'), 'beauty-cosmetics'], ['electronics-store', t('Electronics', 'इलेक्ट्रॉनिक्स'), 'electronics'], ['pharma-store', t('Pharmacy', 'दवाख़ाना'), 'health-pharma'], ['kids-store', t('Kids', 'बच्चे'), 'baby-care'], ['toy-store', t('Toys', 'खिलौने'), 'stationery-games'], ['stationery-store', t('Stationery', 'स्टेशनरी'), 'stationery-games'], ['book-store', t('Books', 'किताबें'), 'stationery-games'], ['sports-store', t('Sports', 'खेल-कूद'), 'stationery-games'], ['party-store', t('Party', 'पार्टी'), 'home-lifestyle'], ['pet-store', t('Pets', 'पालतू जानवर'), 'home-lifestyle'], ['print-store', t('Printing', 'प्रिंटिंग'), 'electronics']];
const ROWS = { kitchen: [['oil-ghee-masala', t('Refill the masala box', 'मसालेदानी भर लीजिए')], ['dairy-bread-eggs', t('For tomorrow’s breakfast', 'कल सुबह के नाश्ते के लिए')]], snacks: [['chips-namkeen', t('Goes well with chai', 'चाय के साथ मज़ेदार')], ['drinks-juices', t('Something cold to drink', 'कुछ ठंडा हो जाए')]], care: [], home: [], build: [['lights-fans', t('Light and air for every room', 'हर कमरे के लिए रोशनी और हवा')], ['tools-hardware', t('Fix it yourself', 'ख़ुद मरम्मत कीजिए')], ['interiors', t('Give the house a new look', 'घर को नया रूप दें')]] };
const card = p => `<article class="item a-${aisleOf(p.cat).id}"><div class="pic ${p.photo ? 'photo' : ''}"><img src="assets/img/item/${p.id}.webp" alt="" loading="lazy"><span class="off">${t(`${Math.round((1 - p.price / p.mrp) * 100)}% off`, `${Math.round((1 - p.price / p.mrp) * 100)}% छूट`)}</span></div><button class="open" data-item="${p.id}">${p.name}</button><small>${p.size}</small>${cost(p)}<span class="ctl" data-ctl="${p.id}">${ctl(p)}</span></article>`;
const grid = l => `<div class="grid">${l.map(card).join('')}</div>`;
const tile = ([k, n]) => `<a href="#/c/${k}"><span>${n}</span><img src="assets/img/cat/${k}.webp" alt="" loading="lazy"></a>`;
const shelf = ([c, n]) => `<section class="sec"><div class="shead"><h2>${n}</h2><a href="#/c/${c}">${t('See all', 'सभी देखें')}<span class="visually-hidden">: ${CATS[c]}</span></a></div><div class="shelf" tabindex="0" role="region" aria-label="${n}">${ITEMS.filter(p => p.cat === c).map(card).join('')}</div></section>`;
const homePage = () => `<section id="hero" class="hero carousel slide carousel-fade"><div class="carousel-inner">${SLIDES.map(([i, c, a, b, d, , h, p, go], x) => `<div class="carousel-item ${x ? '' : 'active'}" style="background:linear-gradient(${a},${b} 30%,${d})"><div class="copy"><${x ? 'h2' : 'h1'}>${h}</${x ? 'h2' : 'h1'}><p>${p}</p><a class="btn btn-ink btn-lg" href="#/c/${c}">${go}</a></div><img src="assets/img/hero/${i}.webp" alt=""></div>`).join('')}</div><div class="tabs">${SLIDES.map((s, x) => `<button data-bs-target="#hero" data-bs-slide-to="${x}" ${x ? '' : 'class="active" aria-current="true"'}>${s[5]}</button>`).join('')}</div></section>
<section class="sec"><h2>${t('Twelve little shops inside', 'दुकान के अंदर बारह दुकानें')}</h2><div class="stores">${STORES.map(([i, n, c]) => `<a href="#/c/${c}"><img src="assets/img/store/${i}.webp" alt=""><span>${n}</span></a>`).join('')}</div></section>
${AISLES.map(a => `<section class="sec"><h2>${a.name}</h2><div class="bento a-${a.id}">${a.cats.map(tile).join('')}</div></section>${ROWS[a.id].map(shelf).join('')}`).join('')}
<section class="appband"><div><h2>${t('Keep the shop in your pocket.', 'दुकान अब आपकी जेब में।')}</h2><p>${t('The Android and iPhone apps are on their way.', 'एंड्रॉइड और आईफ़ोन ऐप जल्द आ रहे हैं।')}</p>${apps}</div><img src="assets/img/store/grocery-store.webp" alt=""></section>`;
function catPage(id) {
  if (!Object.hasOwn(CATS, id)) return `<section class="sec"><h1>${t('We could not find that aisle', 'यह श्रेणी नहीं मिली')}</h1><a class="btn btn-teal" href="#/">${t('Back to the shop', 'दुकान पर वापस')}</a></section>`;
  const l = ITEMS.filter(p => p.cat === id), a = aisleOf(id);
  return `<section class="cathead a-${a.id}"><div><a href="#/">${t('Shop', 'दुकान')}</a> / ${a.name}<h1>${CATS[id]}</h1></div><img src="assets/img/cat/${id}.webp" alt=""></section><nav class="pills" aria-label="${a.name}">${a.cats.map(([k, n]) => `<a href="#/c/${k}" ${k === id ? 'aria-current="page"' : ''}>${n}</a>`).join('')}</nav>${l.length ? grid(l) : `<p class="fs-5 mb-4">${t('Nothing on this shelf yet. Meanwhile, have a look at these:', 'इस श्रेणी में अभी सामान नहीं जोड़ा गया है। तब तक ये देखें:')}</p>${grid(ITEMS.filter((_, i) => i % 5 === 0).slice(0, 10))}`}`;
}
function searchPage(q) {
  const w = q.toLowerCase().split(/\s+/).filter(Boolean), l = ITEMS.filter(p => w.every(x => p.find.includes(x)));
  return `<section class="sec"><h1 class="mb-4">${t(`${count(l.length)} for “${esc(q)}”`, `“${esc(q)}” के लिए ${count(l.length)}`)}</h1>${l.length ? grid(l) : `<p>${t('No match. Try a shorter word such as chips, haldi or juice.', 'यह सामान नहीं मिला। छोटा शब्द लिखें, जैसे चिप्स, हल्दी या जूस।')}</p><a class="btn btn-teal" href="#/">${t('Browse the shop', 'दुकान देखें')}</a>`}</section>`;
}
// Product row ke neeche apna slider: khinchne wali line + arrow buttons
let sliderWatch;
function addSlider(row) {
  const bar = document.createElement('div'); bar.className = 'slider';
  bar.innerHTML = `<div class="rail"><span></span></div><button data-dir="-1" aria-label="${t('Previous products', 'पिछला सामान')}"><i class="bi bi-chevron-left"></i></button><button data-dir="1" aria-label="${t('Next products', 'अगला सामान')}"><i class="bi bi-chevron-right"></i></button>`;
  row.after(bar);
  const rail = $('.rail', bar), thumb = $('span', rail), [prev, next] = $$('button', bar), max = () => row.scrollWidth - row.clientWidth;
  const draw = () => {
    bar.hidden = max() < 4; if (bar.hidden) return;
    const w = Math.max(.12, row.clientWidth / row.scrollWidth); thumb.style.width = w * 100 + '%'; thumb.style.left = row.scrollLeft / max() * (1 - w) * 100 + '%';
    prev.disabled = row.scrollLeft < 4; next.disabled = row.scrollLeft > max() - 4;
  };
  row.addEventListener('scroll', draw, { passive: true }); sliderWatch.observe(row); row._draw = draw;
  [prev, next].forEach(b => b.addEventListener('click', () => row.scrollBy({ left: b.dataset.dir * row.clientWidth * .8, behavior: 'smooth' })));
  rail.addEventListener('pointerdown', e => {
    e.preventDefault(); rail.setPointerCapture(e.pointerId); bar.classList.add('drag');
    const r = rail.getBoundingClientRect(), tr = thumb.getBoundingClientRect(), grab = e.target === thumb ? e.clientX - tr.left : tr.width / 2;
    const move = x => { row.scrollLeft = (x - r.left - grab) / (r.width - tr.width) * max(); };
    move(e.clientX); rail.onpointermove = v => move(v.clientX); rail.onpointerup = rail.onpointercancel = () => { rail.onpointermove = null; bar.classList.remove('drag'); };
  });
  draw();
}
function route() {
  sliderWatch?.disconnect(); sliderWatch = new ResizeObserver(l => l.forEach(x => x.target._draw?.()));
  const [, p, x] = location.hash.split('/'); let a = ''; try { a = decodeURIComponent(x || ''); } catch {}
  $('#search').q.value = p === 's' ? a : '';
  app.className = 'container'; app.innerHTML = p === 'c' ? catPage(a) : p === 's' && a ? searchPage(a) : homePage();
  document.title = p === 'c' && CATS[a] ? `${CATS[a]} | ${SHOP}` : t('Sonu Ki Dukaan: everyday groceries online', 'सोनू की दुकान: घर का राशन ऑनलाइन');
  $$('.shelf').forEach(addSlider);
  const pills = $('.pills'), on = $('.pills [aria-current]'); if (on) pills.scrollLeft = on.offsetLeft - pills.offsetLeft - 20;
}
app.addEventListener('slide.bs.carousel', e => $$('.tabs button').forEach((b, i) => { b.classList.toggle('active', i === e.to); i === e.to ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'); }));
addEventListener('hashchange', () => { route(); scrollTo(0, 0); }); route();
