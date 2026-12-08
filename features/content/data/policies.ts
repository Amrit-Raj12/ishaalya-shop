
import type {
  ContentArticle,
} from "../types/content.types";

export const policies: ContentArticle[] = [
  {
    slug: ["privacy"],
    title: "Privacy Policy",
    description:
      "Learn about the information involved in your Ishaalya shopping experience.",

    sections: [
      {
        id: "information",
        title: "Information and Your Account",
        paragraphs: [
          "Information such as your name, contact details and delivery address may be required to provide account and order-related services.",
        ],
      },
      {
        id: "usage",
        title: "Use of Information",
        items: [
          "Account management",
          "Order processing",
          "Delivery coordination",
          "Customer support",
        ],
      },
      {
        id: "privacy-requests",
        title: "Privacy Requests",
        paragraphs: [
          "Contact our customer support team for assistance with privacy-related questions.",
        ],
      },
    ],
  },

  {
    slug: ["terms"],
    title: "Terms and Conditions",
    description:
      "Information about using the Ishaalya storefront and purchasing our creations.",

    sections: [
      {
        id: "website",
        title: "Website Usage",
        paragraphs: [
          "Please use our storefront responsibly and provide accurate information when creating an account or placing an order.",
        ],
      },
      {
        id: "products",
        title: "Product Information",
        paragraphs: [
          "Product images and descriptions are intended to help customers understand each creation. Colours may appear differently depending on display settings.",
        ],
      },
      {
        id: "orders",
        title: "Orders and Availability",
        paragraphs: [
          "Product availability and applicable order conditions should be confirmed before completing a purchase.",
        ],
      },
    ],
  },

  {
    slug: ["shipping"],
    title: "Shipping and Delivery",
    description:
      "Information about the delivery of your Ishaalya creations.",

    sections: [
      {
        id: "processing",
        title: "Order Processing",
        paragraphs: [
          "Orders require processing before they can be dispatched.",
        ],
      },
      {
        id: "delivery",
        title: "Delivery Information",
        paragraphs: [
          "Delivery availability, charges and estimated timelines will depend on the destination and applicable shipping arrangements.",
        ],
      },
      {
        id: "tracking",
        title: "Order Tracking",
        paragraphs: [
          "Contact customer support for assistance with shipment and delivery information.",
        ],
      },
    ],
  },

  {
    slug: ["returns"],
    title: "Returns and Exchanges",
    description:
      "Find information about return and exchange assistance.",

    sections: [
      {
        id: "eligibility",
        title: "Return Eligibility",
        paragraphs: [
          "Return and exchange eligibility will depend on the applicable purchase conditions and approved return policy.",
        ],
      },
      {
        id: "request",
        title: "Requesting Assistance",
        items: [
          "Keep your order reference available.",
          "Contact customer support.",
          "Provide details about the product and your request.",
        ],
      },
    ],
  },

  {
    slug: ["returns", "refunds"],
    title: "Refund Policy",
    description:
      "Information about refund requests and processing.",

    sections: [
      {
        id: "refund-eligibility",
        title: "Refund Eligibility",
        paragraphs: [
          "Refund eligibility is subject to the applicable purchase and return conditions.",
        ],
      },
      {
        id: "refund-processing",
        title: "Refund Processing",
        paragraphs: [
          "Refund methods and processing timelines will be communicated according to the approved refund policy and payment arrangements.",
        ],
      },
    ],
  },
];
