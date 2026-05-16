const CONFIG = {
  // Troque pelo WhatsApp da loja com DDI e DDD. Exemplo: "5511999999999".
  whatsappNumber: "5597984509277",
  whatsappSecondaryNumber: "559286149741",
  // Troque pelo link real do Instagram da loja.
  instagramUrl: "https://www.instagram.com/s7venspo?igsh=MW9obTZsNmJkejd5Yg==",
  adminUser: "admin",
  adminPassword: "s7ven2026",
  firebase: {
    apiKey: "AIzaSyDUNnGBoo7yzKdQV5-YkiLoIV8gb9geK5U",
    authDomain: "s7ven-1babc.firebaseapp.com",
    projectId: "s7ven-1babc",
  },
};

const PRODUCTS_KEY = "s7ven-products-v1";
const PRODUCTS_MIGRATION_KEY = "s7ven-products-migration";
const PRODUCTS_MIGRATION_VERSION = "2026-05-05-manual-products-only";
const PRODUCTS_API_URL = "api.php";
const PRODUCTS_JSON_URL = "products.json";
const FIREBASE_COLLECTION = "s7ven";
const FIREBASE_CATALOG_DOC = "catalog";
const FIREBASE_PRODUCTS_COLLECTION = "products";
const ADMIN_SESSION_KEY = "s7ven-admin-authenticated";
const ADMIN_ROUTE_HASH = "#s7ven-admin";

const defaultProducts = [
  {
    id: "produto-01",
    name: "Produto 01",
    category: "roupas",
    price: 0,
    description: "Espaço reservado para você colocar o nome e a descrição do produto.",
    tag: "Roupa",
    mark: "01",
    sizes: ["P", "M", "G", "GG"],
    colors: ["Preto", "Branco", "Cinza", "Verde militar"],
  },
  {
    id: "produto-02",
    name: "Produto 02",
    category: "roupas",
    price: 0,
    description: "Espaço reservado para você colocar o nome e a descrição do produto.",
    tag: "Roupa",
    mark: "02",
    sizes: ["P", "M", "G", "GG"],
    colors: ["Preto", "Cinza", "Oliva", "Caqui"],
  },
  {
    id: "produto-03",
    name: "Produto 03",
    category: "roupas",
    price: 0,
    description: "Espaço reservado para você colocar o nome e a descrição do produto.",
    tag: "Roupa",
    mark: "03",
    sizes: ["P", "M", "G", "GG", "XG"],
    colors: ["Preto", "Verde militar", "Marrom", "Camuflado"],
  },
  {
    id: "produto-04",
    name: "Produto 04",
    category: "roupas",
    price: 0,
    description: "Espaço reservado para você colocar o nome e a descrição do produto.",
    tag: "Roupa",
    mark: "04",
    sizes: ["P", "M", "G", "GG"],
    colors: ["Preto", "Oliva", "Caqui"],
  },
  {
    id: "produto-05",
    name: "Produto 05",
    category: "roupas",
    price: 0,
    description: "Espaço reservado para você colocar o nome e a descrição do produto.",
    tag: "Roupa",
    mark: "05",
    sizes: ["P", "M", "G", "GG"],
    colors: ["Preto", "Cinza", "Verde militar"],
  },
  {
    id: "produto-06",
    name: "Produto 06",
    category: "roupas",
    price: 0,
    description: "Espaço reservado para você colocar o nome e a descrição do produto.",
    tag: "Roupa",
    mark: "06",
    sizes: ["Único"],
    colors: ["Preto", "Oliva", "Caqui", "Camuflado"],
  },
  {
    id: "produto-07",
    name: "Produto 07",
    category: "roupas",
    price: 0,
    description: "Espaço reservado para você colocar o nome e a descrição do produto.",
    tag: "Roupa",
    mark: "07",
    sizes: ["P", "M", "G", "GG"],
    colors: ["Preto", "Oliva", "Caqui"],
  },
  {
    id: "produto-08",
    name: "Produto 08",
    category: "roupas",
    price: 0,
    description: "Espaço reservado para você colocar o nome e a descrição do produto.",
    tag: "Roupa",
    mark: "08",
    sizes: ["P", "M", "G", "GG"],
    colors: ["Preto", "Cinza", "Oliva"],
  },
  {
    id: "produto-09",
    name: "Produto 09",
    category: "roupas",
    price: 0,
    description: "Espaço reservado para você colocar o nome e a descrição do produto.",
    tag: "Roupa",
    mark: "09",
    sizes: ["P", "M", "G", "GG"],
    colors: ["Preto", "Branco", "Verde militar"],
  },
  {
    id: "produto-10",
    name: "Produto 10",
    category: "artigos-militares",
    price: 0,
    description: "Espaço reservado para você colocar o nome e a descrição do artigo.",
    tag: "Artigo",
    mark: "10",
    sizes: ["Único"],
    colors: ["Preto", "Oliva", "Camuflado", "Caqui"],
  },
  {
    id: "produto-11",
    name: "Produto 11",
    category: "artigos-militares",
    price: 0,
    description: "Espaço reservado para você colocar o nome e a descrição do artigo.",
    tag: "Artigo",
    mark: "11",
    sizes: ["Único"],
    colors: ["Preto", "Oliva", "Caqui"],
  },
  {
    id: "produto-12",
    name: "Produto 12",
    category: "artigos-militares",
    price: 0,
    description: "Espaço reservado para você colocar o nome e a descrição do artigo.",
    tag: "Artigo",
    mark: "12",
    sizes: ["P", "M", "G", "GG"],
    colors: ["Preto", "Oliva"],
  },
  {
    id: "produto-13",
    name: "Produto 13",
    category: "artigos-militares",
    price: 0,
    description: "Espaço reservado para você colocar o nome e a descrição do artigo.",
    tag: "Artigo",
    mark: "13",
    sizes: ["Único"],
    colors: ["Preto", "Oliva", "Camuflado"],
  },
  {
    id: "produto-14",
    name: "Produto 14",
    category: "artigos-militares",
    price: 0,
    description: "Espaço reservado para você colocar o nome e a descrição do artigo.",
    tag: "Artigo",
    mark: "14",
    sizes: ["Único"],
    colors: ["Preto", "Oliva", "Caqui"],
  },
  {
    id: "produto-15",
    name: "Produto 15",
    category: "artigos-militares",
    price: 0,
    description: "Espaço reservado para você colocar o nome e a descrição do artigo.",
    tag: "Artigo",
    mark: "15",
    sizes: ["Único"],
    colors: ["Preto", "Oliva"],
  },
  {
    id: "produto-16",
    name: "Produto 16",
    category: "artigos-militares",
    price: 0,
    description: "Espaço reservado para você colocar o nome e a descrição do artigo.",
    tag: "Artigo",
    mark: "16",
    sizes: ["Único"],
    colors: ["Preto", "Oliva", "Caqui"],
  },
  {
    id: "produto-17",
    name: "Produto 17",
    category: "artigos-militares",
    price: 0,
    description: "Espaço reservado para você colocar o nome e a descrição do artigo.",
    tag: "Artigo",
    mark: "17",
    sizes: ["Único"],
    colors: ["Preto", "Oliva", "Camuflado"],
  },
  {
    id: "produto-18",
    name: "Produto 18",
    category: "artigos-militares",
    price: 0,
    description: "Espaço reservado para você colocar o nome e a descrição do artigo.",
    tag: "Artigo",
    mark: "18",
    sizes: ["Único"],
    colors: ["Preto", "Oliva", "Caqui"],
  },
  {
    id: "produto-19",
    name: "Produto 19",
    category: "calcados",
    price: 0,
    description: "Espaço reservado para você colocar o nome e a descrição do calçado.",
    tag: "Calçado",
    mark: "19",
    sizes: ["36", "37", "38", "39", "40", "41", "42", "43", "44"],
    colors: ["Preto", "Marrom", "Caqui"],
  },
  {
    id: "produto-20",
    name: "Produto 20",
    category: "calcados",
    price: 0,
    description: "Espaço reservado para você colocar o nome e a descrição do calçado.",
    tag: "Calçado",
    mark: "20",
    sizes: ["36", "37", "38", "39", "40", "41", "42", "43", "44"],
    colors: ["Preto", "Deserto"],
  },
  {
    id: "produto-21",
    name: "Produto 21",
    category: "calcados",
    price: 0,
    description: "Espaço reservado para você colocar o nome e a descrição do calçado.",
    tag: "Calçado",
    mark: "21",
    sizes: ["36", "37", "38", "39", "40", "41", "42", "43", "44"],
    colors: ["Preto", "Oliva", "Caqui"],
  },
  {
    id: "produto-22",
    name: "Produto 22",
    category: "calcados",
    price: 0,
    description: "Espaço reservado para você colocar o nome e a descrição do calçado.",
    tag: "Calçado",
    mark: "22",
    sizes: ["36", "37", "38", "39", "40", "41", "42", "43", "44"],
    colors: ["Preto", "Marrom"],
  },
  {
    id: "produto-23",
    name: "Produto 23",
    category: "artigos-militares",
    price: 0,
    description: "Espaço reservado para você colocar o nome e a descrição do artigo.",
    tag: "Artigo",
    mark: "23",
    sizes: ["Único"],
    colors: ["Preto", "Oliva", "Caqui", "Camuflado"],
  },
  {
    id: "produto-24",
    name: "Produto 24",
    category: "roupas",
    price: 0,
    description: "Espaço reservado para você colocar o nome e a descrição do produto.",
    tag: "Roupa",
    mark: "24",
    sizes: ["P", "M", "G", "GG"],
    colors: ["Preto", "Cinza", "Oliva", "Caqui"],
  },
  {
    id: "bone-01",
    name: "Boné 01",
    category: "bones",
    price: 0,
    description: "Modelo de boné para você cadastrar foto, preço, cores e detalhes.",
    tag: "Boné",
    mark: "BN",
    sizes: ["Único"],
    colors: ["Preto", "Oliva", "Caqui", "Camuflado"],
  },
  {
    id: "bone-02",
    name: "Boné 02",
    category: "bones",
    price: 0,
    description: "Modelo de boné para você cadastrar foto, preço, cores e detalhes.",
    tag: "Boné",
    mark: "B2",
    sizes: ["Único"],
    colors: ["Preto", "Branco", "Cinza", "Verde militar"],
  },
  {
    id: "bone-03",
    name: "Boné 03",
    category: "bones",
    price: 0,
    description: "Modelo de boné para você cadastrar foto, preço, cores e detalhes.",
    tag: "Boné",
    mark: "B3",
    sizes: ["Único"],
    colors: ["Preto", "Oliva", "Camuflado"],
  },
  {
    id: "faca-01",
    name: "Faca",
    category: "armamentos",
    price: 0,
    description: "Modelo de faca para você cadastrar foto, preço, medidas e detalhes.",
    tag: "Faca",
    mark: "FC",
    sizes: ["Único"],
    colors: ["Preto", "Prata", "Oliva"],
  },
  {
    id: "armamento-01",
    name: "Armamento 01",
    category: "armamentos",
    price: 0,
    description: "Modelo de armamento para cadastro com consulta de disponibilidade.",
    tag: "Armamento",
    mark: "AR",
    sizes: ["Único"],
    colors: ["Preto", "Oliva", "Camuflado"],
  },
];

const state = {
  filter: "todos",
  products: [],
  cart: JSON.parse(localStorage.getItem("s7ven-quote-v2") || "[]"),
};

const featuredProductOrder = ["bone-01", "bone-02", "bone-03"];

const money = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

function formatPrice(price) {
  return price > 0 ? money.format(price) : "Consultar";
}

function productPromotion(product) {
  const promotionPrice = Number(product.promotionPrice) || 0;
  const cardPrice = Number(product.cardPrice) || 0;
  const active = Boolean(product.promotionActive) && promotionPrice > 0;

  return {
    active,
    promotionPrice,
    cardPrice,
  };
}

function productCartPrice(product) {
  const promotion = productPromotion(product);
  return promotion.active && promotion.promotionPrice > 0 ? promotion.promotionPrice : product.price;
}

async function loadProducts() {
  const firebaseProducts = await loadFirebaseProducts();

  if (Array.isArray(firebaseProducts)) {
    cacheLocalProducts(firebaseProducts);
    return firebaseProducts;
  }

  const remoteProducts = await loadRemoteProducts();

  if (Array.isArray(remoteProducts)) {
    cacheLocalProducts(remoteProducts);
    return remoteProducts;
  }

  const localProducts = loadLocalProducts();

  if (localProducts && localProducts.length) {
    return localProducts;
  }

  return publicCatalogProducts();
}

function isFirebaseConfigured() {
  return Boolean(
    CONFIG.firebase &&
      CONFIG.firebase.apiKey &&
      CONFIG.firebase.authDomain &&
      CONFIG.firebase.projectId
  );
}

async function getFirebaseRuntime() {
  if (!isFirebaseConfigured()) return null;
  if (firebaseRuntime) return firebaseRuntime;

  const appModule = await import("https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js");
  const firestoreModule = await import("https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js");
  const app = appModule.initializeApp(CONFIG.firebase);

  firebaseRuntime = {
    db: firestoreModule.getFirestore(app),
    firestore: firestoreModule,
  };

  return firebaseRuntime;
}

async function loadFirebaseProducts() {
  try {
    const runtime = await getFirebaseRuntime();
    if (!runtime) return null;

    try {
      const productsRef = runtime.firestore.collection(
        runtime.db,
        FIREBASE_COLLECTION,
        FIREBASE_CATALOG_DOC,
        FIREBASE_PRODUCTS_COLLECTION
      );
      const productsSnapshot = await runtime.firestore.getDocs(productsRef);
      const products = [];

      productsSnapshot.forEach((productSnapshot) => {
        const data = productSnapshot.data();
        products.push({ ...data, id: data.id || productSnapshot.id });
      });

      if (products.length) {
        return cleanProducts(products).sort((a, b) => a.position - b.position);
      }
    } catch {
      // Mantem compatibilidade com o catalogo antigo enquanto as novas regras nao sobem.
    }

    const catalogRef = firebaseCatalogRef(runtime);
    const snapshot = await runtime.firestore.getDoc(catalogRef);

    if (!snapshot.exists()) return [];

    const data = snapshot.data();
    return Array.isArray(data.products) ? cleanProducts(data.products) : [];
  } catch {
    return null;
  }
}

function firebaseCatalogRef(runtime) {
  return runtime.firestore.doc(
    runtime.db,
    FIREBASE_COLLECTION,
    FIREBASE_CATALOG_DOC
  );
}

function firebaseProductRef(runtime, productId) {
  return runtime.firestore.doc(
      runtime.db,
      FIREBASE_COLLECTION,
      FIREBASE_CATALOG_DOC,
      FIREBASE_PRODUCTS_COLLECTION,
      productId
    );
}

function firebaseProductsRef(runtime) {
  return runtime.firestore.collection(
    runtime.db,
    FIREBASE_COLLECTION,
    FIREBASE_CATALOG_DOC,
    FIREBASE_PRODUCTS_COLLECTION
  );
}

function firebaseProductDocId(product, index) {
  const rawId = String(product.id || `produto-${index + 1}`);
  return rawId.replace(/[\/#[\]?*]/g, "-").slice(0, 140) || `produto-${index + 1}`;
}

async function saveFirebaseProducts() {
  const runtime = await getFirebaseRuntime();
  if (!runtime) return false;

  const batch = runtime.firestore.writeBatch(runtime.db);
  const productsRef = firebaseProductsRef(runtime);
  const existingProducts = await runtime.firestore.getDocs(productsRef);
  const nextProductIds = new Set();

  state.products.forEach((product, index) => {
    const productId = firebaseProductDocId(product, index);
    const { image, ...productData } = product;
    nextProductIds.add(productId);
    batch.set(firebaseProductRef(runtime, productId), {
      ...productData,
      id: product.id || productId,
      images: productImages(product),
      position: index,
    });
  });

  existingProducts.forEach((productSnapshot) => {
    if (!nextProductIds.has(productSnapshot.id)) {
      batch.delete(productSnapshot.ref);
    }
  });

  batch.set(firebaseCatalogRef(runtime), {
    productCount: state.products.length,
    storage: "products-subcollection",
    updatedAt: runtime.firestore.serverTimestamp(),
  });

  await batch.commit();

  return true;
}

function loadLocalProducts() {
  const savedProducts = localStorage.getItem(PRODUCTS_KEY);
  if (!savedProducts) {
    localStorage.setItem(PRODUCTS_MIGRATION_KEY, PRODUCTS_MIGRATION_VERSION);
    return null;
  }

  let parsed;
  try {
    parsed = JSON.parse(savedProducts);
  } catch {
    return null;
  }

  if (!Array.isArray(parsed)) return null;

  const cleanedProducts = cleanProducts(parsed);

  cacheLocalProducts(cleanedProducts);
  return cleanedProducts;
}

async function loadRemoteProducts() {
  if (window.location.protocol === "file:") return null;

  for (const url of [PRODUCTS_API_URL, PRODUCTS_JSON_URL]) {
    try {
      const response = await fetch(`${url}?v=${Date.now()}`, { cache: "no-store" });
      if (!response.ok) continue;
      const parsed = await response.json();
      const products = Array.isArray(parsed) ? parsed : parsed.products;
      if (Array.isArray(products)) return cleanProducts(products);
    } catch {
      // Local file preview and static hosting without PHP can fail here.
    }
  }

  return null;
}

function cleanProducts(products) {
  return products
    .filter((product) => product && typeof product === "object")
    .filter((product) => !isUneditedTemplateProduct(product))
    .map(normalizeProduct)
    .map((product) => {
      if (["bone-01", "bone-02", "bone-03"].includes(product.id)) {
        return { ...product, category: "bones", tag: "Boné" };
      }

      return product;
    });
}

function cacheLocalProducts(products) {
  try {
    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
    localStorage.setItem(PRODUCTS_MIGRATION_KEY, PRODUCTS_MIGRATION_VERSION);
  } catch {
    // Se o navegador estiver cheio, o catálogo público ainda pode ser usado.
  }
}

function publicCatalogProducts() {
  const publicProducts = Array.isArray(window.S7VEN_PUBLIC_PRODUCTS)
    ? window.S7VEN_PUBLIC_PRODUCTS
    : [];

  return publicProducts
    .filter((product) => product && typeof product === "object")
    .map(normalizeProduct);
}

function normalizeProduct(product, index = 0) {
  const category = product.category || "roupas";
  const images = productImages(product);
  const promotionPrice = Number(product.promotionPrice) || 0;
  const cardPrice = Number(product.cardPrice) || 0;

  return {
    id: product.id || `produto-publico-${index + 1}`,
    name: product.name || "Produto",
    category,
    position: Number.isFinite(Number(product.position)) ? Number(product.position) : index,
    price: Number(product.price) || 0,
    promotionActive: Boolean(product.promotionActive) && promotionPrice > 0,
    promotionPrice,
    cardPrice,
    soldOut: Boolean(product.soldOut),
    description: product.description || "Produto cadastrado no painel da loja.",
    tag: category === "armamentos" && product.tag === "Armamento" ? categoryTag(category) : product.tag || categoryTag(category),
    mark: product.mark || String(index + 1).padStart(2, "0"),
    image: images[0] || "",
    images,
    sizes: Array.isArray(product.sizes) && product.sizes.length ? product.sizes : parseList(product.sizes),
    colors: Array.isArray(product.colors) && product.colors.length ? product.colors : parseList(product.colors, ["Preto"]),
  };
}

async function saveProducts() {
  if (window.location.protocol === "file:") {
    try {
      localStorage.setItem(PRODUCTS_KEY, JSON.stringify(state.products));
    } catch {
      throw new Error("A foto ficou pesada demais para salvar neste navegador. Tente uma imagem menor.");
    }

    return false;
  }

  if (isFirebaseConfigured()) {
    try {
      const published = await saveFirebaseProducts();
      cacheLocalProducts(state.products);
      return published;
    } catch (error) {
      throw new Error(firebaseSaveErrorMessage(error));
    }
  }

  try {
    const response = await fetch(PRODUCTS_API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username: CONFIG.adminUser,
        password: CONFIG.adminPassword,
        products: state.products,
      }),
    });
    const result = await response.json().catch(() => ({}));

    if (!response.ok || result.ok === false) {
      throw new Error(result.message || "Não foi possível publicar o catálogo.");
    }

    cacheLocalProducts(state.products);
    return true;
  } catch {
    throw new Error(
      "No GitHub Pages precisa configurar o Firebase no script.js para salvar e aparecer no celular."
    );
  }
}

function escapeHTML(value = "") {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function firebaseSaveErrorMessage(error) {
  const text = `${error && (error.code || "")} ${error && (error.message || "")}`.toLowerCase();

  if (text.includes("permission") || text.includes("denied")) {
    return "Firebase bloqueou o salvamento. Atualize as regras do Firestore com o arquivo firestore.rules.";
  }

  if (text.includes("1048576") || text.includes("maximum") || text.includes("larger") || text.includes("size")) {
    return "A foto ou produto ficou pesado demais para o Firebase. Use uma imagem menor ou salve menos fotos neste produto.";
  }

  return "Não foi possível salvar no Firebase. Confira se o Firestore está ativo e se as regras foram atualizadas.";
}

function parseList(value, fallback = ["Único"]) {
  const items = String(value || "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);

  return items.length ? items : fallback;
}

function parseSavedImages(value) {
  try {
    const parsed = JSON.parse(value || "[]");
    return (Array.isArray(parsed) ? parsed : []).map(safeImageSrc).filter(Boolean).slice(0, 3);
  } catch {
    return [];
  }
}

function parsePrice(value) {
  const normalized = String(value || "")
    .replace(/\./g, "")
    .replace(",", ".")
    .replace(/[^\d.]/g, "");

  return Number.parseFloat(normalized) || 0;
}

function getFormText(formData, key) {
  const value = formData.get(key);
  return value === null || value === undefined ? "" : String(value).trim();
}

function categoryTag(category) {
  const tags = {
    bones: "Boné",
    mochilas: "Mochila",
    roupas: "Roupa",
    "artigos-militares": "Artigo",
    armamentos: "Acessório",
    calcados: "Calçado",
  };

  return tags[category] || "Produto";
}

function orderedProducts(productsList) {
  return [...productsList].sort((a, b) => {
    const aIndex = featuredProductOrder.indexOf(a.id);
    const bIndex = featuredProductOrder.indexOf(b.id);

    if (aIndex >= 0 && bIndex >= 0) return aIndex - bIndex;
    if (aIndex >= 0) return -1;
    if (bIndex >= 0) return 1;

    return 0;
  });
}

function safeImageSrc(value = "") {
  const src = String(value);
  if (src.startsWith("data:image/") || src.startsWith("assets/")) return src;
  return "";
}

function productImages(product) {
  const images = Array.isArray(product.images) ? product.images : [];
  const legacyImage = product.image ? [product.image] : [];
  return [...new Set([...images, ...legacyImage].map(safeImageSrc).filter(Boolean))].slice(0, 3);
}

function isUneditedTemplateProduct(product) {
  const template = defaultProducts.find((item) => item.id === product.id);
  if (!template) return false;

  const hasPrice = Number(product.price) > 0;
  const hasImages = productImages(product).length > 0;
  const sameName = product.name === template.name;
  const sameDescription = product.description === template.description;

  return !hasPrice && !hasImages && sameName && sameDescription;
}

const productGrid = document.querySelector("[data-products]");
const cartDrawer = document.querySelector("[data-cart-drawer]");
const cartItems = document.querySelector("[data-cart-items]");
const cartCount = document.querySelector("[data-cart-count]");
const cartSubtotal = document.querySelector("[data-cart-subtotal]");
const checkoutForm = document.querySelector("[data-checkout]");
const nav = document.querySelector("[data-nav]");
const adminSection = document.querySelector("#s7ven-admin");
const adminLoginForm = document.querySelector("[data-admin-login]");
const adminPanel = document.querySelector("[data-admin-panel]");
const loginError = document.querySelector("[data-login-error]");
const productForm = document.querySelector("[data-product-form]");
const managerList = document.querySelector("[data-manager-list]");
const productTotal = document.querySelector("[data-product-total]");
const photoInputs = [...document.querySelectorAll("[data-product-photo-slot]")];
const imagesValue = document.querySelector("[data-product-images-value]");
const imagePreview = document.querySelector("[data-image-preview]");
const promoToggle = document.querySelector("[data-promo-toggle]");
const promoFields = document.querySelector("[data-promo-fields]");
const adminStatus = document.querySelector("[data-admin-status]");
const whatsappModal = document.querySelector("[data-whatsapp-modal]");
let pendingWhatsAppMessage = "";
let didAutoPublishCatalog = false;
let firebaseRuntime = null;

function saveCart() {
  localStorage.setItem("s7ven-quote-v2", JSON.stringify(state.cart));
}

function setAdminStatus(message, isError = false) {
  if (!adminStatus) return;
  adminStatus.textContent = message;
  adminStatus.style.color = isError ? "#ffd6cf" : "var(--olive-2)";
}

function isAdminLoggedIn() {
  return sessionStorage.getItem(ADMIN_SESSION_KEY) === "true";
}

function isAdminRoute() {
  return window.location.hash === ADMIN_ROUTE_HASH;
}

function setAdminSectionVisibility() {
  adminSection.hidden = !isAdminRoute();

  if (isAdminRoute()) {
    setAdminView();
  }
}

function setAdminView() {
  if (!isAdminRoute()) return;
  const loggedIn = isAdminLoggedIn();
  adminSection.classList.toggle("admin-authenticated", loggedIn);
  adminLoginForm.hidden = loggedIn;
  adminPanel.hidden = !loggedIn;

  if (loggedIn) {
    renderManager();
    publishCatalogOnAdminLogin();
  }
}

function publishCatalogOnAdminLogin() {
  if (
    didAutoPublishCatalog ||
    !isAdminLoggedIn() ||
    window.location.protocol === "file:" ||
    !state.products.length
  ) {
    return;
  }

  didAutoPublishCatalog = true;
  saveProducts()
    .then((published) => {
      if (published) {
        setAdminStatus("Catálogo sincronizado automaticamente para todos os aparelhos.");
      } else if (!isFirebaseConfigured() && window.location.hostname.includes("github.io")) {
        setAdminStatus(
          "Firebase ainda não configurado. No GitHub, os produtos ficam só neste navegador até configurar o Firebase.",
          true
        );
      }
    })
    .catch((error) => {
      setAdminStatus(error.message || "Não foi possível sincronizar o catálogo.", true);
    });
}

function loginAdmin(formData) {
  const username = getFormText(formData, "username");
  const password = getFormText(formData, "password");

  if (username === CONFIG.adminUser && password === CONFIG.adminPassword) {
    sessionStorage.setItem(ADMIN_SESSION_KEY, "true");
    loginError.textContent = "";
    adminLoginForm.reset();
    setAdminView();
    return;
  }

  loginError.textContent = "Usuário ou senha incorretos.";
}

function logoutAdmin() {
  sessionStorage.removeItem(ADMIN_SESSION_KEY);
  clearProductForm();
  window.location.hash = "";
  setAdminSectionVisibility();
}

function setPromotionFieldsState(clearValues = false) {
  if (!promoToggle || !promoFields) return;
  const enabled = promoToggle.checked;

  promoFields.classList.toggle("disabled", !enabled);
  promoFields.querySelectorAll("input").forEach((input) => {
    input.disabled = !enabled;
    if (!enabled && clearValues) input.value = "";
  });
}

function findProduct(id) {
  return state.products.find((product) => product.id === id);
}

function renderProducts() {
  const visibleProducts =
    state.filter === "todos"
      ? orderedProducts(state.products)
      : orderedProducts(state.products.filter((product) => product.category === state.filter));

  if (!visibleProducts.length) {
    productGrid.innerHTML =
      '<div class="empty-products">Nenhum produto cadastrado no momento.</div>';
    return;
  }

  productGrid.innerHTML = visibleProducts
    .map(
      (product) => {
        const images = productImages(product);
        const promotion = productPromotion(product);
        const isSoldOut = Boolean(product.soldOut);
        const priceHTML = promotion.active
          ? `
            <div class="product-price has-promo">
              <div>
                <span>Preço normal</span>
                <strong class="old-price">${formatPrice(product.price)}</strong>
              </div>
              ${
                promotion.promotionPrice > 0
                  ? `<div>
                      <span class="promo-label">Promoção à vista</span>
                      <strong class="promo-price">${formatPrice(promotion.promotionPrice)}</strong>
                    </div>`
                  : ""
              }
              ${
                promotion.cardPrice > 0
                  ? `<div>
                      <span>No cartão</span>
                      <strong class="card-price">${formatPrice(promotion.cardPrice)}</strong>
                    </div>`
                  : ""
              }
            </div>
          `
          : `
            <div class="product-price">
              <div>
                <span>Preço</span>
                <strong>${formatPrice(product.price)}</strong>
              </div>
            </div>
          `;
        const media = images.length
          ? `
            <div class="product-gallery" data-gallery="${product.id}" data-active="0">
              ${images
                .map(
                  (image, index) =>
                    `<img class="product-photo${index === 0 ? " active" : ""}" src="${image}" alt="${escapeHTML(
                      product.name
                    )} - foto ${index + 1}" />`
                )
                .join("")}
              ${
                images.length > 1
                  ? `
                    <button class="gallery-arrow prev" type="button" data-slide-prev="${product.id}" aria-label="Foto anterior">&lt;</button>
                    <button class="gallery-arrow next" type="button" data-slide-next="${product.id}" aria-label="Próxima foto">&gt;</button>
                    <div class="gallery-dots">
                      ${images.map((_, index) => `<span class="${index === 0 ? "active" : ""}"></span>`).join("")}
                    </div>
                  `
                  : ""
              }
            </div>
          `
          : `<span class="product-visual">${escapeHTML(product.mark)}</span>`;

        return `
        <article class="product-card${isSoldOut ? " is-sold-out" : ""}" data-category="${product.category}">
          <div class="product-media">
            <span class="badge">${product.tag}</span>
            ${isSoldOut ? '<span class="stock-badge">Esgotado</span>' : ""}
            ${media}
          </div>
          <div class="product-info">
            <h3>${escapeHTML(product.name)}</h3>
            <p>${escapeHTML(product.description)}</p>
            ${priceHTML}
            <div class="product-options">
              <label class="option-field">
                <span>Tamanho</span>
                <select aria-label="Tamanho de ${escapeHTML(product.name)}" data-size="${product.id}" ${isSoldOut ? "disabled" : ""}>
                  ${product.sizes.map((size) => `<option>${escapeHTML(size)}</option>`).join("")}
                </select>
              </label>
              <label class="option-field">
                <span>Cor</span>
                <select aria-label="Cor de ${escapeHTML(product.name)}" data-color="${product.id}" ${isSoldOut ? "disabled" : ""}>
                  ${product.colors.map((color) => `<option>${escapeHTML(color)}</option>`).join("")}
                </select>
              </label>
            </div>
            <div class="price-row">
              <button class="button small" type="button" data-add="${product.id}" ${isSoldOut ? "disabled" : ""}>
                ${isSoldOut ? "Esgotado" : "Selecionar"}
              </button>
            </div>
          </div>
        </article>
      `;
      }
    )
    .join("");
}

function renderManager() {
  if (!managerList || !productTotal) return;

  productTotal.textContent = `${state.products.length} itens`;

  if (!state.products.length) {
    managerList.innerHTML = '<div class="manager-empty">Nenhum produto cadastrado.</div>';
    return;
  }

  managerList.innerHTML = state.products
    .map(
      (product) => {
        const images = productImages(product);
        const promotion = productPromotion(product);
        return `
        <article class="manager-item">
          ${
            images.length
              ? `<img class="manager-thumb" src="${images[0]}" alt="${escapeHTML(product.name)}" />`
              : `<span class="manager-thumb manager-thumb-empty">${escapeHTML(product.mark)}</span>`
          }
          <div>
            <h3>${escapeHTML(product.name)}</h3>
            <p>${escapeHTML(categoryTag(product.category))} / ${formatPrice(product.price)}</p>
            <p>Estoque: ${product.soldOut ? "esgotado" : "disponível"}</p>
            ${
              promotion.active
                ? `<p>Promoção: ${
                    promotion.promotionPrice > 0 ? formatPrice(promotion.promotionPrice) : "Não informado"
                  } | Cartão: ${promotion.cardPrice > 0 ? formatPrice(promotion.cardPrice) : "Não informado"}</p>`
                : "<p>Promoção: desativada</p>"
            }
            <p>Fotos: ${images.length}/3</p>
            <p>Tamanhos: ${escapeHTML(product.sizes.join(", "))}</p>
            <p>Cores: ${escapeHTML(product.colors.join(", "))}</p>
            <p>${escapeHTML(product.description)}</p>
          </div>
          <div class="manager-actions">
            <button type="button" data-edit-product="${product.id}">Editar</button>
            <button type="button" data-delete-product="${product.id}">Excluir</button>
          </div>
        </article>
      `;
      }
    )
    .join("");
}

function clearProductForm() {
  if (!productForm) return;
  productForm.reset();
  productForm.elements.id.value = "";
  productForm.elements.images.value = "";
  productForm.elements.category.value = "roupas";
  productForm.elements.promotionActive.checked = false;
  productForm.elements.soldOut.checked = false;
  photoInputs.forEach((input) => {
    input.value = "";
  });
  setPromotionFieldsState(true);
  updateImagePreview([]);
  setAdminStatus("");
}

function fillProductForm(productId) {
  if (!isAdminLoggedIn()) return;
  if (!productForm) return;
  const product = findProduct(productId);
  if (!product) return;

  productForm.elements.id.value = product.id;
  productForm.elements.name.value = product.name;
  productForm.elements.category.value = product.category;
  productForm.elements.price.value = product.price > 0 ? product.price.toFixed(2).replace(".", ",") : "";
  productForm.elements.promotionActive.checked = Boolean(product.promotionActive);
  productForm.elements.soldOut.checked = Boolean(product.soldOut);
  productForm.elements.promotionPrice.value =
    product.promotionPrice > 0 ? product.promotionPrice.toFixed(2).replace(".", ",") : "";
  productForm.elements.cardPrice.value =
    product.cardPrice > 0 ? product.cardPrice.toFixed(2).replace(".", ",") : "";
  productForm.elements.description.value = product.description;
  productForm.elements.sizes.value = product.sizes.join(", ");
  productForm.elements.colors.value = product.colors.join(", ");
  const images = productImages(product);
  productForm.elements.images.value = JSON.stringify(images);
  setPromotionFieldsState();
  updateImagePreview(images);
  productForm.scrollIntoView({ behavior: "smooth", block: "center" });
}

function updateImagePreview(images) {
  const safeImages = (Array.isArray(images) ? images : [images]).map(safeImageSrc).filter(Boolean).slice(0, 3);
  if (!imagePreview) return;

  if (!safeImages.length) {
    imagePreview.innerHTML = "Sem fotos selecionadas";
    return;
  }

  imagePreview.innerHTML = safeImages
    .map((image, index) => `<img src="${image}" alt="Prévia ${index + 1} da foto do produto" />`)
    .join("");
}

function resizeProductImage(file) {
  return new Promise((resolve, reject) => {
    if (!file || !file.type.startsWith("image/")) {
      resolve("");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxSize = 420;
        const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
        const width = Math.round(img.width * scale);
        const height = Math.round(img.height * scale);
        const canvas = document.createElement("canvas");
        const context = canvas.getContext("2d");

        canvas.width = width;
        canvas.height = height;
        context.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL("image/jpeg", 0.58));
      };
      img.onerror = () => reject(new Error("Não foi possível carregar a imagem."));
      img.src = reader.result;
    };
    reader.onerror = () => reject(new Error("Não foi possível ler o arquivo."));
    reader.readAsDataURL(file);
  });
}

async function saveProductFromForm() {
  if (!isAdminLoggedIn()) return;
  const formData = new FormData(productForm);
  const id = formData.get("id") || `produto-${Date.now()}`;
  const existingIndex = state.products.findIndex((product) => product.id === id);
  const category = formData.get("category");
  const mark = existingIndex >= 0
    ? state.products[existingIndex].mark
    : String(state.products.length + 1).padStart(2, "0");
  const savedImages = parseSavedImages(formData.get("images"));
  const images = [...savedImages];

  for (const input of photoInputs) {
    const slot = Number(input.dataset.productPhotoSlot);
    const file = input.files[0];
    if (file) {
      images[slot] = await resizeProductImage(file);
    }
  }

  const finalImages = images.map(safeImageSrc).filter(Boolean).slice(0, 3);
  const promotionActive = formData.get("promotionActive") === "on";
  const soldOut = formData.get("soldOut") === "on";
  const promotionPrice = promotionActive ? parsePrice(formData.get("promotionPrice")) : 0;
  const cardPrice = promotionActive ? parsePrice(formData.get("cardPrice")) : 0;

  if (promotionActive && promotionPrice <= 0) {
    throw new Error("Preencha o preço de promoção à vista ou desative a promoção.");
  }

  const product = {
    id,
    name: formData.get("name").trim(),
    category,
    price: parsePrice(formData.get("price")),
    promotionActive,
    promotionPrice,
    cardPrice,
    soldOut,
    description:
      formData.get("description").trim() ||
      "Produto cadastrado no painel da loja.",
    tag: categoryTag(category),
    mark,
    image: finalImages[0] || "",
    images: finalImages,
    sizes: parseList(formData.get("sizes")),
    colors: parseList(formData.get("colors"), ["Preto"]),
  };

  if (existingIndex >= 0) {
    state.products[existingIndex] = product;
  } else {
    state.products.push(product);
  }

  const published = await saveProducts();
  renderProducts();
  renderManager();
  clearProductForm();
  setAdminStatus(
    published
      ? "Produto salvo e publicado para todos os aparelhos."
      : "Produto salvo neste computador. Para aparecer no celular automaticamente, abra pelo site online com Firebase."
  );
}

function cartTotal() {
  return state.cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

function cartQuantity() {
  return state.cart.reduce((sum, item) => sum + item.quantity, 0);
}

function renderCart() {
  cartCount.textContent = cartQuantity();
  cartSubtotal.textContent = cartTotal() > 0 ? money.format(cartTotal()) : "Consultar";

  if (!state.cart.length) {
    cartItems.innerHTML = '<div class="cart-empty">Seu carrinho está vazio.</div>';
    return;
  }

  cartItems.innerHTML = state.cart
    .map(
      (item) => `
        <article class="cart-item">
          <div>
            <h3>${escapeHTML(item.name)}</h3>
            <p>${escapeHTML(item.size)} / ${escapeHTML(item.color)}</p>
            <p>${formatPrice(item.price)} cada</p>
            <div class="qty">
              <button type="button" data-decrease="${item.key}" aria-label="Diminuir quantidade">-</button>
              <strong>${item.quantity}</strong>
              <button type="button" data-increase="${item.key}" aria-label="Aumentar quantidade">+</button>
            </div>
          </div>
          <button class="remove" type="button" data-remove="${item.key}">Remover</button>
        </article>
      `
    )
    .join("");
}

function addToCart(productId, options = {}) {
  const product = findProduct(productId);
  if (!product) return;
  if (product.soldOut) {
    alert("Este produto está esgotado no momento.");
    return;
  }

  const sizeSelect = document.querySelector(`[data-size="${productId}"]`);
  const colorSelect = document.querySelector(`[data-color="${productId}"]`);
  const size = options.size || (sizeSelect ? sizeSelect.value : "") || product.sizes[0];
  const color = options.color || (colorSelect ? colorSelect.value : "") || product.colors[0];
  const key = `${product.id}-${size}-${color}`;
  const existingItem = state.cart.find((item) => item.key === key);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    state.cart.push({
      key,
      id: product.id,
      name: product.name,
      price: productCartPrice(product),
      size,
      color,
      quantity: 1,
    });
  }

  saveCart();
  renderCart();
  openCart();
}

function changeQuantity(key, amount) {
  const item = state.cart.find((cartItem) => cartItem.key === key);
  if (!item) return;

  item.quantity += amount;
  if (item.quantity <= 0) {
    state.cart = state.cart.filter((cartItem) => cartItem.key !== key);
  }

  saveCart();
  renderCart();
}

function removeItem(key) {
  state.cart = state.cart.filter((item) => item.key !== key);
  saveCart();
  renderCart();
}

function openCart() {
  document.body.classList.add("cart-open");
  cartDrawer.setAttribute("aria-hidden", "false");
}

function closeCart() {
  document.body.classList.remove("cart-open");
  cartDrawer.setAttribute("aria-hidden", "true");
}

function buildWhatsAppMessage(formData = new FormData()) {
  const lines = [
    "Olá, S7VEN! Quero enviar meu carrinho:",
    "",
    ...state.cart.map(
      (item) =>
        `- ${item.quantity}x ${item.name} | Tam: ${item.size} | Cor: ${item.color} | Ref: ${formatPrice(
          item.price * item.quantity
        )}`
    ),
    "",
    `Total estimado no site: ${cartTotal() > 0 ? money.format(cartTotal()) : "Consultar"}`,
    "Pode confirmar disponibilidade, tamanhos e forma de entrega?",
  ];

  const name = getFormText(formData, "name");
  const location = getFormText(formData, "location");
  const notes = getFormText(formData, "notes");

  if (name) lines.push(`Nome: ${name}`);
  if (location) lines.push(`Bairro/cidade: ${location}`);
  if (notes) lines.push(`Observações: ${notes}`);

  return lines.join("\n");
}

function whatsappUrl(message, number = CONFIG.whatsappNumber) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

function openWhatsApp(message, number = CONFIG.whatsappNumber) {
  window.open(whatsappUrl(message, number), "_blank", "noopener,noreferrer");
}

function askWhatsAppNumber(message) {
  pendingWhatsAppMessage = message;
  whatsappModal.hidden = false;
}

function closeWhatsAppModal() {
  whatsappModal.hidden = true;
}

function selectedWhatsAppNumber(type) {
  return type === "secondary" ? CONFIG.whatsappSecondaryNumber : CONFIG.whatsappNumber;
}

function moveProductSlide(button, direction) {
  const gallery = button.closest("[data-gallery]");
  if (!gallery) return;

  const photos = [...gallery.querySelectorAll(".product-photo")];
  const dots = [...gallery.querySelectorAll(".gallery-dots span")];
  if (photos.length <= 1) return;

  const current = Number(gallery.dataset.active || 0);
  const next = (current + direction + photos.length) % photos.length;
  gallery.dataset.active = String(next);

  photos.forEach((photo, index) => photo.classList.toggle("active", index === next));
  dots.forEach((dot, index) => dot.classList.toggle("active", index === next));
}

document.addEventListener("click", async (event) => {
  const addButton = event.target.closest("[data-add]");
  const filterButton = event.target.closest("[data-filter]");
  const editProductButton = event.target.closest("[data-edit-product]");
  const deleteProductButton = event.target.closest("[data-delete-product]");
  const slidePrev = event.target.closest("[data-slide-prev]");
  const slideNext = event.target.closest("[data-slide-next]");

  if (addButton) addToCart(addButton.dataset.add);

  if (slidePrev) {
    moveProductSlide(slidePrev, -1);
  }

  if (slideNext) {
    moveProductSlide(slideNext, 1);
  }

  if (filterButton) {
    state.filter = filterButton.dataset.filter;
    document.querySelectorAll("[data-filter]").forEach((button) => {
      button.classList.toggle("active", button === filterButton);
    });
    renderProducts();
  }

  if (editProductButton) {
    fillProductForm(editProductButton.dataset.editProduct);
  }

  if (deleteProductButton) {
    if (!isAdminLoggedIn()) return;
    const product = findProduct(deleteProductButton.dataset.deleteProduct);
    if (product && window.confirm(`Excluir ${product.name} do catálogo?`)) {
      try {
        state.products = state.products.filter((item) => item.id !== product.id);
        state.cart = state.cart.filter((item) => item.id !== product.id);
        await saveProducts();
        saveCart();
        renderProducts();
        renderManager();
        renderCart();
        clearProductForm();
        setAdminStatus("Produto excluído com sucesso.");
      } catch (error) {
        setAdminStatus(error.message || "Não foi possível excluir o produto.", true);
        alert(error.message || "Não foi possível excluir o produto.");
      }
    }
  }

  if (event.target.closest("[data-cart-open]")) openCart();
  if (event.target.closest("[data-cart-close]") || event.target.closest("[data-cart-backdrop]")) closeCart();

  const increase = event.target.closest("[data-increase]");
  const decrease = event.target.closest("[data-decrease]");
  const remove = event.target.closest("[data-remove]");

  if (increase) changeQuantity(increase.dataset.increase, 1);
  if (decrease) changeQuantity(decrease.dataset.decrease, -1);
  if (remove) removeItem(remove.dataset.remove);

  if (event.target.closest("[data-whatsapp-quick]")) {
    askWhatsAppNumber("Olá, S7VEN! Quero consultar produtos e disponibilidade.");
  }

  const selectedWhatsAppButton = event.target.closest("[data-whatsapp-number]");
  if (selectedWhatsAppButton) {
    openWhatsApp(
      pendingWhatsAppMessage || "Olá, S7VEN! Quero atendimento pelo WhatsApp.",
      selectedWhatsAppNumber(selectedWhatsAppButton.dataset.whatsappNumber)
    );
    closeWhatsAppModal();
  }

  if (event.target.closest("[data-whatsapp-close]") || event.target === whatsappModal) {
    closeWhatsAppModal();
  }

  if (event.target.closest("[data-nav-toggle]")) {
    nav.classList.toggle("open");
  }

  if (event.target.closest("[data-new-product]")) {
    if (!isAdminLoggedIn()) return;
    clearProductForm();
  }

  if (event.target.closest("[data-reset-products]")) {
    if (!isAdminLoggedIn()) return;
    if (window.confirm("Limpar todos os produtos cadastrados neste navegador?")) {
      try {
        state.products = [];
        state.cart = [];
        await saveProducts();
        saveCart();
        renderProducts();
        renderManager();
        renderCart();
        clearProductForm();
        setAdminStatus("Catálogo limpo com sucesso.");
      } catch (error) {
        setAdminStatus(error.message || "Não foi possível limpar o catálogo.", true);
        alert(error.message || "Não foi possível limpar o catálogo.");
      }
    }
  }

  if (event.target.closest("[data-remove-image]")) {
    if (!isAdminLoggedIn()) return;
    if (window.confirm("Remover as fotos deste produto no formulário?")) {
      productForm.elements.images.value = "";
      photoInputs.forEach((input) => {
        input.value = "";
      });
      updateImagePreview([]);
    }
  }

  if (event.target.closest("[data-admin-logout]")) {
    logoutAdmin();
  }
});

photoInputs.forEach((input) => {
  input.addEventListener("change", async () => {
    const file = input.files[0];
    if (!file) return;

    try {
      const images = parseSavedImages(imagesValue.value);
      const slot = Number(input.dataset.productPhotoSlot);
      images[slot] = await resizeProductImage(file);
      const finalImages = images.map(safeImageSrc).filter(Boolean).slice(0, 3);
      imagesValue.value = JSON.stringify(finalImages);
      updateImagePreview(finalImages);
    } catch (error) {
      alert(error.message || "Não foi possível carregar a foto.");
    }
  });
});

if (promoToggle) {
  promoToggle.addEventListener("change", () => setPromotionFieldsState(true));
  setPromotionFieldsState();
}

adminLoginForm.addEventListener("submit", (event) => {
  event.preventDefault();
  loginAdmin(new FormData(adminLoginForm));
});

productForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  try {
    await saveProductFromForm();
  } catch (error) {
    setAdminStatus(error.message || "Não foi possível salvar o produto.", true);
    alert(error.message || "Não foi possível salvar o produto.");
  }
});

checkoutForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!state.cart.length) {
    askWhatsAppNumber("Olá, S7VEN! Quero consultar produtos e disponibilidade.");
    return;
  }

  askWhatsAppNumber(buildWhatsAppMessage(new FormData(checkoutForm)));
});

document.querySelector("[data-instagram-link]").href = CONFIG.instagramUrl;

window.addEventListener("hashchange", setAdminSectionVisibility);

async function initializeProducts() {
  if (productGrid) {
    productGrid.innerHTML = '<div class="empty-products">Carregando produtos...</div>';
  }

  state.products = await loadProducts();
  renderProducts();
  renderManager();
  publishCatalogOnAdminLogin();
}

initializeProducts();
renderCart();
setAdminSectionVisibility();
