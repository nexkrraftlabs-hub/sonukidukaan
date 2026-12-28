/* Header, footer, login, cart aur bhasha: teeno pages par chalta hai */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt()};`);
const rs = n => '₹' + Number(n).toLocaleString('en-IN');
const mem = { get(k, d) { try { return JSON.parse(localStorage.getItem('skd2.' + k)) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem('skd2.' + k, JSON.stringify(v)); return true; } catch { return false; } } };
// Live par teeno sites alag subdomain par hain, isliye bhasha cookie mein bhi rakhi jaati hai
const HOST = 'sonukidukaan.pages.dev';
const langCookie = (v, age = 31536000) => { if (location.hostname === HOST || location.hostname.endsWith('.' + HOST)) document.cookie = `skd2lang=${v}; domain=${HOST}; path=/; max-age=${age}; samesite=lax; secure`; };
const page = document.body.dataset.page, riding = page === 'delivery', selling = page === 'seller' || riding, app = $('#app');
const SHOP = t('Sonu Ki Dukaan', 'सोनू की दुकान');
let cart = mem.get('cart', {}), user = mem.get('user', false), afterLogin = null;
const LOGO = `assets/logo-${riding ? 'delivery' : selling ? 'seller' : 'shop'}.svg`;
const SIDE = riding ? t('Delivery Partner', 'डिलीवरी पार्टनर') : selling ? t('Seller', 'विक्रेता') : '';
const brand = `<a class="brand" href="${riding ? 'delivery.html' : selling ? 'seller.html' : 'index.html'}"><img src="${LOGO}" alt=""><span>${SHOP}${SIDE && `<small>${SIDE}</small>`}</span></a>`;
const closeX = `<button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="${t('Close', 'बंद करें')}"></button>`;

$('#head').outerHTML = `<div class="strip"><div class="container"><a class="sellbtn" href="${selling ? 'index.html' : 'seller.html'}"><i class="bi bi-${selling ? 'basket2-fill' : 'shop'}"></i>${selling ? t('Go to the shop', 'दुकान पर जाएँ') : t('Sell with us', 'हमारे साथ बेचें')}<i class="bi bi-arrow-right go"></i></a>
<div class="lang" role="group" aria-label="Language / भाषा"><button lang="en" data-lang="en" aria-pressed="${LANG === 'en'}">English</button><button lang="hi" data-lang="hi" aria-pressed="${LANG === 'hi'}">हिन्दी</button></div></div></div>
<header class="top"><div class="container bar">${brand}${selling ? `<nav class="snav">${(riding ? [['rides', t('Vehicles', 'गाड़ियाँ')], ['earn', t('Earnings', 'कमाई')], ['papers', t('Papers', 'काग़ज़')], ['faqs', t('Questions', 'सवाल')]] : [['how', t('How it works', 'कैसे बेचें')], ['earn', t('Fees and earnings', 'शुल्क और कमाई')], ['faqs', t('Questions', 'सवाल')]]).map(([h, n]) => `<a href="#${h}">${n}</a>`).join('')}</nav>` : `<button class="plain area" data-bs-toggle="modal" data-bs-target="#area"><i class="bi bi-geo-alt-fill"></i><span><small>${t('Deliver to', 'कहाँ पहुँचाएँ')}</small><b id="areaText"></b></span></button>
<form id="search" role="search"><i class="bi bi-search"></i><input type="search" name="q" class="form-control" aria-label="${t('Search the shop', 'दुकान में खोजें')}" placeholder="${t('Search for chips, haldi, paneer', 'चिप्स, हल्दी, पनीर खोजें')}" autocomplete="off"></form>`}
<button class="plain login" data-login><i class="bi bi-person-circle"></i><span class="loginText"></span></button>
${riding ? `<a class="btn btn-red" href="#register">${t('Register', 'रजिस्टर करें')}</a>` : selling ? `<button class="btn btn-red" data-bs-toggle="modal" data-bs-target="#join">${t('Start selling', 'बेचना शुरू करें')}</button>` : `<button class="btn btn-red cartbtn" data-bs-toggle="offcanvas" data-bs-target="#cart"><i class="bi bi-basket2-fill"></i> <span class="cartText"></span></button>`}</div></header>`;

const link = (h, n, k) => `<li><a href="${h}"><i class="bi bi-${ICONS[k]}" aria-hidden="true"></i><span>${n}</span></a></li>`, info = (...k) => k.map(x => link(pageLink(x), PAGES[x], x)).join('');
const apps = `<div class="apps"><button data-soon="${t('The Android app', 'एंड्रॉइड ऐप')}"><i class="bi bi-google-play"></i><span><small>${t('For Android', 'एंड्रॉइड के लिए')}</small>Play Store</span></button><button data-soon="${t('The iPhone app', 'आईफ़ोन ऐप')}"><i class="bi bi-apple"></i><span><small>${t('For iPhone', 'आईफ़ोन के लिए')}</small>App Store</span></button></div>`;
$('#footer').innerHTML = `<div class="container"><div class="fgrid"><div class="fbrand">${brand}<p>${t('Everyday things, from your own neighbourhood.', 'रोज़मर्रा का सामान, अपने मोहल्ले से।')}</p>${apps}
<div class="social">${[['facebook', 'Facebook'], ['instagram', 'Instagram'], ['youtube', 'YouTube'], ['twitter-x', 'X'], ['whatsapp', 'WhatsApp']].map(([i, n]) => `<button data-soon="${n}" aria-label="${n}"><i class="bi bi-${i}"></i></button>`).join('')}</div></div>
<div><h2>${t('The shop', 'दुकान')}</h2><ul>${info('about', 'careers', 'blog', 'recipes', 'press')}</ul></div><div><h2>${t('Help', 'मदद')}</h2><ul>${info('contact', 'help', 'areas', 'returns')}</ul></div><div><h2>${t('Join in', 'साथ जुड़ें')}</h2><ul><li><a class="sellbtn" href="seller.html"><i class="bi bi-shop"></i>${t('Sell with us', 'हमारे साथ बेचें')}<i class="bi bi-arrow-right go"></i></a></li>${info('delivery', 'franchise')}</ul></div><div><h2>${t('Legal', 'नियम')}</h2><ul>${info('privacy', 'terms', 'security')}</ul></div></div>
<div class="fcats">${AISLES.map(a => `<div><h2>${a.name}</h2><ul>${a.cats.map(([k, n]) => link('index.html#/c/' + k, n, k)).join('')}</ul></div>`).join('')}</div>
<p class="fend">© ${new Date().getFullYear()} ${SHOP}.</p></div>`;

$('#shared').innerHTML = `<div class="toast-container position-fixed top-0 end-0 p-3"><div id="toast" class="toast text-bg-dark" role="status"><div class="toast-body fs-6"></div></div></div>
<div class="modal fade" id="login" tabindex="-1" aria-labelledby="loginH"><div class="modal-dialog modal-dialog-centered"><div class="modal-content loginbox">${closeX}<div id="loginBody"></div></div></div></div>
<div class="modal fade" id="area" tabindex="-1" aria-labelledby="areaH"><div class="modal-dialog modal-dialog-centered"><form class="modal-content p-4" id="areaForm"><div class="d-flex justify-content-between"><h2 class="h4" id="areaH">${t('Where should we deliver?', 'सामान कहाँ पहुँचाना है?')}</h2>${closeX}</div><label class="form-label" for="areaIn">${t('Neighbourhood or pincode', 'मोहल्ला या पिनकोड')}</label><input id="areaIn" class="form-control form-control-lg mb-3" maxlength="40" required><button class="btn btn-teal btn-lg">${t('Save area', 'इलाक़ा सेव करें')}</button></form></div></div>
<div class="modal fade" id="item" tabindex="-1" aria-labelledby="itemH"><div class="modal-dialog modal-dialog-centered modal-lg"><div class="modal-content" id="itemBody"></div></div></div>
${selling ? '' : `<div class="offcanvas offcanvas-end" id="cart" tabindex="-1" aria-labelledby="cartH"><div class="offcanvas-header"><h2 class="h4 m-0" id="cartH">${t('Your cart', 'आपका कार्ट')}</h2><button class="btn-close" data-bs-dismiss="offcanvas" aria-label="${t('Close cart', 'कार्ट बंद करें')}"></button></div><div class="offcanvas-body d-flex flex-column pt-0" id="cartBody"></div></div><button class="btn btn-red btn-lg floatcart" data-bs-toggle="offcanvas" data-bs-target="#cart" hidden><span class="cartText"></span></button>`}`;

const toast = m => { $('#toast .toast-body').textContent = m; bootstrap.Toast.getOrCreateInstance('#toast', { delay: 2800 }).show(); };
const modal = id => bootstrap.Modal.getOrCreateInstance(id);
const ctl = p => { const q = cart[p.id] || 0, n = `${p.name}, ${p.size}`; return q ? `<span class="qty"><button data-q="-1" data-id="${p.id}" aria-label="${n}: ${t('remove one', 'एक कम करें')}">−</button><b>${q}</b><button data-q="1" data-id="${p.id}" aria-label="${n}: ${t('add one more', 'एक और जोड़ें')}">+</button></span>` : `<button class="btn btn-add" data-q="1" data-id="${p.id}" aria-label="${n}: ${t('add to cart', 'कार्ट में डालें')}">${t('Add to cart', 'कार्ट में डालें')}</button>`; };
const cost = p => `<span class="price">${rs(p.price)}${p.mrp > p.price ? ` <s>${rs(p.mrp)}</s>` : ''}</span>`;
const count = n => t(`${n} ${n === 1 ? 'item' : 'items'}`, `${n} सामान`);

function drawCart() {
  if (selling) return;
  const l = ITEMS.filter(p => cart[p.id] > 0), n = l.reduce((s, p) => s + cart[p.id], 0), sub = l.reduce((s, p) => s + cart[p.id] * p.price, 0), fee = sub >= 199 ? 0 : 20;
  $$('.cartText').forEach(e => e.textContent = n ? `${count(n)}, ${rs(sub)}` : t('Cart', 'कार्ट')); $('.floatcart').hidden = !n;
  $('#cartBody').innerHTML = !n ? `<img src="assets/img/store/grocery-store.webp" alt="" class="emptyimg"><p>${t('Your cart is empty. Anything you add will show up here.', 'आपका कार्ट ख़ाली है। जो सामान चुनेंगे, वह यहाँ दिखेगा।')}</p>` : `<div class="flex-grow-1">${l.map(p => `<div class="line"><img src="assets/img/item/${p.id}.webp" alt=""><div>${p.name}<small>${p.size}, ${rs(p.price)}</small></div>${ctl(p)}</div>`).join('')}</div><div class="bill"><div><span>${t('Items', 'सामान')}</span><span>${rs(sub)}</span></div><div><span>${t('Delivery', 'डिलीवरी')}</span><span>${fee ? rs(fee) : t('Free', 'मुफ़्त')}</span></div><div class="tot"><span>${t('Total', 'कुल')}</span><span>${rs(sub + fee)}</span></div><button class="btn btn-red btn-lg w-100 mt-3" data-pay>${user ? t('Continue to order', 'ऑर्डर पर आगे बढ़ें') : t('Log in to continue', 'लॉगिन करके आगे बढ़ें')}</button></div>`;
}
function change(id, d) {
  const want = (cart[id] || 0) + d, n = Math.min(20, Math.max(0, want)); if (want > 20) toast(t('You can add up to 20 of one item', 'एक सामान ज़्यादा से ज़्यादा 20 ले सकते हैं'));
  n ? cart[id] = n : delete cart[id]; mem.set('cart', cart); drawCart();
  $$(`[data-ctl="${id}"]`).forEach(e => e.innerHTML = ctl(ITEMS.find(p => p.id === id)));
}
function openLogin(next) {
  if (user) $('#loginBody').innerHTML = `<h2 class="h3" id="loginH">${t('You are logged in', 'आप लॉगिन हैं')}</h2><button class="btn btn-teal btn-lg w-100" data-logout>${t('Log out', 'लॉगआउट करें')}</button>`;
  else {
    afterLogin = next || null;
    $('#loginBody').innerHTML = `<img src="${LOGO}" alt="" width="72"><h2 class="h3" id="loginH">${t('Come on in', 'दुकान में आपका स्वागत है')}</h2><p>${t('Log in or sign up with your mobile number.', 'मोबाइल नंबर से लॉगिन करें या नया खाता बनाएँ।')}</p><form id="phoneForm"><div class="input-group input-group-lg mb-3"><span class="input-group-text">+91</span><input id="ph" class="form-control" type="tel" inputmode="numeric" pattern="[6-9][0-9]{9}" maxlength="10" title="${t('10-digit mobile number', '10 अंकों का मोबाइल नंबर')}" aria-label="${t('Mobile number', 'मोबाइल नंबर')}" placeholder="${t('Mobile number', 'मोबाइल नंबर')}" required></div><button class="btn btn-red btn-lg w-100">${t('Continue', 'आगे बढ़ें')}</button></form><p class="small mt-3 mb-0">${t('By continuing you accept our <a href="info.html?p=terms">terms</a> and <a href="info.html?p=privacy">privacy policy</a>.', 'आगे बढ़ने पर आप हमारे <a href="info.html?p=terms">नियम</a> और <a href="info.html?p=privacy">गोपनीयता नीति</a> मानते हैं।')}</p>`;
  }
  modal('#login').show();
}
const showUser = () => $('.loginText').textContent = user ? t('Account', 'मेरा खाता') : t('Log in', 'लॉगिन');
function setUser(v) { user = v; mem.set('user', v); showUser(); drawCart(); }
const showArea = () => { const a = mem.get('area', ''); if ($('#areaText')) $('#areaText').textContent = a || t('Choose area', 'इलाक़ा चुनें'); $('#areaIn').value = a; };
$('#login').addEventListener('shown.bs.modal', () => $('#ph')?.focus());

document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
  if (d.lang && d.lang !== LANG) { langCookie(d.lang); if (mem.set('lang', d.lang)) location.reload(); else toast('Your browser blocked saving the language'); }
  if (d.q) { const box = b.closest('[data-ctl],#cartBody'); change(d.id, +d.q); $$(`[data-id="${d.id}"]`, box).pop()?.focus(); }
  if ('login' in d) openLogin();
  if ('logout' in d) { setUser(false); modal('#login').hide(); toast(t('Logged out', 'लॉगआउट हो गया')); }
  if (d.soon) toast(t(`${d.soon}: coming soon`, `${d.soon}: जल्द आ रहा है`));
  if ('pay' in d) { const go = () => toast(t('Your cart is ready', 'आपका कार्ट तैयार है')); if (user) go(); else { bootstrap.Offcanvas.getInstance('#cart')?.hide(); openLogin(go); } }
  if (d.item) { const p = ITEMS.find(x => x.id === d.item); $('#itemBody').innerHTML = `<div class="itemview a-${aisleOf(p.cat).id}">${closeX}<div class="pic ${p.photo ? 'photo' : ''}"><img src="assets/img/item/${p.id}.webp" alt=""></div><div><a href="index.html#/c/${p.cat}" data-bs-dismiss="modal" data-go="#/c/${p.cat}">${CATS[p.cat]}</a><h2 id="itemH">${p.name}</h2><p>${p.size}</p>${cost(p)}<p class="mt-2">${t(`You save ${rs(p.mrp - p.price)} on the MRP`, `MRP पर ${rs(p.mrp - p.price)} की बचत`)}</p><span data-ctl="${p.id}">${ctl(p)}</span></div></div>`; modal('#item').show(); }
});
document.addEventListener('click', e => { const a = e.target.closest('[data-go]'); if (a) location.hash = a.dataset.go; });
document.addEventListener('submit', e => {
  e.preventDefault(); const f = e.target;
  if (f.id === 'search') { const q = f.q.value.trim(); location.href = (page === 'store' ? '' : 'index.html') + (q ? '#/s/' + encodeURIComponent(q) : '#/'); }
  if (f.id === 'areaForm') { mem.set('area', $('#areaIn').value.trim()); showArea(); modal('#area').hide(); }
  if (f.id === 'phoneForm') { const n = $('#ph').value; $('#loginBody').innerHTML = `<h2 class="h3" id="loginH">${t('Enter the code', 'कोड डालें')}</h2><p>${t(`Enter any 4-digit code to continue as +91 ${esc(n)}.`, `+91 ${esc(n)} से आगे बढ़ने के लिए कोई भी 4 अंकों का कोड डालें।`)}</p><form id="codeForm"><input id="code" class="form-control form-control-lg code mb-3" aria-label="${t('4-digit code', '4 अंकों का कोड')}" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" title="${t('4 digits', '4 अंक')}" required><button class="btn btn-red btn-lg w-100">${t('Log in', 'लॉगिन करें')}</button></form><button class="btn btn-link mt-2" data-login>${t('Change number', 'नंबर बदलें')}</button>`; $('#code').focus(); }
  if (f.id === 'codeForm') { const go = afterLogin; afterLogin = null; setUser(true); modal('#login').hide(); toast(t('You are logged in', 'लॉगिन हो गया')); if (go) setTimeout(go, 900); }
});
showArea(); showUser(); drawCart();
