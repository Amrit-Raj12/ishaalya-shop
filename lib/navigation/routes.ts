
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
} as const;

export const dynamicRoutes = {
  product: (slug: string) =>
    `${ROUTES.PRODUCTS}/${encodeURIComponent(slug)}`,

  collection: (category: string) =>
    `${ROUTES.COLLECTIONS}/${encodeURIComponent(category)}`,

  collectionProduct: (category: string, slug: string) =>
    `${ROUTES.COLLECTIONS}/${encodeURIComponent(category)}/${encodeURIComponent(slug)}`,

  order: (orderId: string) =>
    `${ROUTES.ORDERS}/${encodeURIComponent(orderId)}`,

  checkoutSuccess: (orderId: string) =>
    `${ROUTES.CHECKOUT}/success/${encodeURIComponent(orderId)}`,

  policy: (slug: string) =>
    `${ROUTES.POLICIES}/${encodeURIComponent(slug)}`,

  search: (query: string) =>
    `${ROUTES.SEARCH}?${new URLSearchParams({
      q: query,
    }).toString()}`,

  loginWithRedirect: (returnTo: string) =>
    `${ROUTES.LOGIN}?${new URLSearchParams({
      returnTo,
    }).toString()}`,
} as const;

export type StaticRoute =
  (typeof ROUTES)[keyof typeof ROUTES];
