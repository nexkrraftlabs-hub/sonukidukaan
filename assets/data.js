/* Har text [English, Hindi] mein hai. t(en, hi) chuni hui bhasha lautata hai. */
const LANG = document.documentElement.lang === 'hi' ? 'hi' : 'en';
const t = (en, hi) => LANG === 'hi' ? hi : en;
const AISLES = [
  { id: 'kitchen', name: t('Fill the kitchen', 'रसोई का सामान'), cats: [
    ['vegetables-fruits', t('Vegetables & fruits', 'सब्ज़ियाँ और फल')], ['atta-rice-dal', t('Atta, rice & dal', 'आटा, चावल, दाल')], ['oil-ghee-masala', t('Oil, ghee & spices', 'तेल, घी, मसाले')], ['dairy-bread-eggs', t('Dairy, bread & eggs', 'दूध, ब्रेड, अंडे')], ['chicken-meat-fish', t('Chicken & fish', 'चिकन और मछली')], ['sauces-spreads', t('Sauces & spreads', 'सॉस और जैम')], ['dry-fruits-cereals', t('Dry fruits & cereals', 'मेवे और सीरियल')]] },
  { id: 'snacks', name: t('Snack and sip', 'नाश्ता और पेय'), cats: [
    ['chips-namkeen', t('Chips & namkeen', 'चिप्स और नमकीन')], ['bakery-biscuits', t('Bakery & biscuits', 'बेकरी और बिस्कुट')], ['drinks-juices', t('Drinks & juices', 'कोल्ड ड्रिंक और जूस')], ['tea-coffee-milk-drinks', t('Tea & coffee', 'चाय और कॉफ़ी')], ['instant-food', t('Instant meals', 'झटपट खाना')], ['ice-cream', t('Ice cream', 'आइसक्रीम')], ['sweets-chocolates', t('Sweets & chocolate', 'मिठाई और चॉकलेट')]] },
  { id: 'care', name: t('Look after yourself', 'अपनी देखभाल'), cats: [
    ['bath-body', t('Bath & body', 'नहाने का सामान')], ['hair-care', t('Hair care', 'बालों की देखभाल')], ['skin-face', t('Skin & face', 'त्वचा और चेहरा')], ['beauty-cosmetics', t('Makeup', 'मेकअप')], ['baby-care', t('Baby care', 'शिशु की देखभाल')], ['feminine-hygiene', t('Period care', 'पैड और स्वच्छता')], ['health-pharma', t('Health & pharmacy', 'सेहत और दवा')]] },
  { id: 'home', name: t('Sort the house', 'घर की ज़रूरतें'), cats: [
    ['cleaners-repellents', t('Cleaning', 'साफ़-सफ़ाई')], ['kitchenware-appliances', t('Kitchen appliances', 'रसोई के उपकरण')], ['electronics', t('Electronics', 'इलेक्ट्रॉनिक्स')], ['home-lifestyle', t('Home décor', 'घर की सजावट')], ['stationery-games', t('Stationery & games', 'स्टेशनरी और खेल')], ['paan-corner', t('Paan corner', 'पान कॉर्नर')], ['sexual-wellness', t('Sexual wellness', 'यौन स्वास्थ्य')]] },
  { id: 'build', name: t('Build and repair', 'निर्माण और मरम्मत'), cats: [
    ['tools-hardware', t('Tools & hardware', 'औज़ार और हार्डवेयर')], ['electrical', t('Wires & switches', 'तार और स्विच')], ['lights-fans', t('Lights & fans', 'लाइट और पंखे')], ['power-heating', t('Motors & heating', 'मोटर और गीज़र')], ['building-material', t('Building material', 'निर्माण सामग्री')], ['interiors', t('Paint, tiles & doors', 'पेंट, टाइल, दरवाज़े')], ['auto-parts', t('Car parts', 'गाड़ी के पुर्ज़े')]] }
];
const CATS = Object.fromEntries(AISLES.flatMap(a => a.cats));
const aisleOf = c => AISLES.find(a => a.cats.some(x => x[0] === c));
const size = s => Array.isArray(s) ? t(...s) : LANG === 'hi' ? s.replace(' pcs', ' पीस').replace(' cans', ' कैन').replace(' g', ' ग्राम').replace(' L', ' लीटर') : s;
// id, English, Hindi, search words, category, size, price, mrp
const ITEMS = [
  ['salted-potato-chips', 'Salted potato crisps', 'नमकीन आलू चिप्स', 'aloo namkeen', 'chips-namkeen', '80 g', 30, 35], ['spicy-potato-chips', 'Spicy potato chips', 'तीखे आलू चिप्स', 'aloo teekha masala', 'chips-namkeen', '80 g', 30, 35], ['banana-chips', 'Banana chips', 'केले के चिप्स', 'kela', 'chips-namkeen', '150 g', 65, 80], ['ragi-chips', 'Ragi chips', 'रागी चिप्स', 'nachni', 'chips-namkeen', '100 g', 55, 70], ['veggie-chips', 'Mixed veggie chips', 'मिक्स वेज चिप्स', 'sabzi', 'chips-namkeen', '100 g', 85, 99],
  ['paneer', 'Fresh paneer', 'ताज़ा पनीर', 'cheese', 'dairy-bread-eggs', '200 g', 88, 95], ['six-eggs', 'White eggs', 'सफ़ेद अंडे', 'anda ande', 'dairy-bread-eggs', '6 pcs', 54, 60], ['ten-eggs', 'White eggs', 'सफ़ेद अंडे', 'anda ande', 'dairy-bread-eggs', '10 pcs', 86, 95],
  ['turmeric-powder', 'Turmeric powder', 'हल्दी पाउडर', 'haldi masala', 'oil-ghee-masala', '200 g', 48, 56], ['cumin-seeds', 'Cumin seeds', 'साबुत जीरा', 'jeera masala', 'oil-ghee-masala', '100 g', 52, 62], ['fennel-seeds', 'Fennel seeds', 'मोटी सौंफ', 'saunf masala', 'oil-ghee-masala', '100 g', 40, 48], ['ajwain-seeds', 'Ajwain seeds', 'अजवाइन', 'carom masala', 'oil-ghee-masala', '100 g', 38, 45], ['green-cardamom', 'Green cardamom', 'हरी इलायची', 'elaichi masala', 'oil-ghee-masala', '50 g', 165, 190], ['mustard-oil', 'Mustard oil', 'सरसों का तेल', 'sarson tel', 'oil-ghee-masala', '1 L', 168, 190],
  ['coconut-water', 'Coconut water', 'नारियल पानी', 'nariyal pani', 'drinks-juices', '1 L', 110, 130], ['mixed-fruit-juice', 'Mixed fruit juice', 'मिक्स फ्रूट जूस', 'ras', 'drinks-juices', '1 L', 99, 120], ['diet-cola', 'Diet cola', 'डाइट कोला', 'cold drink', 'drinks-juices', '6 cans', 210, 240],
  ['raw-makhana', 'Raw makhana', 'कच्चा मखाना', 'fox nuts', 'dry-fruits-cereals', '100 g', 119, 145], ['raw-peanuts', 'Raw peanuts', 'कच्ची मूँगफली', 'moongphali', 'dry-fruits-cereals', '500 g', 82, 95],
  ['chocolate-chip-cookies', 'Chocolate chip cookies', 'चॉकलेट चिप कुकीज़', 'biscuit', 'bakery-biscuits', '120 g', 45, 50], ['wafer-rolls', 'Chocolate wafer rolls', 'चॉकलेट वेफ़र रोल', 'biscuit', 'bakery-biscuits', '150 g', 95, 115],
  ["cordless-drill", "Cordless drill", "कॉर्डलेस ड्रिल मशीन", "drill machine", "tools-hardware", ["1 kit", "1 किट"], 2499, 3200],
  ["hand-tool-set", "Hand tool set", "हाथ के औज़ारों का सेट", "hathoda pana hammer spanner tape", "tools-hardware", ["3 pcs", "3 पीस"], 649, 799],
  ["nuts-bolts-screws", "Nuts, bolts and screws", "नट, बोल्ट और पेच", "pech keel fasteners", "tools-hardware", ["500 g", "500 ग्राम"], 149, 180],
  ["ball-bearings", "Ball bearings", "बॉल बेयरिंग", "bearing", "tools-hardware", ["2 pcs", "2 पीस"], 320, 390],
  ["gears-shaft", "Gears and shaft", "गियर और शाफ़्ट", "gear garari", "tools-hardware", ["1 set", "1 सेट"], 1150, 1350],
  ["copper-wire", "Copper house wire", "तांबे का बिजली का तार", "taar cable electric", "electrical", ["3 coils", "3 कॉइल"], 3890, 4500],
  ["switch-board", "Switch and socket board", "स्विच और सॉकेट बोर्ड", "bijli switch", "electrical", ["1 pc", "1 पीस"], 349, 425],
  ["mcb-box", "MCB box", "MCB बॉक्स", "breaker distribution board", "electrical", ["1 pc", "1 पीस"], 1190, 1450],
  ["extension-board", "Extension board", "एक्सटेंशन बोर्ड", "plug socket", "electrical", ["4 sockets", "4 सॉकेट"], 399, 499],
  ["doorbell", "Wireless doorbell", "वायरलेस डोरबेल", "ghanti bell", "electrical", ["1 set", "1 सेट"], 599, 749],
  ["led-bulb", "LED bulb", "LED बल्ब", "light bulb", "lights-fans", ["9 W", "9 वॉट"], 89, 120],
  ["led-tubelight", "LED tube light", "LED ट्यूबलाइट", "tubelight", "lights-fans", ["20 W", "20 वॉट"], 249, 320],
  ["led-panel", "Round LED panel", "गोल LED पैनल लाइट", "ceiling light", "lights-fans", ["15 W", "15 वॉट"], 379, 475],
  ["ceiling-fan", "Ceiling fan", "छत का पंखा", "pankha", "lights-fans", ["1200 mm", "1200 मिमी"], 1899, 2350],
  ["table-fan", "Table fan", "टेबल पंखा", "pankha", "lights-fans", ["400 mm", "400 मिमी"], 1649, 1990],
  ["exhaust-fan", "Exhaust fan", "एग्ज़ॉस्ट पंखा", "pankha", "lights-fans", ["250 mm", "250 मिमी"], 1290, 1550],
  ["electric-motor", "Electric motor", "बिजली की मोटर", "motor", "power-heating", ["1 HP", "1 HP"], 5490, 6400],
  ["geyser", "Water heater", "गीज़र", "geyser garam pani", "power-heating", ["15 L", "15 लीटर"], 5999, 7500],
  ["immersion-rod", "Immersion rod", "इमर्शन रॉड", "garam pani heater", "power-heating", ["1500 W", "1500 वॉट"], 549, 699],
  ["inverter", "Home inverter", "घर का इन्वर्टर", "ups backup", "power-heating", ["900 VA", "900 VA"], 5290, 6200],
  ["stabilizer", "Voltage stabilizer", "वोल्टेज स्टेबलाइज़र", "stabiliser", "power-heating", ["4 kVA", "4 kVA"], 2190, 2700],
  ["red-bricks", "Red bricks", "लाल ईंट", "eent int", "building-material", ["100 pcs", "100 पीस"], 899, 1000],
  ["cement", "Cement, 43 grade", "सीमेंट, 43 ग्रेड", "siment", "building-material", ["50 kg", "50 किलो"], 390, 430],
  ["steel-rebar", "Steel bars", "सरिया", "sariya rebar loha tmt", "building-material", ["10 kg", "10 किलो"], 680, 760],
  ["stone-aggregate", "Stone aggregate", "गिट्टी", "gitti bajri", "building-material", ["50 kg", "50 किलो"], 120, 150],
  ["roofing-sheet", "Roofing sheet", "छत की चादर", "tin chadar", "building-material", ["1 sheet", "1 चादर"], 780, 920],
  ["pvc-pipe", "PVC pipe", "PVC पाइप", "paip", "building-material", ["3 pcs", "3 पीस"], 899, 1080],
  ["wall-paint", "Wall paint, green", "दीवार का पेंट, हरा", "rang paint", "interiors", ["4 L", "4 लीटर"], 1150, 1380],
  ["floor-tiles", "Floor tiles", "फ़र्श की टाइल", "tile", "interiors", ["1 box", "1 डिब्बा"], 749, 900],
  ["plywood", "Plywood board", "प्लाईवुड", "ply lakdi", "interiors", ["1 sheet", "1 शीट"], 1690, 1950],
  ["wooden-door", "Wooden door", "लकड़ी का दरवाज़ा", "darwaza", "interiors", ["1 pc", "1 पीस"], 4990, 5900],
  ["gypsum-board", "Gypsum board", "जिप्सम बोर्ड", "false ceiling", "interiors", ["1 sheet", "1 शीट"], 420, 510],
  ["marble-granite", "Marble and granite", "मार्बल और ग्रेनाइट", "sangmarmar patthar", "interiors", ["2 slabs", "2 स्लैब"], 1890, 2250],
  ["car-tyre", "Car tyre", "कार का टायर", "tire gaadi", "auto-parts", ["1 pc", "1 पीस"], 3990, 4700],
  ["car-battery", "Car battery", "कार की बैटरी", "gaadi", "auto-parts", ["1 pc", "1 पीस"], 4590, 5400],
  ["brake-set", "Brake disc and pads", "ब्रेक डिस्क और पैड", "gaadi brake", "auto-parts", ["1 set", "1 सेट"], 2190, 2600]
].map(([id, en, hi, words, cat, s, price, mrp]) => ({ id, name: t(en, hi), find: `${en} ${hi} ${words} ${cat} ${CATS[cat]}`.toLowerCase(), cat, size: size(s), price, mrp, photo: aisleOf(cat).id === 'build' }));
const PAGES = {
  about: t('About us', 'हमारे बारे में'), careers: t('Work with us', 'हमारे साथ काम करें'), blog: t('Blog', 'ब्लॉग'), recipes: t('Recipes', 'रेसिपी'), press: t('Press', 'प्रेस'),
  contact: t('Contact us', 'संपर्क करें'), help: t('Help', 'मदद'), areas: t('Delivery areas', 'डिलीवरी के इलाक़े'), returns: t('Returns and refunds', 'वापसी और रिफ़ंड'),
  delivery: t('Deliver with us', 'डिलीवरी पार्टनर बनें'), franchise: t('Offer your space', 'अपनी जगह दें'),
  privacy: t('Privacy policy', 'गोपनीयता नीति'), terms: t('Terms of use', 'नियम और शर्तें'), security: t('Security', 'सुरक्षा')
};
// Dukaan ki asli jaankari yahan bharein. Khaali rahegi to site par "abhi jodna baaki hai" dikhega.
const CONTACT = { phone: '', email: '', address: '', hours: '' };
const pageLink = k => k === 'delivery' ? 'delivery.html' : 'info.html?p=' + k;
// Footer ke icons (Bootstrap Icons ke naam)
const ICONS = {
  about: 'shop-window', careers: 'briefcase', blog: 'journal-text', recipes: 'egg-fried', press: 'newspaper', contact: 'telephone', help: 'question-circle', areas: 'geo-alt', returns: 'arrow-counterclockwise', delivery: 'truck', franchise: 'building', privacy: 'shield-lock', terms: 'file-text', security: 'shield-check',
  'vegetables-fruits': 'basket', 'atta-rice-dal': 'bag', 'oil-ghee-masala': 'droplet', 'dairy-bread-eggs': 'egg', 'chicken-meat-fish': 'fire', 'sauces-spreads': 'cup', 'dry-fruits-cereals': 'flower2',
  'chips-namkeen': 'bag-heart', 'bakery-biscuits': 'cake2', 'drinks-juices': 'cup-straw', 'tea-coffee-milk-drinks': 'cup-hot', 'instant-food': 'lightning-charge', 'ice-cream': 'snow', 'sweets-chocolates': 'gift',
  'bath-body': 'moisture', 'hair-care': 'scissors', 'skin-face': 'emoji-smile', 'beauty-cosmetics': 'palette', 'baby-care': 'balloon', 'feminine-hygiene': 'calendar-heart', 'health-pharma': 'capsule',
  'cleaners-repellents': 'stars', 'kitchenware-appliances': 'plug', electronics: 'headphones', 'home-lifestyle': 'lamp', 'stationery-games': 'pencil', 'paan-corner': 'tree', 'sexual-wellness': 'heart-pulse',
  'tools-hardware': 'tools', electrical: 'outlet', 'lights-fans': 'lightbulb', 'power-heating': 'thermometer-half', 'building-material': 'bricks', interiors: 'paint-bucket', 'auto-parts': 'car-front'
};
