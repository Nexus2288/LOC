/* =========================================================
   1. CONFIGURATION
========================================================= */

const CONFIG = {

  API_URL: "https://script.google.com/macros/s/AKfycbylWOvMCF0odk2HvpggSmocSNM3S-_vZ5LXMYFyCoqZk9frYKdP-NzwREjXoG_cXOnH/exec",

  CURRENCY: "₹",

  CAFE_NAME: "Love Over Coffee",

  CAFE_TAGLINE: "Roasted With Purpose. Served With Soul and Flavours Worth Coming Back For.",

};


/* =========================================================
   2. APPLICATION STATE
========================================================= */

const state = {

  menu: [],

  filteredMenu: [],

  cart: {},

  selectedCategory: "All Items",

  searchTerm: "",

  appliedCoupon: null,

  isSubmitting: false,

  isLoading: false

};


/* =========================================================
   3. DOM REFERENCES
========================================================= */

const DOM = {

  app: document.getElementById("app"),

  cafeLogo: document.getElementById("cafeLogo"),

  cafeCover: document.getElementById("cafeCover"),

  cafeName: document.getElementById("cafeName"),

  cafeTagline: document.getElementById("cafeTagline"),

  refreshBtn: document.getElementById("refreshBtn"),

  aboutBtn: document.getElementById("aboutBtn"),

  closeAboutBtn:
    document.getElementById("closeAboutBtn"),

  aboutDoneBtn:
    document.getElementById("aboutDoneBtn"),

  aboutOverlay:
    document.getElementById("aboutOverlay"),

  searchInput:
    document.getElementById("searchInput"),

  clearSearchBtn:
    document.getElementById("clearSearchBtn"),

  categoryNav:
    document.getElementById("categoryNav"),

  menuHeading:
    document.getElementById("menuHeading"),

  itemCount:
    document.getElementById("itemCount"),

  menuLoading:
    document.getElementById("menuLoading"),

  menuEmpty:
    document.getElementById("menuEmpty"),

  menuGrid:
    document.getElementById("menuGrid"),

  cartBar:
    document.getElementById("cartBar"),

  cartItemCount:
    document.getElementById("cartItemCount"),

  cartSummaryText:
    document.getElementById("cartSummaryText"),

  cartTotal:
    document.getElementById("cartTotal"),

  viewCartBtn:
    document.getElementById("viewCartBtn"),

  cartOverlay:
    document.getElementById("cartOverlay"),

  closeCartBtn:
    document.getElementById("closeCartBtn"),

  cartItems:
    document.getElementById("cartItems"),

  emptyCart:
    document.getElementById("emptyCart"),

  cartTotals:
    document.getElementById("cartTotals"),

  cartSubtotal:
    document.getElementById("cartSubtotal"),

  couponDiscountRow:
    document.getElementById("couponDiscountRow"),

  cartDiscount:
    document.getElementById("cartDiscount"),

  cartFinalTotal:
    document.getElementById("cartFinalTotal"),

  editOrderBtn:
    document.getElementById("editOrderBtn"),

  startOrderingBtn:
    document.getElementById("startOrderingBtn"),

  customerFormSection:
    document.getElementById("customerFormSection"),

  orderForm:
    document.getElementById("orderForm"),

  customerName:
    document.getElementById("customerName"),

  customerNameError:
    document.getElementById("customerNameError"),

  mobileNumber:
    document.getElementById("mobileNumber"),

  mobileNumberError:
    document.getElementById("mobileNumberError"),

  tableNumber:
    document.getElementById("tableNumber"),

  specialRequest:
    document.getElementById("specialRequest"),

  specialRequestCount:
    document.getElementById("specialRequestCount"),

  couponCode:
    document.getElementById("couponCode"),

  applyCouponBtn:
    document.getElementById("applyCouponBtn"),

  couponMessage:
    document.getElementById("couponMessage"),

  confirmOrderBtn:
    document.getElementById("confirmOrderBtn"),

  confirmOrderTotal:
    document.getElementById("confirmOrderTotal"),

  successOverlay:
    document.getElementById("successOverlay"),

  successOrderId:
    document.getElementById("successOrderId"),

  generatedCoupon:
    document.getElementById("generatedCoupon"),

  generatedDiscount:
    document.getElementById("generatedDiscount"),

  generatedCouponRange:
    document.getElementById("generatedCouponRange"),

  copyCouponBtn:
    document.getElementById("copyCouponBtn"),

  closeSuccessBtn:
    document.getElementById("closeSuccessBtn"),

  toast:
    document.getElementById("toast"),

  toastIcon:
    document.getElementById("toastIcon"),

  toastMessage:
    document.getElementById("toastMessage"),

  pageLoader:
    document.getElementById("pageLoader"),

  loaderText:
    document.getElementById("loaderText")

};


/* =========================================================
   4. INITIALIZATION
========================================================= */

document.addEventListener(
  "DOMContentLoaded",
  initialize
);


function initialize() {

  setupStaticInformation();

  setupEventListeners();

  loadMenu();

}


/* =========================================================
   5. STATIC CAFE INFORMATION
========================================================= */

function setupStaticInformation() {

  if (DOM.cafeName) {

    DOM.cafeName.textContent =
      CONFIG.CAFE_NAME;

  }

  if (DOM.cafeTagline) {

    DOM.cafeTagline.textContent =
      CONFIG.CAFE_TAGLINE;

  }

}


/* =========================================================
   6. EVENT LISTENERS
========================================================= */

function setupEventListeners() {

  /* Refresh */

  DOM.refreshBtn?.addEventListener(
    "click",
    handleRefresh
  );


  /* About */

  DOM.aboutBtn?.addEventListener(
    "click",
    openAbout
  );

  DOM.closeAboutBtn?.addEventListener(
    "click",
    closeAbout
  );

  DOM.aboutDoneBtn?.addEventListener(
    "click",
    closeAbout
  );


  /* Search */

  DOM.searchInput?.addEventListener(
    "input",
    handleSearch
  );


  DOM.clearSearchBtn?.addEventListener(
    "click",
    clearSearch
  );


  /* Cart */

  DOM.viewCartBtn?.addEventListener(
    "click",
    openCart
  );


  DOM.closeCartBtn?.addEventListener(
    "click",
    closeCart
  );


  DOM.startOrderingBtn?.addEventListener(
    "click",
    closeCart
  );


  DOM.editOrderBtn?.addEventListener(
    "click",
    editOrder
  );


  /* Coupon */

  DOM.applyCouponBtn?.addEventListener(
    "click",
    handleApplyCoupon
  );


  DOM.couponCode?.addEventListener(
    "keydown",
    event => {

      if (event.key === "Enter") {

        event.preventDefault();

        handleApplyCoupon();

      }

    }
  );


  /* Customer form */

  DOM.orderForm?.addEventListener(
    "submit",
    handleOrderSubmit
  );


  DOM.specialRequest?.addEventListener(
    "input",
    updateCharacterCount
  );


  DOM.mobileNumber?.addEventListener(
    "input",
    sanitizeMobileInput
  );


  /* Success */

  DOM.copyCouponBtn?.addEventListener(
    "click",
    copyGeneratedCoupon
  );


  DOM.closeSuccessBtn?.addEventListener(
    "click",
    closeSuccess
  );


  /* Overlay click */

  DOM.aboutOverlay?.addEventListener(
    "click",
    event => {

      if (
        event.target ===
        DOM.aboutOverlay
      ) {

        closeAbout();

      }

    }
  );


  DOM.cartOverlay?.addEventListener(
    "click",
    event => {

      if (
        event.target ===
        DOM.cartOverlay
      ) {

        closeCart();

      }

    }
  );


  DOM.successOverlay?.addEventListener(
    "click",
    event => {

      if (
        event.target ===
        DOM.successOverlay
      ) {

        closeSuccess();

      }

    }
  );


  /* Escape */

  document.addEventListener(
    "keydown",
    event => {

      if (event.key !== "Escape") {
        return;
      }

      closeAbout();

      closeCart();

    }
  );

}


/* =========================================================
   7. LOAD MENU
========================================================= */

async function loadMenu() {

  if (state.isLoading) {
    return;
  }

  state.isLoading = true;

  showMenuLoading(true);

  hideMenuEmpty();

  try {

    /*
     * If API URL has not been configured,
     * show a useful error instead of silently failing.
     */

    if (
      !CONFIG.API_URL ||
      CONFIG.API_URL.includes(
        "YOUR_GOOGLE_APPS_SCRIPT"
      )
    ) {

      throw new Error(
        "Google Apps Script Web App URL is not configured in script.js."
      );

    }


    const response =
      await fetch(
        CONFIG.API_URL +
        "?action=getMenu",
        {
          method: "GET",
          redirect: "follow"
        }
      );


    if (!response.ok) {

      throw new Error(
        "Unable to connect to the menu server."
      );

    }


    const data =
      await response.json();


    /*
     * Apps Script endpoint may return
     * either direct array or wrapped response.
     */

    let menu = [];

    if (Array.isArray(data)) {

      menu = data;

    } else if (
      data &&
      Array.isArray(data.menu)
    ) {

      menu = data.menu;

    } else if (
      data &&
      Array.isArray(data.data)
    ) {

      menu = data.data;

    }


    if (!menu.length) {

      throw new Error(
        "No menu items were returned."
      );

    }


    state.menu =
      normalizeMenu(menu);


    state.filteredMenu =
      [...state.menu];


    buildCategories();

    applyFilters();

    showMenuLoading(false);


  } catch (error) {

    console.error(
      "Menu loading error:",
      error
    );

    showMenuLoading(false);

    DOM.menuGrid.innerHTML = "";

    DOM.menuEmpty.hidden = false;

    DOM.menuEmpty.innerHTML = `

      <div class="empty-icon">
        ⚠
      </div>

      <h3>
        Menu unavailable
      </h3>

      <p>
        Please refresh the menu and try again.
      </p>

    `;

    showToast(
      "Unable to load menu.",
      "error"
    );

  } finally {

    state.isLoading = false;

  }

}


/* =========================================================
   8. NORMALIZE MENU
========================================================= */

function normalizeMenu(menu) {

  return menu
    .map(item => {

      const id =
        String(
          item.id ??
          item.itemId ??
          ""
        ).trim();


      const name =
        String(
          item.name ??
          item.itemName ??
          ""
        ).trim();


      const category =
        String(
          item.category ??
          ""
        ).trim();


      const price =
        Number(
          item.price
        );


      const available =
        item.available !== false;


      const tag =
  String(
    item.tag ?? ""
  ).trim();

return {
  id,
  name,
  category,
  price:
    Number.isFinite(price)
      ? price
      : 0,
  available,
  tag
};

    })
    .filter(item => {

      return (
        item.id &&
        item.name &&
        item.price >= 0 &&
        item.available
      );

    });

}


/* =========================================================
   9. BUILD CATEGORIES
========================================================= */

function buildCategories() {

  if (!DOM.categoryNav) {
    return;
  }


  const categories = [];

  state.menu.forEach(item => {

    if (
      item.category &&
      !categories.includes(
        item.category
      )
    ) {

      categories.push(
        item.category
      );

    }

  });


  DOM.categoryNav.innerHTML = "";


  addCategoryButton(
    "All Items"
  );


  categories.forEach(category => {

    addCategoryButton(
      category
    );

  });

}


function addCategoryButton(category) {

  const button =
    document.createElement("button");

  button.type = "button";

  button.className =
    "category-btn";


  if (
    category ===
    state.selectedCategory
  ) {

    button.classList.add(
      "active"
    );

  }


  button.dataset.category =
    category;

  button.setAttribute(
    "role",
    "tab"
  );

  button.setAttribute(
    "aria-selected",
    category ===
    state.selectedCategory
      ? "true"
      : "false"
  );

  button.textContent =
    category;


  button.addEventListener(
    "click",
    () => {

      state.selectedCategory =
        category;

      updateCategoryButtons();

      applyFilters();

    }
  );


  DOM.categoryNav.appendChild(
    button
  );

}


/* =========================================================
   10. UPDATE CATEGORY BUTTONS
========================================================= */

function updateCategoryButtons() {

  const buttons =
    DOM.categoryNav.querySelectorAll(
      ".category-btn"
    );


  buttons.forEach(button => {

    const isActive =
      button.dataset.category ===
      state.selectedCategory;


    button.classList.toggle(
      "active",
      isActive
    );


    button.setAttribute(
      "aria-selected",
      isActive
        ? "true"
        : "false"
    );

  });

}


/* =========================================================
   11. SEARCH
========================================================= */

function handleSearch(event) {

  state.searchTerm =
    String(
      event.target.value
    )
      .trim()
      .toLowerCase();


  if (DOM.clearSearchBtn) {

    DOM.clearSearchBtn.hidden =
      state.searchTerm.length === 0;

  }


  applyFilters();

}


function clearSearch() {

  if (!DOM.searchInput) {
    return;
  }

  DOM.searchInput.value = "";

  state.searchTerm = "";

  DOM.clearSearchBtn.hidden =
    true;

  applyFilters();

  DOM.searchInput.focus();

}


/* =========================================================
   12. APPLY FILTERS
========================================================= */

function applyFilters() {

  const category =
    state.selectedCategory;

  const search =
    state.searchTerm;


  state.filteredMenu =
    state.menu.filter(item => {

      const categoryMatch =
        category === "All Items" ||
        item.category === category;


      const searchMatch =
        !search ||
        item.name
          .toLowerCase()
          .includes(search) ||
        item.category
          .toLowerCase()
          .includes(search);


      return (
        categoryMatch &&
        searchMatch
      );

    });


  renderMenu();

}


/* =========================================================
   13. RENDER MENU
========================================================= */

function renderMenu() {

  DOM.menuGrid.innerHTML = "";


  const count =
    state.filteredMenu.length;


  DOM.itemCount.textContent =
    count +
    (
      count === 1
        ? " item"
        : " items"
    );


  DOM.menuHeading.textContent =
    state.searchTerm
      ? "Search Results"
      : state.selectedCategory;


  if (!count) {

    DOM.menuEmpty.hidden =
      false;

    return;

  }


  DOM.menuEmpty.hidden =
    true;


  const fragment =
    document.createDocumentFragment();


  state.filteredMenu.forEach(
    item => {

      fragment.appendChild(
        createMenuCard(item)
      );

    }
  );


  DOM.menuGrid.appendChild(
    fragment
  );

}


/* =========================================================
   14. CREATE MENU CARD
========================================================= */

function createMenuCard(item) {

  const card =
    document.createElement("article");

  card.className =
    "menu-card";


  const content =
    document.createElement("div");

  content.className =
    "menu-card-content";


  const category =
    document.createElement("div");

  category.className =
    "menu-card-category";

  category.textContent =
    item.category;


  const name =
    document.createElement("h3");

  name.className =
    "menu-card-name";

  name.textContent =
    item.name;

    const tag =
  document.createElement("div");

tag.className =
  "menu-card-tag";

tag.textContent =
  item.tag;

tag.hidden =
  !item.tag;

  content.appendChild(
    category
  );

  content.appendChild(
    name
  );

  content.appendChild(
  tag
);

  const bottom =
    document.createElement("div");

  bottom.className =
    "menu-card-bottom";


  const price =
    document.createElement("div");

  price.className =
    "menu-card-price";

  price.textContent =
    formatCurrency(
      item.price
    );


  const action =
    createMenuAction(item);


  bottom.appendChild(
    price
  );

  bottom.appendChild(
    action
  );


  card.appendChild(
    content
  );

  card.appendChild(
    bottom
  );


  return card;

}


/* =========================================================
   15. MENU ACTION
========================================================= */

function createMenuAction(item) {

  const quantity =
    getCartQuantity(item.id);


  if (quantity > 0) {

    return createQuantityControl(
      item.id,
      quantity,
      "menu"
    );

  }


  const button =
    document.createElement("button");

  button.type = "button";

  button.className =
    "add-btn";

  button.innerHTML =
    '<span class="plus">+</span> Add';


  button.addEventListener(
    "click",
    () => {

      addToCart(item.id);

    }
  );


  return button;

}


/* =========================================================
   16. QUANTITY CONTROL
========================================================= */

function createQuantityControl(
  itemId,
  quantity,
  location
) {

  const wrapper =
    document.createElement("div");

  wrapper.className =
    "quantity-control";


  const minus =
    document.createElement("button");

  minus.type = "button";

  minus.className =
    "quantity-btn";

  minus.setAttribute(
    "aria-label",
    "Decrease quantity"
  );

  minus.textContent =
    "−";


  minus.addEventListener(
    "click",
    event => {

      event.stopPropagation();

      changeQuantity(
        itemId,
        -1
      );

    }
  );


  const value =
    document.createElement("span");

  value.className =
    "quantity-value";

  value.textContent =
    quantity;


  const plus =
    document.createElement("button");

  plus.type = "button";

  plus.className =
    "quantity-btn";

  plus.setAttribute(
    "aria-label",
    "Increase quantity"
  );

  plus.textContent =
    "+";


  plus.addEventListener(
    "click",
    event => {

      event.stopPropagation();

      changeQuantity(
        itemId,
        1
      );

    }
  );


  wrapper.appendChild(
    minus
  );

  wrapper.appendChild(
    value
  );

  wrapper.appendChild(
    plus
  );


  return wrapper;

}


/* =========================================================
   17. CART FUNCTIONS
========================================================= */

function addToCart(itemId) {

  const item =
    findMenuItem(itemId);


  if (!item) {
    return;
  }


  const current =
    getCartQuantity(itemId);


  if (current >= 50) {

    showToast(
      "Maximum quantity reached.",
      "error"
    );

    return;

  }


  state.cart[itemId] =
    current + 1;


  /*
   * Existing coupon is removed whenever
   * cart value changes.
   *
   * This prevents a previously validated
   * coupon from being applied to a different
   * order amount.
   */

  clearAppliedCoupon();

  renderMenu();

  renderCartBar();

}


function removeFromCart(itemId) {

  delete state.cart[itemId];

  clearAppliedCoupon();

  renderMenu();

  renderCartBar();

  if (
    !DOM.cartOverlay.hidden
  ) {

    renderCart();

  }

}


function changeQuantity(
  itemId,
  change
) {

  const current =
    getCartQuantity(itemId);


  const next =
    current + Number(change);


  if (next <= 0) {

    removeFromCart(itemId);

    return;

  }


  if (next > 50) {

    showToast(
      "Maximum quantity reached.",
      "error"
    );

    return;

  }


  state.cart[itemId] =
    next;


  clearAppliedCoupon();

  renderMenu();

  renderCartBar();


  if (
    !DOM.cartOverlay.hidden
  ) {

    renderCart();

  }

}


function getCartQuantity(itemId) {

  return Number(
    state.cart[itemId] || 0
  );

}


/* =========================================================
   18. FIND MENU ITEM
========================================================= */

function findMenuItem(itemId) {

  return state.menu.find(
    item =>
      item.id === itemId
  ) || null;

}


/* =========================================================
   19. CART TOTALS
========================================================= */

function calculateSubtotal() {

  let total = 0;


  Object.entries(
    state.cart
  ).forEach(
    ([itemId, quantity]) => {

      const item =
        findMenuItem(itemId);


      if (!item) {
        return;
      }


      total +=
        item.price *
        Number(quantity);

    }
  );


  return roundMoney(total);

}


function calculateCartItemCount() {

  return Object.values(
    state.cart
  )
    .reduce(
      (
        total,
        quantity
      ) => {

        return total +
          Number(quantity);

      },
      0
    );

}


/* =========================================================
   20. RENDER CART BAR
========================================================= */

function renderCartBar() {

  const count =
    calculateCartItemCount();

  const subtotal =
    calculateSubtotal();


  if (count <= 0) {

    DOM.cartBar.hidden =
      true;

    return;

  }


  DOM.cartBar.hidden =
    false;


  DOM.cartItemCount.textContent =
    count;


  DOM.cartSummaryText.textContent =
    count +
    (
      count === 1
        ? " item"
        : " items"
    );


  DOM.cartTotal.textContent =
    formatCurrency(
      subtotal
    );

}


/* =========================================================
   21. OPEN CART
========================================================= */

function openCart() {

  if (
    calculateCartItemCount() <= 0
  ) {

    showToast(
      "Add something to your order first.",
      "error"
    );

    return;

  }


  renderCart();

  DOM.cartOverlay.hidden =
    false;

  lockBody();

}


function closeCart() {

  DOM.cartOverlay.hidden =
    true;

  unlockBody();

}


/* =========================================================
   22. RENDER CART
========================================================= */

function renderCart() {

  DOM.cartItems.innerHTML = "";


  const entries =
    Object.entries(
      state.cart
    )
      .filter(
        ([, quantity]) =>
          Number(quantity) > 0
      );


  if (!entries.length) {

    DOM.emptyCart.hidden =
      false;

    DOM.cartTotals.hidden =
      true;

    DOM.customerFormSection.hidden =
      true;

    DOM.editOrderBtn.hidden =
      true;

    return;

  }


  DOM.emptyCart.hidden =
    true;

  DOM.cartTotals.hidden =
    false;

  DOM.customerFormSection.hidden =
    false;

  DOM.editOrderBtn.hidden =
    false;


  entries.forEach(
    ([itemId, quantity]) => {

      const item =
        findMenuItem(itemId);


      if (!item) {
        return;
      }


      DOM.cartItems.appendChild(
        createCartItem(
          item,
          Number(quantity)
        )
      );

    }
  );


  updateCartTotals();

}


/* =========================================================
   23. CREATE CART ITEM
========================================================= */

function createCartItem(
  item,
  quantity
) {

  const wrapper =
    document.createElement("div");

  wrapper.className =
    "cart-item";


  const info =
    document.createElement("div");

  info.className =
    "cart-item-info";


  const name =
    document.createElement("div");

  name.className =
    "cart-item-name";

  name.textContent =
    item.name;


  const price =
    document.createElement("div");

  price.className =
    "cart-item-price";

  price.textContent =
    formatCurrency(
      item.price
    ) +
    " each";


  const total =
    document.createElement("div");

  total.className =
    "cart-item-total";

  total.textContent =
    formatCurrency(
      item.price * quantity
    );


  info.appendChild(
    name
  );

  info.appendChild(
    price
  );

  info.appendChild(
    total
  );


  const actions =
    document.createElement("div");

  actions.className =
    "cart-item-actions";


  const quantityControl =
    createQuantityControl(
      item.id,
      quantity,
      "cart"
    );


  const remove =
    document.createElement("button");

  remove.type = "button";

  remove.className =
    "cart-item-remove";

  remove.setAttribute(
    "aria-label",
    "Remove " + item.name
  );

  remove.textContent =
    "×";


  remove.addEventListener(
    "click",
    () => {

      removeFromCart(
        item.id
      );

    }
  );


  actions.appendChild(
    quantityControl
  );

  actions.appendChild(
    remove
  );


  wrapper.appendChild(
    info
  );

  wrapper.appendChild(
    actions
  );


  return wrapper;

}


/* =========================================================
   24. UPDATE CART TOTALS
========================================================= */

function updateCartTotals() {

  const subtotal =
    calculateSubtotal();


  let discount =
    0;


  if (
    state.appliedCoupon &&
    state.appliedCoupon.valid
  ) {

    discount =
      Number(
        state.appliedCoupon.discountAmount
      );

  }


  const finalTotal =
    Math.max(
      0,
      roundMoney(
        subtotal - discount
      )
    );


  DOM.cartSubtotal.textContent =
    formatCurrency(
      subtotal
    );


  if (discount > 0) {

    DOM.couponDiscountRow.hidden =
      false;

    DOM.cartDiscount.textContent =
      "-" +
      formatCurrency(
        discount
      );

  } else {

    DOM.couponDiscountRow.hidden =
      true;

  }


  DOM.cartFinalTotal.textContent =
    formatCurrency(
      finalTotal
    );


  DOM.confirmOrderTotal.textContent =
    formatCurrency(
      finalTotal
    );

}


/* =========================================================
   25. EDIT ORDER
========================================================= */

function editOrder() {

  closeCart();

  scrollToMenu();

}


/* =========================================================
   26. SCROLL TO MENU
========================================================= */

function scrollToMenu() {

  const menuSection =
    document.querySelector(
      ".menu-section"
    );


  if (menuSection) {

    menuSection.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });

  }

}


/* =========================================================
   27. COUPON
========================================================= */

async function handleApplyCoupon() {

  const code =
    String(
      DOM.couponCode.value
    )
      .trim()
      .toUpperCase();


  if (!code) {

    showCouponMessage(
      "Enter a coupon code.",
      "error"
    );

    return;

  }


  const subtotal =
    calculateSubtotal();


  if (subtotal <= 0) {

    showCouponMessage(
      "Add items before applying a coupon.",
      "error"
    );

    return;

  }


  setCouponButtonLoading(
    true
  );


  try {

    const result =
      await callAppsScript(
        "validateCoupon",
        {
          couponCode: code,
          orderTotal: subtotal
        }
      );


    if (
      !result ||
      result.valid !== true
    ) {

      clearAppliedCoupon();

      showCouponMessage(
        result?.message ||
        "Invalid coupon.",
        "error"
      );

      updateCartTotals();

      return;

    }


    state.appliedCoupon = {

      valid: true,

      code: code,

      discountPercent:
        Number(
          result.discountPercent || 0
        ),

      discountAmount:
        Number(
          result.discountAmount || 0
        )

    };


    showCouponMessage(
      (
        state.appliedCoupon.discountPercent +
        "% discount applied."
      ),
      "success"
    );


    updateCartTotals();


  } catch (error) {

    console.error(
      "Coupon error:",
      error
    );

    showCouponMessage(
      "Unable to validate coupon. Please try again.",
      "error"
    );

  } finally {

    setCouponButtonLoading(
      false
    );

  }

}


/* =========================================================
   28. CLEAR COUPON
========================================================= */

function clearAppliedCoupon() {

  state.appliedCoupon =
    null;


  if (DOM.couponMessage) {

    DOM.couponMessage.textContent =
      "";

    DOM.couponMessage.className =
      "coupon-message";

  }

}


/* =========================================================
   29. COUPON MESSAGE
========================================================= */

function showCouponMessage(
  message,
  type
) {

  DOM.couponMessage.textContent =
    message;

  DOM.couponMessage.className =
    "coupon-message " +
    (
      type === "success"
        ? "success"
        : "error"
    );

}


/* =========================================================
   30. COUPON BUTTON LOADING
========================================================= */

function setCouponButtonLoading(
  loading
) {

  if (!DOM.applyCouponBtn) {
    return;
  }


  DOM.applyCouponBtn.disabled =
    loading;


  DOM.applyCouponBtn.textContent =
    loading
      ? "Checking..."
      : "Apply";

}


/* =========================================================
   31. ORDER SUBMISSION
========================================================= */

async function handleOrderSubmit(
  event
) {

  event.preventDefault();


  if (state.isSubmitting) {
    return;
  }


  if (
    calculateCartItemCount() <= 0
  ) {

    showToast(
      "Your cart is empty.",
      "error"
    );

    return;

  }


  clearValidationErrors();


  const valid =
    validateCustomerForm();


  if (!valid) {
    return;
  }


  const subtotal =
    calculateSubtotal();


  const orderItems =
    Object.entries(
      state.cart
    )
      .map(
        ([itemId, quantity]) => {

          return {

            id: itemId,

            quantity:
              Number(quantity)

          };

        }
      );


  const orderData = {

    customerName:
      DOM.customerName.value.trim(),

    mobileNumber:
      DOM.mobileNumber.value.trim(),

    tableNo:
      DOM.tableNumber.value.trim(),

    specialRequest:
      DOM.specialRequest.value.trim(),

    couponCode:
      state.appliedCoupon?.code || "",

    items:
      orderItems

  };


  state.isSubmitting =
    true;


  setSubmitLoading(
    true
  );


  showPageLoader(
    true,
    "Confirming your order..."
  );


  try {

    const result =
      await callAppsScript(
        "createOrder",
        orderData
      );


    if (
      !result ||
      result.success !== true
    ) {

      throw new Error(
        result?.message ||
        "Unable to place order."
      );

    }


    /*
     * Success:
     *
     * Order is already saved in Sheets.
     * Coupon is already generated in Code.gs.
     */

    showSuccessScreen(
      result
    );


    /*
     * Reset cart AFTER successful order.
     */

    state.cart = {};

    state.appliedCoupon =
      null;


    renderMenu();

    renderCartBar();


  } catch (error) {

    console.error(
      "Order submission error:",
      error
    );


    showToast(
      error.message ||
      "Unable to place order.",
      "error"
    );


  } finally {

    state.isSubmitting =
      false;

    setSubmitLoading(
      false
    );

    showPageLoader(
      false
    );

  }

}


/* =========================================================
   32. CUSTOMER FORM VALIDATION
========================================================= */

function validateCustomerForm() {

  let valid = true;


  const name =
    DOM.customerName.value.trim();


  const mobile =
    DOM.mobileNumber.value.trim();


  if (!name) {

    setFieldError(
      DOM.customerName,
      DOM.customerNameError,
      "Please enter your name."
    );

    valid = false;

  } else if (
    name.length < 2
  ) {

    setFieldError(
      DOM.customerName,
      DOM.customerNameError,
      "Please enter a valid name."
    );

    valid = false;

  }


  if (!mobile) {

    setFieldError(
      DOM.mobileNumber,
      DOM.mobileNumberError,
      "Please enter your mobile number."
    );

    valid = false;

  } else if (
    !isValidMobile(
      mobile
    )
  ) {

    setFieldError(
      DOM.mobileNumber,
      DOM.mobileNumberError,
      "Please enter a valid mobile number."
    );

    valid = false;

  }


  if (!valid) {

    const firstInvalid =
      document.querySelector(
        ".field-error:not(:empty)"
      );


    if (firstInvalid) {

      const input =
        firstInvalid
          .parentElement
          ?.querySelector(
            "input, textarea"
          );


      input?.focus();

    }

  }


  return valid;

}


/* =========================================================
   33. MOBILE VALIDATION
========================================================= */

function isValidMobile(
  mobile
) {

  const digits =
    mobile.replace(
      /\D/g,
      ""
    );


  return (
    digits.length >= 7 &&
    digits.length <= 15
  );

}


function sanitizeMobileInput(
  event
) {

  event.target.value =
    event.target.value
      .replace(
        /[^0-9+\-\s]/g,
        ""
      )
      .substring(
        0,
        15
      );

}


/* =========================================================
   34. FIELD ERROR
========================================================= */

function setFieldError(
  input,
  errorElement,
  message
) {

  input.classList.add(
    "input-error"
  );

  errorElement.textContent =
    message;

}


function clearValidationErrors() {

  document
    .querySelectorAll(
      ".input-error"
    )
    .forEach(
      element => {

        element.classList.remove(
          "input-error"
        );

      }
    );


  document
    .querySelectorAll(
      ".field-error"
    )
    .forEach(
      element => {

        element.textContent =
          "";

      }
    );

}


/* =========================================================
   35. CHARACTER COUNT
========================================================= */

function updateCharacterCount() {

  if (!DOM.specialRequest) {
    return;
  }


  const length =
    DOM.specialRequest
      .value
      .length;


  DOM.specialRequestCount.textContent =
    length;

}


/* =========================================================
   36. SUBMIT LOADING
========================================================= */

function setSubmitLoading(
  loading
) {

  DOM.confirmOrderBtn.disabled =
    loading;


  if (loading) {

    DOM.confirmOrderBtn.innerHTML = `

      <span>
        Placing Order...
      </span>

      <span class="confirm-total">
        ${escapeHtml(
          DOM.confirmOrderTotal.textContent
        )}
      </span>

    `;

  } else {

    DOM.confirmOrderBtn.innerHTML = `

      <span>
        Confirm Order
      </span>

      <span
        id="confirmOrderTotal"
        class="confirm-total"
      >
        ${formatCurrency(
          calculateFinalTotal()
        )}
      </span>

    `;


    /*
     * Reconnect DOM reference because
     * innerHTML replaced the element.
     */

    DOM.confirmOrderTotal =
      document.getElementById(
        "confirmOrderTotal"
      );

  }

}


/* =========================================================
   37. FINAL TOTAL
========================================================= */

function calculateFinalTotal() {

  const subtotal =
    calculateSubtotal();


  const discount =
    state.appliedCoupon
      ? Number(
          state.appliedCoupon.discountAmount ||
          0
        )
      : 0;


  return Math.max(
    0,
    roundMoney(
      subtotal -
      discount
    )
  );

}


/* =========================================================
   38. SHOW SUCCESS
========================================================= */

function showSuccessScreen(
  result
) {

  DOM.successOrderId.textContent =
    result.orderId ||
    "—";


  const coupon =
    result.nextCoupon;

    console.log("NEXT COUPON DATA:", coupon);

  if (coupon) {

    DOM.generatedCoupon.textContent =
      coupon.code ||
      "—";


    DOM.generatedDiscount.textContent =
      Number(
        coupon.discountPercent || 0
      ) +
      "% OFF";

          const expiryDate = coupon.expiresAt
      ? new Date(coupon.expiresAt)
      : null;

    const successNote =
      document.querySelector(".coupon-note");

    if (successNote && expiryDate) {

      const formattedExpiry =
        expiryDate.toLocaleDateString("en-IN", {
          day: "2-digit",
          month: "short",
          year: "numeric"
        });

      successNote.innerHTML =
        `Take Screenshot or Save this coupon and use it on your next order.<br>
         Valid till <strong class="coupon-expiry-date">${formattedExpiry}</strong>.`;
    }


    const min =
      Number(
        coupon.minOrder || 0
      );


    const max =
      Number(
        coupon.maxOrder || 0
      );


    if (
      max >= 999999
    ) {

      DOM.generatedCouponRange.textContent =
        "on orders of " +
        formatCurrency(min) +
        " or more";

    } else {

      DOM.generatedCouponRange.textContent =
        "on orders from " +
        formatCurrency(min) +
        " to " +
        formatCurrency(max);

    }

  } else {

    DOM.generatedCoupon.textContent =
      "—";

    DOM.generatedDiscount.textContent =
      "";

    DOM.generatedCouponRange.textContent =
      "";

  }


  DOM.successOverlay.hidden =
    false;


  closeCart();

  lockBody();

}


/* =========================================================
   39. CLOSE SUCCESS
========================================================= */

function closeSuccess() {

  DOM.successOverlay.hidden =
    true;

  unlockBody();


  /*
   * Clear customer form after
   * successful order.
   */

  DOM.orderForm?.reset();

  updateCharacterCount();

  clearValidationErrors();

  clearAppliedCoupon();

  if (DOM.couponCode) {

    DOM.couponCode.value =
      "";

  }

}


/* =========================================================
   40. COPY COUPON
========================================================= */

async function copyGeneratedCoupon() {

  const code =
    DOM.generatedCoupon
      .textContent
      .trim();


  if (
    !code ||
    code === "—"
  ) {

    return;

  }


  try {

    if (
      navigator.clipboard &&
      window.isSecureContext
    ) {

      await navigator.clipboard.writeText(
        code
      );

    } else {

      fallbackCopy(
        code
      );

    }


    showToast(
      "Coupon copied.",
      "success"
    );


    DOM.copyCouponBtn.textContent =
      "Copied";


    setTimeout(
      () => {

        DOM.copyCouponBtn.textContent =
          "Copy";

      },
      1500
    );


  } catch (error) {

    console.error(
      "Copy error:",
      error
    );

    showToast(
      "Please copy the coupon manually.",
      "error"
    );

  }

}


function fallbackCopy(
  text
) {

  const textarea =
    document.createElement(
      "textarea"
    );


  textarea.value =
    text;


  textarea.style.position =
    "fixed";

  textarea.style.opacity =
    "0";


  document.body.appendChild(
    textarea
  );


  textarea.focus();

  textarea.select();

  document.execCommand(
    "copy"
  );


  textarea.remove();

}


/* =========================================================
   41. ABOUT
========================================================= */

function openAbout() {

  DOM.aboutOverlay.hidden =
    false;

  lockBody();

}


function closeAbout() {

  DOM.aboutOverlay.hidden =
    true;

  unlockBody();

}


/* =========================================================
   42. REFRESH
========================================================= */

async function handleRefresh() {

  if (state.isLoading) {
    return;
  }


  /*
   * Rotate button visually.
   */

  DOM.refreshBtn.classList.add(
    "is-refreshing"
  );


  try {

    await loadMenu();

    showToast(
      "Menu refreshed.",
      "success"
    );

  } finally {

    setTimeout(
      () => {

        DOM.refreshBtn.classList.remove(
          "is-refreshing"
        );

      },
      500
    );

  }

}


/* =========================================================
   43. MENU LOADING
========================================================= */

function showMenuLoading(
  show
) {

  DOM.menuLoading.hidden =
    !show;


  if (show) {

    DOM.menuGrid.innerHTML = "";

    DOM.menuEmpty.hidden =
      true;

  }

}


function hideMenuEmpty() {

  DOM.menuEmpty.hidden =
    true;

}


/* =========================================================
   44. PAGE LOADER
========================================================= */

function showPageLoader(
  show,
  text = "Please wait..."
) {

  if (!DOM.pageLoader) {
    return;
  }


  DOM.pageLoader.hidden =
    !show;


  if (DOM.loaderText) {

    DOM.loaderText.textContent =
      text;

  }

}


/* =========================================================
   45. TOAST
========================================================= */

let toastTimer = null;


function showToast(
  message,
  type = "success"
) {

  if (!DOM.toast) {
    return;
  }


  clearTimeout(
    toastTimer
  );


  DOM.toastMessage.textContent =
    message;


  if (type === "error") {

    DOM.toastIcon.textContent =
      "!";

  } else {

    DOM.toastIcon.textContent =
      "✓";

  }


  DOM.toast.hidden =
    false;


  toastTimer =
    setTimeout(
      () => {

        DOM.toast.hidden =
          true;

      },
      2800
    );

}


/* =========================================================
   46. BODY LOCK
========================================================= */

function lockBody() {

  document.body.classList.add(
    "modal-open"
  );

}


function unlockBody() {

  /*
   * Only unlock if all modal overlays
   * are closed.
   */

  const anyOpen =
    !DOM.cartOverlay.hidden ||
    !DOM.aboutOverlay.hidden ||
    !DOM.successOverlay.hidden;


  if (!anyOpen) {

    document.body.classList.remove(
      "modal-open"
    );

  }

}


/* =========================================================
   47. APPS SCRIPT CALL
========================================================= */

async function callAppsScript(
  action,
  payload = {}
) {

  if (
    !CONFIG.API_URL ||
    CONFIG.API_URL.includes(
      "YOUR_GOOGLE_APPS_SCRIPT"
    )
  ) {

    throw new Error(
      "Google Apps Script Web App URL is missing."
    );

  }


  /*
   * Apps Script Web App:
   *
   * GET  → menu / validation
   * POST → order creation
   */

  if (
    action === "getMenu"
  ) {

    const response =
      await fetch(
        CONFIG.API_URL +
        "?action=getMenu",
        {
          method: "GET",
          redirect: "follow"
        }
      );


    if (!response.ok) {

      throw new Error(
        "Server connection failed."
      );

    }


    return response.json();

  }


  if (
    action === "validateCoupon"
  ) {

    /*
     * Use GET for validation.
     */

    const params =
      new URLSearchParams({

        action:
          "validateCoupon",

        couponCode:
          String(
            payload.couponCode || ""
          ),

        orderTotal:
          String(
            payload.orderTotal || 0
          )

      });


    const response =
      await fetch(
        CONFIG.API_URL +
        "?" +
        params.toString(),
        {
          method: "GET",
          redirect: "follow"
        }
      );


    if (!response.ok) {

      throw new Error(
        "Coupon server connection failed."
      );

    }


    return response.json();

  }


  if (
    action === "createOrder"
  ) {

    /*
     * IMPORTANT:
     *
     * Apps Script Web Apps are more reliable
     * when POST body is sent as text/plain,
     * avoiding unnecessary CORS preflight.
     */

    const response =
      await fetch(
        CONFIG.API_URL,
        {
          method: "POST",

          headers: {
            "Content-Type":
              "text/plain;charset=utf-8"
          },

          body:
            JSON.stringify({
              action:
                "createOrder",

              data:
                payload
            }),

          redirect: "follow"

        }
      );


    if (!response.ok) {

      throw new Error(
        "Order server connection failed."
      );

    }


    return response.json();

  }


  throw new Error(
    "Unknown server action."
  );

}


/* =========================================================
   48. CURRENCY
========================================================= */

function formatCurrency(
  value
) {

  const number =
    Number(value);


  if (
    !Number.isFinite(number)
  ) {

    return (
      CONFIG.CURRENCY +
      "0"
    );

  }


  return (
    CONFIG.CURRENCY +
    Math.round(
      number
    ).toLocaleString(
      "en-IN"
    )
  );

}


/* =========================================================
   49. MONEY ROUND
========================================================= */

function roundMoney(
  value
) {

  const number =
    Number(value);


  if (
    !Number.isFinite(number)
  ) {

    return 0;

  }


  return Math.round(
    number * 100
  ) / 100;

}


/* =========================================================
   50. ESCAPE HTML
========================================================= */

function escapeHtml(
  value
) {

  return String(value)
    .replace(
      /&/g,
      "&amp;"
    )
    .replace(
      /</g,
      "&lt;"
    )
    .replace(
      />/g,
      "&gt;"
    )
    .replace(
      /"/g,
      "&quot;"
    )
    .replace(
      /'/g,
      "&#039;"
    );

}


/* =========================================================
   END
========================================================= */