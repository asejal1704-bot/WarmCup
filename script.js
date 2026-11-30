
/* =========================================
   WARMCUP - CAFE MENU STUDIO
   Complete JavaScript - Fixed Edit Button
========================================= */

const STORAGE_KEY = "warmcupMenuData";
const THEME_KEY = "warmcupTheme";

const CATEGORIES = [
  "Coffee",
  "Pour-Overs",
  "Tea & More",
  "Food",
  "Pastries"
];

const CATEGORY_ICONS = {
  "Coffee": "☕",
  "Pour-Overs": "🫖",
  "Tea & More": "🍵",
  "Food": "🥪",
  "Pastries": "🥐"
};

const defaultItems = [
  { id: "item-1", name: "Classic Mocha", category: "Coffee", price: 180, description: "Rich espresso blended with smooth chocolate." },
  { id: "item-2", name: "White Chocolate Latte", category: "Coffee", price: 200, description: "Creamy latte with sweet white chocolate." },
  { id: "item-3", name: "Caramel Cappuccino", category: "Coffee", price: 190, description: "Espresso, steamed milk and caramel." },
  { id: "item-4", name: "Classic Pour Over", category: "Pour-Overs", price: 220, description: "Freshly brewed coffee with a clean finish." },
  { id: "item-5", name: "Hazelnut Brew", category: "Pour-Overs", price: 240, description: "Smooth coffee with roasted hazelnut notes." },
  { id: "item-6", name: "Spiced Chai Latte", category: "Tea & More", price: 150, description: "Traditional chai with aromatic spices." },
  { id: "item-7", name: "Iced Lemon Tea", category: "Tea & More", price: 130, description: "Refreshing chilled tea with fresh lemon." },
  { id: "item-8", name: "Grilled Sandwich", category: "Food", price: 180, description: "Toasted sandwich with a delicious filling." },
  { id: "item-9", name: "Classic Croissant", category: "Pastries", price: 120, description: "Buttery and flaky freshly baked croissant." },
  { id: "item-10", name: "Chocolate Muffin", category: "Pastries", price: 140, description: "Soft chocolate muffin with rich chocolate." }
];

let menuItems = [];
let activeCategory = "Coffee";
let selectedSpecial = "";

/* =========================================
   DOM ELEMENTS
========================================= */

const itemForm = document.getElementById("itemForm");
const itemNameInput = document.getElementById("itemName");
const categoryInput = document.getElementById("category");
const priceInput = document.getElementById("price");
const descriptionInput = document.getElementById("description");

const menuList = document.getElementById("menuList");
const categoryTabs = document.getElementById("categoryTabs");
const currentCategory = document.getElementById("currentCategory");

const manageItemsList = document.getElementById("manageItemsList");
const categoryManager = document.getElementById("categoryManager");

const cafeNameInput = document.getElementById("cafeName");
const taglineInput = document.getElementById("tagline");

const previewCafeName = document.getElementById("previewCafeName");
const previewTagline = document.getElementById("previewTagline");

const specialItemSelect = document.getElementById("specialItem");
const saveStatus = document.getElementById("saveStatus");

const printBtn = document.getElementById("printBtn");
const themeBtn = document.getElementById("themeBtn");
const settingsThemeBtn = document.getElementById("settingsThemeBtn");
const printDocument = document.getElementById("printDocument");

/* =========================================
   HELPERS
========================================= */

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);
}

function formatPrice(price) {
  return `₹${Number(price).toFixed(0)}`;
}

function createId() {
  return "item-" + Date.now() + "-" + Math.random().toString(36).slice(2, 7);
}

/* =========================================
   LOCAL STORAGE
========================================= */

function loadData() {
  try {
    const savedData = localStorage.getItem(STORAGE_KEY);

    if (savedData) {
      const parsedData = JSON.parse(savedData);

      menuItems = Array.isArray(parsedData.items)
        ? parsedData.items
        : [...defaultItems];

      selectedSpecial = parsedData.selectedSpecial || "";

      if (cafeNameInput && parsedData.cafeName) {
        cafeNameInput.value = parsedData.cafeName;
      }

      if (taglineInput && parsedData.tagline) {
        taglineInput.value = parsedData.tagline;
      }
    } else {
      menuItems = [...defaultItems];
    }
  } catch (error) {
    console.error("Loading error:", error);
    menuItems = [...defaultItems];
  }
}

function saveData() {
  const data = {
    items: menuItems,
    selectedSpecial,
    cafeName: cafeNameInput?.value || "WarmCup",
    tagline: taglineInput?.value || "A little cup of happiness."
  };

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));

    if (saveStatus) {
      saveStatus.textContent = "Changes saved ✓";

      setTimeout(() => {
        saveStatus.textContent = "";
      }, 2000);
    }
  } catch (error) {
    console.error("Saving error:", error);
  }
}

/* =========================================
   NAVIGATION
========================================= */

function setupNavigation() {
  const navButtons = document.querySelectorAll("[data-section]");

  navButtons.forEach(button => {
    button.addEventListener("click", () => {
      const target = button.dataset.section;

      document.querySelectorAll(".app-section").forEach(section => {
        section.classList.remove("active");
      });

      document.getElementById(`section-${target}`)?.classList.add("active");

      navButtons.forEach(nav => nav.classList.remove("active"));
      button.classList.add("active");

      if (target === "items") renderManageItems();
      if (target === "categories") renderCategoryManager();
    });
  });
}

/* =========================================
   CAFE DETAILS
========================================= */

function updateCafeDetails() {
  if (previewCafeName) {
    previewCafeName.textContent = cafeNameInput?.value.trim() || "WarmCup";
  }

  if (previewTagline) {
    previewTagline.textContent = taglineInput?.value.trim() || "A little cup of happiness.";
  }
}

function setupCafeDetails() {
  cafeNameInput?.addEventListener("input", () => {
    updateCafeDetails();
    saveData();
  });

  taglineInput?.addEventListener("input", () => {
    updateCafeDetails();
    saveData();
  });

  updateCafeDetails();
}

/* =========================================
   CATEGORY TABS
========================================= */

function renderCategoryTabs() {
  if (!categoryTabs) return;

  categoryTabs.innerHTML = CATEGORIES.map(category => {
    const count = menuItems.filter(item => item.category === category).length;

    return `
      <button
        type="button"
        class="category-tab ${activeCategory === category ? "active" : ""}"
        data-category="${escapeHTML(category)}"
      >
        ${CATEGORY_ICONS[category]} ${escapeHTML(category)}
        <span>${count}</span>
      </button>
    `;
  }).join("");

  categoryTabs.querySelectorAll("[data-category]").forEach(button => {
    button.addEventListener("click", () => {
      activeCategory = button.dataset.category;
      renderCategoryTabs();
      renderMenu();
    });
  });
}

/* =========================================
   MENU PREVIEW
========================================= */

function createMenuCard(item) {
  return `
    <article class="menu-card">
      <div class="menu-card-content">

        <div class="menu-item-heading">
          <h3>${escapeHTML(item.name)}</h3>
          ${selectedSpecial === item.name
            ? `<span class="special-badge">Today's Special</span>`
            : ""}
        </div>

        <p>${escapeHTML(item.description)}</p>

        <div class="menu-item-bottom">
          <strong>${formatPrice(item.price)}</strong>

          <button
            type="button"
            class="remove-menu-btn"
            data-delete-id="${escapeHTML(item.id)}"
            title="Remove item"
          >×</button>
        </div>

      </div>
    </article>
  `;
}

function renderMenu() {
  if (!menuList) return;

  const filteredItems = menuItems.filter(item => item.category === activeCategory);

  if (currentCategory) {
    currentCategory.textContent = activeCategory;
  }

  if (!filteredItems.length) {
    menuList.innerHTML = `
      <div class="empty-state">
        <span>☕</span>
        <h3>No items yet</h3>
        <p>Add something delicious to this category.</p>
      </div>
    `;
    return;
  }

  menuList.innerHTML = filteredItems.map(createMenuCard).join("");

  // Direct delete button listeners
  menuList.querySelectorAll("[data-delete-id]").forEach(button => {
    button.addEventListener("click", () => {
      deleteItem(button.dataset.deleteId);
    });
  });
}

/* =========================================
   ADD ITEM
========================================= */

function setupAddItemForm() {
  itemForm?.addEventListener("submit", event => {
    event.preventDefault();

    const name = itemNameInput.value.trim();
    const category = categoryInput.value;
    const price = Number(priceInput.value);
    const description = descriptionInput.value.trim();

    if (!name || !category || !Number.isFinite(price) || price <= 0) {
      alert("Please enter valid item details.");
      return;
    }

    menuItems.push({
      id: createId(),
      name,
      category,
      price,
      description
    });

    activeCategory = category;

    itemForm.reset();

    renderAll();
    saveData();

    alert("Menu item added successfully! ☕");
  });
}

/* =========================================
   DELETE ITEM
========================================= */

function deleteItem(id) {
    const item = menuItems.find(
        menuItem => String(menuItem.id) === String(id)
    );

  if (!item) return;

  if (!confirm(`Are you sure you want to delete "${item.name}"?`)) {
    return;
  }

  menuItems = menuItems.filter(
     menuItem => String(menuItem.id) !== String(id)
  );
  if (selectedSpecial === item.name) {
    selectedSpecial = "";
  }

  renderAll();
  saveData();
}

/* =========================================
   EDIT MODAL STYLES
========================================= */

function addEditModalStyles() {
  if (document.getElementById("warmcupEditStyles")) return;

  const style = document.createElement("style");
  style.id = "warmcupEditStyles";

  style.textContent = `
    #warmcupEditModal {
      position: fixed;
      inset: 0;
      z-index: 999999;
      background: rgba(0,0,0,.75);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
    }

    #warmcupEditModal .wc-modal-card {
      width: 100%;
      max-width: 480px;
      background: #211914;
      color: #f5e9d6;
      border: 1px solid #c69b5c;
      border-radius: 18px;
      padding: 28px;
      box-shadow: 0 20px 70px rgba(0,0,0,.5);
      position: relative;
    }

    #warmcupEditModal .wc-modal-heading {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 22px;
    }

    #warmcupEditModal h2 {
      margin: 0;
      color: #e5bd7c;
      font-size: 23px;
    }

    #warmcupEditModal .wc-close {
      background: transparent;
      border: none;
      color: #fff;
      font-size: 28px;
      cursor: pointer;
    }

    #warmcupEditModal .wc-field {
      margin-bottom: 16px;
    }

    #warmcupEditModal label {
      display: block;
      margin-bottom: 7px;
      color: #d7b98d;
      font-size: 13px;
    }

    #warmcupEditModal input,
    #warmcupEditModal select,
    #warmcupEditModal textarea {
      width: 100%;
      box-sizing: border-box;
      padding: 12px;
      border: 1px solid #72563c;
      border-radius: 9px;
      background: #30241c;
      color: #fff4e5;
      font: inherit;
    }

    #warmcupEditModal textarea {
      min-height: 85px;
      resize: vertical;
    }

    #warmcupEditModal .wc-modal-actions {
      display: flex;
      justify-content: flex-end;
      gap: 10px;
      margin-top: 22px;
    }

    #warmcupEditModal .wc-modal-actions button {
      padding: 11px 18px;
      border-radius: 8px;
      cursor: pointer;
      font-weight: 600;
    }

    #warmcupEditModal .wc-cancel {
      background: transparent;
      color: #fff;
      border: 1px solid #72563c;
    }

    #warmcupEditModal .wc-save {
      background: #c69b5c;
      color: #211914;
      border: 1px solid #c69b5c;
    }

    body.light-theme #warmcupEditModal .wc-modal-card {
      background: #fffaf1;
      color: #35251b;
    }

    body.light-theme #warmcupEditModal .wc-close {
      color: #35251b;
    }

    body.light-theme #warmcupEditModal label {
      color: #76532f;
    }

    body.light-theme #warmcupEditModal input,
    body.light-theme #warmcupEditModal select,
    body.light-theme #warmcupEditModal textarea {
      background: #fff;
      color: #35251b;
    }

    body.light-theme #warmcupEditModal .wc-cancel {
      color: #35251b;
    }
  `;

  document.head.appendChild(style);
}

/* =========================================
   EDIT ITEM
========================================= */

function closeEditModal() {
  document.getElementById("warmcupEditModal")?.remove();
}

function editItem(id) {
    const item = menuItems.find(
        menuItem => String(menuItem.id) === String(id)
    );

  if (!item) {
    console.error("Item not found:", id);
    return;
  }

  closeEditModal();
  addEditModalStyles();

  const modal = document.createElement("div");
  modal.id = "warmcupEditModal";

  modal.innerHTML = `
    <div class="wc-modal-card">

      <div class="wc-modal-heading">
        <h2>Edit Menu Item</h2>
        <button type="button" class="wc-close" id="wcCloseModal">×</button>
      </div>

      <form id="wcEditForm">

        <div class="wc-field">
          <label for="wcEditName">Item Name</label>
          <input id="wcEditName" type="text" value="${escapeHTML(item.name)}" required>
        </div>

        <div class="wc-field">
          <label for="wcEditCategory">Category</label>
          <select id="wcEditCategory" required>
            ${CATEGORIES.map(category => `
              <option value="${escapeHTML(category)}" ${item.category === category ? "selected" : ""}>
                ${escapeHTML(category)}
              </option>
            `).join("")}
          </select>
        </div>

        <div class="wc-field">
          <label for="wcEditPrice">Price (₹)</label>
          <input id="wcEditPrice" type="number" min="1" step="1" value="${Number(item.price)}" required>
        </div>

        <div class="wc-field">
          <label for="wcEditDescription">Description</label>
          <textarea id="wcEditDescription">${escapeHTML(item.description)}</textarea>
        </div>

        <div class="wc-modal-actions">
          <button type="button" class="wc-cancel" id="wcCancelEdit">Cancel</button>
          <button type="submit" class="wc-save">Save Changes</button>
        </div>

      </form>
    </div>
  `;

  document.body.appendChild(modal);

  document.getElementById("wcCloseModal").addEventListener("click", closeEditModal);
  document.getElementById("wcCancelEdit").addEventListener("click", closeEditModal);

  modal.addEventListener("click", event => {
    if (event.target === modal) closeEditModal();
  });

  document.getElementById("wcEditForm").addEventListener("submit", event => {
    event.preventDefault();

    const newName = document.getElementById("wcEditName").value.trim();
    const newCategory = document.getElementById("wcEditCategory").value;
    const newPrice = Number(document.getElementById("wcEditPrice").value);
    const newDescription = document.getElementById("wcEditDescription").value.trim();

    if (!newName || !Number.isFinite(newPrice) || newPrice <= 0) {
      alert("Please enter valid item details.");
      return;
    }

    const oldName = item.name;

    item.name = newName;
    item.category = newCategory;
    item.price = newPrice;
    item.description = newDescription;

    if (selectedSpecial === oldName) {
      selectedSpecial = newName;
    }

    activeCategory = newCategory;

    closeEditModal();
    renderAll();
    saveData();

    alert("Menu item updated successfully! ✨");
  });
}

/* =========================================
   MANAGE ITEMS - DIRECT BUTTON LISTENERS
========================================= */

function renderManageItems() {
  if (!manageItemsList) return;

  if (!menuItems.length) {
    manageItemsList.innerHTML = `
      <div class="empty-state">
        <h3>No menu items found</h3>
        <p>Add your first item to get started.</p>
      </div>
    `;
    return;
  }

  manageItemsList.innerHTML = menuItems.map(item => `
    <div class="manage-item">

      <div class="manage-item-info">
        <h3>${escapeHTML(item.name)}</h3>
        <p>${escapeHTML(item.category)} · ${formatPrice(item.price)}</p>
      </div>

      <div class="manage-item-actions">
        <button
          type="button"
          class="edit-btn"
          data-edit-id="${escapeHTML(item.id)}"
        >Edit</button>

        <button
          type="button"
          class="delete-btn"
          data-delete-id="${escapeHTML(item.id)}"
        >Delete</button>
      </div>

    </div>
  `).join("");

  // FIX: Attach click listeners directly to Edit buttons
  manageItemsList.querySelectorAll(".edit-btn").forEach(button => {
    button.addEventListener("click", event => {
      event.preventDefault();
      event.stopPropagation();

      const itemId = button.getAttribute("data-edit-id");
      editItem(itemId);
    });
  });

  // Direct Delete button listeners
  manageItemsList.querySelectorAll(".delete-btn").forEach(button => {
    button.addEventListener("click", event => {
      event.preventDefault();
      event.stopPropagation();

      const itemId = button.getAttribute("data-delete-id");
      deleteItem(itemId);
    });
  });
}

/* =========================================
   CATEGORY MANAGER
========================================= */

function renderCategoryManager() {
  if (!categoryManager) return;

  categoryManager.innerHTML = CATEGORIES.map(category => {
    const count = menuItems.filter(item => item.category === category).length;

    return `
      <div class="category-manager-card">
        <div class="category-manager-icon">${CATEGORY_ICONS[category]}</div>

        <div class="category-manager-info">
          <h3>${escapeHTML(category)}</h3>
          <p>${count} menu item${count === 1 ? "" : "s"}</p>
        </div>
      </div>
    `;
  }).join("");
}

/* =========================================
   TODAY'S SPECIAL
========================================= */

function updateSpecialDropdown() {
  if (!specialItemSelect) return;

  specialItemSelect.innerHTML = `
    <option value="">No special selected</option>
    ${menuItems.map(item => `
      <option value="${escapeHTML(item.name)}" ${selectedSpecial === item.name ? "selected" : ""}>
        ${escapeHTML(item.name)}
      </option>
    `).join("")}
  `;
}

function setupSpecialItem() {
  if (!specialItemSelect) return;

  updateSpecialDropdown();

  specialItemSelect.addEventListener("change", () => {
    selectedSpecial = specialItemSelect.value;
    renderMenu();
    saveData();
  });
}

/* =========================================
   THEME
========================================= */

function applyTheme(theme) {
  const isLight = theme === "light";

  document.body.classList.toggle("light-theme", isLight);

  if (themeBtn) {
    themeBtn.textContent = isLight ? "☾ Dark Mode" : "☀ Light Mode";
  }

  if (settingsThemeBtn) {
    settingsThemeBtn.textContent = isLight
      ? "Switch to Dark Theme"
      : "Switch to Light Theme";
  }

  localStorage.setItem(THEME_KEY, theme);
}

function toggleTheme() {
  const isLight = document.body.classList.contains("light-theme");
  applyTheme(isLight ? "dark" : "light");
}

function setupTheme() {
  applyTheme(localStorage.getItem(THEME_KEY) || "dark");

  themeBtn?.addEventListener("click", toggleTheme);
  settingsThemeBtn?.addEventListener("click", toggleTheme);
}

/* =========================================
   PRINT DOCUMENT
========================================= */

function generatePrintDocument() {
  if (!printDocument) return;

  const cafeName = escapeHTML(cafeNameInput?.value.trim() || "WarmCup");
  const tagline = escapeHTML(taglineInput?.value.trim() || "A little cup of happiness.");

  const categorySections = CATEGORIES.map(category => {
    const items = menuItems.filter(item => item.category === category);

    return `
      <section class="print-page">

        <div class="print-category-heading">
          <span>${CATEGORY_ICONS[category]}</span>
          <h2>${escapeHTML(category)}</h2>
        </div>

        <div class="print-items">
          ${items.length ? items.map(item => `
            <div class="print-item">

              <div class="print-item-details">
                <div class="print-item-name">
                  ${escapeHTML(item.name)}
                  ${selectedSpecial === item.name
                    ? `<span class="print-special">★ SPECIAL</span>`
                    : ""}
                </div>

                <p>${escapeHTML(item.description)}</p>
              </div>

              <strong>${formatPrice(item.price)}</strong>
            </div>
          `).join("") : `<p class="print-empty">Coming soon...</p>`}
        </div>

      </section>
    `;
  }).join("");

  printDocument.innerHTML = `
    <header class="print-header">
      <div class="print-brand">
        <span class="print-brand-icon">☕</span>
        <h1>${cafeName}</h1>
      </div>

      <p>${tagline}</p>
      <div class="print-header-line"></div>
      <span class="print-menu-label">OUR MENU</span>
    </header>

    ${categorySections}

    <footer class="print-footer">
      <div class="print-footer-line"></div>
      <p>Made with love, served with warmth.</p>
      <span>Thank you for visiting ${cafeName} ♡</span>
    </footer>
  `;
}

function downloadMenu() {
  generatePrintDocument();

  setTimeout(() => {
    window.print();
  }, 250);
}

function setupPrintButton() {
  printBtn?.addEventListener("click", downloadMenu);
}

/* =========================================
   RENDER ALL
========================================= */

function renderAll() {
  updateCafeDetails();
  renderCategoryTabs();
  renderMenu();
  renderManageItems();
  renderCategoryManager();
  updateSpecialDropdown();
}

/* =========================================
   INITIALIZE
========================================= */

function initializeApp() {
  loadData();

  setupNavigation();
  setupCafeDetails();
  setupAddItemForm();
  setupSpecialItem();
  setupTheme();
  setupPrintButton();

  renderAll();

  console.log("WarmCup Cafe Menu Studio is ready! ☕");
}

document.addEventListener("DOMContentLoaded", initializeApp);
