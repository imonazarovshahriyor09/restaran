const products = [
  { id: 1, name: "Klassik Cheeseburger", category: "burger", price: 28000, img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=400&q=80", desc: "Mol go'shti, pishloq, bodring va sous." },
  { id: 2, name: "Mavsumiy Go'shtli Lavash", category: "lavash", price: 32000, img: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=400&q=80", desc: "Mol go'shti, chips, bodring va mayonez." },
  { id: 3, name: "Tovuqli Lavash (Spicy)", category: "lavash", price: 29000, img: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=400&q=80", desc: "Tovuq falesi, jalapeño va maxsus sous." },
  { id: 4, name: "Coca-Cola 1.5L", category: "drink", price: 12000, img: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=400&q=80", desc: "Muzdek gazli ichimlik." }
];

let cart = [];

function renderMenu(items) {
  const grid = document.getElementById('menuGrid');
  grid.innerHTML = '';
  items.forEach(p => {
    grid.innerHTML += `
      <div class="product-card">
        <img src="${p.img}" alt="${p.name}">
        <div class="product-info">
          <div>
            <h3>${p.name}</h3>
            <p>${p.desc}</p>
          </div>
          <div class="product-bottom">
            <span class="fw-bold text-red">${p.price.toLocaleString()} so'm</span>
            <button class="btn btn-yellow" onclick="addToCart(${p.id})">+ Qo'shish</button>
          </div>
        </div>
      </div>
    `;
  });
}

function filterMenu(cat) {
  if(cat === 'all') renderMenu(products);
  else renderMenu(products.filter(p => p.category === cat));
}

function addToCart(id) {
  const p = products.find(item => item.id === id);
  const exist = cart.find(item => item.id === id);
  if(exist) exist.qty++;
  else cart.push({...p, qty: 1});
  updateCart();
}

function updatePromoAlert(lavashCount) {
  const alertBox = document.getElementById('promoAlert');

  if(lavashCount >= 4) {
    alertBox.innerHTML = "🎉 Tabriklaymiz! <b>1.5L Kola</b> sovg'a sifatida savatchangizga qo'shildi!";
  } else {
    alertBox.innerHTML = `Aksiya: Yana <b>${4 - lavashCount}</b> ta lavash qo'shing va <b>1.5L Kola TEKIN</b> oling!`;
  }
}

function updateCart() {
  let lavashCount = 0;
  cart.forEach(i => { if(i.category === 'lavash') lavashCount += i.qty; });

  const promoIndex = cart.findIndex(i => i.isPromo);
  if(lavashCount >= 4) {
    if(promoIndex === -1) {
      cart.push({ id: 999, name: "Coca-Cola 1.5L (SOVG'A)", price: 0, qty: 1, isPromo: true });
    }
  } else {
    if(promoIndex !== -1) cart.splice(promoIndex, 1);
  }

  const cartDiv = document.getElementById('cartItems');
  cartDiv.innerHTML = '';
  let total = 0, count = 0;

  cart.forEach((item, index) => {
    total += item.price * item.qty;
    count += item.qty;
    cartDiv.innerHTML += `
      <div class="cart-item">
        <div>
          <b>${item.name}</b><br>
          <small>${item.price.toLocaleString()} so'm</small>
        </div>
        <div>
          ${!item.isPromo ? `
            <button onclick="changeQty(${index}, -1)" style="padding:2px 8px;">-</button>
            <span style="margin:0 8px;">${item.qty}</span>
            <button onclick="changeQty(${index}, 1)" style="padding:2px 8px;">+</button>
          ` : '<b class="text-red">TEKIN</b>'}
        </div>
      </div>
    `;
  });

  document.getElementById('cartBadge').innerText = count;
  document.getElementById('totalPrice').innerText = total.toLocaleString() + " so'm";
  updatePromoAlert(lavashCount);
}

function changeQty(index, diff) {
  cart[index].qty += diff;
  if(cart[index].qty <= 0) cart.splice(index, 1);
  updateCart();
}

function toggleModal(show) {
  document.getElementById('cartModal').classList.toggle('active', show);
}

function calcCustom() {
  let price = 0;
  document.querySelectorAll('input[name="bun"]:checked, input[name="meat"]:checked, .topping:checked').forEach(i => {
    price += parseInt(i.value);
  });
  document.getElementById('customPrice').innerText = price.toLocaleString() + " so'm";
  return price;
}

function addCustomToCart() {
  const price = calcCustom();
  cart.push({ id: Date.now(), name: "Maxsus Burger 🛠", price: price, qty: 1 });
  updateCart();
  alert("Savatchaga qo'shildi!");
}

function nextQuiz(step, opt) {
  if(step === 1) {
    document.getElementById('qStep1').style.display = 'none';
    document.getElementById('qStep2').style.display = 'block';
  } else {
    document.getElementById('qStep2').style.display = 'none';
    document.getElementById('qResult').style.display = 'block';
    document.getElementById('qTitle').innerText = opt === 'spicy' ? 'Tovuqli Spicy Lavash 🌶' : 'Double Cheeseburger 🧀';
  }
}

function resetQuiz() {
  document.getElementById('qResult').style.display = 'none';
  document.getElementById('qStep1').style.display = 'block';
}

// Ishga tushirish
renderMenu(products);
calcCustom();