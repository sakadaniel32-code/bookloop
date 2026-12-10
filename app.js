"use strict";

const SB_URL = "https://wyffeifapgjyndsickzw.supabase.co";
const SB_KEY = "sb_publishable_-l_aiV-1dwtGWg9wmm3vig_72yl4HgL";

const BOOKS = [
 {id:"b1", title:"Business Communication Today", author:"Bovee & Thill", course:"MBC 201", price:3500, old:6200, cond:"Very good", c1:"#FF9A3D", c2:"#E4560A",
  desc:"Clean pages with light highlighting in the first three chapters only. Spine is firm and the corners are barely touched. A solid copy for MBC 201."},
 {id:"b2", title:"Principles of Marketing", author:"Kotler & Armstrong", course:"MBC 204", price:2800, old:5500, cond:"Good", c1:"#F5B04A", c2:"#D97706",
  desc:"All pages intact, some pencil notes in the margins that actually help. Cover shows normal shelf wear. Nothing is torn or missing."},
 {id:"b3", title:"Introduction to Mass Communication", author:"Stanley Baran", course:"MBC 102", price:2200, old:4800, cond:"Like new", c1:"#E86A33", c2:"#9A3412",
  desc:"Barely opened. Pages are crisp with no writing or folds anywhere. Closest thing to buying new without the price."},
 {id:"b4", title:"Financial Accounting", author:"Frank Wood & Alan Sangster", course:"ACC 101", price:2000, old:4500, cond:"Good", c1:"#37352F", c2:"#0F0F10",
  desc:"Worked examples have some ticked answers, which is genuinely useful for revision. Binding is tight and every page is there."},
 {id:"b5", title:"Organisational Behaviour", author:"Robbins & Judge", course:"MBC 302", price:2600, old:5200, cond:"Good", c1:"#F97316", c2:"#7C2D12",
  desc:"Case studies have a few highlighted paragraphs. Pages are clean otherwise. Read twice, cared for well."},
 {id:"b6", title:"Business Law in Nigeria", author:"Abiola Sanni", course:"MBC 306", price:1800, old:4000, cond:"Fair", c1:"#57534E", c2:"#1C1917",
  desc:"Well-used copy. Front cover has a crease and some pages have ink underlines. Every statute section referenced in class is intact."},
 {id:"b7", title:"Quantitative Techniques for Business Decisions", author:"Gupta & Gupta", course:"MBC 208", price:1500, old:3800, cond:"Good", c1:"#FDBA74", c2:"#C2410C",
  desc:"Practice questions untouched, which is rare for this one. Light sun fading on the spine. Great value for a heavy course."},
 {id:"b8", title:"Marketing Research", author:"Burns & Bush", course:"MBC 401", price:2400, old:5000, cond:"Very good", c1:"#FF8A3D", c2:"#EA580C",
  desc:"Almost new. One chapter tabbed by the previous owner. No writing inside. Perfect for the research methods semester."},
 {id:"b9", title:"Public Relations: Strategies and Tactics", author:"Wilcox & Cameron", course:"MBC 305", price:2100, old:4600, cond:"Good", c1:"#D97706", c2:"#78350F",
  desc:"A few dog-eared pages in the crisis communication chapter. Text is fully readable and the print is sharp."},
 {id:"b10", title:"Human Resource Management", author:"Gary Dessler", course:"MBC 303", price:2300, old:4900, cond:"Like new", c1:"#FB923C", c2:"#9A3412",
  desc:"No marks at all. Looks untouched. Bought new last session and barely used."},
 {id:"b11", title:"Entrepreneurship & Small Business Management", author:"Timmons & Spinelli", course:"MBC 404", price:1600, old:3500, cond:"Fair", c1:"#78716C", c2:"#292524",
  desc:"Honest workhorse copy. Cover is creased and a page corner is folded, but everything is legible and complete."},
 {id:"b12", title:"Media and Society", author:"Graeme Burton", course:"MBC 108", price:1400, old:3200, cond:"Good", c1:"#FCA55D", c2:"#B45309",
  desc:"Light pencil notes on a handful of pages. Clean cover. An easy start for the MBC foundation courses."},
 {id:"b13", title:"Exam Preparatory Manual for Undergraduates: Medicine", author:"Archith Boloor", course:"Medicine", price:4500, old:9000, cond:"Good", c1:"#FF9A3D", c2:"#E4560A", img:"img/b01.jpg", cat:"med",
  desc:"Exam-focused summaries with plenty of practice MCQs. Cover is clean with light corner wear only. A solid prep companion for medicine and nursing finals."},
 {id:"b14", title:"The Short Textbook of Medical Microbiology", author:"Satish Gupte", course:"Medicine", price:2000, old:4500, cond:"Fair", c1:"#F5B04A", c2:"#D97706", img:"img/b02.jpg", cat:"med",
  desc:"Older edition, honestly used. Cover is creased and yellowed at the edges, but the pages are intact and every chapter is readable. The cheapest way to cover microbiology basics."},
 {id:"b15", title:"Textbook of Pharmacology, Pathology & Genetics for Nurses-II", author:"Suresh Sharma", course:"Nursing", price:3000, old:6500, cond:"Good", c1:"#E86A33", c2:"#9A3412", img:"img/b03.jpg", cat:"med",
  desc:"Second edition for the revised BSc nursing syllabus. Cover is bright with light edge wear. Clean, readable copy."},
 {id:"b16", title:"Anatomy Coloring Workbook", author:"Princeton Review \u00B7 E. Alcamo", course:"Anatomy", price:3500, old:8000, cond:"Very good", c1:"#37352F", c2:"#0F0F10", img:"img/b04.jpg", cat:"med",
  desc:"Learn anatomy by colouring it in. Fourth edition with the glossary of common terms. Cover and pages look barely used."},
 {id:"b17", title:"Fluid, Electrolyte and Acid-Base Physiology", author:"Kamel & Halperin", course:"Medicine", price:6500, old:14000, cond:"Good", c1:"#F97316", c2:"#7C2D12", img:"img/b05.jpg", cat:"med",
  desc:"The problem-based approach to fluids and electrolytes, fifth edition from Elsevier. Light wear at the corners of the soft cover."},
 {id:"b18", title:"Park's Textbook of Preventive and Social Medicine", author:"K. Park", course:"Medicine", price:5500, old:11000, cond:"Very good", c1:"#57534E", c2:"#1C1917", img:"img/b06.jpg", cat:"med",
  desc:"Hardcover, clean. The 28th edition of the standard community health reference."},
 {id:"b19", title:"First Aid for the USMLE Step 1 2026", author:"Tao Le et al.", course:"USMLE", price:12000, old:24000, cond:"Very good", c1:"#FDBA74", c2:"#C2410C", img:"img/b07.jpg", cat:"med",
  desc:"The current 2026 edition, the most-used Step 1 review with over 1,000 high-yield facts. Copy looks crisp and barely handled."},
 {id:"b20", title:"Ross and Wilson Anatomy and Physiology in Health and Illness", author:"Anne Waugh & Allison Grant", course:"Nursing", price:4500, old:9500, cond:"Good", c1:"#FF8A3D", c2:"#EA580C", img:"img/b08.jpg", cat:"med",
  desc:"A previous library copy, so there is a sticker on the cover and some edge wear. The classic nursing anatomy and physiology text, all pages intact."},
 {id:"b21", title:"Knowledge Encyclopedia Human Body!", author:"DK", course:"Reference", price:4000, old:8500, cond:"Very good", c1:"#D97706", c2:"#78350F", img:"img/b09.jpg", cat:"med",
  desc:"Glossy DK visual encyclopedia with 3D anatomy artwork. Great for building the basics fast. Hardcover in clean shape."},
 {id:"b22", title:"Gray's Anatomy for Students, Volume II", author:"Drake, Vogl & Mitchell", course:"Anatomy", price:9000, old:18000, cond:"Very good", c1:"#FB923C", c2:"#9A3412", img:"img/b10.jpg", cat:"med",
  desc:"Volume II of the Third South Asia Edition. Large, clean volume with the colour illustrations Gray's is known for."},
 {id:"b23", title:"Textbook of Cardiovascular Medicine", author:"Eric J. Topol (ed.)", course:"Medicine", price:12000, old:26000, cond:"Good", c1:"#78716C", c2:"#292524", img:"img/b11.jpg", cat:"med",
  desc:"Heavy specialist cardiology reference, third edition. Hardcover with light scuffing. For the serious clinical reader."},
 {id:"b24", title:"Pneumologie Clinica", author:"Camelia C. Diaconu", course:"Medicine", price:3000, old:7000, cond:"Good", c1:"#FCA55D", c2:"#B45309", img:"img/b12.jpg", cat:"med",
  desc:"Clinical pneumology textbook. Note: the text is in Romanian, so it suits a niche reader. Clean copy."},
 {id:"b25", title:"BD Chaurasia's Human Anatomy, Volume 3: Head and Neck", author:"BD Chaurasia", course:"Anatomy", price:5000, old:10000, cond:"Good", c1:"#FF6A2A", c2:"#B0320C", img:"img/b13.jpg", cat:"med",
  desc:"Tenth edition, head and neck volume, regional and applied. Cover is bright with light handling marks."},
 {id:"b26", title:"BD Chaurasia's Human Anatomy, Volume 2: Lower Limb, Abdomen and Pelvis", author:"BD Chaurasia", course:"Anatomy", price:5000, old:10000, cond:"Good", c1:"#FF7A3D", c2:"#B45309", img:"img/b14.jpg", cat:"med",
  desc:"Ninth edition, lower limb and abdomen volume. Cover shows some creasing at the edges; inside is a dependable dissection and clinical companion."},
 {id:"b27", title:"GNM: General Nursing and Midwifery, 1st Year Volume 1", author:"Toppersnotes", course:"Nursing", price:2500, old:5500, cond:"Good", c1:"#FDAF75", c2:"#C2410C", img:"img/b15.jpg", cat:"med",
  desc:"Compiled notes for GNM first year: bio science, anatomy and physiology, microbiology, psychology and sociology. Cover is creased at one edge."},
 {id:"b28", title:"Textbook of General Anatomy with Early Clinical Exposure", author:"Yogesh Sontakke", course:"Anatomy", price:4000, old:8000, cond:"Very good", c1:"#FF8A3D", c2:"#9A3412", img:"img/b16.jpg", cat:"med",
  desc:"Competency-based general anatomy per the latest NMC guidelines. Crisp copy with clean pages."}
];

const fmt = n => "\u20A6" + n.toLocaleString("en-NG");
const book = id => BOOKS.find(b => b.id === id);
const $ = s => document.querySelector(s);

let cart = {};
try { cart = JSON.parse(localStorage.getItem("bl_cart") || "{}"); } catch (e) { cart = {}; }
const saveCart = () => localStorage.setItem("bl_cart", JSON.stringify(cart));
const cartCount = () => Object.values(cart).reduce((a, n) => a + n, 0);
const cartSubtotal = () => Object.entries(cart).reduce((a, [id, q]) => a + (book(id) ? book(id).price * q : 0), 0);

let wl = new Set(JSON.parse(localStorage.getItem("bl_wl") || "[]"));
const saveWl = () => localStorage.setItem("bl_wl", JSON.stringify([...wl]));

let detailQty = 1, query = "", co = { name: "", phone: "", addr: "" };
let deliv = "pickup", pay = "pod";
let lastOrder = null, sheetOpen = false;

function cover(b, cls, big) {
  if (b.img) return '<div class="' + cls + '"><img class="coverimg" src="' + b.img + '" alt="' + b.title + ' cover" loading="lazy"></div>';
  return '<div class="' + cls + '" style="background:linear-gradient(135deg,' + b.c1 + ',' + b.c2 + ')">' +
    '<span class="pcode">' + b.course + '</span>' +
    '<span class="' + (big ? "btitle" : "ptitle") + '">' + b.title + '</span>' +
    (big ? '<span class="bauthor">' + b.author + '</span>' : '') + '</div>';
}

function cardHTML(b) {
  const off = Math.round((1 - b.price / b.old) * 100);
  return '<div class="pcard" data-action="go" data-to="#/product/' + b.id + '">' +
    '<div class="pcoverwrap" style="position:relative">' + cover(b, "pcover") +
    '<span class="cond-chip">' + b.cond + '</span></div>' +
    '<div class="pinfo"><p class="pname">' + b.title + '</p><p class="psub">' + b.author + '</p>' +
    '<div class="prow"><strong>' + fmt(b.price) + '</strong><s>' + fmt(b.old) + '</s>' +
    '<button class="addbtn" data-action="add" data-id="' + b.id + '" aria-label="Add to cart">+</button></div></div></div>';
}

const heartSVG = '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 21s-7.5-4.6-10-9.3C.4 8.9 2.3 5 6 5c2.2 0 3.8 1.2 4.7 2.6L12 9l1.3-1.4C14.2 6.2 15.8 5 18 5c3.7 0 5.6 3.9 4 6.7C19.5 16.4 12 21 12 21z"/></svg>';
const checkSVG = '<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 12.5l5 5 10-11"/></svg>';
const pinSVG = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21s-6-5.5-6-10a6 6 0 1 1 12 0c0 4.5-6 10-6 10z"/><circle cx="12" cy="10.5" r="2.2"/></svg>';
const searchSVG = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.4-3.4"/></svg>';
const filterSVG = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M7 12h10M10 17h4"/></svg>';
const xSVG = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>';
const bagSVG = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M6 8h12l-1.2 12H7.2L6 8z"/><path d="M9 8a3 3 0 0 1 6 0"/></svg>';

function badgeHTML() { return cartCount() ? '<span class="cart-badge">' + cartCount() + '</span>' : ""; }

function renderHome() {
  const cheap = BOOKS.filter(b => b.price < 2000);
  return '<header class="topbar"><div class="loc"><small>' + pinSVG + 'Current campus</small><strong>Delta State University</strong></div>' +
    '<button class="sellpill" data-action="open-sell">Sell a book</button></header>' +
    '<div class="searchbar" data-action="go" data-to="#/search">' + searchSVG +
    '<input readonly placeholder="Find a course text"/><span style="margin-left:4px">' + filterSVG + '</span></div>' +
    '<div class="promo"><span class="promo-kicker">Final year?</span><h3>Sell your old textbooks</h3>' +
    '<p>Turn the books you are done with into cash before you graduate.</p>' +
    '<button class="promo-btn" data-action="open-sell">See how selling works</button>' +
    '<div class="promo-art"><i></i><i></i><i></i></div></div>' +
    '<div class="sechead"><h2>Books for MBC courses</h2><a class="seeall" href="#/search">See all</a></div>' +
    '<div class="grid">' + BOOKS.filter(b => !b.cat).slice(0, 8).map(cardHTML).join("") + '</div>' +
    '<div class="sechead"><h2>Medicine & Nursing shelf</h2><a class="seeall" href="#/search">See all</a></div>' +
    '<div class="grid">' + BOOKS.filter(b => b.cat === "med").map(cardHTML).join("") + '</div>' +
    '<div class="sechead"><h2>Everything below \u20A62,000</h2></div>' +
    '<div class="grid" style="padding-bottom:14px">' + cheap.map(cardHTML).join("") + '</div>';
}

function renderSearch() {
  const q = query.trim().toLowerCase();
  const hits = BOOKS.filter(b => !q || (b.title + " " + b.author + " " + b.course).toLowerCase().includes(q));
  return '<header class="dhead"><a class="iconbtn" href="#/">' + xSVG + '</a><h1>Search</h1><span style="width:38px"></span></header>' +
    '<div class="searchbar">' + searchSVG + '<input id="sq" placeholder="Title, author or course code" value="' + query.replace(/"/g, "&quot;") + '"/></div>' +
    '<p class="err" style="color:var(--body);font-weight:500">' + (hits.length ? hits.length + ' book' + (hits.length === 1 ? "" : "s") + ' found' : 'No book matches that. Try a course code like MBC 204.') + '</p>' +
    '<div class="grid" style="margin-top:12px;padding-bottom:14px">' + hits.map(cardHTML).join("") + '</div>';
}

function renderProduct(id) {
  const b = book(id);
  if (!b) return renderHome();
  const off = Math.round((1 - b.price / b.old) * 100);
  return '<header class="dhead"><button class="iconbtn" data-action="go" data-to="#/">' + xSVG + '</button><h1>Product Details</h1>' +
    '<a class="iconbtn" href="#/cart">' + bagSVG + badgeHTML() + '</a></header>' +
    cover(b, "dcover", true) +
    '<div class="dbody"><div class="dtitle-row"><h2>' + b.title + '</h2>' +
    '<button class="heartbtn' + (wl.has(b.id) ? " on" : "") + '" data-action="heart" data-id="' + b.id + '">' + heartSVG + '</button></div>' +
    '<p class="dmeta">' + b.cond + ' \u00B7 ' + b.course + ' \u00B7 <span class="stock">Available on campus</span></p>' +
    '<div class="dprice-row"><strong>' + fmt(b.price) + '</strong><s>' + fmt(b.old) + '</s><span class="off">-' + off + '%</span></div>' +
    '<div class="dnote"><span style="flex:none">\u2715</span><span>This is a used book. The exact condition notes are in the description, and we graded it before listing.</span></div>' +
    '<div class="dsec"><h3>Description</h3><p>' + b.desc + '</p></div></div>' +
    '<div class="dbar"><div class="stepper"><button data-action="qdec">\u2212</button><span>' + detailQty + '</span><button data-action="qinc">+</button></div>' +
    '<button class="cta" data-action="detail-add" data-id="' + b.id + '">Add to Cart</button></div>';
}

function renderCart() {
  const ids = Object.keys(cart).filter(id => book(id));
  if (!ids.length) return '<header class="dhead"><a class="iconbtn" href="#/">' + xSVG + '</a><h1>Cart</h1><span style="width:38px"></span></header>' +
    '<div class="empty"><h2>Your cart is empty</h2><p>Course texts at campus prices are waiting.</p>' +
    '<a class="cta" style="flex:none;padding:13px 26px" href="#/">Browse books</a></div>';
  const rows = ids.map(id => { const b = book(id);
    return '<div class="citem">' + cover(b, "ccover") +
    '<div class="cinfo"><p class="n">' + b.title + '</p><p class="s">' + b.cond + ' \u00B7 ' + b.course + '</p>' +
    '<div class="stepper sm"><button data-action="qty" data-id="' + id + '" data-d="-1">\u2212</button><span>' + cart[id] + '</span><button data-action="qty" data-id="' + id + '" data-d="1">+</button></div></div>' +
    '<div class="cright"><strong>' + fmt(b.price * cart[id]) + '</strong><button class="crm" data-action="qty" data-id="' + id + '" data-d="0">Remove</button></div></div>'; }).join("");
  const sub = cartSubtotal();
  return '<header class="dhead"><a class="iconbtn" href="#/">' + xSVG + '</a><h1>Cart \u00B7 ' + cartCount() + (cartCount() === 1 ? " item" : " items") + '</h1><span style="width:38px"></span></header>' +
    rows + '<div class="summary"><div class="srow"><span>Subtotal</span><span>' + fmt(sub) + '</span></div>' +
    '<div class="srow"><span>Delivery</span><span>Set at checkout</span></div>' +
    '<div class="srow total"><span>Total</span><span>' + fmt(sub) + '</span></div></div>' +
    '<div class="footcta"><button class="cta" data-action="go" data-to="#/checkout" style="width:100%">Checkout</button></div>';
}

function optHTML(name, val, label, note, price, on) {
  return '<label class="opt' + (on ? " on" : "") + '" data-action="' + name + '" data-v="' + val + '">' +
    '<input type="radio" name="' + name + '"' + (on ? " checked" : "") + '/>' +
    '<span><span class="t">' + label + '</span><span class="d" style="display:block">' + note + '</span></span>' +
    '<span class="p">' + price + '</span></label>';
}

function renderCheckout() {
  if (!cartCount()) return renderHome();
  const sub = cartSubtotal(), fee = deliv === "pod" ? 500 : 0;
  return '<header class="dhead"><a class="iconbtn" href="#/cart">' + xSVG + '</a><h1>Checkout</h1><span style="width:38px"></span></header>' +
    '<form class="form" onsubmit="return false">' +
    '<p class="flabel">Your details</p>' +
    '<input class="tinput" data-f="name" placeholder="Full name" value="' + co.name + '"/>' +
    '<input class="tinput" data-f="phone" placeholder="WhatsApp number" style="margin-top:10px" value="' + co.phone + '"/>' +
    '<p class="flabel">Delivery</p>' +
    optHTML("set-deliv", "pickup", "Campus pickup", "Collect at our pickup point on campus.", "Free", deliv === "pickup") +
    optHTML("set-deliv", "pod", "Deliver to me on campus", "We bring the books to your hostel or faculty. Pay when they arrive.", "\u20A6500", deliv === "pod") +
    (deliv === "pod" ? '<textarea class="tinput" data-f="addr" placeholder="Hostel / faculty and room, e.g. Ekhaguosa Hall, Block C Room 12">' + co.addr + '</textarea>' : "") +
    '<p class="flabel">Payment</p>' +
    optHTML("set-pay", "pod", "Pay on delivery", "Pay cash or transfer when you receive your books.", "", pay === "pod") +
    optHTML("set-pay", "opay", "OPay transfer", "We send the OPay details on WhatsApp and dispatch once payment lands.", "", pay === "opay") +
    '</form>' +
    '<div class="summary"><div class="srow"><span>Subtotal</span><span>' + fmt(sub) + '</span></div>' +
    '<div class="srow"><span>Delivery</span><span>' + (fee ? fmt(fee) : "Free") + '</span></div>' +
    '<div class="srow total"><span>Total</span><span>' + fmt(sub + fee) + '</span></div></div>' +
    '<p class="err" id="coerr" style="display:none"></p>' +
    '<div class="footcta" style="margin-bottom:14px"><button class="cta" id="placebtn" data-action="place-order" style="width:100%">Place order \u00B7 ' + fmt(sub + fee) + '</button></div>';
}

function renderSuccess() {
  const o = lastOrder || { ref: "BOOKLOOP", pay: "pod" };
  const note = o.pay === "opay"
    ? "We will send the OPay transfer details on WhatsApp and dispatch your books once payment lands."
    : "We will confirm on WhatsApp, then bring your books. Pay when you get them.";
  return '<div class="success"><div class="okmark">' + checkSVG + '</div><h1>Order placed</h1><p>' + note + '</p>' +
    '<div class="refcard"><small>Order reference</small><strong>' + o.ref + '</strong></div>' +
    '<button class="cta" data-action="go" data-to="#/" style="flex:none;padding:14px 28px">Back to shop</button></div>';
}

function renderSellSheet(inner) {
  return '<div class="sheet-bg" data-action="close-sheet"><div class="sheet" data-action="stop">' +
    '<h2>Sell your old textbooks</h2><p class="sub">Three steps, no app needed yet.</p>' +
    '<div class="step"><b>1</b><span>Send us your book list on WhatsApp, with photos of the covers and a note on condition.</span></div>' +
    '<div class="step"><b>2</b><span>We grade and price each book. You approve before anything is listed.</span></div>' +
    '<div class="step"><b>3</b><span>When a buyer pays, you get your share by cash or OPay transfer. Simple.</span></div>' +
    '<button class="cta" data-action="close-sheet">Got it</button></div></div>';
}

function render() {
  const h = location.hash.replace(/^#\/?/, "");
  const parts = h.split("/");
  let html = "", nav = "home";
  if (!h) html = renderHome();
  else if (parts[0] === "search") { nav = "search"; html = renderSearch(); }
  else if (parts[0] === "product") { nav = ""; html = renderProduct(parts[1]); }
  else if (parts[0] === "cart") { nav = "cart"; html = renderCart(); }
  else if (parts[0] === "checkout") { if (!cartCount()) { location.hash = "#/"; return; } nav = ""; html = renderCheckout(); }
  else if (parts[0] === "success") { nav = ""; html = renderSuccess(); }
  if (sheetOpen) html += renderSellSheet();
  $("#app").innerHTML = html + '<div class="toast" id="toast"></div>';
  document.querySelectorAll("#tabbar a").forEach(a => a.classList.toggle("on", a.dataset.nav === nav));
  $("#tabbar").style.display = (nav === "" ? "none" : "flex");
  const sq = $("#sq");
  if (sq) sq.addEventListener("input", e => { query = e.target.value; refreshSearchResults(e.target); });
}

function refreshSearchResults(input) {
  query = input.value;
  const q = query.trim().toLowerCase();
  const hits = BOOKS.filter(b => !q || (b.title + " " + b.author + " " + b.course).toLowerCase().includes(q));
  const cnt = document.querySelector(".err");
  if (cnt) cnt.textContent = hits.length ? hits.length + " book" + (hits.length === 1 ? "" : "s") + " found" : "No book matches that. Try a course code like MBC 204.";
  const grid = document.querySelector(".grid");
  if (grid) grid.innerHTML = hits.map(cardHTML).join("");
}

function toast(msg) {
  const t = $("#toast"); if (!t) return;
  t.textContent = msg; t.classList.add("show");
  clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("show"), 1600);
}

async function placeOrder() {
  const err = $("#coerr"), btn = $("#placebtn");
  const show = m => { err.textContent = m; err.style.display = "block"; btn.disabled = false; btn.textContent = "Place order \u00B7 " + fmt(cartSubtotal() + (deliv === "pod" ? 500 : 0)); };
  err.style.display = "none";
  if (!co.name.trim()) return show("Add your name so we know who is buying.");
  const digits = co.phone.replace(/\D/g, "");
  if (digits.length < 10) return show("Add a reachable WhatsApp number.");
  if (deliv === "pod" && !co.addr.trim()) return show("Add where we should deliver to.");
  btn.disabled = true; btn.textContent = "Placing order...";
  const items = Object.entries(cart).filter(([id]) => book(id)).map(([id, q]) => { const b = book(id); return { id: b.id, title: b.title, course: b.course, qty: q, price: b.price }; });
  const payload = { buyer_name: co.name.trim(), buyer_phone: co.phone.trim(), delivery_mode: deliv, address: deliv === "pod" ? co.addr.trim() : null, payment_method: pay, items, total_ngn: cartSubtotal() + (deliv === "pod" ? 500 : 0) };
  try {
    const r = await fetch(SB_URL + "/rest/v1/market_orders", {
      method: "POST",
      headers: { "apikey": SB_KEY, "Authorization": "Bearer " + SB_KEY, "Content-Type": "application/json", "Prefer": "return=minimal" },
      body: JSON.stringify(payload)
    });
    if (!r.ok) throw new Error("HTTP " + r.status);
    const saved = await r.json();
    const ref = ("BK" + Math.random().toString(36).slice(2, 6) + Date.now().toString(36).slice(-3)).toUpperCase();
    lastOrder = { ref, pay };
    cart = {}; saveCart(); updateBadge();
    location.hash = "#/success";
  } catch (e) { show("Could not place the order right now. Check your connection and try again."); }
}

function updateBadge() {
  document.querySelectorAll("#tabbar a[data-nav=cart]").forEach(a => {
    const old = a.querySelector(".cart-badge"); if (old) old.remove();
    if (cartCount()) { const s = document.createElement("span"); s.className = "cart-badge"; s.textContent = cartCount(); a.appendChild(s); }
  });
}

document.addEventListener("click", e => {
  const el = e.target.closest("[data-action]");
  if (!el) return;
  const a = el.dataset.action;
  if (a === "go") { location.hash = el.dataset.to; }
  else if (a === "add") { e.stopPropagation(); const id = el.dataset.id; cart[id] = (cart[id] || 0) + 1; saveCart(); updateBadge(); toast(book(id).title.split(" ").slice(0, 3).join(" ") + " added to cart"); }
  else if (a === "detail-add") { const id = el.dataset.id; cart[id] = (cart[id] || 0) + detailQty; saveCart(); updateBadge(); toast("Added to cart"); }
  else if (a === "qinc") { detailQty++; render(); }
  else if (a === "qdec") { detailQty = Math.max(1, detailQty - 1); render(); }
  else if (a === "qty") { const id = el.dataset.id, d = +el.dataset.d; if (d === 0) delete cart[id]; else { cart[id] = (cart[id] || 0) + d; if (cart[id] < 1) delete cart[id]; } saveCart(); updateBadge(); render(); }
  else if (a === "heart") { const id = el.dataset.id; wl.has(id) ? wl.delete(id) : wl.add(id); saveWl(); el.classList.toggle("on"); }
  else if (a === "open-sell") { sheetOpen = true; render(); }
  else if (a === "close-sheet") { sheetOpen = false; render(); }
  else if (a === "stop") { /* click inside sheet, do nothing */ }
  else if (a === "set-deliv") { deliv = el.dataset.v; render(); }
  else if (a === "set-pay") { pay = el.dataset.v; render(); }
  else if (a === "place-order") { placeOrder(); }
});

document.addEventListener("input", e => { if (e.target.dataset && e.target.dataset.f) co[e.target.dataset.f] = e.target.value; });

window.addEventListener("hashchange", () => { detailQty = 1; render(); });
render(); updateBadge();
