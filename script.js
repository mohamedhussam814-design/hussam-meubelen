const products = [
  {id:1, category:'banken', name:{nl:'Moderne 3-zitsbank',en:'Modern 3-seat sofa',ar:'أريكة مودرن بثلاثة مقاعد'}, price:1299, image:'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=85'},
  {id:2, category:'stoelen', name:{nl:'Luxe fauteuil',en:'Luxury lounge chair',ar:'كرسي فخم'}, price:549, image:'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=900&q=85'},
  {id:3, category:'slaapkamer', name:{nl:'Tweepersoons bed',en:'Double bed',ar:'سرير مزدوج'}, price:899, image:'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=85'},
  {id:4, category:'matrassen', name:{nl:'Ortho comfort matras',en:'Ortho comfort mattress',ar:'مرتبة أورثو كومفورت'}, price:699, image:'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=900&q=85'},
  {id:5, category:'kasten', name:{nl:'Grote kleerkast',en:'Large wardrobe',ar:'خزانة ملابس كبيرة'}, price:749, image:'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=900&q=85'},
  {id:6, category:'banken', name:{nl:'Beige hoekbank',en:'Beige corner sofa',ar:'ركنة بيج'}, price:1499, image:'https://images.unsplash.com/photo-1540574163026-643ea20ade25?auto=format&fit=crop&w=900&q=85'}
];

const translations={
 nl:{collections:'Collecties',about:'Over ons',eyebrow:'MODERN • TIJDLOOS • COMFORTABEL',heroTitle:'Maak van huis<br />uw favoriete plek',heroText:'Ontdek meubels die perfect passen bij uw stijl en dagelijks leven.',shopNow:'Bekijk collectie',payLater:'Betaal later',or:'of direct veilig betalen met',discover:'ONZE COLLECTIES',furnitureForEveryRoom:'Meubels voor elke ruimte',all:'Alles',banken:'Banken',stoelen:'Stoelen',slaapkamer:'Slaapkamer',matrassen:'Matrassen',kasten:'Kleerkasten',ourPromise:'ONZE BELOFTE',qualityPromise:'Kwaliteit die lang meegaat',promiseText:'Bij Hussam combineren wij tijdloos design, dagelijks comfort en zorgvuldig geselecteerde materialen.',cart:'Winkelwagen',total:'Totaal',checkout:'Naar afrekenen',footer:'Meubelen voor een mooi thuis.'},
 en:{collections:'Collections',about:'About us',eyebrow:'MODERN • TIMELESS • COMFORTABLE',heroTitle:'Make your house<br />your favorite place',heroText:'Discover furniture that perfectly matches your style and everyday life.',shopNow:'View collection',payLater:'Pay later',or:'or pay securely with',discover:'OUR COLLECTIONS',furnitureForEveryRoom:'Furniture for every room',all:'All',banken:'Sofas',stoelen:'Chairs',slaapkamer:'Bedroom',matrassen:'Mattresses',kasten:'Wardrobes',ourPromise:'OUR PROMISE',qualityPromise:'Quality that lasts',promiseText:'At Hussam, we combine timeless design, everyday comfort and carefully selected materials.',cart:'Shopping cart',total:'Total',checkout:'Go to checkout',footer:'Furniture for a beautiful home.'},
 ar:{collections:'المجموعات',about:'من نحن',eyebrow:'عصري • خالد • مريح',heroTitle:'اجعل منزلك<br />مكانك المفضل',heroText:'اكتشف أثاثًا يناسب ذوقك وحياتك اليومية بشكل مثالي.',shopNow:'تصفح المجموعة',payLater:'ادفع لاحقًا',or:'أو ادفع بأمان عبر',discover:'مجموعاتنا',furnitureForEveryRoom:'أثاث لكل غرفة',all:'الكل',banken:'الأرائك',stoelen:'الكراسي',slaapkamer:'غرف النوم',matrassen:'المراتب',kasten:'خزائن الملابس',ourPromise:'وعدنا',qualityPromise:'جودة تدوم طويلًا',promiseText:'في حسام نجمع بين التصميم الخالد والراحة اليومية والمواد المختارة بعناية.',cart:'سلة التسوق',total:'الإجمالي',checkout:'إتمام الشراء',footer:'أثاث لمنزل جميل.'}
};

let lang='nl';
let cart=[];
const grid=document.getElementById('productGrid');

function euro(value){ return new Intl.NumberFormat(lang==='nl'?'nl-NL':lang==='ar'?'ar-NL':'en-US',{style:'currency',currency:'EUR',maximumFractionDigits:0}).format(value); }
function renderProducts(filter='all'){
 grid.innerHTML='';
 products.filter(p=>filter==='all'||p.category===filter).forEach(p=>{
  const card=document.createElement('article'); card.className='card';
  card.innerHTML=`<div class="card-image"><img src="${p.image}" alt="${p.name[lang]}" /></div><div class="card-info"><h3>${p.name[lang]}</h3><div class="price-row"><strong>${euro(p.price)}</strong><button class="add" data-id="${p.id}" aria-label="Toevoegen">+</button></div></div>`;
  grid.appendChild(card);
 });
}
function setLanguage(next){
 lang=next; document.documentElement.lang=next; document.documentElement.dir=next==='ar'?'rtl':'ltr';
 document.querySelectorAll('[data-i18n]').forEach(el=>{const key=el.dataset.i18n;if(translations[lang][key])el.innerHTML=translations[lang][key];});
 renderProducts(document.querySelector('.filters button.active')?.dataset.filter||'all'); renderCart();
}
function renderCart(){
 document.getElementById('cartCount').textContent=cart.length;
 const items=document.getElementById('cartItems'); items.innerHTML=''; let total=0;
 cart.forEach((p,i)=>{total+=p.price;const row=document.createElement('div');row.className='cart-item';row.innerHTML=`<span>${p.name[lang]}</span><strong>${euro(p.price)}</strong>`;items.appendChild(row);});
 document.getElementById('cartTotal').textContent=euro(total);
}
function openCart(){document.getElementById('cart').classList.add('open');document.getElementById('cart').setAttribute('aria-hidden','false');document.getElementById('overlay').classList.add('open');}
function closeCart(){document.getElementById('cart').classList.remove('open');document.getElementById('cart').setAttribute('aria-hidden','true');document.getElementById('overlay').classList.remove('open');}

document.getElementById('filters').addEventListener('click',e=>{if(e.target.matches('button')){document.querySelectorAll('.filters button').forEach(b=>b.classList.remove('active'));e.target.classList.add('active');renderProducts(e.target.dataset.filter);}});
grid.addEventListener('click',e=>{const button=e.target.closest('.add');if(button){cart.push(products.find(p=>p.id===Number(button.dataset.id)));renderCart();openCart();}});
document.getElementById('language').addEventListener('change',e=>setLanguage(e.target.value));
document.getElementById('cartButton').addEventListener('click',openCart);document.getElementById('closeCart').addEventListener('click',closeCart);document.getElementById('overlay').addEventListener('click',closeCart);
renderProducts();renderCart();
