'use strict';

const IMG = {
  fourMeat: 'https://img.ps.me/11064/0d5e0824-62aa-4b01-9fcb-dd2c27f83b2f_image.jpeg',
  fourCheese: 'https://img.ps.me/11064/6c68befc-88c9-436e-b724-7e478e547006_image.PNG',
  hawaiian: 'https://img.ps.me/11064/978a18a8-e9f0-45e2-8773-73fe660c6d36_image.png',
  carbonara: 'https://img.ps.me/11064/d85610c6-f450-40e6-afd5-9eb6edd04020_image.PNG',
  margarita: 'https://img.ps.me/11064/b8ba70b9-1b9b-4882-817d-f60f1de901ca_image.jpeg',
  pepperoni: 'https://img.ps.me/11064/13657db5-6f69-4597-9b83-14063c5af019_image.jpeg',
  signature: 'https://img.ps.me/11064/d297cfe6-4122-4b6d-9025-b45d73576335_image.png',
  francesca: 'https://img.ps.me/11064/6d13bee5-6bb5-4120-8c0c-0fa3af51ef80_image.png',
  pearCheese: 'https://img.ps.me/11064/077cc24a-3d67-47bd-ad61-aa3d5c9c2a2e_image.jpeg',
  prosciutto: 'https://img.ps.me/11064/81ef3ad1-f384-4550-8024-42ee070781f0_image.jpeg',
  caesar: 'https://img.ps.me/11064/278c973b-2f4a-440a-9563-d9c13312cbcc_image.PNG',
  tuna: 'https://img.ps.me/11064/498718a8-5254-4ccd-af0f-c64d7782b38c_image.jpeg',
  bbq: 'https://img.ps.me/11064/457a3320-534e-41b8-bade-3617cdec8a3c_image.jpeg',
  chicagoMeat: 'https://img.ps.me/11064/Products/4614495_1701270145.1921_original.jpeg',
  chicagoJulienne: 'https://img.ps.me/11064/6c350131-952a-45a7-9ec6-31801340c70f_image.jpeg',
  chicagoBolognese: 'https://img.ps.me/11064/6bfc0dc2-d1d2-4688-888b-d11108cf0381_image.jpeg',
  rollTuna: 'https://img.ps.me/11064/Products/4615346_1701275837.8999_original.jpeg',
  sevenUpCan: 'https://img.ps.me/11064/5a0b88a8-3ba3-4049-bc15-aebfa17bb7c5_image.jpeg',
  sevenUpBottle: 'https://img.ps.me/11064/e8527e86-e98d-44c9-adcd-13cd6b65c095_image.jpeg',
  sevenUpLarge: 'https://img.ps.me/11064/fa87bbc4-e0bb-4976-9c10-0d603cdf71f0_image.jpeg',
  colaCan: 'https://img.ps.me/11064/54bac675-139c-4ce4-aa6c-1819de40ad68_image.jpg',
  colaBottle: 'https://img.ps.me/11064/e93d99da-fca7-4cb7-b121-e4952d483f7f_image.jpeg',
  mirindaCan: 'https://img.ps.me/11064/407d9a22-d732-4b3b-b0f4-21fc5453f3f5_image.jpeg',
  mirindaBottle: 'https://img.ps.me/11064/0fae961e-ac81-48b9-9e89-9ffd0a1ce011_image.jpeg',
  mirindaLarge: 'https://img.ps.me/11064/6acfb74f-6040-49df-9afe-dc83f07040e6_image.jpeg',
  pepsiCan: 'https://img.ps.me/11064/c2558f7e-5ae0-4526-b430-f38a41dc9054_image.jpeg',
  pepsiBottle: 'https://img.ps.me/11064/832e4dec-1964-437f-8cc3-b9a170e7205a_image.jpeg',
  pepsiLarge: 'https://img.ps.me/11064/b26e88ef-e0f5-484f-904e-05e25ef80ac1_image.jpeg',
  juice: 'https://img.ps.me/11064/0b002dac-53d6-4f5b-ba61-370d817fb1a5_image.jpg',
  water: 'https://img.ps.me/11064/1e585f0a-d3d9-4a15-b6a4-99d5c694a9f7_image.jpeg',
  natakhtari: 'https://img.ps.me/11064/6c66263e-beae-4485-bf26-b5d238d9c0c7_image.jpg',
  fantaCan: 'https://img.ps.me/11064/10c4b17b-afd9-4070-8da4-4fb19736a73d_image.jpg',
  colaLarge: 'https://img.ps.me/11064/3fccd78e-472b-4ff8-8dc5-252365d7b3c7_image.jpeg'
};

// Menu data transcribed from the public Pizza45 menu. Prices are a snapshot and must be reconfirmed before launch.
const PRODUCTS = [
  {id:'4meat',name:"4 М'яса",category:'pizza',categoryLabel:'Піца',price:245,description:'Куряче філе, бекон, шинка, салямі, томати, моцарела та фірмовий червоний соус.',image:IMG.fourMeat,tag:'Хіт'},
  {id:'4cheese',name:'4 Сири',category:'pizza',categoryLabel:'Піца',price:245,description:'Пармезан, горгонзола, гауда, моцарела та ніжні вершки.',image:IMG.fourCheese},
  {id:'hawaiian',name:'Гавайська',category:'pizza',categoryLabel:'Піца',price:245,description:'Куряче філе, шинка, томати, ананас, моцарела та червоний соус.',image:IMG.hawaiian},
  {id:'carbonara',name:'Карбонара',category:'pizza',categoryLabel:'Піца',price:245,description:'Моцарела, пармезан, маринована цибуля, томати, бекон, шинка та білий соус.',image:IMG.carbonara},
  {id:'margarita',name:'Маргарита',category:'pizza',categoryLabel:'Піца',price:195,description:'Томати, ніжна моцарела, фірмовий червоний соус та базилік сезонно.',image:IMG.margarita,tag:'Класика'},
  {id:'hunter',name:'Мисливська',category:'pizza',categoryLabel:'Піца',price:225,description:'Мисливські ковбаски, маринована цибуля, моцарела, салямі та солоний огірок.',image:IMG.fourMeat},
  {id:'pepperoni-hot',name:'Пепероні пікантна',category:'pizza',categoryLabel:'Піца',price:280,description:'Гостра італійська пепероні, моцарела, пармезан, рукола та халапеньйо.',image:IMG.pepperoni,tag:'Гостра',tagStyle:'red'},
  {id:'cheese-chicken',name:'Сирна курка',category:'pizza',categoryLabel:'Піца',price:240,description:'Моцарела, гауда, пармезан, куряче філе, томати та солодкий перець.',image:IMG.signature},
  {id:'signature',name:'Фірмова',category:'pizza',categoryLabel:'Піца',price:260,description:'Два фірмові соуси, курка, салямі, мисливські ковбаски, овочі, гриби та моцарела.',image:IMG.signature,tag:'Рекомендуємо'},
  {id:'francesca',name:'Франческа',category:'pizza',categoryLabel:'Піца',price:215,description:'Бекон, салямі, печериці, томати, маслини, моцарела та пармезан.',image:IMG.francesca},
  {id:'mushroom',name:'Грибна',category:'pizza',categoryLabel:'Піца',price:245,description:'Печериці, моцарела, гауда, пармезан та фірмовий білий соус.',image:IMG.fourCheese},
  {id:'pepperoni-mild',name:'Пепероні не гостра',category:'pizza',categoryLabel:'Піца',price:280,description:'Не гостра італійська пепероні, моцарела, пармезан та червоний соус.',image:IMG.pepperoni},
  {id:'greek',name:'Грецька',category:'pizza',categoryLabel:'Піца',price:245,description:'Моцарела, пармезан, фета, маслини, солодкий перець, томати та айсберг.',image:IMG.signature},
  {id:'pear-cheese',name:'5 сирів з грушею',category:'pizza',categoryLabel:'Піца',price:335,description:'П’ять сирів, груша, грецький горіх, мед і трюфельна олія. 30 см · 560 г.',image:IMG.pearCheese,tag:'Особлива'},
  {id:'prosciutto',name:'Прошуто',category:'pizza',categoryLabel:'Піца',price:305,description:'Прошуто, рукола, томати, моцарела, пармезан і червоний соус.',image:IMG.prosciutto},
  {id:'caesar',name:'Цезар',category:'pizza',categoryLabel:'Піца',price:255,description:'Куряче філе, томати, айсберг, моцарела, пармезан та білий соус.',image:IMG.caesar},
  {id:'vegetarian',name:'Вегетаріанська',category:'pizza',categoryLabel:'Піца',price:245,description:'Оливки, маслини, рукола, томати, маринована цибуля, перець, гриби та кукурудза.',image:IMG.signature},
  {id:'tuna-pizza',name:'Піца з тунцем',category:'pizza',categoryLabel:'Піца',price:290,description:'Тунець, три сири, томати, маслини, кукурудза, зелена цибуля та вершково-часниковий соус.',image:IMG.tuna},
  {id:'carpaccio',name:'Карпачо пікантна',category:'pizza',categoryLabel:'Піца',price:310,description:'Грудинка карпачо, чилі, маслини, рукола, моцарела, пармезан та червоний соус.',image:IMG.prosciutto},
  {id:'bbq',name:'Барбекю',category:'pizza',categoryLabel:'Піца',price:335,description:'Моцарела, пармезан, чедер, халапеньйо, томати, корнішони та соус BBQ.',image:IMG.bbq,tag:'Яскравий смак'},
  {id:'kids-pepperoni',name:'Пепероні дитяча',category:'pizza',categoryLabel:'Піца',price:245,description:'Моцарела, пармезан, українська салямі та фірмовий червоний соус.',image:IMG.margarita},

  {id:'chicago-seven-cheese',name:'Севен чиз Chicago',category:'chicago',categoryLabel:'Chicago style',price:1080,description:'Вершки та сім сирів: моцарела, горгонзола, фета, пармезан, чедер, гауда й крем-сир. 1650 г.',image:IMG.fourCheese,tag:'1650 г'},
  {id:'chicago-seven-meat',name:'Севен мит Chicago',category:'chicago',categoryLabel:'Chicago style',price:1180,description:'Фірмовий соус, три сири, карпачо, пепероні, курка, шинка, бекон, салямі, прошуто та рукола. 1860 г.',image:IMG.chicagoMeat,tag:'Хіт / 1860 г',tagStyle:'red'},
  {id:'chicago-julienne',name:'Жульєн Chicago',category:'chicago',categoryLabel:'Chicago style',price:1080,description:'Вершки, моцарела, пармезан і жульєн з печерицями та курячим філе. 1800 г.',image:IMG.chicagoJulienne,tag:'1800 г'},
  {id:'chicago-bolognese',name:'Болоньєзе Chicago',category:'chicago',categoryLabel:'Chicago style',price:1080,description:'Моцарела, пармезан, томати чері, базилік і болоньєзе з яловичини. 1800 г.',image:IMG.chicagoBolognese,tag:'1800 г'},

  {id:'roll-chicken',name:'Рол з куркою та грибами',category:'snacks',categoryLabel:'Роли',price:140,description:'8 шматочків: печериці, куряче філе, крем-сир. Діп-соус на вибір.',image:IMG.rollTuna,tag:'8 шт.'},
  {id:'roll-ham',name:'Рол з шинкою та чилі',category:'snacks',categoryLabel:'Роли',price:140,description:'8 шматочків: шинка, томат, крем-сир і перець чилі. Соус додатково.',image:IMG.rollTuna,tag:'8 шт.'},
  {id:'roll-tuna',name:'Рол з тунцем та авокадо',category:'snacks',categoryLabel:'Роли',price:140,description:'8 шматочків з тунцем, авокадо та крем-сиром.',image:IMG.rollTuna,tag:'Популярне',tagStyle:'red'},
  {id:'roll-sausage',name:'Рол з сосискою',category:'snacks',categoryLabel:'Роли',price:140,description:'Сосиска, крем-сир, американська гірчиця та діп-соус на вибір.',image:IMG.rollTuna},
  {id:'calzone-meat',name:'Кальцоне м’ясна',category:'snacks',categoryLabel:'Кальцоне',price:140,description:'Моцарела, бекон, салямі, шинка, куряче філе, томати та червоний соус. 250 г.',image:IMG.fourMeat},
  {id:'calzone-julienne',name:'Кальцоне жульєн',category:'snacks',categoryLabel:'Кальцоне',price:140,description:'Моцарела, пармезан, вершки та жульєн з куркою і печерицями. 250 г.',image:IMG.chicagoJulienne},
  {id:'calzone-cheese',name:'Кальцоне сирна',category:'snacks',categoryLabel:'Кальцоне',price:140,description:'Вершки, моцарела, гауда, горгонзола та пармезан. 250 г.',image:IMG.fourCheese},
  {id:'calzone-mushroom',name:'Кальцоне грибна',category:'snacks',categoryLabel:'Кальцоне',price:140,description:'Вершки, моцарела, гауда та печериці. 250 г.',image:IMG.fourCheese},

  {id:'cheese-crust-45',name:'Сирний борт 45 см',category:'extras',categoryLabel:'Додатки',price:150,description:'Додатковий сирний бортик з крем-сиром.',image:IMG.fourCheese},
  {id:'sausage-crust-30',name:'Ковбасний борт 30 см',category:'extras',categoryLabel:'Додатки',price:60,description:'Додатковий бортик з мисливською ковбаскою.',image:IMG.fourMeat},
  {id:'sausage-crust-45',name:'Ковбасний борт 45 см',category:'extras',categoryLabel:'Додатки',price:120,description:'Додатковий бортик з мисливською ковбаскою.',image:IMG.fourMeat},
  {id:'cheese-crust-30',name:'Сирний борт 30 см',category:'extras',categoryLabel:'Додатки',price:75,description:'Додатковий сирний бортик з крем-сиром.',image:IMG.fourCheese},
  {id:'banana-chocolate',name:'Банан у шоколаді',category:'extras',categoryLabel:'Десерт',price:245,description:'Солодкий десерт для завершення піци-вечора.',image:null},
  {id:'seafood-cocktail',name:'Морський коктейль',category:'extras',categoryLabel:'Додатки',price:355,description:'Позиція з меню Pizza45. Склад уточнюється у закладі.',image:null},

  {id:'hotdog',name:'Хот-дог косичка',category:'snacks',categoryLabel:'Закуски',price:150,description:'Фірмові червоний і білий соуси, корейська морква, сосиска та кунжут.',image:null},
  {id:'school-pizza',name:'Шкільна піца + сік',category:'snacks',categoryLabel:'Закуски',price:99,description:'Фірмовий червоний соус, шинка та моцарела.',image:IMG.margarita,tag:'99 ₴'},

  {id:'7up-033',name:'7 UP · 0,33 л',category:'drinks',categoryLabel:'Напої',price:50,description:'Банка 0,33 л.',image:IMG.sevenUpCan},
  {id:'7up-05',name:'7 UP · 0,5 л',category:'drinks',categoryLabel:'Напої',price:60,description:'Пляшка 0,5 л.',image:IMG.sevenUpBottle},
  {id:'7up-1l',name:'7 UP · 1 л',category:'drinks',categoryLabel:'Напої',price:120,description:'Пляшка 1 л.',image:IMG.sevenUpLarge},
  {id:'cola-033',name:'Coca-Cola · 0,33 л',category:'drinks',categoryLabel:'Напої',price:60,description:'Банка 0,33 л.',image:IMG.colaCan},
  {id:'cola-05',name:'Coca-Cola · 0,5 л',category:'drinks',categoryLabel:'Напої',price:70,description:'Пляшка 0,5 л.',image:IMG.colaBottle},
  {id:'mirinda-033',name:'Mirinda · 0,33 л',category:'drinks',categoryLabel:'Напої',price:50,description:'Банка 0,33 л.',image:IMG.mirindaCan},
  {id:'mirinda-05',name:'Mirinda · 0,5 л',category:'drinks',categoryLabel:'Напої',price:60,description:'Пляшка 0,5 л.',image:IMG.mirindaBottle},
  {id:'mirinda-1l',name:'Mirinda · 1 л',category:'drinks',categoryLabel:'Напої',price:120,description:'Пляшка 1 л.',image:IMG.mirindaLarge},
  {id:'pepsi-033',name:'Pepsi · 0,33 л',category:'drinks',categoryLabel:'Напої',price:50,description:'Банка 0,33 л.',image:IMG.pepsiCan},
  {id:'pepsi-05',name:'Pepsi асорті · 0,5 л',category:'drinks',categoryLabel:'Напої',price:60,description:'Пляшка 0,5 л. Смак уточнюється.',image:IMG.pepsiBottle},
  {id:'pepsi-1l',name:'Pepsi · 1 л',category:'drinks',categoryLabel:'Напої',price:120,description:'Пляшка 1 л.',image:IMG.pepsiLarge},
  {id:'juice-1l',name:'Сік · 1 л',category:'drinks',categoryLabel:'Напої',price:120,description:'Смак уточнюється у закладі.',image:IMG.juice},
  {id:'water',name:'Мінеральна вода',category:'drinks',categoryLabel:'Напої',price:35,description:'Об’єм та газованість уточнюються.',image:IMG.water},
  {id:'natahtari',name:'Натахтарі асорті · 1 л',category:'drinks',categoryLabel:'Напої',price:140,description:'Пляшка 1 л.',image:IMG.natakhtari},
  {id:'fanta-033',name:'Fanta · 0,33 л',category:'drinks',categoryLabel:'Напої',price:60,description:'Банка 0,33 л.',image:IMG.fantaCan},
  {id:'cola-075',name:'Coca-Cola · 0,75 л',category:'drinks',categoryLabel:'Напої',price:90,description:'Пляшка 0,75 л.',image:IMG.colaLarge},
  {id:'morshynska-033',name:'Моршинська · 0,33 л',category:'drinks',categoryLabel:'Напої',price:40,description:'Об’єм та формат упаковки потрібно підтвердити.',image:null}
];

const state = { category: 'all', search: '', cart: new Map() };
const menuGrid = document.getElementById('menuGrid');
const categoryTabs = document.getElementById('categoryTabs');
const menuSearch = document.getElementById('menuSearch');
const noResults = document.getElementById('noResults');
const menuCountLabel = document.getElementById('menuCountLabel');
const cartDrawer = document.getElementById('cartDrawer');
const cartBackdrop = document.getElementById('cartBackdrop');
const cartContent = document.getElementById('cartContent');
const cartFooter = document.getElementById('cartFooter');
const checkoutModal = document.getElementById('checkoutModal');
const checkoutForm = document.getElementById('checkoutForm');
let toastTimer;

function money(value) {
  return new Intl.NumberFormat('uk-UA').format(value) + ' ₴';
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
}

function getVisibleProducts() {
  const query = state.search.trim().toLocaleLowerCase('uk-UA');
  return PRODUCTS.filter(product => {
    const matchesCategory = state.category === 'all' || product.category === state.category;
    const haystack = `${product.name} ${product.description} ${product.categoryLabel}`.toLocaleLowerCase('uk-UA');
    return matchesCategory && (!query || haystack.includes(query));
  });
}

function renderMenu() {
  const products = getVisibleProducts();
  menuGrid.innerHTML = products.map((product, index) => `
    <article class="product-card" style="animation-delay:${Math.min(index * 0.035, 0.28)}s">
      <div class="product-visual ${product.image ? '' : 'no-photo'} ${product.category === 'drinks' ? 'is-drink' : ''}">
        ${product.tag ? `<span class="product-tag ${product.tagStyle === 'red' ? 'tag-red' : ''}">${escapeHtml(product.tag)}</span>` : ''}
        ${product.image ? `<img src="${product.image}" alt="${escapeHtml(product.name)}" loading="lazy" onerror="const parent=this.parentElement;this.remove();parent.classList.add('no-photo')">` : ''}
      </div>
      <div class="product-info">
        <div class="product-category">${escapeHtml(product.categoryLabel)}</div>
        <h3 class="product-title">${escapeHtml(product.name)}</h3>
        <p class="product-description">${escapeHtml(product.description)}</p>
      </div>
      <div class="product-meta">
        <div class="product-price">${money(product.price)}<small></small></div>
        <button class="add-product" type="button" data-add="${product.id}" aria-label="Додати ${escapeHtml(product.name)} до кошика">+</button>
      </div>
    </article>
  `).join('');
  menuCountLabel.textContent = `${PRODUCTS.length} позицій у меню`;
  noResults.hidden = products.length > 0;
  menuGrid.hidden = products.length === 0;
}

function setCategory(category) {
  state.category = category;
  categoryTabs.querySelectorAll('.category-tab').forEach(button => {
    const active = button.dataset.category === category;
    button.classList.toggle('is-active', active);
    button.setAttribute('aria-selected', String(active));
  });
  renderMenu();
}

function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2200);
}

function addToCart(id) {
  const product = PRODUCTS.find(item => item.id === id);
  if (!product) return;
  const current = state.cart.get(id) || { product, quantity: 0 };
  current.quantity += 1;
  state.cart.set(id, current);
  renderCart();
  showToast(`${product.name} додано до кошика`);
}

function changeQuantity(id, delta) {
  const item = state.cart.get(id);
  if (!item) return;
  item.quantity += delta;
  if (item.quantity <= 0) state.cart.delete(id);
  else state.cart.set(id, item);
  renderCart();
}

function removeFromCart(id) {
  state.cart.delete(id);
  renderCart();
}

function cartTotals() {
  let quantity = 0;
  let total = 0;
  state.cart.forEach(({ product, quantity: count }) => {
    quantity += count;
    total += product.price * count;
  });
  return { quantity, total };
}

function renderCart() {
  const { quantity, total } = cartTotals();
  document.getElementById('cartCount').textContent = quantity;
  document.getElementById('cartTotal').textContent = money(total);
  const mobileOrderBar = document.getElementById('mobileOrderBar');
  const hasItems = state.cart.size > 0;
  mobileOrderBar.hidden = !hasItems;
  document.getElementById('mobileOrderQty').textContent = `${quantity} ${quantity === 1 ? 'позиція' : (quantity < 5 ? 'позиції' : 'позицій')}`;
  document.getElementById('mobileOrderTotal').textContent = money(total);
  document.body.classList.toggle('has-cart-items', hasItems);
  cartFooter.hidden = !hasItems;
  if (!hasItems) {
    cartContent.innerHTML = `<div class="empty-cart"><div class="empty-cart-icon">45</div><strong>Тут поки порожньо</strong><p>Додай щось смачне з меню — і повернись сюди.</p><button class="button button-dark" id="browseMenu" type="button">До меню <span>↗</span></button></div>`;
    document.getElementById('browseMenu').addEventListener('click', () => { closeCart(); document.getElementById('menu').scrollIntoView({behavior:'smooth'}); });
    return;
  }
  cartContent.innerHTML = [...state.cart.values()].map(({product, quantity: count}) => `
    <div class="cart-item">
      <div class="cart-item-thumb">${product.image ? `<img src="${product.image}" alt="" loading="lazy">` : '<span>45</span>'}</div>
      <div>
        <div class="cart-item-name">${escapeHtml(product.name)}</div>
        <div class="cart-item-price">${money(product.price)} / шт.</div>
        <div class="qty-control">
          <button type="button" data-qty="${product.id}" data-delta="-1" aria-label="Зменшити кількість">−</button>
          <span>${count}</span>
          <button type="button" data-qty="${product.id}" data-delta="1" aria-label="Збільшити кількість">+</button>
        </div>
      </div>
      <button class="remove-item" type="button" data-remove="${product.id}" aria-label="Видалити ${escapeHtml(product.name)}">×</button>
    </div>
  `).join('');
}

function openCart() {
  cartDrawer.classList.add('is-open');
  cartBackdrop.classList.add('is-visible');
  cartDrawer.setAttribute('aria-hidden', 'false');
  document.body.classList.add('cart-open');
  document.getElementById('closeCart').focus();
}
function closeCart() {
  cartDrawer.classList.remove('is-open');
  cartBackdrop.classList.remove('is-visible');
  cartDrawer.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('cart-open');
}
function openCheckout() {
  if (state.cart.size === 0) return;
  closeCart();
  checkoutModal.classList.add('is-open');
  checkoutModal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
  checkoutForm.hidden = false;
  document.getElementById('orderResult').hidden = true;
  document.querySelector('input[name="name"]').focus();
}
function closeCheckout() {
  checkoutModal.classList.remove('is-open');
  checkoutModal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
}

function createOrderSummary(formData) {
  const lines = [...state.cart.values()].map(({product, quantity}) => `• ${product.name} × ${quantity} — ${money(product.price * quantity)}`);
  const total = cartTotals().total;
  const type = formData.get('orderType');
  const address = formData.get('address');
  const parts = [
    'ЗАМОВЛЕННЯ PIZZA45 (ДЕМО)',
    `Ім’я: ${formData.get('name')}`,
    `Телефон: ${formData.get('phone')}`,
    `Отримання: ${type}`,
    `Локація: ${formData.get('branch')}`,
    ...(type === 'Доставка' && address ? [`Адреса: ${address}`] : []),
    '', 'ПОЗИЦІЇ:', ...lines, '', `РАЗОМ: ${money(total)}`,
    ...(formData.get('comment') ? ['', `Коментар: ${formData.get('comment')}`] : []),
    '', 'Це демонстраційна заявка. Потрібне підтвердження закладу.'
  ];
  return parts.join('\n');
}

categoryTabs.addEventListener('click', event => {
  const button = event.target.closest('[data-category]');
  if (button) setCategory(button.dataset.category);
});
menuGrid.addEventListener('click', event => {
  const button = event.target.closest('[data-add]');
  if (button) addToCart(button.dataset.add);
});
cartContent.addEventListener('click', event => {
  const qty = event.target.closest('[data-qty]');
  const remove = event.target.closest('[data-remove]');
  if (qty) changeQuantity(qty.dataset.qty, Number(qty.dataset.delta));
  if (remove) removeFromCart(remove.dataset.remove);
});
menuSearch.addEventListener('input', () => { state.search = menuSearch.value; renderMenu(); });
document.getElementById('resetSearch').addEventListener('click', () => { menuSearch.value = ''; state.search = ''; setCategory('all'); });
document.getElementById('openCart').addEventListener('click', openCart);
document.getElementById('mobileOpenCart').addEventListener('click', openCart);
document.getElementById('closeCart').addEventListener('click', closeCart);
cartBackdrop.addEventListener('click', closeCart);
document.getElementById('goCheckout').addEventListener('click', openCheckout);
document.getElementById('closeCheckout').addEventListener('click', closeCheckout);
document.getElementById('checkoutBackdrop').addEventListener('click', closeCheckout);
document.getElementById('browseMenu')?.addEventListener('click', () => { closeCart(); document.getElementById('menu').scrollIntoView({behavior:'smooth'}); });

const orderTypeInputs = document.querySelectorAll('input[name="orderType"]');
orderTypeInputs.forEach(input => input.addEventListener('change', () => {
  const delivery = document.querySelector('input[name="orderType"]:checked').value === 'Доставка';
  const addressField = document.getElementById('addressField');
  addressField.hidden = !delivery;
  addressField.querySelector('input').required = delivery;
}));

checkoutForm.addEventListener('submit', event => {
  event.preventDefault();
  if (!checkoutForm.reportValidity()) return;
  const summary = createOrderSummary(new FormData(checkoutForm));
  document.getElementById('orderSummary').value = summary;
  checkoutForm.hidden = true;
  document.getElementById('orderResult').hidden = false;
});
document.getElementById('copyOrder').addEventListener('click', async () => {
  const text = document.getElementById('orderSummary').value;
  try {
    await navigator.clipboard.writeText(text);
    showToast('Заявку скопійовано');
  } catch {
    document.getElementById('orderSummary').select();
    document.execCommand('copy');
    showToast('Заявку скопійовано');
  }
});

document.getElementById('menuToggle').addEventListener('click', () => {
  const nav = document.querySelector('.main-nav');
  const isOpen = nav.classList.toggle('is-open');
  document.getElementById('menuToggle').setAttribute('aria-expanded', String(isOpen));
});
document.querySelectorAll('.main-nav a').forEach(link => link.addEventListener('click', () => {
  document.querySelector('.main-nav').classList.remove('is-open');
  document.getElementById('menuToggle').setAttribute('aria-expanded', 'false');
}));

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') { closeCart(); closeCheckout(); }
  if (event.key === '/' && !['INPUT','TEXTAREA'].includes(document.activeElement.tagName)) {
    event.preventDefault();
    menuSearch.focus();
    document.getElementById('menu').scrollIntoView({behavior:'smooth'});
  }
});

document.getElementById('currentYear').textContent = new Date().getFullYear();

// Reveal sections on scroll, with a graceful fallback for browsers without IntersectionObserver.
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(element => observer.observe(element));
} else {
  document.querySelectorAll('.reveal').forEach(element => element.classList.add('is-visible'));
}

renderMenu();
renderCart();
