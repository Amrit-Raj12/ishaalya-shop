export const ROUTES = {
  HOME: "/",

  // Storefront
  PRODUCTS: "/products",
  COLLECTIONS: "/collections",
  NEW_ARRIVALS: "/new-arrivals",
  SEARCH: "/search",
  CART: "/cart",
  WISHLIST: "/wishlist",

  // Authentication
  LOGIN: "/login",
  REGISTER: "/register",
  FORGOT_PASSWORD: "/forgot-password",
  RESET_PASSWORD: "/reset-password",

  // Customer account
  ACCOUNT: "/account",
  PROFILE: "/account/profile",
  ADDRESSES: "/account/addresses",
  ORDERS: "/account/orders",
  SETTINGS: "/account/settings",

  // Checkout
  CHECKOUT: "/checkout",
  CHECKOUT_SHIPPING: "/checkout/shipping",
  CHECKOUT_PAYMENT: "/checkout/payment",

  // Information
  ABOUT: "/about",
  CONTACT: "/contact",
  HELP: "/help",
  POLICIES: "/policies",
} as const

export const dynamicRoutes = {
  product: (slug: string) => `${ROUTES.PRODUCTS}/${encodeURIComponent(slug)}`,

  collection: (category: string) =>
    `${ROUTES.COLLECTIONS}/${encodeURIComponent(category)}`,

  collectionProduct: (category: string, slug: string) =>
    `${ROUTES.COLLECTIONS}/${encodeURIComponent(category)}/${encodeURIComponent(slug)}`,

  order: (orderId: string) => `${ROUTES.ORDERS}/${encodeURIComponent(orderId)}`,

  checkoutSuccess: (orderId: string) =>
    `${ROUTES.CHECKOUT}/success/${encodeURIComponent(orderId)}`,

  policy: (slug: string | string[]) => {
    const segments = Array.isArray(slug) ? slug : [slug]

    return `${ROUTES.POLICIES}/${segments.map(encodeURIComponent).join("/")}`
  },

  help: (slug?: string | string[]) => {
    if (!slug) {
      return ROUTES.HELP
    }

    const segments = Array.isArray(slug) ? slug : [slug]

    if (segments.length === 0) {
      return ROUTES.HELP
    }

    return `${ROUTES.HELP}/${segments.map(encodeURIComponent).join("/")}`
  },

  search: (query: string) =>
    `${ROUTES.SEARCH}?${new URLSearchParams({
      q: query,
    }).toString()}`,

  loginWithRedirect: (returnTo: string) =>
    `${ROUTES.LOGIN}?${new URLSearchParams({
      returnTo,
    }).toString()}`,
} as const

export type StaticRoute = (typeof ROUTES)[keyof typeof ROUTES]
