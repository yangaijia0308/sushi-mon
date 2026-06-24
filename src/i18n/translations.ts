export type Locale = "es" | "en" | "zh";

export const localeNames: Record<Locale, string> = {
  es: "Español",
  en: "English",
  zh: "中文",
};

export const localeFlags: Record<Locale, string> = {
  es: "🇪🇸",
  en: "🇺🇸",
  zh: "🇨🇳",
};

export interface Translations {
  nav: {
    menu: string;
    about: string;
    contact: string;
  };

  hero: {
    subtitle: string;
    cta: string;
  };

  featured: {
    title: string;
  };

  about: {
    label: string;
    title: string;
    description: string;
    cta: string;
  };

  info: {
    visitUs: string;
    address: string;
    hours: string;
    hoursDetail: string;
    getInTouch: string;
    phone: string;
  };

  footer: {
    tagline: string;
    quickLinks: string;
    hours: string;
    monSun: string;
    rights: string;
  };

  menuPage: {
    title: string;
    subtitle: string;
    add: string;
    added: string;
    quantity: string;
    specialInstructions: string;
    specialInstructionsOptional: string;
    allergens: string;
    addToCart: string;
    new: string;
    popular: string;
    spicy: string;
  };

  cart: {
    title: string;
    yourOrder: string;
    empty: string;
    emptySub: string;
    browseMenu: string;
    subtotal: string;
    tax: string;
    total: string;
    checkout: string;
    continueShopping: string;
    clearCart: string;
    specialInstructionsLabel: string;
    orderSummary: string;
    item: string;
    items: string;
    viewCart: string;
  };

  checkout: {
    title: string;
    pickupType: string;
    dineIn: string;
    takeout: string;
    delivery: string;
    contactInfo: string;
    fullName: string;
    phone: string;
    email: string;
    deliveryAddress: string;
    required: string;
    payment: string;
    creditCard: string;
    cash: string;
    cardNumber: string;
    expiryDate: string;
    cvv: string;
    placeOrder: string;
    orderSummary: string;
    subtotal: string;
    tax: string;
    total: string;
    nameRequired: string;
    phoneRequired: string;
    emailRequired: string;
    addressRequired: string;
  };

  confirmation: {
    title: string;
    estimatedTime: string;
    dineInTakeout: string;
    delivery: string;
    name: string;
    phone: string;
    email: string;
    address: string;
    notes: string;
    backToHome: string;
    orderStatus: string;
    trackOrder: string;
  };

  orderStatuses: {
    pending: string;
    confirmed: string;
    preparing: string;
    ready: string;
    completed: string;
    cancelled: string;
  };

  categories: {
    nigiri: string;
    sashimi: string;
    signatureRolls: string;
    appetizers: string;
    drinks: string;
    desserts: string;
  };

  auth: {
    login: string;
    register: string;
    email: string;
    password: string;
    name: string;
    phone: string;
    loginButton: string;
    registerButton: string;
    noAccount: string;
    hasAccount: string;
    wrongCredentials: string;
    emailExists: string;
    logout: string;
    welcome: string;
    loginTitle: string;
    loginSubtitle: string;
    signupTitle: string;
    signupSubtitle: string;
    signupPrompt: string;
    loginPrompt: string;
    confirmPassword: string;
    passwordMismatch: string;
    emailRequired: string;
    nameRequired: string;
    passwordRequired: string;
    phoneRequired: string;
  };

  myOrders: {
    title: string;
    noOrders: string;
    noOrdersSub: string;
    browseMenu: string;
    orderDate: string;
    items: string;
    total: string;
    status: string;
    pickupType: string;
  };
}

const es: Translations = {
  nav: {
    menu: "Menú",
    about: "Nosotros",
    contact: "Contacto",
  },
  hero: {
    subtitle: "El Arte de la Cocina Japonesa",
    cta: "Pedir Ahora",
  },
  featured: {
    title: "Selección del Chef",
  },
  about: {
    label: "Nuestra Historia",
    title: "Donde la Tradición se Encuentra con el Arte",
    description:
      "En SUSHI MON, creemos que el sushi es más que comida — es una meditación sobre la simplicidad y la precisión. Nuestros chefs maestros aportan décadas de experiencia del mercado Tsukiji de Tokio, elaborando cada pieza con la reverencia que merece. Cada ingrediente se obtiene diariamente, cada corte es deliberado, cada plato es un lienzo.",
    cta: "Explorar Menú",
  },
  info: {
    visitUs: "Visítanos",
    address: "248 W 38th St, New York, NY 10018",
    hours: "Horario",
    hoursDetail: "Lun - Dom: 11:30 AM - 10:00 PM",
    getInTouch: "Contáctanos",
    phone: "(212) 555-0189 | hello@sushimon.com",
  },
  footer: {
    tagline: "Donde la tradición se encuentra con el arte. Experimenta la mejor cocina japonesa elaborada con pasión y precisión.",
    quickLinks: "Enlaces Rápidos",
    hours: "Horario",
    monSun: "Lun – Dom",
    rights: "Todos los derechos reservados.",
  },
  menuPage: {
    title: "Nuestro Menú",
    subtitle: "Descubre nuestra selección curada de delicias japonesas",
    add: "Añadir",
    added: "Añadido ✓",
    quantity: "Cantidad",
    specialInstructions: "Instrucciones especiales",
    specialInstructionsOptional: "Instrucciones especiales (opcional)",
    allergens: "Alérgenos",
    addToCart: "Añadir al Carrito",
    new: "Nuevo",
    popular: "Popular",
    spicy: "Picante",
  },
  cart: {
    title: "Tu Carrito",
    yourOrder: "Tu Pedido",
    empty: "Tu carrito está vacío",
    emptySub: "Parece que aún no has añadido nada",
    browseMenu: "Explorar Menú",
    subtotal: "Subtotal",
    tax: "Impuesto (8.875%)",
    total: "Total",
    checkout: "Pagar",
    continueShopping: "Seguir Comprando",
    clearCart: "Vaciar Carrito",
    specialInstructionsLabel: "Instrucciones especiales...",
    orderSummary: "Resumen del Pedido",
    item: "artículo",
    items: "artículos",
    viewCart: "Ver Carrito",
  },
  checkout: {
    title: "Pagar",
    pickupType: "Tipo de Recogida",
    dineIn: "En el Local",
    takeout: "Para Llevar",
    delivery: "Entrega a Domicilio",
    contactInfo: "Información de Contacto",
    fullName: "Nombre Completo",
    phone: "Teléfono",
    email: "Correo Electrónico",
    deliveryAddress: "Dirección de Entrega",
    required: "Obligatorio",
    payment: "Pago",
    creditCard: "Tarjeta de Crédito",
    cash: "Efectivo al Recoger",
    cardNumber: "Número de Tarjeta",
    expiryDate: "Fecha de Vencimiento",
    cvv: "CVV",
    placeOrder: "Realizar Pedido",
    orderSummary: "Resumen del Pedido",
    subtotal: "Subtotal",
    tax: "Impuesto (8.875%)",
    total: "Total",
    nameRequired: "El nombre es obligatorio",
    phoneRequired: "El teléfono es obligatorio",
    emailRequired: "El correo es obligatorio",
    addressRequired: "La dirección es obligatoria para entrega",
  },
  confirmation: {
    title: "¡Pedido Confirmado!",
    estimatedTime: "Tiempo estimado:",
    dineInTakeout: "30-45 minutos",
    delivery: "45-60 minutos",
    name: "Nombre",
    phone: "Teléfono",
    email: "Correo",
    address: "Dirección",
    notes: "Notas",
    backToHome: "Volver al Inicio",
    orderStatus: "Estado del pedido",
    trackOrder: "Seguir pedido",
  },
  orderStatuses: {
    pending: "Pendiente",
    confirmed: "Confirmado",
    preparing: "Preparando",
    ready: "Listo",
    completed: "Completado",
    cancelled: "Cancelado",
  },
  categories: {
    nigiri: "Nigiri",
    sashimi: "Sashimi",
    signatureRolls: "Rolls Especiales",
    appetizers: "Entrantes",
    drinks: "Bebidas",
    desserts: "Postres",
  },
  auth: {
    login: "Iniciar Sesión",
    register: "Registrarse",
    email: "Correo Electrónico",
    password: "Contraseña",
    name: "Nombre",
    phone: "Teléfono",
    loginButton: "Entrar",
    registerButton: "Crear Cuenta",
    noAccount: "¿No tienes cuenta?",
    hasAccount: "¿Ya tienes cuenta?",
    wrongCredentials: "Correo o contraseña incorrectos",
    emailExists: "Este correo ya está registrado",
    logout: "Cerrar Sesión",
    welcome: "Hola,",
    loginTitle: "Iniciar Sesión",
    loginSubtitle: "Accede a tu cuenta para continuar",
    signupTitle: "Crear Cuenta",
    signupSubtitle: "Crea tu cuenta para realizar pedidos",
    signupPrompt: "Regístrate",
    loginPrompt: "Inicia sesión",
    confirmPassword: "Confirmar Contraseña",
    passwordMismatch: "Las contraseñas no coinciden",
    emailRequired: "El correo es obligatorio",
    nameRequired: "El nombre es obligatorio",
    passwordRequired: "La contraseña es obligatoria",
    phoneRequired: "El teléfono es obligatorio",
  },
  myOrders: {
    title: "Mis Pedidos",
    noOrders: "Sin pedidos",
    noOrdersSub: "Aún no has realizado ningún pedido",
    browseMenu: "Ver Menú",
    orderDate: "Fecha",
    items: "Artículos",
    total: "Total",
    status: "Estado",
    pickupType: "Tipo de Recogida",
  },
};

const en: Translations = {
  nav: {
    menu: "Menu",
    about: "About",
    contact: "Contact",
  },
  hero: {
    subtitle: "Art of Japanese Cuisine",
    cta: "Order Now",
  },
  featured: {
    title: "Chef's Selection",
  },
  about: {
    label: "Our Story",
    title: "Where Tradition Meets Artistry",
    description:
      "At SUSHI MON, we believe sushi is more than food — it is a meditation on simplicity and precision. Our master chefs bring decades of experience from Tokyo's Tsukiji market, crafting each piece with the reverence it deserves. Every ingredient is sourced daily, every cut deliberate, every plate a canvas.",
    cta: "Explore Menu",
  },
  info: {
    visitUs: "Visit Us",
    address: "248 W 38th St, New York, NY 10018",
    hours: "Opening Hours",
    hoursDetail: "Mon - Sun: 11:30 AM - 10:00 PM",
    getInTouch: "Get in Touch",
    phone: "(212) 555-0189 | hello@sushimon.com",
  },
  footer: {
    tagline: "Where tradition meets artistry. Experience the finest Japanese cuisine crafted with passion and precision.",
    quickLinks: "Quick Links",
    hours: "Hours",
    monSun: "Mon – Sun",
    rights: "All rights reserved.",
  },
  menuPage: {
    title: "Our Menu",
    subtitle: "Discover our curated selection of Japanese delicacies",
    add: "Add",
    added: "Added ✓",
    quantity: "Quantity",
    specialInstructions: "Special instructions",
    specialInstructionsOptional: "Special instructions (optional)",
    allergens: "Allergens",
    addToCart: "Add to Cart",
    new: "New",
    popular: "Popular",
    spicy: "Spicy",
  },
  cart: {
    title: "Your Cart",
    yourOrder: "Your Order",
    empty: "Your cart is empty",
    emptySub: "Looks like you haven't added anything yet",
    browseMenu: "Browse Menu",
    subtotal: "Subtotal",
    tax: "Tax (8.875%)",
    total: "Total",
    checkout: "Checkout",
    continueShopping: "Continue Shopping",
    clearCart: "Clear Cart",
    specialInstructionsLabel: "Special instructions...",
    orderSummary: "Order Summary",
    item: "item",
    items: "items",
    viewCart: "View Cart",
  },
  checkout: {
    title: "Checkout",
    pickupType: "Pickup Type",
    dineIn: "Dine-In",
    takeout: "Takeout",
    delivery: "Delivery",
    contactInfo: "Contact Information",
    fullName: "Full Name",
    phone: "Phone Number",
    email: "Email",
    deliveryAddress: "Delivery Address",
    required: "Required",
    payment: "Payment",
    creditCard: "Credit Card",
    cash: "Cash on Pickup",
    cardNumber: "Card Number",
    expiryDate: "Expiry Date",
    cvv: "CVV",
    placeOrder: "Place Order",
    orderSummary: "Order Summary",
    subtotal: "Subtotal",
    tax: "Tax (8.875%)",
    total: "Total",
    nameRequired: "Name is required",
    phoneRequired: "Phone is required",
    emailRequired: "Email is required",
    addressRequired: "Address is required for delivery",
  },
  confirmation: {
    title: "Order Confirmed!",
    estimatedTime: "Estimated time:",
    dineInTakeout: "30-45 minutes",
    delivery: "45-60 minutes",
    name: "Name",
    phone: "Phone",
    email: "Email",
    address: "Address",
    notes: "Notes",
    backToHome: "Back to Home",
    orderStatus: "Order Status",
    trackOrder: "Track Order",
  },
  orderStatuses: {
    pending: "Pending",
    confirmed: "Confirmed",
    preparing: "Preparing",
    ready: "Ready",
    completed: "Completed",
    cancelled: "Cancelled",
  },
  categories: {
    nigiri: "Nigiri",
    sashimi: "Sashimi",
    signatureRolls: "Signature Rolls",
    appetizers: "Appetizers",
    drinks: "Drinks",
    desserts: "Desserts",
  },
  auth: {
    login: "Login",
    register: "Register",
    email: "Email",
    password: "Password",
    name: "Name",
    phone: "Phone",
    loginButton: "Sign In",
    registerButton: "Create Account",
    noAccount: "Don't have an account?",
    hasAccount: "Already have an account?",
    wrongCredentials: "Invalid email or password",
    emailExists: "This email is already registered",
    logout: "Logout",
    welcome: "Hi,",
    loginTitle: "Login",
    loginSubtitle: "Sign in to your account to continue",
    signupTitle: "Create Account",
    signupSubtitle: "Create your account to place orders",
    signupPrompt: "Sign up",
    loginPrompt: "Sign in",
    confirmPassword: "Confirm Password",
    passwordMismatch: "Passwords do not match",
    emailRequired: "Email is required",
    nameRequired: "Name is required",
    passwordRequired: "Password is required",
    phoneRequired: "Phone is required",
  },
  myOrders: {
    title: "My Orders",
    noOrders: "No orders yet",
    noOrdersSub: "You haven't placed any orders yet",
    browseMenu: "Browse Menu",
    orderDate: "Date",
    items: "Items",
    total: "Total",
    status: "Status",
    pickupType: "Pickup Type",
  },
};

const zh: Translations = {
  nav: {
    menu: "菜单",
    about: "关于",
    contact: "联系",
  },
  hero: {
    subtitle: "日式料理的艺术",
    cta: "立即下单",
  },
  featured: {
    title: "主厨精选",
  },
  about: {
    label: "我们的故事",
    title: "传统与匠心的交融",
    description:
      "在 SUSHI MON，我们相信寿司不仅仅是食物——它是对简约与精准的冥想。我们的主厨们带来了来自东京筑地市场数十年的经验，以应有的敬畏之心精心制作每一贯寿司。每一种食材每日新鲜采购，每一刀都经过深思熟虑，每一盘都是一幅画布。",
    cta: "浏览菜单",
  },
  info: {
    visitUs: "来访地址",
    address: "248 W 38th St, New York, NY 10018",
    hours: "营业时间",
    hoursDetail: "周一至周日：上午 11:30 - 晚上 10:00",
    getInTouch: "联系我们",
    phone: "(212) 555-0189 | hello@sushimon.com",
  },
  footer: {
    tagline: "传统与匠心的交融。体验以热情与精准打造的顶级日式料理。",
    quickLinks: "快速链接",
    hours: "营业时间",
    monSun: "周一至周日",
    rights: "保留所有权利。",
  },
  menuPage: {
    title: "我们的菜单",
    subtitle: "探索我们精心挑选的日式美味",
    add: "加入",
    added: "已加入 ✓",
    quantity: "数量",
    specialInstructions: "特殊要求",
    specialInstructionsOptional: "特殊要求（可选）",
    allergens: "过敏原",
    addToCart: "加入购物车",
    new: "新品",
    popular: "人气",
    spicy: "辣",
  },
  cart: {
    title: "购物车",
    yourOrder: "您的订单",
    empty: "购物车为空",
    emptySub: "您还没有添加任何菜品",
    browseMenu: "浏览菜单",
    subtotal: "小计",
    tax: "税费 (8.875%)",
    total: "合计",
    checkout: "去结算",
    continueShopping: "继续选购",
    clearCart: "清空购物车",
    specialInstructionsLabel: "特殊要求...",
    orderSummary: "订单摘要",
    item: "件商品",
    items: "件商品",
    viewCart: "查看购物车",
  },
  checkout: {
    title: "结算",
    pickupType: "取餐方式",
    dineIn: "堂食",
    takeout: "外带",
    delivery: "外送",
    contactInfo: "联系信息",
    fullName: "姓名",
    phone: "电话号码",
    email: "电子邮箱",
    deliveryAddress: "配送地址",
    required: "必填",
    payment: "支付方式",
    creditCard: "信用卡",
    cash: "到店付款",
    cardNumber: "卡号",
    expiryDate: "有效期",
    cvv: "安全码",
    placeOrder: "提交订单",
    orderSummary: "订单摘要",
    subtotal: "小计",
    tax: "税费 (8.875%)",
    total: "合计",
    nameRequired: "请输入姓名",
    phoneRequired: "请输入电话号码",
    emailRequired: "请输入电子邮箱",
    addressRequired: "外送需要填写配送地址",
  },
  confirmation: {
    title: "订单已确认！",
    estimatedTime: "预计时间：",
    dineInTakeout: "30-45 分钟",
    delivery: "45-60 分钟",
    name: "姓名",
    phone: "电话",
    email: "邮箱",
    address: "地址",
    notes: "备注",
    backToHome: "返回首页",
    orderStatus: "订单状态",
    trackOrder: "追踪订单",
  },
  orderStatuses: {
    pending: "待确认",
    confirmed: "已确认",
    preparing: "制作中",
    ready: "待取餐",
    completed: "已完成",
    cancelled: "已取消",
  },
  categories: {
    nigiri: "握寿司",
    sashimi: "刺身",
    signatureRolls: "特色卷",
    appetizers: "前菜",
    drinks: "饮品",
    desserts: "甜点",
  },
  auth: {
    login: "登录",
    register: "注册",
    email: "邮箱",
    password: "密码",
    name: "姓名",
    phone: "电话",
    loginButton: "登录",
    registerButton: "注册",
    noAccount: "没有账号？",
    hasAccount: "已有账号？",
    wrongCredentials: "邮箱或密码错误",
    emailExists: "该邮箱已被注册",
    logout: "退出登录",
    welcome: "你好，",
    loginTitle: "登录",
    loginSubtitle: "登录您的账户以继续",
    signupTitle: "创建账户",
    signupSubtitle: "创建您的账户以下单",
    signupPrompt: "注册",
    loginPrompt: "登录",
    confirmPassword: "确认密码",
    passwordMismatch: "两次输入的密码不一致",
    emailRequired: "请输入邮箱",
    nameRequired: "请输入姓名",
    passwordRequired: "请输入密码",
    phoneRequired: "请输入电话号码",
  },
  myOrders: {
    title: "我的订单",
    noOrders: "暂无订单",
    noOrdersSub: "您还没有下过单",
    browseMenu: "浏览菜单",
    orderDate: "日期",
    items: "商品",
    total: "合计",
    status: "状态",
    pickupType: "取餐方式",
  },
};

export const translations: Record<Locale, Translations> = { es, en, zh };
