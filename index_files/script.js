const menuItems = [
  {
    id: "nasi-ayam-rempah",
    name: "Nasi Ayam Rempah",
    category: "Makanan",
    description: "Ayam panggang bumbu khas, nasi hangat, sambal matah.",
    price: 32000,
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=720&q=80",
    alt: "Nasi dengan ayam panggang dan sayuran",
    popular: true,
  },
  {
    id: "pasta-saus-krim",
    name: "Pasta Saus Krim",
    category: "Makanan",
    description: "Pasta al dente dengan saus krim jamur yang lembut.",
    price: 38000,
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=720&q=80",
    alt: "Pasta dengan saus krim dan herba",
    popular: false,
  },
  {
    id: "kopi-susu-senja",
    name: "Kopi Susu Senja",
    category: "Minuman",
    description: "Espresso pilihan, susu segar, manis gula aren.",
    price: 22000,
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=720&q=80",
    alt: "Segelas kopi susu dingin",
    popular: true,
  },
  {
    id: "roti-panggang-madu",
    name: "Roti Panggang Madu",
    category: "Camilan",
    description: "Roti sourdough panggang, madu hutan dan mentega.",
    price: 24000,
    image: "https://images.unsplash.com/photo-1484723091739-30a097e8f929?auto=format&fit=crop&w=720&q=80",
    alt: "Roti panggang dengan topping buah",
    popular: false,
  },
  {
    id: "soto-ayam-kampung",
    name: "Soto Ayam Kampung",
    category: "Makanan",
    description: "Kuah bening rempah, ayam suwir, dan taburan koya.",
    price: 29000,
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=720&q=80",
    alt: "Semangkuk soto hangat dengan sayuran",
    popular: false,
  },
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
    id: "pisang-goreng",
    name: "Pisang Goreng",
    category: "Camilan",
    description: "Pisang pilihan berbalut adonan renyah, hangat tersaji.",
    price: 20000,
    image: "https://wiratech.co.id/wp-content/uploads/2025/11/cara-membuat-pisang-goreng.webp",
    alt: "Pisang goreng renyah dan hangat",
    popular: true,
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
            <img class="card-image" src="${item.image}" alt="${item.alt}" loading="lazy" />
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
