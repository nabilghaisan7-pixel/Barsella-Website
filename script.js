const menuItems = [
  {
    id: "es-teh-lemon",
    name: "Es Teh Lemon",
    category: "Minuman",
    description: "Teh melati harum dengan lemon segar dan madu.",
    price: 18000,
    image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=720&q=80",
    alt: "Minuman teh lemon dingin",
    popular: false,
  },
  {
    id: "matcha-latte",
    name: "Matcha Latte",
    category: "Minuman",
    description: "Matcha ceremonial Jepang dikocok dengan susu lembut.",
    price: 26000,
    image: "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=720&q=80",
    alt: "Matcha latte dengan lapisan susu",
    popular: false,
  },
  {
    id: "Milo Dingin",
    name: "Milo Dingin",
    category: "Minuman",
    description: "Milo dingin dengan es batu dan susu kental dan manis.",
    price: 15000,
    image: "https://cdn.store.link/products/store18583/dz8hst-es-milo.jpg?versionId=xjjL_z4huth7SJmRNdcV7EVSeiGArLzu",
    alt: "Milo Dingin dengan gelas sedang",
    popular: true,
    
  }
  
    
];

const restoredMenuItems = [
  ["mie-guritno", "Mie Guritno", "Makanan", 35000, "mie-guritno.png"],
  ["mie-daging-rusa", "Mie Daging Rusa", "Makanan", 35000, "mie-daging-rusa.png"],
  ["mie-tuna", "Mie Tuna", "Makanan", 30000, "Mie Tuna.png"],
  ["mie-udang", "Mie Udang", "Makanan", 30000, "mie-udang.png"],
  ["mie-daging-sapi", "Mie Daging Sapi", "Makanan", 30000, "mie-daging-sapi.png"],
  ["mie-telur", "Mie Telur", "Makanan", 18000, "mie-telur.png"],
  ["nasi-goreng", "Nasi Goreng", "Makanan", 20000, "01_Nasi_Goreng.png"],
  ["nasi-ikan-dori", "Nasi Ikan Dori", "Makanan", 25000, "Nasi Ikan Dori.jpg"],
  ["nasi-ikan-nila", "Nasi Ikan Nila", "Makanan", 25000, "Nasi Ikan Nila.jpg"],
  ["nasi-ikan-lele", "Nasi Ikan Lele", "Makanan", 20000, "Nasi Ikan Lele.jpg"],
  ["sop-bebek", "Sop Bebek", "Makanan", 25000, "sop bebek.jpg"],
  ["mie-bangladesh", "Mie Bangladesh", "Makanan", 18000, "Mie Bangladesh.jpg"],
  ["nasi-goreng-telur", "Nasi Goreng + Telur", "Makanan", 15000, "03_nasi_goreng_telur_mie.png"],
  ["nasi-goreng-udang", "Nasi Goreng + Udang", "Makanan", 25000, "06_nasi_goreng_udang.png"],
  ["nasi-goreng-rusa", "Nasi Goreng + Daging Sapi", "Makanan", 30000, "04_nasi_goreng_daging_rusuk.png"],
  ["nasi-goreng-ayam", "Nasi Goreng + Ayam", "Makanan", 25000, "Nasi Goreng Ayam.png"],
  ["nasi-goreng-seafood", "Nasi Goreng + Seafood", "Makanan", 25000, "Nasi Goreng Seafood.jpg"],
  ["nasi-goreng-tuna", "Nasi Goreng + Tuna", "Makanan", 20000, "05_nasi_goreng_tuna.png"],
  ["nasi-goreng-guritno", "Nasi Goreng + Guritno", "Makanan", 30000, "Nasi Goreng Guritno.jpg"],
  ["nasi-goreng-spesial", "Nasi Goreng Spesial", "Makanan", 40000, "02_nasi_goreng_spesial.png"],
  ["nasi-kampung-biasa", "Nasi Kampung Biasa", "Makanan", 15000, "Nasi Kampung Biasa.png"],
  ["martabak-mie", "Martabak Mie", "Camilan", 15000, "Martabak Mie.png"],
  ["nugget", "Nugget", "Camilan", 15000, "nugget-stock.jpg"],
  ["kentang-goreng", "Kentang Goreng", "Camilan", 15000, "kentang-goreng.jpg"],
  ["tempe-goreng", "Tempe Goreng", "Camilan", 10000, "tempe-goreng.jpg"],
  ["kacang-rebus", "Kacang Rebus", "Camilan", 5000, "Kacang Rebus.png"],
  ["tahu-walik", "Tahu Walik", "Camilan", 15000, "Tahu Walik.png"],
  ["udang-tepung", "Udang Tepung", "Camilan", 25000, "udang-tepung.jpg"],
  ["tortilla-ayam-mini", "Tortilla Ayam Mini", "Camilan", 20000, "Tortilla Ayam Mini.png"],
  ["tortilla-daging", "Tortilla Daging", "Camilan", 25000, "Tortilla Daging.png"],
  ["risol-ayam-sayur", "Risol Ayam Sayur", "Camilan", 20000, "Risol Ayam Sayur.png"],
  ["martabak-telur", "Martabak Telur", "Camilan", 12000, "Martabak Telur.png"],
  ["ekado-ayam", "Ekado Ayam", "Camilan", 21000, "Ekado Ayam.png"],
  ["lumpia-kulit-tahu", "Lumpia Kulit Tahu", "Camilan", 22000, "Lumpia Kulit Tahu.png"],
  ["roti-canai-original", "Roti Canai Original", "Camilan", 10000, "01_Roti_Canai_Original.png"],
  ["roti-canai-susu", "Roti Canai Susu", "Camilan", 13000, "02_Roti_Canai_Susu.png"],
  ["roti-canai-coklat", "Roti Canai Coklat", "Camilan", 13000, "03_Roti_Canai_Coklat.png"],
  ["roti-canai-susu-keju", "Roti Canai Susu Keju", "Camilan", 15000, "04_Roti_Canai_Susu_Keju.png"],
  ["roti-canai-coklat-keju", "Roti Canai Coklat Keju", "Camilan", 15000, "05_Roti_Canai_Coklat_Keju.png"],
  ["roti-canai-gula-keju", "Roti Canai Gula Keju", "Camilan", 13000, "06_Roti_Canai_Gula_Keju.png"],
  ["roti-canai-komplit", "Roti Canai Komplit", "Camilan", 18000, "Roti Canai Komplit.png"],
  ["roti-canai-keju", "Roti Canai Keju", "Camilan", 13000, "07_Roti_Canai_Keju.png"],
  ["roti-canai-milo", "Roti Canai Milo", "Camilan", 15000, "08_Roti_Canai_Serbuk_Susu_Milo.png"],
  ["puding-telur", "Puding Telur (Setengah Matang)", "Camilan", 10000, "Puding Telur Setengah Matang.png"],
  ["es-agarasa", "Es Agarasa", "Camilan", 15000, "Es Agarasa.png"],
  ["strawberry-nut", "Strawberry Nut (Strawberry Kacang Ijo)", "Camilan", 20000, "Strawberry Nut.png"],
  ["donat-barsela", "Donat Barsela", "Camilan", 8000, "Donat Barsela.png"],
  ["fruity-beer", "Fruity Beer", "Minuman", 32000, "Fruity Beer.png"],
  ["telang-rempah-grass", "Telang Rempah Grass", "Minuman", 25000, "Telang Rempah Grass.png"],
  ["original-rempah-grass", "Original Rempah Grass", "Minuman", 20000, "Original Rempah Grass.png"],
  ["teh-tarik-rempah", "Teh Tarik Rempah", "Minuman", 18000, "Teh Tarik Rempah.png"],
  ["telang-smoothies", "Telang Smoothies", "Minuman", 18000, "Telang-Smoothies.png"],
  ["kopi-hitam-panas", "Kopi Hitam (Panas)", "Minuman", 7000, "kopi-hitam.jpg"],
  ["kopi-hitam-es", "Kopi Hitam (Es)", "Minuman", 9000, "Kopi Hitam Es.png"],
  ["kopi-sanger-panas", "Kopi Sanger (Panas)", "Minuman", 8000, "Kopi Sanger Panas.png"],
  ["kopi-sanger-es", "Kopi Sanger (Es)", "Minuman", 10000, "Kopi Sanger Es.png"],
  ["kopi-coklat-panas", "Kopi Coklat (Panas)", "Minuman", 16000, "Kopi Coklat Panas.jpg"],
  ["kopi-coklat-es", "Kopi Coklat (Es)", "Minuman", 18000, "Kopi Coklat Es.png"],
  ["chocolate-drink-panas", "Chocolate Drink (Panas)", "Minuman", 14000, "Chocolate Drink Panas.png"],
  ["chocolate-drink-es", "Chocolate Drink (Es)", "Minuman", 16000, "Chocolate Drink Es.png"],
  ["teh-tarik-panas", "Teh Tarik (Panas)", "Minuman", 16000, "Teh Tarik Panas.png"],
  ["teh-tarik-es", "Teh Tarik (Es)", "Minuman", 18000, "Teh Tarik Dingin.png"],
  ["teh-hijau-tarik-panas", "Teh Tarik Hijau (Panas)", "Minuman", 18000, "Teh Tarik Hijau Panas.png"],
  ["teh-hijau-tarik-es", "Teh Tarik Hijau (Es)", "Minuman", 20000, "Teh Tarik Hijau Dingin.png"],
  ["milo-malaysia-panas", "Milo Malaysia (Panas)", "Minuman", 11000, "Milo Malaysia Panas.png"],
  ["milo-malaysia-es", "Milo Malaysia (Es)", "Minuman", 13000, "Milo Malaysia Dingin.png"],
  ["teh-hijau-panas", "Teh Hijau (Panas)", "Minuman", 8000, "Teh Hijau Panas.png"],
  ["teh-hijau-es", "Teh Hijau (Es)", "Minuman", 10000, "Teh Hijau Dingin.png"],
  ["teh-aceh-panas", "Teh Aceh (Panas)", "Minuman", 5000, "Teh Aceh Panas.png"],
  ["teh-aceh-es", "Teh Aceh (Es)", "Minuman", 7000, "Teh Aceh Dingin.png"],
  ["susu-kambing-panas", "Susu Kambing (Panas)", "Minuman", 10000, "Susu Kambing Panas.png"],
  ["susu-kambing-es", "Susu Kambing (Es)", "Minuman", 12000, "Susu Kambing Dingin.png"],
  ["susu-soya", "Susu Soya", "Minuman", 15000, "Susu Soya.png"],
  ["Nasi Ayam Sambal MAtah", "Nasi Ayam Sambal Matah", "Makanan", 25000, "Nasi Ayam Sambal Matah.jpg"],
  


  




].map(([id, name, category, price, photo]) => ({
  id,
  name,
  category,
  description: `${name} pilihan Barsella.`,
  price,
  image: photo.startsWith("../") ? `./index_files/${photo.slice(3)}` : `./index_files/menu-items/${photo}`,
  alt: name,
  popular: false,
}));

menuItems.push(...restoredMenuItems);

const menuGrid = document.querySelector("#menu-grid");
const searchInput = document.querySelector("#menu-search");
const emptyState = document.querySelector("#empty-state");
const cartDialog = document.querySelector("#cart-dialog");
const cartItemsContainer = document.querySelector("#cart-items");
const cartCount = document.querySelector("#cart-count");
const cartEmpty = document.querySelector("#cart-empty");
const cartSummary = document.querySelector("#cart-summary");
const cartTotal = document.querySelector("#cart-total");
const toast = document.querySelector("#toast");
const cart = new Map();
let activeCategory = "Semua";
let toastTimeout;

const rupiah = (amount) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);

function renderMenu() {
  const query = searchInput.value.trim().toLocaleLowerCase("id");
  const visibleItems = menuItems.filter((item) => {
    const matchesCategory = activeCategory === "Semua" || item.category === activeCategory;
    const searchableText = `${item.name} ${item.category} ${item.description}`.toLocaleLowerCase("id");
    return matchesCategory && searchableText.includes(query);
  });

  menuGrid.innerHTML = visibleItems
    .map(
      (item) => `
        <article class="menu-card">
          <div class="card-image-wrap">
            <img class="card-image${item.id === "telang-smoothies" ? " card-image--telang-smoothies" : ""}" src="${item.image}" alt="${item.alt}" loading="lazy" />
            ${item.popular ? '<span class="popular-tag">Paling disuka</span>' : ""}
          </div>
          <div class="card-content">
            <p class="card-category">${item.category}</p>
            <h3 class="card-title">${item.name}</h3>
            <p class="card-description">${item.description}</p>
            <div class="card-bottom">
              <span class="card-price">${rupiah(item.price)}</span>
              <button class="add-button" type="button" data-add="${item.id}" aria-label="Tambah ${item.name} ke keranjang">
                <svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 3v10M3 8h10" /></svg>
                <span>Tambah</span>
              </button>
            </div>
          </div>
        </article>`,
    )
    .join("");

  emptyState.hidden = visibleItems.length > 0;
}

function renderCart() {
  const entries = [...cart.entries()];
  const totalItems = entries.reduce((sum, [, quantity]) => sum + quantity, 0);
  const totalPrice = entries.reduce((sum, [id, quantity]) => {
    const item = menuItems.find((menuItem) => menuItem.id === id);
    return sum + item.price * quantity;
  }, 0);

  cartCount.textContent = totalItems;
  cartEmpty.hidden = entries.length > 0;
  cartSummary.hidden = entries.length === 0;
  cartItemsContainer.innerHTML = entries
    .map(([id, quantity]) => {
      const item = menuItems.find((menuItem) => menuItem.id === id);
      return `
        <article class="cart-item">
          <div>
            <h3>${item.name}</h3>
            <span class="cart-item-price">${rupiah(item.price)} · ${rupiah(item.price * quantity)}</span>
          </div>
          <div class="cart-item-actions">
            <div class="quantity-control" aria-label="Jumlah ${item.name}">
              <button type="button" data-quantity="${id}" data-change="-1" aria-label="Kurangi ${item.name}">−</button>
              <span>${quantity}</span>
              <button type="button" data-quantity="${id}" data-change="1" aria-label="Tambah ${item.name}">+</button>
            </div>
            <button class="remove-item" type="button" data-remove="${id}" aria-label="Hapus ${item.name}">×</button>
          </div>
        </article>`;
    })
    .join("");
  cartTotal.textContent = rupiah(totalPrice);
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("visible");
  window.clearTimeout(toastTimeout);
  toastTimeout = window.setTimeout(() => toast.classList.remove("visible"), 2200);
}

document.querySelector(".category-list").addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  activeCategory = button.dataset.category;
  document.querySelectorAll(".category-button").forEach((categoryButton) => {
    const isActive = categoryButton === button;
    categoryButton.classList.toggle("active", isActive);
    categoryButton.setAttribute("aria-pressed", String(isActive));
  });
  renderMenu();
});

searchInput.addEventListener("input", renderMenu);

menuGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-add]");
  if (!button) return;
  const id = button.dataset.add;
  cart.set(id, (cart.get(id) || 0) + 1);
  renderCart();
  showToast(`${menuItems.find((item) => item.id === id).name} ditambahkan`);
});

document.querySelector("#cart-open").addEventListener("click", () => cartDialog.showModal());
document.querySelector("#cart-close").addEventListener("click", () => cartDialog.close());
cartDialog.addEventListener("click", (event) => {
  if (event.target === cartDialog) cartDialog.close();
});

cartItemsContainer.addEventListener("click", (event) => {
  const quantityButton = event.target.closest("[data-quantity]");
  const removeButton = event.target.closest("[data-remove]");

  if (removeButton) {
    cart.delete(removeButton.dataset.remove);
    renderCart();
    return;
  }

  if (!quantityButton) return;
  const id = quantityButton.dataset.quantity;
  const updatedQuantity = (cart.get(id) || 0) + Number(quantityButton.dataset.change);
  if (updatedQuantity <= 0) cart.delete(id);
  else cart.set(id, updatedQuantity);
  renderCart();
});

document.querySelector("#checkout-button").addEventListener("click", () => {
  showToast("Tunjukkan keranjang ini kepada staf untuk memesan.");
});

renderMenu();
renderCart();
